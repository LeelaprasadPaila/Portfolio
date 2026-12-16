'use client';

import { useEffect, useState } from 'react';
import { Activity, Database, Cloud, HardDrive, RefreshCw } from 'lucide-react';

interface HealthPayload {
  database: { status: string; latencyMs: number | null };
  cloudinary: { configured: boolean };
  googleDrive: { configured: boolean };
  lastBackup: {
    provider: string;
    status: string;
    recordsCount: number;
    createdAt: string;
  } | null;
}

export default function AdminHealthPage() {
  const [health, setHealth] = useState<HealthPayload | null>(null);
  const [loading, setLoading] = useState(true);

  const check = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/health');
      const data = await res.json();
      setHealth(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    check();
  }, []);

  const dbStatus = health?.database.status || 'unavailable';

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white flex items-center gap-2">
            <Activity className="h-5 w-5 text-cyan-400" />
            <span>Database &amp; Service Health</span>
          </h2>
          <p className="text-xs text-slate-400">
            Admin-only status monitor. Connection strings and credentials are never exposed.
          </p>
        </div>

        <button
          type="button"
          onClick={check}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#101522] px-4 py-2 text-xs font-semibold text-white hover:border-cyan-400"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Run Health Check</span>
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#101522] p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">MongoDB Atlas</span>
            <Database className="h-4 w-4 text-cyan-400" />
          </div>
          <p
            className={`font-display text-xl font-bold capitalize ${
              dbStatus === 'connected' ? 'text-emerald-400' : 'text-amber-400'
            }`}
          >
            {dbStatus}
          </p>
          <p className="font-mono text-[11px] text-slate-400">
            Latency: {health?.database.latencyMs !== null && health?.database.latencyMs !== undefined ? `${health.database.latencyMs} ms` : '—'}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#101522] p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Cloudinary Storage</span>
            <Cloud className="h-4 w-4 text-cyan-400" />
          </div>
          <p className="font-display text-xl font-bold text-white">
            {health?.cloudinary.configured ? 'Configured' : 'Local Fallback'}
          </p>
          <p className="font-mono text-[11px] text-slate-400">
            {health?.cloudinary.configured ? 'Signed uploads active' : 'Using /public/uploads'}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#101522] p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Google Drive Backup</span>
            <HardDrive className="h-4 w-4 text-cyan-400" />
          </div>
          <p className="font-display text-xl font-bold text-white">
            {health?.googleDrive.configured ? 'Connected' : 'Local Export Mode'}
          </p>
          <p className="font-mono text-[11px] text-slate-400">
            {health?.lastBackup
              ? `Last: ${new Date(health.lastBackup.createdAt).toLocaleString()}`
              : 'No backups run yet'}
          </p>
        </div>
      </div>
    </div>
  );
}
