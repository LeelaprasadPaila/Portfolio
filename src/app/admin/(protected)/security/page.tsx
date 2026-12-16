'use client';

import { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';

interface LogItem {
  _id: string;
  actorEmail: string;
  action: string;
  resource: string;
  details?: string;
  ipAddress?: string;
  severity: string;
  createdAt: string;
}

export default function AdminSecurityLogsPage() {
  const [logs, setLogs] = useState<LogItem[]>([]);

  useEffect(() => {
    fetch('/api/admin/audit-logs')
      .then((r) => r.json())
      .then((d) => setLogs(Array.isArray(d.items) ? d.items : []));
  }, []);

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-white flex items-center gap-2">
          <Lock className="h-5 w-5 text-cyan-400" />
          <span>Security &amp; Audit Logs</span>
        </h2>
        <p className="text-xs text-slate-400">
          Server-recorded authentication events, media uploads, backups, and configuration updates.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#101522]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-white/10 bg-[#0b101b] font-mono text-[10px] uppercase tracking-wider text-slate-400">
            <tr>
              <th className="px-4 py-3">Timestamp</th>
              <th className="px-4 py-3">Actor</th>
              <th className="px-4 py-3">Action</th>
              <th className="px-4 py-3">Resource</th>
              <th className="px-4 py-3">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {logs.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                  No audit events recorded yet.
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log._id}>
                  <td className="px-4 py-3 text-slate-400">
                    {new Date(log.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-white">{log.actorEmail}</td>
                  <td className="px-4 py-3 font-mono text-cyan-300">{log.action}</td>
                  <td className="px-4 py-3 text-slate-300">{log.resource}</td>
                  <td className="px-4 py-3 text-slate-400">{log.details || '—'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
