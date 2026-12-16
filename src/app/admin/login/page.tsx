'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Shield, ArrowLeft, AlertCircle, Lock } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }
      router.push('/admin');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050810] px-4 text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(34,211,238,0.12),transparent_50%),radial-gradient(ellipse_at_80%_80%,rgba(99,102,241,0.1),transparent_50%)]"
      />

      <div className="relative z-10 w-full max-w-md space-y-6 rounded-3xl border border-white/10 bg-[#0A0F1C]/90 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent"
        />

        <div className="space-y-2.5 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 text-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.2)]">
            <Shield className="h-6 w-6" />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-cyan-400">
            Super-Admin Access
          </p>
          <h1 className="font-display text-2xl font-bold text-white">Identity CMS Console</h1>
          <p className="text-xs text-slate-400">
            Sign in to manage all four universes, Cloudinary media, and database settings.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@gmail.com"
              className="w-full rounded-xl border border-white/10 bg-[#050810] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400/70 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-[#050810] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400/70 focus:outline-none"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 py-2.5 text-sm font-bold text-slate-950 shadow-[0_8px_24px_rgba(34,211,238,0.25)] hover:brightness-110 transition disabled:opacity-60"
          >
            <Lock className="h-4 w-4" />
            <span>{loading ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
          </button>
        </form>

        <div className="border-t border-white/10 pt-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-300 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Central Gateway</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
