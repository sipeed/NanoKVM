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

export function getSyslogStatus() {
  return http.get('/api/syslog/status');
}

export function getSyslogConfig() {
  return http.get('/api/syslog/config');
}

export function setSyslogConfig(config: SyslogConfig) {
  return http.post('/api/syslog/config', config);
}

export type SyslogPage = {
  records: SyslogRecord[];
  nextCursor?: string;
  incomplete?: boolean;
};

export async function getSyslogLogs(
  signal: AbortSignal,
  archive?: { cursor?: string; contains?: string; limit?: number }
): Promise<SyslogPage> {
  const rsp = await http.request({
    method: 'get',
    url: '/api/syslog/logs',
    params: archive && { archive: true, limit: 50, ...archive },
    signal
  });
  if (rsp.code !== 0) throw new Error(rsp.msg);
  return rsp.data;
}
