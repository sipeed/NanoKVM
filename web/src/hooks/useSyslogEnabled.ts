import { useEffect } from 'react';
import { useAuth } from '@/contexts/auth.ts';
import { useAtom } from 'jotai';

import { getSyslogStatus } from '@/api/syslog.ts';
import { syslogEnabledAtom } from '@/jotai/settings.ts';

export function useSyslogEnabled() {
  const { hasPermission } = useAuth();
  const canRead = hasPermission('syslog.read');
  const [enabled, setEnabled] = useAtom(syslogEnabledAtom);

  useEffect(() => {
    if (!canRead) return;
    let active = true;
    getSyslogStatus()
      .then((rsp) => rsp.code === 0 && rsp.data.enabled)
      .catch(() => false)
      .then((available) => {
        // Settings may have changed while the initial status request was in flight.
        if (active) setEnabled((saved) => saved ?? available);
      });
    return () => {
      active = false;
      setEnabled(undefined);
    };
  }, [canRead, setEnabled]);

  return canRead && enabled;
}
