const channelName = 'nanokvm-terminal-sessions';
const storageKey = 'nanokvm-terminal-session-renamed';

export type TerminalSessionRenamedEvent = {
  id: string;
  name: string;
};

function parseRenameEvent(value: unknown): TerminalSessionRenamedEvent | null {
  if (!value || typeof value !== 'object') return null;

  const event = value as Partial<TerminalSessionRenamedEvent>;
  if (typeof event.id !== 'string' || typeof event.name !== 'string') return null;

  return { id: event.id, name: event.name };
}

export function publishTerminalSessionRenamed(event: TerminalSessionRenamedEvent) {
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      const channel = new BroadcastChannel(channelName);
      channel.postMessage(event);
      channel.close();
    } catch {
      // Fall back to the storage event below.
    }
  }

  try {
    localStorage.setItem(storageKey, JSON.stringify({ ...event, sentAt: Date.now() }));
  } catch {
    // BroadcastChannel remains available when local storage is unavailable.
  }
}

export function subscribeTerminalSessionRenamed(
  listener: (event: TerminalSessionRenamedEvent) => void
) {
  let channel: BroadcastChannel | null = null;
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      channel = new BroadcastChannel(channelName);
    } catch {
      // The storage event below remains available as a fallback.
    }
  }
  const onMessage = (message: MessageEvent<unknown>) => {
    const event = parseRenameEvent(message.data);
    if (event) listener(event);
  };

  const onStorage = (event: StorageEvent) => {
    if (event.key !== storageKey || !event.newValue) return;

    try {
      const rename = parseRenameEvent(JSON.parse(event.newValue));
      if (rename) listener(rename);
    } catch {
      // Ignore malformed storage events.
    }
  };

  channel?.addEventListener('message', onMessage);
  window.addEventListener('storage', onStorage);

  return () => {
    channel?.removeEventListener('message', onMessage);
    channel?.close();
    window.removeEventListener('storage', onStorage);
  };
}
