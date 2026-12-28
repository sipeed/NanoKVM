import { expect, test, type Page, type WebSocketRoute } from '@playwright/test';

const keyboard = 1;
const mouse = 2;
const aDown = [keyboard, 0, 0, 4, 0, 0, 0, 0, 0];
const keysUp = [keyboard, 0, 0, 0, 0, 0, 0, 0, 0];

async function openConsole(page: Page, { control = true, relative = false } = {}) {
  const reports: number[][] = [];
  const sockets: WebSocketRoute[] = [];
  const pastes: string[] = [];
  let frames = 0;
  let heartbeats = 0;
  page.on('pageerror', (error) => {
    throw error;
  });
  await page.clock.install();
  await page.addInitScript((relative) => {
    localStorage.setItem('nano-kvm-vide-mode', 'mjpeg');
    localStorage.setItem('nano-kvm-mouse-mode', relative ? 'relative' : 'absolute');
    localStorage.setItem('nano-kvm-menu-auto-hide', 'always');
  }, relative);

  await page.route('/api/**', (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/api/stream/mjpeg') {
      frames++;
      return route.fulfill({
        contentType: 'image/svg+xml',
        body: '<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720"/>'
      });
    }
    if (path === '/api/hid/paste') pastes.push(route.request().postDataJSON().content);
    const permissions = ['console.view', 'device'];
    if (control) permissions.push('console.control');
    const data =
      path === '/api/auth/account'
        ? { username: 'operator', role: 'user', permissions }
        : { isUpdated: true, shortcuts: [], mode: 'off', regions: [] };
    return route.fulfill({ json: { code: 0, data } });
  });
  await page.routeWebSocket('/api/ws', (socket) => {
    sockets.push(socket);
    socket.onMessage((data) => {
      const bytes = typeof data === 'string' ? JSON.parse(data) : Array.from(data);
      if (bytes[0] === 0) heartbeats++;
      else reports.push(bytes);
    });
  });

  // A heartbeat on the same socket fences all preceding input, including
  // animation-frame callbacks. Never assert silence just after a click.
  async function readReports() {
    const before = heartbeats;
    await page.clock.fastForward(10001);
    await expect.poll(() => heartbeats).toBeGreaterThan(before);
    return reports.splice(0);
  }

  const toggle = page.getByRole('button', { name: 'View Only', exact: true, includeHidden: true });
  const screen = page.locator('#screen');
  const keys = page.locator('svg.lucide-keyboard').first();
  await page.goto('/');
  await expect(screen).toBeVisible({ timeout: 15000 });
  await expect.poll(() => sockets.length).toBeGreaterThan(0);
  await readReports();
  return {
    toggle,
    screen,
    keys,
    sockets,
    pastes,
    readReports,
    frames: () => frames,
    async setControl(enabled: boolean) {
      control = enabled;
      sockets.at(-1)!.send(JSON.stringify({ type: 'auth' }));
      await expect(toggle).toHaveCount(enabled ? 1 : 0);
    }
  };
}

test('locking an idle console preserves the stream and heartbeat without sending resets', async ({
  page
}) => {
  const { toggle, screen, keys, sockets, frames, readReports } = await openConsole(page);
  const connections = sockets.length;
  const requests = frames();
  await page.keyboard.press('a');
  await screen.click();
  const active = await readReports();
  expect(active).toContainEqual(aDown);
  expect(active.some(([type, buttons]) => type === mouse && buttons === 1)).toBe(true);

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(keys).toHaveCount(0);
  await page.keyboard.press('Control+a');
  await screen.click({ button: 'right' });
  await page.mouse.wheel(0, 100);
  expect(await readReports()).toEqual([]);
  expect(sockets).toHaveLength(connections);
  expect(frames()).toBe(requests);
  await expect(screen).toBeVisible();
});

for (const relative of [false, true]) {
  test(
    'releases held keys and buttons once in ' + (relative ? 'relative' : 'absolute') + ' mode',
    async ({ page }) => {
      const { toggle, screen, readReports } = await openConsole(page, { relative });
      await page.keyboard.down('Shift');
      await page.keyboard.down('a');
      await screen.hover();
      await page.mouse.down();
      await page.mouse.move(600, 350);
      await page.mouse.wheel(0, 100);
      const down = await readReports();
      const held = down.filter(([type]) => type === mouse).at(-1)!;
      expect(held[1]).toBe(1);
      expect(down.some(([type, mod, , key]) => type === keyboard && mod && key === 4)).toBe(true);

      // Activate without releasing the physical mouse over the toolbar.
      await toggle.evaluate((button: HTMLButtonElement) => button.click());
      await page.mouse.up();
      await page.keyboard.up('a');
      await page.keyboard.up('Shift');
      expect(await readReports()).toEqual([
        keysUp,
        relative ? [mouse, 0, 0, 0, 0] : [mouse, 0, ...held.slice(2, 6), 0]
      ]);
    }
  );
}

