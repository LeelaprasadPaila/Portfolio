'use client';

import { useEffect, useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, Search, X, Upload, CheckCircle2, AlertCircle, RotateCcw, ArrowUp, ArrowDown, FolderOpen } from 'lucide-react';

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
  const [toast, setToast] = useState<{
    type: 'success' | 'error';
    text: string;
    retryAction?: () => void;
  } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [mediaPickerKey, setMediaPickerKey] = useState<string | null>(null);
  const [mediaAssets, setMediaAssets] = useState<Array<{ _id: string; filename: string; url: string; category?: string }>>([]);
  const [mediaQuery, setMediaQuery] = useState('');
  const [reordering, setReordering] = useState(false);

  const loadItems = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${endpoint}?all=true&limit=100`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load items');
      setItems(Array.isArray(data.items) ? data.items : []);
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to load items.',
        retryAction: loadItems,
      });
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
        retryAction: () => handleSave({ preventDefault: () => {} } as React.FormEvent),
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
        retryAction: () => handleDelete(id),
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
      setToast({ type: 'success', text: `Uploaded "${file.name}" to Cloudinary.` });
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : `Image upload failed (${file.name})`,
        retryAction: () => handleImageUpload(fieldKey, file),
      });
    } finally {
      setUploadingKey(null);
    }
  };

  const openMediaPicker = async (fieldKey: string) => {
    setMediaPickerKey(fieldKey);
    try {
      const res = await fetch('/api/media');
      const data = await res.json();
      setMediaAssets(Array.isArray(data.items) ? data.items : []);
    } catch {
      setMediaAssets([]);
    }
  };

  const handleMoveOrder = async (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= filtered.length || reordering) return;
    const current = filtered[index];
    const neighbor = filtered[targetIdx];
    const currentOrder = typeof current.sortOrder === 'number' ? current.sortOrder : index + 1;
    const neighborOrder = typeof neighbor.sortOrder === 'number' ? neighbor.sortOrder : targetIdx + 1;

    const nextCurrentOrder = currentOrder === neighborOrder ? targetIdx + 1 : neighborOrder;
    const nextNeighborOrder = currentOrder === neighborOrder ? index + 1 : currentOrder;

    setReordering(true);
    try {
      const [r1, r2] = await Promise.all([
        fetch(`${endpoint}/${current._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sortOrder: nextCurrentOrder }),
        }),
        fetch(`${endpoint}/${neighbor._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sortOrder: nextNeighborOrder }),
        }),
      ]);
      if (!r1.ok || !r2.ok) throw new Error('Reorder failed');
      setToast({
        type: 'success',
        text: `Moved "${current[primaryField] || 'Item'}" ${direction === -1 ? 'up' : 'down'}.`,
      });
      await loadItems();
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : 'Reorder failed',
        retryAction: () => handleMoveOrder(index, direction),
      });
    } finally {
      setReordering(false);
    }
  };

  const togglePublish = async (item: any) => {
    const nextStatus = item.status === 'published' ? 'draft' : 'published';
    try {
      const res = await fetch(`${endpoint}/${item._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Status update failed');
      setToast({
        type: 'success',
        text: `"${item[primaryField] || 'Item'}" marked as ${nextStatus}.`,
      });
      await loadItems();
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to update status',
        retryAction: () => togglePublish(item),
      });
    }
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
          className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
            toast.type === 'success'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
              : 'border-rose-500/40 bg-rose-500/10 text-rose-300'
          }`}
        >
          <div className="flex items-center gap-2">
            {toast.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{toast.text}</span>
          </div>
          <div className="flex items-center gap-2">
            {toast.retryAction && (
              <button
                type="button"
                onClick={toast.retryAction}
                className="inline-flex items-center gap-1 rounded-lg border border-current/30 bg-white/10 px-2.5 py-1 text-[11px] font-semibold hover:bg-white/20"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Retry</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setToast(null)}
              className="rounded p-0.5 opacity-70 hover:opacity-100"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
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
              <th className="w-20 px-3 py-3">Order</th>
              <th className="px-4 py-3">Item</th>
              {secondaryField && <th className="px-4 py-3">Details</th>}
              {hasStatus && <th className="px-4 py-3">Status</th>}
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                  Loading records...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                  No records found.
                </td>
              </tr>
            ) : (
              filtered.map((item, idx) => (
                <tr key={item._id} className="hover:bg-white/[0.02]">
                  <td className="px-3 py-3">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0 || reordering}
                        onClick={() => handleMoveOrder(idx, -1)}
                        className="rounded border border-white/10 p-1 text-slate-400 hover:border-cyan-400 hover:text-cyan-300 disabled:opacity-30"
                        aria-label="Move up"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === filtered.length - 1 || reordering}
                        onClick={() => handleMoveOrder(idx, 1)}
                        className="rounded border border-white/10 p-1 text-slate-400 hover:border-cyan-400 hover:text-cyan-300 disabled:opacity-30"
                        aria-label="Move down"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </button>
                    </div>
                  </td>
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
                        <button
                          type="button"
                          onClick={() => openMediaPicker(field.key)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
                        >
                          <FolderOpen className="h-3.5 w-3.5 text-cyan-300" />
                          <span>Pick Cloudinary</span>
                        </button>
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

      {/* Cloudinary Media Picker Modal */}
      {mediaPickerKey && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setMediaPickerKey(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] w-full max-w-3xl flex-col rounded-2xl border border-white/15 bg-[#0B101D] p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-display text-base font-bold text-white">
                Pick Image from Cloudinary Media Library
              </h4>
              <button
                type="button"
                onClick={() => setMediaPickerKey(null)}
                className="rounded-lg p-1 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              type="text"
              value={mediaQuery}
              onChange={(e) => setMediaQuery(e.target.value)}
              placeholder="Search filename or section..."
              className="w-full rounded-xl border border-white/10 bg-[#050810] px-3 py-2 text-xs text-white"
            />
            <div className="grid flex-1 gap-3 overflow-y-auto sm:grid-cols-3 md:grid-cols-4">
              {mediaAssets
                .filter(
                  (m) =>
                    !mediaQuery.trim() ||
                    m.filename.toLowerCase().includes(mediaQuery.toLowerCase()) ||
                    (m.category || '').toLowerCase().includes(mediaQuery.toLowerCase())
                )
                .map((m) => (
                  <button
                    key={m._id}
                    type="button"
                    onClick={() => {
                      setEditing((prev) =>
                        prev ? { ...prev, [mediaPickerKey]: m.url } : prev
                      );
                      setMediaPickerKey(null);
                    }}
                    className="group overflow-hidden rounded-xl border border-white/10 bg-[#050810] text-left hover:border-cyan-400"
                  >
                    <img src={m.url} alt={m.filename} className="h-24 w-full object-cover" />
                    <p className="truncate p-2 text-[11px] font-medium text-slate-200 group-hover:text-cyan-300">
                      {m.filename}
                    </p>
                  </button>
                ))}
            </div>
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
