import { useEffect, useState } from 'react';
import { Alert, Button, Input, Modal, Segmented, Spin, Tooltip } from 'antd';
import { useSetAtom } from 'jotai';
import { LogsIcon, RefreshCcwIcon, SearchIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { getSyslogLogs, type SyslogPage } from '@/api/syslog.ts';
import { keyboardLockAtom } from '@/jotai/keyboard.ts';
import { submenuOpenCountAtom } from '@/jotai/settings.ts';

export const Syslog = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const setKeyboardLock = useSetAtom(keyboardLockAtom);
  const setSubmenuOpenCount = useSetAtom(submenuOpenCountAtom);

  useEffect(() => {
    if (!open) return;
    setKeyboardLock({ source: 'syslog-modal', locked: true });
    setSubmenuOpenCount((count) => count + 1);
    return () => {
      setKeyboardLock({ source: 'syslog-modal', locked: false });
      setSubmenuOpenCount((count) => Math.max(0, count - 1));
    };
  }, [open, setKeyboardLock, setSubmenuOpenCount]);

  return (
    <>
      <Tooltip title={t('syslog.title')} placement="bottom" mouseEnterDelay={0.6}>
        <button
          type="button"
          aria-label={t('syslog.title')}
          className="nanokvm-button-base flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded text-neutral-300 hover:bg-neutral-700/80 hover:text-white"
          onClick={() => setOpen(true)}
        >
          <LogsIcon size={18} />
        </button>
      </Tooltip>

      <Modal
        open={open}
        title={t('syslog.title')}
        centered
        width={820}
        footer={null}
        destroyOnHidden
        onCancel={() => setOpen(false)}
      >
        <Logs />
      </Modal>
    </>
  );
};

const Logs = () => {
  const { t } = useTranslation();
  const [mode, setMode] = useState('recent');
  const [filter, setFilter] = useState('');
  const [cursors, setCursors] = useState<string[]>([]);
  const [page, setPage] = useState<SyslogPage>();
  const [failed, setFailed] = useState(false);
  const archive = mode === 'archive';
  const contains = archive ? filter.trim() : '';

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const cursor = cursors[cursors.length - 1];
    setPage(undefined);
    setFailed(false);

    // Delay searches while typing so we do not scan the SD card for each key.
    const timer = setTimeout(
      async () => {
        try {
          const params = archive ? { cursor, contains: contains || undefined } : undefined;
          const rsp = await getSyslogLogs(signal, params);
          if (signal.aborted) return;
          if (rsp.code === 0) setPage(rsp.data);
          else setFailed(true);
        } catch {
          if (!signal.aborted) setFailed(true);
        }
      },
      contains && !cursor ? 300 : 0
    );

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [archive, contains, cursors]);

  const loading = !page && !failed;
  const records = page?.records ?? [];
  const query = filter.trim().toLowerCase();
  const matches = archive
    ? records
    : records.filter(
        (row) => row.source.includes(query) || row.message.toLowerCase().includes(query)
      );
  const next = page?.nextCursor;
  const placeholder = t(archive ? 'syslog.archiveFilter' : 'syslog.filter');

  let emptyMessage = 'syslog.noMatches';
  if (archive && next) emptyMessage = 'syslog.checkOlder';
  else if (archive && !contains && !cursors.length) emptyMessage = 'syslog.noArchive';
  else if (!archive && !records.length) emptyMessage = 'syslog.empty';

  return (
    <div className="space-y-3 pt-2">
      <div className="flex items-center justify-between gap-2">
        <Segmented
          options={[
            { value: 'recent', label: t('syslog.recent') },
            { value: 'archive', label: t('syslog.archive') }
          ]}
          value={mode}
          onChange={(value) => {
            setMode(value);
            setFilter('');
            setCursors([]);
          }}
        />
        <Button
          aria-label={t('syslog.refresh')}
          icon={<RefreshCcwIcon size={16} />}
          loading={loading}
          onClick={() => setCursors([])}
        >
          <span className="hidden sm:inline">{t('syslog.refresh')}</span>
        </Button>
      </div>
      <Input
        allowClear
        aria-label={placeholder}
        placeholder={placeholder}
        prefix={<SearchIcon size={15} className="text-neutral-400" />}
        maxLength={archive ? 80 : undefined}
        value={filter}
        onChange={(event) => {
          setFilter(event.target.value);
          if (archive) setCursors([]);
        }}
      />
      <div className="text-xs text-neutral-400">
        {t(archive ? 'syslog.archiveDescription' : 'syslog.description')}
      </div>
      {page?.incomplete && <Alert type="warning" message={t('syslog.incomplete')} />}
      <Spin spinning={loading}>
        <div className="max-h-[50vh] min-h-32 overflow-y-auto rounded-lg bg-neutral-950/60 px-3">
          {failed ? (
            <div className="py-8 text-center text-red-400" role="alert">
              {t('syslog.failed')}
            </div>
          ) : matches.length === 0 ? (
            <div className="py-8 text-center text-neutral-400">{!loading && t(emptyMessage)}</div>
          ) : (
            <ul className="m-0 list-none divide-y divide-neutral-700/60 p-0 font-mono text-xs">
              {matches.map(({ received, source, message }, index) => (
                <li key={index} className="space-y-1 py-2">
                  <div className="flex flex-wrap gap-x-3">
                    <time dateTime={received} className="text-neutral-400">
                      {new Date(received).toLocaleString()}
                    </time>
                    <span className="text-blue-400">{source}</span>
                  </div>
                  <div className="select-text whitespace-pre-wrap text-neutral-200 [overflow-wrap:anywhere]">
                    {message}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Spin>
      {archive && (cursors.length > 0 || next) && (
        <div className="flex justify-between gap-2">
          <Button disabled={!cursors.length} onClick={() => setCursors(cursors.slice(0, -1))}>
            {t('syslog.newer')}
          </Button>
          <Button disabled={!next} onClick={() => next && setCursors([...cursors, next])}>
            {t('syslog.older')}
          </Button>
        </div>
      )}
    </div>
  );
};
