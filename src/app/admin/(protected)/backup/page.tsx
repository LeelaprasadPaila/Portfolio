'use client';

import { useEffect, useState } from 'react';
import { HardDrive, Play, CheckCircle2, AlertCircle } from 'lucide-react';

interface BackupItem {
  _id: string;
  provider: string;
  status: string;
  triggerType: string;
  folderName: string;
  recordsCount: number;
  mediaManifestCount: number;
  sizeBytes: number;
  createdAt: string;
  errorMessage?: string;
}

export default function AdminBackupPage() {
  const [items, setItems] = useState<BackupItem[]>([]);
  const [driveReady, setDriveReady] = useState(false);
  const [running, setRunning] = useState(false);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const res = await fetch('/api/admin/backup');
    const data = await res.json();
    setItems(Array.isArray(data.items) ? data.items : []);
    setDriveReady(Boolean(data.googleDriveConfigured));
  };

  useEffect(() => {
    load();
  }, []);

  const triggerBackup = async () => {
    setRunning(true);
    setMsg('');
    try {
      const res = await fetch('/api/admin/backup', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Backup failed');
      setMsg(`Backup completed (${data.item.provider}, ${data.item.recordsCount} records).`);
      await load();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Backup failed');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white flex items-center gap-2">
            <HardDrive className="h-5 w-5 text-cyan-400" />
            <span>Backup Manager</span>
          </h2>
          <p className="text-xs text-slate-400">
            {driveReady
              ? 'Google Drive OAuth connected — backups archive MongoDB collections & Cloudinary media manifests to Drive.'
              : 'Google Drive OAuth env vars not set — backups export JSON archives to server backups/ directory.'}
          </p>
        </div>

        <button
          type="button"
          disabled={running}
          onClick={triggerBackup}
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-60"
        >
          <Play className="h-4 w-4" />
          <span>{running ? 'Running Backup...' : 'Run Manual Backup Now'}</span>
        </button>
      </div>

      {msg && (
        <div className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-xs text-cyan-200">
          {msg}
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#101522]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-white/10 bg-[#0b101b] font-mono text-[10px] uppercase tracking-wider text-slate-400">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Provider</th>
              <th className="px-4 py-3">Records</th>
              <th className="px-4 py-3">Media Refs</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {items.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                  No backup history yet. Click &ldquo;Run Manual Backup Now&rdquo; to create your first snapshot.
                </td>
              </tr>
            ) : (
              items.map((b) => (
                <tr key={b._id}>
                  <td className="px-4 py-3 text-slate-300">
                    {new Date(b.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 font-mono text-cyan-300">{b.provider}</td>
                  <td className="px-4 py-3 text-white">{b.recordsCount}</td>
                  <td className="px-4 py-3 text-slate-300">{b.mediaManifestCount}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                      {b.status === 'completed' ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <AlertCircle className="h-3.5 w-3.5 text-rose-400" />
                      )}
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
