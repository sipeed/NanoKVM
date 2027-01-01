import { useEffect, useState } from 'react';
import { Button, Input, Modal, Spin, Tooltip } from 'antd';
import { useSetAtom } from 'jotai';
import { LogsIcon, RefreshCcwIcon, SearchIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { getSyslogLogs, type SyslogRecord } from '@/api/syslog.ts';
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
        <RecentLogs />
      </Modal>
    </>
  );
};

const RecentLogs = () => {
  const { t } = useTranslation();
  const [records, setRecords] = useState<SyslogRecord[]>([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  async function refresh() {
    setLoading(true);
    setFailed(false);
    try {
      const rsp = await getSyslogLogs();
      if (rsp.code !== 0) {
        setFailed(true);
        return;
      }
      setRecords(rsp.data.records ?? []);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  const query = filter.trim().toLowerCase();
  const matches = records.filter(
    (row) => row.source.includes(query) || row.message.toLowerCase().includes(query)
  );

  return (
    <div className="space-y-3 pt-2">
      <div className="flex items-center gap-2">
        <Input
          allowClear
          aria-label={t('syslog.filter')}
          placeholder={t('syslog.filter')}
          prefix={<SearchIcon size={15} className="text-neutral-400" />}
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        />
        <Button
          aria-label={t('syslog.refresh')}
          icon={<RefreshCcwIcon size={16} />}
          loading={loading}
          onClick={refresh}
        >
          <span className="hidden sm:inline">{t('syslog.refresh')}</span>
        </Button>
      </div>
      <div className="text-xs text-neutral-400">{t('syslog.description')}</div>
      <Spin spinning={loading}>
        <div className="max-h-[55vh] min-h-32 overflow-y-auto rounded-lg bg-neutral-950/60 px-3">
          {failed ? (
            <div className="py-8 text-center text-red-400" role="alert">
              {t('syslog.failed')}
            </div>
          ) : matches.length === 0 ? (
            <div className="py-8 text-center text-neutral-400">
              {!loading && t(records.length ? 'syslog.noMatches' : 'syslog.empty')}
            </div>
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
    </div>
  );
};
