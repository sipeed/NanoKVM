import { http } from '@/lib/http.ts';

export type SyslogConfig = {
  enabled: boolean;
  listen: string;
  sources: string[];
  persist: boolean;
  exposeToMCP: boolean;
};

export type SyslogRecord = {
  received: string;
  source: string;
  message: string;
};

export function getSyslogConfig() {
  return http.get('/api/syslog/config');
}

export function setSyslogConfig(config: SyslogConfig) {
  return http.post('/api/syslog/config', config);
}

export function getSyslogLogs() {
  return http.get('/api/syslog/logs');
}
