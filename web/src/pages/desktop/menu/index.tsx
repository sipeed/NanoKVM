import { useEffect, useRef } from 'react';
import { useAuth } from '@/contexts/auth.ts';
import { Divider } from 'antd';
import clsx from 'clsx';
import { useAtom, useAtomValue } from 'jotai';
import { GripVerticalIcon } from 'lucide-react';
import Draggable, { DraggableData, DraggableEvent } from 'react-draggable';

import { getSyslogConfig } from '@/api/syslog.ts';
import {
  keyboardLedStatusVisibleAtom,
  menuCloseSignalAtom,
  menuDisabledItemsAtom,
  syslogEnabledAtom
} from '@/jotai/settings.ts';
import { useMenuBounds } from '@/hooks/useMenuBounds.ts';
import { useMenuVisibility } from '@/hooks/useMenuVisibility.ts';

import { KeyboardLedStatus } from '../keyboard-led-status';
import { Fullscreen } from './fullscreen';
import { Keyboard } from './keyboard';
import { Mouse } from './mouse';
import { Collapse, Expand } from './operations';
import { Picoclaw } from './picoclaw';
import { Power } from './power';
import { Screen } from './screen';
import { Script } from './script';
import { Settings } from './settings';
import { Storage } from './storage';
import { Syslog } from './syslog';
import { Terminal } from './terminal';
import { Wol } from './wol';

export const Menu = () => {
  const nodeRef = useRef<HTMLDivElement | null>(null);
  const { account, hasPermission } = useAuth();
  // Every media grant implies reading the library, so this alone decides whether
  // the storage menu has anything to show.
  const canLibrary = hasPermission('library.read');
  const canControl = hasPermission('console.control');
  const canTerminal = hasPermission('terminal');
  const canAi = hasPermission('ai');
  const canPower = hasPermission('power');

  const isAdmin = account.role === 'admin';
  const [syslogEnabled, setSyslogEnabled] = useAtom(syslogEnabledAtom);
  useEffect(() => {
    if (!isAdmin) return;
    let active = true;
    getSyslogConfig()
      .then((rsp) => {
        // A change saved in Settings takes precedence over a slow initial request.
        if (active && rsp.code === 0) setSyslogEnabled((saved) => saved ?? rsp.data.enabled);
      })
      .catch(() => {});
    return () => {
      active = false;
      setSyslogEnabled(undefined);
    };
  }, [isAdmin, setSyslogEnabled]);

  const menuDisabledItems = useAtomValue(menuDisabledItemsAtom);
  const menuCloseSignal = useAtomValue(menuCloseSignalAtom);
  const isKeyboardLedStatusVisible = useAtomValue(keyboardLedStatusVisibleAtom);

  const {
    isInitialized,
    isMenuExpanded,
    isMenuHidden,
    handleHovered,
    handleMoved,
    setIsMenuExpanded
  } = useMenuVisibility();

  const menuBounds = useMenuBounds(nodeRef, isMenuExpanded);

  useEffect(() => {
    if (menuCloseSignal > 0) {
      setIsMenuExpanded(false);
    }
  }, [menuCloseSignal, setIsMenuExpanded]);

  function onDragStop(_e: DraggableEvent, data: DraggableData) {
    if (data.x === 0 && data.y === 0) return;
    handleMoved();
  }

  function isEnabled(item: string) {
    return !menuDisabledItems.includes(item);
  }

  const showSyslog = isAdmin && syslogEnabled && isEnabled('syslog');

  return (
    <Draggable
      nodeRef={nodeRef}
      bounds={menuBounds}
      handle="strong"
      positionOffset={{ x: '-50%', y: '0%' }}
      onStop={onDragStop}
    >
      <div
        ref={nodeRef}
        className={clsx(
          'fixed left-1/2 top-[10px] z-[1000] -translate-x-1/2 transition-opacity duration-300',
          isInitialized ? 'opacity-100' : 'opacity-0'
        )}
        onMouseEnter={() => handleHovered(true)}
        onMouseLeave={() => handleHovered(false)}
        onBlur={() => handleHovered(false)}
      >
        {/* Trigger area for auto-show when hidden */}
        {isMenuExpanded && (
          <div className="absolute -top-[10px] left-0 right-0 h-[46px] w-full bg-transparent" />
        )}

        {/* Menubar */}
        <div className="sticky top-[10px] flex w-full justify-center">
          <div
            className={clsx(
              'relative h-[36px] items-center rounded bg-neutral-800/80 pl-1 pr-2 transition-all duration-300',
              showSyslog && 'max-sm:max-w-[calc(100vw-8px)] max-sm:[&>.ant-divider]:mx-0.5',
              isMenuExpanded ? 'flex' : 'hidden',
              isMenuHidden ? '-translate-y-[110%] opacity-80' : 'translate-y-0 opacity-100'
            )}
          >
            {isMenuExpanded && isKeyboardLedStatusVisible && (
              <div
                className={clsx(
                  'absolute inset-y-0 right-full mr-1 transition-all duration-300',
                  isMenuHidden ? 'pointer-events-none opacity-0' : 'opacity-100'
                )}
              >
                <KeyboardLedStatus />
              </div>
            )}
            <strong>
              <div className="flex h-[30px] cursor-move select-none items-center justify-center pl-1 text-neutral-500">
                <GripVerticalIcon size={18} />
              </div>
            </strong>
            <Divider type="vertical" />

            <Screen />
            {canControl && <Keyboard />}
            <Mouse />
            <Divider type="vertical" />

            {canLibrary && isEnabled('storage') && <Storage />}
            {canTerminal && isEnabled('terminal') && <Terminal />}
            {canTerminal && isEnabled('script') && <Script />}
            {showSyslog && <Syslog />}
            {canPower && isEnabled('wol') && <Wol />}

            {(showSyslog ||
              (canPower && isEnabled('wol')) ||
              (canLibrary && isEnabled('storage')) ||
              (canTerminal && ['script', 'terminal'].some(isEnabled))) && (
              <Divider type="vertical" />
            )}

            {canAi && isEnabled('picoclaw') && (
              <>
                <Picoclaw />
                <Divider type="vertical" />
              </>
            )}

            {canPower && isEnabled('power') && (
              <>
                <Power />
                <Divider type="vertical" />
              </>
            )}

            <Settings />
            {isEnabled('fullscreen') && <Fullscreen />}
            {isEnabled('collapse') && <Collapse toggleMenu={setIsMenuExpanded} />}
          </div>
        </div>

        {/* Menubar expand button */}
        {!isMenuExpanded && <Expand toggleMenu={setIsMenuExpanded} />}
      </div>
    </Draggable>
  );
};