test('the lock survives reload but stays local to its tab', async ({ page, context }) => {
  const first = await openConsole(page);
  await first.toggle.click();
  await page.reload();
  await expect(first.toggle).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('a');
  expect(await first.readReports()).toEqual([]);
  const second = await openConsole(await context.newPage());
  await expect(second.toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(first.toggle).toHaveAttribute('aria-pressed', 'true');
});

test('a viewer cannot unlock and an operator keeps the lock across permission changes', async ({
  page
}) => {
  const { toggle, setControl, readReports, screen } = await openConsole(page, { control: false });
  await expect(toggle).toHaveCount(0);
  await screen.click();
  await page.keyboard.press('a');
  expect(await readReports()).toEqual([]);
  await setControl(true);
  await page.keyboard.press('a');
  expect(await readReports()).toContainEqual(aDown);
  await toggle.click();
  await setControl(false);
  await setControl(true);
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('a');
  expect(await readReports()).toEqual([]);
});

test('revocation drops held state without emitting a release', async ({ page }) => {
  const { setControl, readReports } = await openConsole(page);
  await page.keyboard.down('Control');
  expect((await readReports()).some(([type, mod]) => type === keyboard && mod)).toBe(true);
  await setControl(false);
  await page.keyboard.up('Control');
  expect(await readReports()).toEqual([]);
});

for (const action of ['Paste', 'Leader Key']) {
  test('keyboard recovers when control is revoked with ' + action + ' open', async ({ page }) => {
    const { keys, setControl, readReports, pastes } = await openConsole(page);
    await keys.click();
    await page.getByText(action, { exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    if (action === 'Paste') await expect(page.locator('textarea:visible')).toBeFocused();
    await readReports();
    await setControl(false);
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await page.keyboard.press('Enter');
    expect(await readReports()).toEqual([]);
    expect(pastes).toEqual([]);
    await setControl(true);
    await page.keyboard.press('a');
    expect(await readReports()).toContainEqual(aDown);
  });
}

test('a reconnect keeps the lock and unlock restores input on the new socket', async ({ page }) => {
  const { toggle, screen, sockets, readReports } = await openConsole(page);
  await toggle.click();
  const original = sockets.at(-1)!;
  await original.close({ code: 1011 });
  await expect.poll(() => sockets.at(-1) !== original, { timeout: 8000 }).toBe(true);
  await screen.click();
  await page.keyboard.press('a');
  expect(await readReports()).toEqual([]);
  await toggle.click();
  await page.keyboard.press('a');
  expect(await readReports()).toContainEqual(aDown);
});

test('rapid toggles do not duplicate handlers or leave input enabled', async ({ page }) => {
  const { toggle, readReports } = await openConsole(page);
  for (let i = 0; i < 6; i++) await toggle.click();
  await readReports();
  await page.keyboard.press('a');
  expect(await readReports()).toEqual([aDown, keysUp]);
  await toggle.click();
  await page.keyboard.press('a');
  expect(await readReports()).toEqual([]);
});

test('Enter and Space activate the focused button without typing on the host', async ({ page }) => {
  const { toggle, readReports } = await openConsole(page);
  await toggle.focus();
  await page.keyboard.down('Enter');
  await page.keyboard.down('Enter');
  await page.keyboard.up('Enter');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  expect(await readReports()).toEqual([]);
  await page.keyboard.press('Space');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  expect((await readReports()).filter(([type, , , code]) => type === keyboard && code)).toEqual([]);
});

test('locking removes the virtual keyboard and its menu until unlocked', async ({ page }) => {
  const { keys, toggle, readReports } = await openConsole(page);
  await keys.click();
  await page.locator('.ant-popover').getByText('Keyboard', { exact: true }).click();
  const key = page.locator('[data-skbtn="KeyA"]').first();
  await key.click();
  expect(await readReports()).toContainEqual(aDown);
  await toggle.click();
  await expect(key).toHaveCount(0);
  await expect(keys).toHaveCount(0);
  await expect(page.getByText('Shortcuts', { exact: true })).toHaveCount(0);
  await toggle.click();
  await expect(key).toHaveCount(0);
  await expect(keys).toBeVisible();
});

test.describe('narrow touch screen', () => {
  test.use({ hasTouch: true, viewport: { width: 375, height: 667 } });
  test('taps are blocked while watching and work again on unlock', async ({ page }) => {
    const { screen, toggle, readReports } = await openConsole(page);
    await toggle.tap();
    await screen.tap();
    expect(await readReports()).toEqual([]);
    await toggle.tap();
    await screen.tap();
    expect((await readReports()).some(([type, buttons]) => type === mouse && buttons === 1)).toBe(
      true
    );
  });
});

test('Paste is unavailable while locked and sends exactly one request after unlock', async ({
  page
}) => {
  const { keys, toggle, pastes } = await openConsole(page);
  await keys.click();
  const paste = page.getByText('Paste', { exact: true });
  await expect(paste).toBeVisible();
  await toggle.click();
  await expect(paste).toHaveCount(0);
  await page.keyboard.press('Control+v');
  expect(pastes).toEqual([]);
  await toggle.click();
  await keys.click();
  await paste.click();
  await page.locator('textarea:visible').fill('hello');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(pastes).toEqual(['hello']);
});

test('a completed shortcut does not cause another release when locking', async ({ page }) => {
  const { keys, toggle, readReports } = await openConsole(page);
  await keys.click();
  await page.getByText('Shortcuts', { exact: true }).hover();
  await page.locator('[data-slot="kbd-group"]', { hasText: 'Tab' }).click();
  const shortcut = await readReports();
  expect(shortcut.some(([type, mod, , code]) => type === keyboard && mod && code === 43)).toBe(
    true
  );
  expect(shortcut.at(-1)).toEqual(keysUp);
  await toggle.click();
  expect(await readReports()).toEqual([]);
});
