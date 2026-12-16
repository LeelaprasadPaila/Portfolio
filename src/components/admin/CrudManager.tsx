'use client';

import { useEffect, useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, Search, X, Upload, CheckCircle2, AlertCircle } from 'lucide-react';

export interface FieldDef {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'checkbox' | 'number' | 'tags' | 'image';
  required?: boolean;
  options?: string[];
  placeholder?: string;
}

interface CrudManagerProps {
  title: string;
  subtitle: string;
  endpoint: string;
  fields: FieldDef[];
  primaryField: string;
  secondaryField?: string;
  hasStatus?: boolean;
  defaultValues?: Record<string, any>;
}

export function CrudManager({
  title,
  subtitle,
  endpoint,
  fields,
  primaryField,
  secondaryField,
  hasStatus = true,
  defaultValues = {},
}: CrudManagerProps) {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [editing, setEditing] = useState<Record<string, any> | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const loadItems = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${endpoint}?all=true&limit=100`);
      const data = await res.json();
      setItems(Array.isArray(data.items) ? data.items : []);
    } catch {
      setToast({ type: 'error', text: 'Failed to load items.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, [endpoint]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (hasStatus && statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        String(item[primaryField] || '').toLowerCase().includes(q) ||
        String((secondaryField && item[secondaryField]) || '').toLowerCase().includes(q)
      );
    });
  }, [items, query, statusFilter, hasStatus, primaryField, secondaryField]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setToast(null);
    try {
      const isUpdate = Boolean(editing._id);
      const url = isUpdate ? `${endpoint}/${editing._id}` : endpoint;
      const res = await fetch(url, {
        method: isUpdate ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');

      setToast({
        type: 'success',
        text: isUpdate ? 'Updated successfully.' : 'Created successfully.',
      });
      setEditing(null);
      await loadItems();
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : 'Save failed',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${endpoint}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      setToast({ type: 'success', text: 'Deleted successfully.' });
      setConfirmDeleteId(null);
      await loadItems();
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : 'Delete failed',
      });
    }
  };

  const handleImageUpload = async (fieldKey: string, file: File) => {
    setUploadingKey(fieldKey);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/media', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      setEditing((prev) => (prev ? { ...prev, [fieldKey]: data.url } : prev));
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : 'Image upload failed',
      });
    } finally {
      setUploadingKey(null);
    }
  };

  const togglePublish = async (item: any) => {
    const nextStatus = item.status === 'published' ? 'draft' : 'published';
    await fetch(`${endpoint}/${item._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus }),
    });
    await loadItems();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">{title}</h2>
          <p className="text-xs text-slate-400">{subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() =>
            setEditing({
              ...(hasStatus ? { status: 'published' } : {}),
              ...defaultValues,
            })
          }
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-300 transition"
        >
          <Plus className="h-4 w-4" />
          <span>Add New</span>
        </button>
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

      {/* Search & Status Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search items..."
            className="w-full rounded-xl border border-white/10 bg-[#101522] py-2 pl-9 pr-3 text-xs text-white focus:border-cyan-400 focus:outline-none"
          />
        </div>

        {hasStatus && (
          <div className="flex gap-1.5">
            {(['all', 'published', 'draft'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${
                  statusFilter === st
                    ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/40'
                    : 'border border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#101522]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-white/10 bg-[#0b101b] font-mono text-[10px] uppercase tracking-wider text-slate-400">
            <tr>
              <th className="px-4 py-3">Item</th>
              {secondaryField && <th className="px-4 py-3">Details</th>}
              {hasStatus && <th className="px-4 py-3">Status</th>}
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {loading ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                  Loading records...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                  No records found.
                </td>
              </tr>
            ) : (
              filtered.map((item) => (
                <tr key={item._id} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3 font-semibold text-white">
                    {String(item[primaryField] || 'Untitled')}
                  </td>
                  {secondaryField && (
                    <td className="px-4 py-3 text-slate-400">
                      {String(item[secondaryField] || '—')}
                    </td>
                  )}
                  {hasStatus && (
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => togglePublish(item)}
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase ${
                          item.status === 'published'
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {item.status || 'published'}
                      </button>
                    </td>
                  )}
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditing(item)}
                        className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-cyan-400 hover:text-cyan-300"
                        aria-label="Edit"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item._id)}
                        className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-rose-400 hover:text-rose-400"
                        aria-label="Delete"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Create / Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#101522] p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-display text-lg font-bold text-white">
                {editing._id ? 'Edit Item' : 'Create New Item'}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              {fields.map((field) => {
                const val = editing[field.key];

                if (field.type === 'checkbox') {
                  return (
                    <label
                      key={field.key}
                      className="flex items-center gap-2 text-xs font-medium text-slate-300"
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(val)}
                        onChange={(e) =>
                          setEditing({ ...editing, [field.key]: e.target.checked })
                        }
                      />
                      <span>{field.label}</span>
                    </label>
                  );
                }

                if (field.type === 'textarea') {
                  return (
                    <div key={field.key}>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        {field.label}
                      </label>
                      <textarea
                        rows={4}
                        required={field.required}
                        value={val || ''}
                        onChange={(e) =>
                          setEditing({ ...editing, [field.key]: e.target.value })
                        }
                        placeholder={field.placeholder}
                        className="w-full rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
                      />
                    </div>
                  );
                }

                if (field.type === 'select') {
                  return (
                    <div key={field.key}>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        {field.label}
                      </label>
                      <select
                        value={val || (field.options?.[0] ?? '')}
                        onChange={(e) =>
                          setEditing({ ...editing, [field.key]: e.target.value })
                        }
                        className="w-full rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white"
                      >
                        {(field.options || []).map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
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
                          setEditing({
                            ...editing,
                            [field.key]: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        placeholder={field.placeholder || 'Python, React, MongoDB'}
                        className="w-full rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white"
                      />
                    </div>
                  );
                }

                if (field.type === 'image') {
                  return (
                    <div key={field.key} className="space-y-2">
                      <label className="block text-xs font-semibold text-slate-300">
                        {field.label}
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={val || ''}
                          onChange={(e) =>
                            setEditing({ ...editing, [field.key]: e.target.value })
                          }
                          placeholder="/images/... or https://..."
                          className="flex-1 rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white"
                        />
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-400/20">
                          <Upload className="h-3.5 w-3.5" />
                          <span>{uploadingKey === field.key ? 'Uploading...' : 'Upload'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleImageUpload(field.key, file);
                            }}
                          />
                        </label>
                      </div>
                      {val && (
                        <img
                          src={val}
                          alt="Preview"
                          className="h-24 w-36 rounded-lg border border-white/10 object-cover"
                        />
                      )}
                    </div>
                  );
                }

                return (
                  <div key={field.key}>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {field.label}
                    </label>
                    <input
                      type={field.type === 'number' ? 'number' : 'text'}
                      required={field.required}
                      value={val ?? ''}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          [field.key]:
                            field.type === 'number' ? Number(e.target.value) : e.target.value,
                        })
                      }
                      placeholder={field.placeholder}
                      className="w-full rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                );
              })}

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-cyan-400 px-5 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-60"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-white/15 bg-[#101522] p-6 space-y-4">
            <h4 className="font-display text-lg font-bold text-white">Delete Item?</h4>
            <p className="text-xs text-slate-400">
              This action permanently removes the document from MongoDB.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs text-slate-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(confirmDeleteId)}
                className="rounded-xl bg-rose-500 px-4 py-2 text-xs font-bold text-white hover:bg-rose-400"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
