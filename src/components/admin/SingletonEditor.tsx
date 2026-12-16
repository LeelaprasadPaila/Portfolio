'use client';

import { useEffect, useState } from 'react';
import { Save, CheckCircle2, AlertCircle, Upload } from 'lucide-react';
import type { FieldDef } from './CrudManager';

interface SingletonEditorProps {
  title: string;
  subtitle: string;
  endpoint: string;
  responseKey: string;
  fields: FieldDef[];
}

export function SingletonEditor({
  title,
  subtitle,
  endpoint,
  responseKey,
  fields,
}: SingletonEditorProps) {
  const [data, setData] = useState<Record<string, any> | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    fetch(endpoint)
      .then((r) => r.json())
      .then((res) => setData(res[responseKey] || {}))
      .catch(() => setData({}));
  }, [endpoint, responseKey]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data) return;
    setSaving(true);
    setToast(null);
    try {
      const res = await fetch(endpoint, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to save');
      setData(json[responseKey] || data);
      setToast({ type: 'success', text: 'Saved to MongoDB & revalidated public site.' });
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : 'Save failed',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleUpload = async (fieldKey: string, file: File) => {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/media', { method: 'POST', body: fd });
    const json = await res.json();
    if (res.ok && json.url) {
      setData((prev) => ({ ...(prev || {}), [fieldKey]: json.url }));
    }
  };

  if (!data) {
    return <div className="text-sm text-slate-400">Loading configuration...</div>;
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-white">{title}</h2>
        <p className="text-xs text-slate-400">{subtitle}</p>
      </div>

      {toast && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs ${
            toast.type === 'success'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
              : 'border-rose-500/40 bg-rose-500/10 text-rose-300'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : (
            <AlertCircle className="h-4 w-4" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-white/10 bg-[#101522] p-6 space-y-4"
      >
        {fields.map((field) => {
          const val = data[field.key];
          if (field.type === 'textarea') {
            return (
              <div key={field.key}>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {field.label}
                </label>
                <textarea
                  rows={4}
                  value={val || ''}
                  onChange={(e) => setData({ ...data, [field.key]: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white"
                />
              </div>
            );
          }
          if (field.type === 'tags') {
            const strVal = Array.isArray(val) ? val.join(', ') : val || '';
            return (
              <div key={field.key}>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {field.label} (comma-separated)
                </label>
                <input
                  type="text"
                  value={strVal}
                  onChange={(e) =>
                    setData({
                      ...data,
                      [field.key]: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white"
                />
              </div>
            );
          }
          if (field.type === 'image') {
            return (
              <div key={field.key} className="space-y-2">
                <label className="block text-xs font-semibold text-slate-300">{field.label}</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={val || ''}
                    onChange={(e) => setData({ ...data, [field.key]: e.target.value })}
                    className="flex-1 rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-xs font-semibold text-cyan-300">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleUpload(field.key, f);
                      }}
                    />
                  </label>
                </div>
              </div>
            );
          }
          return (
            <div key={field.key}>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {field.label}
              </label>
              <input
                type="text"
                value={val || ''}
                onChange={(e) => setData({ ...data, [field.key]: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white"
              />
            </div>
          );
        })}

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? 'Saving...' : 'Save Changes'}</span>
        </button>
      </form>
    </div>
  );
}
