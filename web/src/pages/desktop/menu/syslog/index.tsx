import { memo, useEffect, useRef, useState } from 'react';
import { Alert, Button, Input, Modal, Segmented, Spin, Tooltip } from 'antd';
import { useSetAtom } from 'jotai';
import { LogsIcon, RefreshCcwIcon, SearchIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { getSyslogLogs, type SyslogPage, type SyslogRecord } from '@/api/syslog.ts';
import { keyboardLockAtom } from '@/jotai/keyboard.ts';
import { submenuOpenCountAtom } from '@/jotai/settings.ts';

export const Syslog = ({ standalone = false }: { standalone?: boolean }) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const setKeyboardLock = useSetAtom(keyboardLockAtom);
  const setSubmenuOpenCount = useSetAtom(submenuOpenCountAtom);

  useEffect(() => {
    if (!open || standalone) return;
    setKeyboardLock({ source: 'syslog-modal', locked: true });
    setSubmenuOpenCount((count) => count + 1);
    return () => {
      setKeyboardLock({ source: 'syslog-modal', locked: false });
      setSubmenuOpenCount((count) => Math.max(0, count - 1));
    };
  }, [open, standalone, setKeyboardLock, setSubmenuOpenCount]);

  return (
    <>
      {standalone ? (
        <Button block icon={<LogsIcon size={16} />} onClick={() => setOpen(true)}>
          {t('syslog.title')}
        </Button>
      ) : (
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
      )}

      <Modal
        open={open}
        title={t('syslog.title')}
        centered
        width={820}
        footer={null}
        destroyOnHidden
        onCancel={() => setOpen(false)}
      >
        {open && <Logs />}
      </Modal>
    </>
  );
};

type View = SyslogPage & { hasMore: boolean; before?: string };

// The receiver writes UTC RFC3339Nano. Date would collapse distinct messages
// received in the same millisecond. Pad the optional fraction for comparison.
function receiptTime(value: string) {
  return value.slice(0, 19) + value.slice(20, -1).padEnd(9, '0');
}

async function earlier(signal: AbortSignal, page: View, contains: string): Promise<View> {
  const added: SyslogRecord[] = [];
  let { nextCursor, incomplete } = page;
  const seen = new Set<string>();
  do {
    // The live buffer and saved batches overlap. Keep the original snapshot
    // even if newer messages have been written since the viewer opened.
    const batch = await getSyslogLogs(signal, {
      cursor: nextCursor,
      contains: contains || undefined,
      limit: Math.min(50, 100 - added.length)
    });
    for (const row of batch.records) {
      if (!page.before || receiptTime(row.received) < page.before) added.push(row);
    }
    incomplete ||= batch.incomplete;
    nextCursor = batch.nextCursor;
    if (nextCursor) {
      if (nextCursor === page.nextCursor || seen.has(nextCursor)) {
        throw new Error('Repeated cursor');
      }
      seen.add(nextCursor);
    }
  } while (nextCursor && added.length < 100);

  return {
    ...page,
    records: page.records.concat(added),
    nextCursor,
    incomplete,
    hasMore: !!nextCursor
  };
}

const Logs = () => {
  const { t } = useTranslation();
  const [mode, setMode] = useState('recent');
  const [filter, setFilter] = useState('');
  const [revision, setRevision] = useState(0);
  const [page, setPage] = useState<View>();
  const [failed, setFailed] = useState(false);
  const [appending, setAppending] = useState(false);
  const request = useRef<AbortController | null>(null);
  const archive = mode === 'archive';
  const contains = archive ? filter.trim() : '';

  useEffect(() => {
    const controller = new AbortController();
    request.current = controller;
    const { signal } = controller;
    setPage(undefined);
    setFailed(false);
    setAppending(false);

    const timer = setTimeout(
      async () => {
        try {
          const data = await getSyslogLogs(
            signal,
            archive ? { contains: contains || undefined } : undefined
          );
          if (signal.aborted) return;
          const oldest = data.records[data.records.length - 1];
          setPage({
            ...data,
            hasMore: !archive || !!data.nextCursor,
            before: !archive && oldest ? receiptTime(oldest.received) : undefined
          });
        } catch {
          if (!signal.aborted) setFailed(true);
        }
      },
      contains ? 300 : 0
    );

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [archive, contains, revision]);

  async function loadEarlier() {
    const signal = request.current?.signal;
    if (!page?.hasMore || !signal || signal.aborted || appending) return;
    setAppending(true);
    setFailed(false);
    try {
      const result = await earlier(signal, page, contains);
      if (!signal.aborted) setPage(result);
    } catch {
      if (!signal.aborted) setFailed(true);
    } finally {
      if (!signal.aborted) setAppending(false);
    }
  }

  const loading = !page && !failed;
  const records = page?.records ?? [];
  const query = filter.trim().toLowerCase();
  const matches = archive
    ? records
    : records.filter(
        (row) => row.source.includes(query) || row.message.toLowerCase().includes(query)
      );
  const placeholder = t(archive ? 'syslog.archiveFilter' : 'syslog.filter');

  let emptyMessage = 'syslog.noMatches';
  if (archive && page?.hasMore) emptyMessage = 'syslog.checkOlder';
  else if (archive && !contains) emptyMessage = 'syslog.noArchive';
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
          }}
        />
        <Button
          aria-label={t('syslog.refresh')}
          icon={<RefreshCcwIcon size={16} />}
          loading={loading}
          onClick={() => setRevision((v) => v + 1)}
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
        onChange={(event) => setFilter(event.target.value)}
      />
      <div className="text-xs text-neutral-400">
        {t(archive ? 'syslog.archiveDescription' : 'syslog.description')}
      </div>
      {page?.incomplete && <Alert type="warning" message={t('syslog.incomplete')} />}
      <Spin spinning={loading}>
        <div className="max-h-[50vh] min-h-32 overflow-y-auto rounded-lg bg-neutral-950/60 px-3">
          {failed && !page ? (
            <div className="py-8 text-center text-red-400" role="alert">
              {t('syslog.failed')}
            </div>
          ) : matches.length === 0 ? (
            <div className="py-8 text-center text-neutral-400">{!loading && t(emptyMessage)}</div>
          ) : (
            <ul className="m-0 list-none divide-y divide-neutral-700/60 p-0 font-mono text-xs">
              {matches.map((row, index) => (
                <LogEntry key={index} {...row} />
              ))}
            </ul>
          )}
        </div>
      </Spin>
      {failed && page && (
        <div className="text-center text-xs text-red-400" role="alert">
          {t('syslog.failed')}
        </div>
      )}
      {page?.hasMore ? (
        <Button
          block
          aria-label={t('syslog.loadEarlier')}
          loading={appending}
          onClick={loadEarlier}
        >
          {t('syslog.loadEarlier')}
        </Button>
      ) : page && page.records.length > 0 ? (
        <div className="h-8 text-center text-xs leading-8 text-neutral-400">{t('syslog.end')}</div>
      ) : null}
    </div>
  );
};

const LogEntry = memo(function LogEntry({ received, source, message }: SyslogRecord) {
  return (
    <li className="space-y-1 py-2">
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
  );
});
