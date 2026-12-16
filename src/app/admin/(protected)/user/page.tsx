'use client';

import { useEffect, useState } from 'react';
import { Save, Shield } from 'lucide-react';

export default function AdminUserPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((d) => {
        if (d.user) {
          setName(d.user.name || '');
          setEmail(d.user.email || '');
        }
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    const res = await fetch('/api/auth/me', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, newPassword: newPassword || undefined }),
    });
    const data = await res.json();
    setMsg(res.ok ? 'Account updated.' : data.error || 'Update failed');
    setNewPassword('');
  };

  return (
    <div className="max-w-lg space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-white flex items-center gap-2">
          <Shield className="h-5 w-5 text-cyan-400" />
          <span>Admin Account Settings</span>
        </h2>
        <p className="text-xs text-slate-400">Update your display name or rotate your password.</p>
      </div>

      {msg && (
        <div className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-xs text-cyan-200">
          {msg}
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-white/10 bg-[#101522] p-6 space-y-4"
      >
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Email</label>
          <input
            type="email"
            disabled
            value={email}
            className="w-full rounded-xl border border-white/10 bg-[#07090F]/60 px-3 py-2 text-xs text-slate-400"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Display Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            New Password (leave blank to keep current)
          </label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Minimum 6 characters"
            className="w-full rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-300"
        >
          <Save className="h-4 w-4" />
          <span>Save Account</span>
        </button>
      </form>
    </div>
  );
}
