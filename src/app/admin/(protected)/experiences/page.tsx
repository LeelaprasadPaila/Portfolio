'use client';

import { useEffect, useState } from 'react';
import { Compass, Save, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_ORDER, EXPERIENCE_REGISTRY, type ExperienceId } from '@/experiences/experienceRegistry';

export default function AdminExperiencesPage() {
  const [defaultExp, setDefaultExp] = useState<ExperienceId>('personal');
  const [available, setAvailable] = useState<string[]>([...EXPERIENCE_ORDER]);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetch('/api/admin/experiences')
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) {
          setDefaultExp(d.settings.defaultExperience || 'personal');
          setAvailable(d.settings.availableExperiences || [...EXPERIENCE_ORDER]);
        }
      });
  }, []);

  const toggleAvailable = (id: string) => {
    setAvailable((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSave = async () => {
    setSaving(true);
    setMsg('');
    try {
      const res = await fetch('/api/admin/experiences', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          defaultExperience: defaultExp,
          availableExperiences: available,
        }),
      });
      if (res.ok) setMsg('Experience configuration saved to MongoDB.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-white flex items-center gap-2">
          <Compass className="h-5 w-5 text-cyan-400" />
          <span>Experience Management</span>
        </h2>
        <p className="text-xs text-slate-400">
          Configure the default experience for new visitors and enable or disable individual experiences.
        </p>
      </div>

      {msg && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
          <CheckCircle2 className="h-4 w-4" />
          <span>{msg}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {EXPERIENCE_ORDER.map((id) => {
          const spec = EXPERIENCE_REGISTRY[id];
          const isDefault = defaultExp === id;
          const isEnabled = available.includes(id);

          return (
            <div
              key={id}
              className={`rounded-2xl border p-5 space-y-4 ${
                isDefault
                  ? 'border-cyan-400 bg-[#101522]'
                  : 'border-white/10 bg-[#101522]/70'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-white">{spec.title}</h3>
                <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isEnabled}
                    onChange={() => toggleAvailable(id)}
                  />
                  <span>Enabled</span>
                </label>
              </div>
              <p className="text-xs font-semibold text-cyan-300">{spec.subtitle}</p>
              <p className="text-xs text-slate-400">{spec.description}</p>
              <button
                type="button"
                onClick={() => setDefaultExp(id)}
                className={`w-full rounded-xl py-2 text-xs font-bold transition ${
                  isDefault
                    ? 'bg-cyan-400 text-slate-950'
                    : 'border border-white/10 text-slate-300 hover:border-cyan-400'
                }`}
              >
                {isDefault ? 'Default for New Visitors' : 'Set as Default Experience'}
              </button>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        disabled={saving}
        onClick={handleSave}
        className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-60"
      >
        <Save className="h-4 w-4" />
        <span>{saving ? 'Saving...' : 'Save Experience Settings'}</span>
      </button>
    </div>
  );
}
