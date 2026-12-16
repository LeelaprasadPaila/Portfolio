'use client';

import { useEffect, useState } from 'react';
import { Layers, Plus, ArrowUp, ArrowDown, Save } from 'lucide-react';

interface SectionRow {
  _id: string;
  experienceId: string;
  sectionKey: string;
  heading: string;
  subheading?: string;
  enabled: boolean;
  order: number;
}

export default function AdminHomepageBuilderPage() {
  const [exp, setExp] = useState('personal');
  const [sections, setSections] = useState<SectionRow[]>([]);
  const [newHeading, setNewHeading] = useState('');
  const [newKey, setNewKey] = useState('');
  const [msg, setMsg] = useState('');

  const load = async (experienceId: string) => {
    const res = await fetch(`/api/admin/homepage?experienceId=${experienceId}`);
    const data = await res.json();
    setSections(Array.isArray(data.items) ? data.items : []);
  };

  useEffect(() => {
    load(exp);
  }, [exp]);

  const handleToggle = async (row: SectionRow) => {
    await fetch('/api/admin/homepage', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ _id: row._id, enabled: !row.enabled }),
    });
    await load(exp);
  };

  const handleMove = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= sections.length) return;
    const current = sections[index];
    const swap = sections[target];
    await Promise.all([
      fetch('/api/admin/homepage', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ _id: current._id, order: swap.order }),
      }),
      fetch('/api/admin/homepage', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ _id: swap._id, order: current.order }),
      }),
    ]);
    await load(exp);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHeading || !newKey) return;
    await fetch('/api/admin/homepage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        experienceId: exp,
        sectionKey: newKey,
        heading: newHeading,
        order: sections.length + 1,
        enabled: true,
      }),
    });
    setNewHeading('');
    setNewKey('');
    setMsg('Section added.');
    await load(exp);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white flex items-center gap-2">
            <Layers className="h-5 w-5 text-cyan-400" />
            <span>Homepage Builder</span>
          </h2>
          <p className="text-xs text-slate-400">
            Enable, disable, and reorder homepage sections independently per experience.
          </p>
        </div>

        <select
          value={exp}
          onChange={(e) => setExp(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#101522] px-3.5 py-2 text-xs font-semibold text-white"
        >
          <option value="central">Central Hub (/)</option>
          <option value="personal">Personal Experience</option>
          <option value="professional">Professional Experience</option>
          <option value="business">Business Experience</option>
          <option value="travel">Travel Experience</option>
        </select>
      </div>

      {msg && (
        <div className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs text-cyan-200">
          {msg}
        </div>
      )}

      <div className="space-y-3">
        {sections.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#101522] p-8 text-center text-xs text-slate-400">
            No custom sections configured for this experience yet. Add one below.
          </div>
        ) : (
          sections.map((row, idx) => (
            <div
              key={row._id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#101522] px-5 py-3.5"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                  {row.sectionKey} · Order {row.order}
                </span>
                <p className="font-display text-sm font-bold text-white">{row.heading}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleMove(idx, -1)}
                  className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:text-white"
                  aria-label="Move up"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(idx, 1)}
                  className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:text-white"
                  aria-label="Move down"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleToggle(row)}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                    row.enabled
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      : 'bg-slate-800 text-slate-400 border border-white/10'
                  }`}
                >
                  {row.enabled ? 'Enabled' : 'Disabled'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-white/10 bg-[#101522] p-5 flex flex-wrap gap-3 items-end"
      >
        <div className="flex-1 min-w-[180px]">
          <label className="block text-xs font-semibold text-slate-300 mb-1">Section Key</label>
          <input
            value={newKey}
            onChange={(e) => setNewKey(e.target.value)}
            placeholder="featured-projects"
            className="w-full rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white"
          />
        </div>
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-semibold text-slate-300 mb-1">Heading</label>
          <input
            value={newHeading}
            onChange={(e) => setNewHeading(e.target.value)}
            placeholder="Featured Projects"
            className="w-full rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950"
        >
          <Plus className="h-4 w-4" />
          <span>Add Section</span>
        </button>
      </form>
    </div>
  );
}
