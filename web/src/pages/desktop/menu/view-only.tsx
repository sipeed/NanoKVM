import type { KeyboardEvent } from 'react';
import { Tooltip } from 'antd';
import clsx from 'clsx';
import { useAtom, useSetAtom } from 'jotai';
import { LockIcon, LockOpenIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { client } from '@/lib/websocket.ts';
import { isKeyboardOpenAtom } from '@/jotai/keyboard.ts';
import { viewOnlyAtom } from '@/jotai/settings.ts';
import { ButtonBase } from '@/components/ui/button-base.tsx';

// Let the focused button handle activation before the console captures it.
function handleActivation(event: KeyboardEvent<HTMLButtonElement>) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.stopPropagation();
    if (event.repeat) event.preventDefault();
  }
}

export const ViewOnly = () => {
  const { t } = useTranslation();
  const [viewOnly, setViewOnly] = useAtom(viewOnlyAtom);
  const setKeyboardOpen = useSetAtom(isKeyboardOpenAtom);

  function toggle() {
    if (!viewOnly) {
      client.releaseHeldInput();
      setKeyboardOpen(false);
    }
    setViewOnly(!viewOnly);
  }

  return (
    <Tooltip title={t('desktop.readOnly')} placement="bottom" mouseEnterDelay={0.6}>
      <ButtonBase
        aria-label={t('desktop.readOnly')}
        aria-pressed={viewOnly}
        className={clsx(
          'flex size-[30px] items-center justify-center rounded hover:bg-neutral-700/80',
          viewOnly ? 'text-blue-400' : 'text-neutral-300 hover:text-white'
        )}
        onMouseDown={(event) => event.preventDefault()}
        onKeyDown={handleActivation}
        onKeyUp={handleActivation}
        onClick={toggle}
      >
        {viewOnly ? <LockIcon size={18} /> : <LockOpenIcon size={18} />}
      </ButtonBase>
    </Tooltip>
  );
};
