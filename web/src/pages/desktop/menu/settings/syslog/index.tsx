import { useCallback, useEffect, useState } from 'react';
import { Alert, Button, Divider, Input, Spin, Switch } from 'antd';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

import { getSyslogConfig, setSyslogConfig, type SyslogConfig } from '@/api/syslog.ts';
import { syslogEnabledAtom } from '@/jotai/settings.ts';

function localIPv4(ip: string) {
  const parts = ip.split('.');
  if (
    parts.length !== 4 ||
    !parts.every((part) => /^(0|[1-9]\d{0,2})$/.test(part) && Number(part) <= 255)
  ) {
    return false;
  }
  const [a, b] = parts.map(Number);
  return (
    a === 10 ||
    a === 127 ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 169 && b === 254)
  );
}

function validListener(listen: string) {
  const [ip, port, ...rest] = listen.split(':');
  return (
    !rest.length && localIPv4(ip) && /^\d+$/.test(port) && Number(port) > 0 && Number(port) <= 65535
  );
}

type Draft = Omit<SyslogConfig, 'sources'> & { sources: string };

export const SyslogSettings = () => {
  const { t } = useTranslation();
  const setSyslogEnabled = useSetAtom(syslogEnabledAtom);
  const [config, setConfig] = useState<Draft>();
  const [saving, setSaving] = useState(false);
  const [changed, setChanged] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(
    (data: SyslogConfig) => {
      setSyslogEnabled(data.enabled);
      const host = window.location.hostname;
      setConfig({
        ...data,
        listen: data.listen || (localIPv4(host) ? host + ':5514' : ''),
        sources: (data.sources ?? []).join(', ')
      });
      setChanged(false);
    },
    [setSyslogEnabled]
  );

  useEffect(() => {
    getSyslogConfig()
      .then((rsp) => {
        if (rsp.code === 0) load(rsp.data);
        else setError('settings.syslog.loadFailed');
      })
      .catch(() => setError('settings.syslog.loadFailed'));
  }, [load]);

  if (!config) {
    return error ? <Alert type="error" message={t(error)} /> : <Spin />;
  }

  function update(fields: Partial<Draft>) {
    setConfig((current) => current && { ...current, ...fields });
    setChanged(true);
    setError('');
  }

  async function save() {
    if (!config || saving) return;
    const listen = config.listen.trim();
    const sources = [...new Set(config.sources.split(/[,\s]+/).filter(Boolean))];
    if (config.enabled && !validListener(listen)) {
      setError('settings.syslog.invalidListen');
      return;
    }
    if (config.enabled && config.sources !== '' && (!sources.length || !sources.every(localIPv4))) {
      setError('settings.syslog.invalidSources');
      return;
    }
    setSaving(true);
    try {
      const rsp = await setSyslogConfig({ ...config, listen, sources });
      if (rsp.code !== 0) {
        setError('settings.syslog.saveFailed');
        return;
      }
      load(rsp.data);
      setError('');
    } catch {
      setError('settings.syslog.saveFailed');
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <div className="text-base">{t('settings.syslog.title')}</div>
      <Divider className="opacity-50" />
      <div className="space-y-5 pb-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div>{t('settings.syslog.enabled')}</div>
            <div className="mt-1 text-xs text-neutral-400">{t('settings.syslog.security')}</div>
          </div>
          <Switch
            aria-label={t('settings.syslog.enabled')}
            checked={config.enabled}
            disabled={saving}
            onChange={(enabled) => update({ enabled })}
          />
        </div>

        {config.enabled && (
          <>
            <div className="space-y-1.5">
              <label htmlFor="syslog-listen">{t('settings.syslog.listen')}</label>
              <Input
                id="syslog-listen"
                value={config.listen}
                disabled={saving}
                placeholder="10.0.0.10:5514"
                status={error === 'settings.syslog.invalidListen' ? 'error' : undefined}
                onChange={(event) => update({ listen: event.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="syslog-sources">{t('settings.syslog.sources')}</label>
              <Input.TextArea
                id="syslog-sources"
                aria-describedby="syslog-sources-help"
                value={config.sources}
                disabled={saving}
                placeholder={t('settings.syslog.anySource')}
                autoSize={{ minRows: 1, maxRows: 4 }}
                status={error === 'settings.syslog.invalidSources' ? 'error' : undefined}
                onChange={(event) => update({ sources: event.target.value })}
              />
              <div id="syslog-sources-help" className="text-xs text-neutral-400">
                {t('settings.syslog.sourcesDesc')}
              </div>
            </div>

            <div className="divide-y divide-neutral-700/50 rounded-xl bg-neutral-800/50 px-4">
              {(['persist', 'exposeToMCP'] as const).map((key) => (
                <div key={key} className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <div>{t('settings.syslog.' + key)}</div>
                    <div className="mt-1 text-xs text-neutral-400">
                      {t('settings.syslog.' + key + 'Desc')}
                    </div>
                  </div>
                  <Switch
                    aria-label={t('settings.syslog.' + key)}
                    disabled={saving}
                    checked={config[key]}
                    onChange={(value) => update({ [key]: value })}
                  />
                </div>
              ))}
            </div>
          </>
        )}
        <div className="flex items-center justify-end gap-3">
          {error && (
            <div role="alert" className="text-xs text-red-400">
              {t(error)}
            </div>
          )}
          <Button type="primary" disabled={!changed} loading={saving} onClick={save}>
            {t('settings.syslog.save')}
          </Button>
        </div>
      </div>
    </>
  );
};
