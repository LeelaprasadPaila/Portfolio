'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Upload,
  Trash2,
  Copy,
  Check,
  Cloud,
  RefreshCw,
  FolderSync,
  Search,
  Pencil,
  LayoutGrid,
  List,
  CheckSquare,
  Square,
  X,
  FolderInput,
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';

interface MediaItem {
  _id: string;
  filename: string;
  url: string;
  provider: string;
  category?: string;
  altText?: string;
  tags?: string[];
  publicId?: string;
  width?: number;
  height?: number;
  sizeBytes?: number;
  createdAt: string;
}

const SECTIONS = [
  'General',
  'Profile',
  'Projects',
  'Certificates',
  'Travel',
  'Adventures',
  'Gallery',
  'Blog',
  'Site Assets',
  'Cloudinary Import',
];

const CATEGORIES = ['All', ...SECTIONS];

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [uploadProgress, setUploadProgress] = useState<{ current: number; total: number } | null>(
    null
  );
  const [syncing, setSyncing] = useState<'import' | 'sync-local' | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [category, setCategory] = useState('All');
  const [uploadCategory, setUploadCategory] = useState('General');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkMoveSection, setBulkMoveSection] = useState('Gallery');
  const [bulkWorking, setBulkWorking] = useState(false);

  const [editingItem, setEditingItem] = useState<{
    _id: string;
    filename: string;
    category: string;
    altText: string;
    tagsText: string;
    url: string;
  } | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [assigningTarget, setAssigningTarget] = useState<string | null>(null);

  const [cloudStatus, setCloudStatus] = useState<{
    configured: boolean;
    cloudName: string;
    remoteCount: number;
  }>({ configured: false, cloudName: '', remoteCount: 0 });
  const [notice, setNotice] = useState<{
    type: 'success' | 'warning' | 'error';
    text: string;
    retryAction?: () => void;
  } | null>(null);
  const [failedUploads, setFailedUploads] = useState<
    Array<{ file: File; name: string; reason: string; category: string }>
  >([]);

  const load = useCallback(async () => {
    const [mediaRes, cloudRes] = await Promise.all([
      fetch('/api/media'),
      fetch('/api/media/cloudinary'),
    ]);
    const mediaData = await mediaRes.json();
    setItems(Array.isArray(mediaData.items) ? mediaData.items : []);

    if (cloudRes.ok) {
      const cloudData = await cloudRes.json();
      setCloudStatus({
        configured: Boolean(cloudData.configured),
        cloudName: cloudData.cloudName || '',
        remoteCount: Array.isArray(cloudData.resources) ? cloudData.resources.length : 0,
      });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const uploadFileBatch = async (
    entries: Array<{ file: File; category: string }>
  ) => {
    if (entries.length === 0) return;

    setNotice(null);
    setUploadProgress({ current: 0, total: entries.length });
    let successCount = 0;
    const newFailures: Array<{ file: File; name: string; reason: string; category: string }> = [];

    try {
      for (let i = 0; i < entries.length; i++) {
        const entry = entries[i];
        setUploadProgress({ current: i + 1, total: entries.length });
        try {
          const fd = new FormData();
          fd.append('file', entry.file);
          fd.append('category', entry.category);
          const res = await fetch('/api/media', { method: 'POST', body: fd });
          const data = await res.json();
          if (!res.ok) {
            newFailures.push({
              file: entry.file,
              name: entry.file.name,
              reason: data.error || `HTTP ${res.status}`,
              category: entry.category,
            });
          } else {
            successCount++;
          }
        } catch (err) {
          newFailures.push({
            file: entry.file,
            name: entry.file.name,
            reason: err instanceof Error ? err.message : 'Network error',
            category: entry.category,
          });
        }
      }

      setFailedUploads(newFailures);
      if (newFailures.length > 0) {
        setNotice({
          type: successCount > 0 ? 'warning' : 'error',
          text: `Uploaded ${successCount} of ${entries.length} image(s). ${newFailures.length} failed — see details below to retry.`,
        });
      } else {
        setNotice({
          type: 'success',
          text: `Successfully uploaded all ${successCount} image(s) to "${entries[0].category}".`,
        });
      }
      await load();
    } finally {
      setUploadProgress(null);
    }
  };

  const handleBulkUpload = async (fileList: FileList) => {
    const files = Array.from(fileList);
    await uploadFileBatch(files.map((file) => ({ file, category: uploadCategory })));
  };

  const retryFailedItem = async (index: number) => {
    const target = failedUploads[index];
    if (!target) return;
    const remaining = failedUploads.filter((_, i) => i !== index);
    setFailedUploads(remaining);
    await uploadFileBatch([{ file: target.file, category: target.category }]);
  };

  const retryAllFailed = async () => {
    const batch = [...failedUploads];
    setFailedUploads([]);
    await uploadFileBatch(batch.map((b) => ({ file: b.file, category: b.category })));
  };

  const handleCloudinarySync = async (action: 'import' | 'sync-local') => {
    setSyncing(action);
    setNotice(null);
    try {
      const res = await fetch('/api/media/cloudinary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Sync failed');
      if (action === 'import') {
        setNotice({
          type: 'success',
          text: `Synced with console.cloudinary.com: ${data.importedCount} new asset(s) imported (${data.totalOnCloudinary} total on Cloudinary).`,
        });
      } else {
        setNotice({
          type: 'success',
          text: `Uploaded ${data.uploadedCount} local site image(s) to Cloudinary.`,
        });
      }
      await load();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Cloudinary sync failed',
        retryAction: () => handleCloudinarySync(action),
      });
    } finally {
      setSyncing(null);
    }
  };

  const handleDelete = async (id: string) => {
    setNotice(null);
    try {
      const res = await fetch(`/api/media/${id}`, { method: 'DELETE' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Delete failed');
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      setNotice({ type: 'success', text: 'Image deleted from Cloudinary & MongoDB.' });
      await load();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Delete failed',
        retryAction: () => handleDelete(id),
      });
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return;
    if (
      !window.confirm(
        `Delete ${selectedIds.size} selected image(s) from Cloudinary and MongoDB?`
      )
    ) {
      return;
    }
    setBulkWorking(true);
    setNotice(null);
    try {
      const res = await fetch('/api/media', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: Array.from(selectedIds) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Bulk delete failed');
      setSelectedIds(new Set());
      setNotice({ type: 'success', text: `Deleted ${data.deletedCount} image(s).` });
      await load();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Bulk delete failed',
        retryAction: handleBulkDelete,
      });
    } finally {
      setBulkWorking(false);
    }
  };

  const handleBulkMove = async () => {
    if (selectedIds.size === 0) return;
    setBulkWorking(true);
    setNotice(null);
    try {
      const res = await fetch('/api/media', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ids: Array.from(selectedIds),
          category: bulkMoveSection,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Bulk move failed');
      setSelectedIds(new Set());
      setNotice({
        type: 'success',
        text: `Moved ${data.modifiedCount} image(s) to "${bulkMoveSection}".`,
      });
      await load();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Bulk move failed',
        retryAction: handleBulkMove,
      });
    } finally {
      setBulkWorking(false);
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    setSavingEdit(true);
    setNotice(null);
    try {
      const res = await fetch(`/api/media/${editingItem._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: editingItem.filename,
          category: editingItem.category,
          altText: editingItem.altText,
          tags: editingItem.tagsText
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update image');
      setNotice({
        type: 'success',
        text: `Updated "${editingItem.filename}" -> section "${editingItem.category}".`,
      });
      setEditingItem(null);
      await load();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to update image',
      });
    } finally {
      setSavingEdit(false);
    }
  };

  const handleAssignToMongoCollection = async (
    target: 'projects' | 'certifications' | 'gallery'
  ) => {
    if (!editingItem) return;
    setAssigningTarget(target);
    setNotice(null);
    try {
      const res = await fetch('/api/media/assign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mediaId: editingItem._id,
          target,
          title: editingItem.filename.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '),
          subtitle: editingItem.altText,
          category: editingItem.category,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to publish to MongoDB');
      setNotice({
        type: 'success',
        text: `Saved Cloudinary image & details directly to MongoDB (${target})!`,
      });
      setEditingItem(null);
      await load();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to publish to MongoDB',
      });
    } finally {
      setAssigningTarget(null);
    }
  };

  const copyUrl = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      const q = search.trim().toLowerCase();
      const qMatch =
        !q ||
        item.filename.toLowerCase().includes(q) ||
        (item.publicId || '').toLowerCase().includes(q) ||
        (item.category || '').toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [items, category, search]);

  const allFilteredSelected =
    filtered.length > 0 && filtered.every((item) => selectedIds.has(item._id));

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (allFilteredSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filtered.map((i) => i._id)));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">
            Cloudinary Media Library
          </h2>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-medium ${
                cloudStatus.configured
                  ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                  : 'border-amber-400/30 bg-amber-400/10 text-amber-300'
              }`}
            >
              <Cloud className="h-3.5 w-3.5" />
              {cloudStatus.configured
                ? `Connected: ${cloudStatus.cloudName} (${cloudStatus.remoteCount} remote)`
                : 'Cloudinary Not Configured'}
            </span>
            <span>Supports bulk upload, section moves, and bulk delete.</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={syncing !== null || !cloudStatus.configured}
            onClick={() => handleCloudinarySync('import')}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${syncing === 'import' ? 'animate-spin' : ''}`} />
            <span>{syncing === 'import' ? 'Importing...' : 'Import from Cloudinary'}</span>
          </button>

          <button
            type="button"
            disabled={syncing !== null || !cloudStatus.configured}
            onClick={() => handleCloudinarySync('sync-local')}
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-2.5 text-xs font-semibold text-cyan-300 hover:bg-cyan-400/20 disabled:opacity-50"
          >
            <FolderSync className="h-3.5 w-3.5" />
            <span>{syncing === 'sync-local' ? 'Syncing...' : 'Push Local Images'}</span>
          </button>

          <select
            value={uploadCategory}
            onChange={(e) => setUploadCategory(e.target.value)}
            className="rounded-xl border border-white/15 bg-[#0B101D] px-3 py-2.5 text-xs text-slate-200"
            aria-label="Target upload section"
          >
            {SECTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-300">
            <Upload className="h-4 w-4" />
            <span>
              {uploadProgress
                ? `Uploading ${uploadProgress.current}/${uploadProgress.total}...`
                : 'Bulk Upload Images'}
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files.length > 0) {
                  handleBulkUpload(e.target.files);
                  e.target.value = '';
                }
              }}
            />
          </label>
        </div>
      </div>

      {notice && (
        <div
          className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
            notice.type === 'success'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
              : notice.type === 'warning'
                ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {notice.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0" />
            )}
            <span>{notice.text}</span>
          </div>
          <div className="flex items-center gap-2">
            {notice.retryAction && (
              <button
                type="button"
                onClick={notice.retryAction}
                className="inline-flex items-center gap-1 rounded-lg border border-current/30 bg-white/10 px-2.5 py-1 text-[11px] font-semibold hover:bg-white/20"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Retry</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="rounded p-0.5 opacity-70 hover:opacity-100"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {failedUploads.length > 0 && (
        <div className="rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-rose-200">
              <AlertTriangle className="h-4 w-4 text-rose-400" />
              <span>{failedUploads.length} Failed Upload(s) — Missing from Library</span>
            </div>
            <button
              type="button"
              onClick={retryAllFailed}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-rose-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Retry All Failed ({failedUploads.length})</span>
            </button>
          </div>
          <div className="divide-y divide-rose-500/20 rounded-xl border border-rose-500/20 bg-[#0B0E17]">
            {failedUploads.map((fail, idx) => (
              <div
                key={`${fail.name}-${idx}`}
                className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">{fail.name}</p>
                  <p className="truncate text-[11px] text-rose-300">{fail.reason}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => retryFailedItem(idx)}
                    className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-300 hover:bg-cyan-400/20"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Retry</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setFailedUploads((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="rounded p-1 text-slate-400 hover:text-white"
                    aria-label="Dismiss failed item"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search, Category Filter & Grid/List View Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                category === c
                  ? 'bg-cyan-400 text-slate-950 font-semibold'
                  : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search filename or section..."
              className="w-full rounded-xl border border-white/10 bg-[#0B101D] py-2 pl-8 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none"
            />
          </div>

          <div className="flex items-center rounded-xl border border-white/10 bg-[#0B101D] p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`rounded-lg p-1.5 transition ${
                viewMode === 'grid'
                  ? 'bg-cyan-400/20 text-cyan-300'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`rounded-lg p-1.5 transition ${
                viewMode === 'list'
                  ? 'bg-cyan-400/20 text-cyan-300'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Selection & Bulk Actions Bar */}
      {filtered.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0B101D] px-4 py-2.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleSelectAll}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-200 hover:text-cyan-300"
            >
              {allFilteredSelected ? (
                <CheckSquare className="h-4 w-4 text-cyan-400" />
              ) : (
                <Square className="h-4 w-4 text-slate-500" />
              )}
              <span>
                {allFilteredSelected ? 'Deselect All' : `Select All (${filtered.length})`}
              </span>
            </button>

            {selectedIds.size > 0 && (
              <span className="rounded-full bg-cyan-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300">
                {selectedIds.size} selected
              </span>
            )}
          </div>

          {selectedIds.size > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5">
                <select
                  value={bulkMoveSection}
                  onChange={(e) => setBulkMoveSection(e.target.value)}
                  className="rounded-lg border border-white/15 bg-[#060912] px-2.5 py-1.5 text-xs text-slate-200"
                  aria-label="Bulk move section"
                >
                  {SECTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  disabled={bulkWorking}
                  onClick={handleBulkMove}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-300 hover:bg-cyan-400/20 disabled:opacity-50"
                >
                  <FolderInput className="h-3.5 w-3.5" />
                  <span>Move Section</span>
                </button>
              </div>

              <button
                type="button"
                disabled={bulkWorking}
                onClick={handleBulkDelete}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/35 bg-rose-500/15 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/25 disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete Selected</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Empty State / Grid View / List View */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0B101D] p-12 text-center text-xs text-slate-400">
          No media assets match this filter. Upload images in bulk or sync with Cloudinary above.
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((item) => {
            const selected = selectedIds.has(item._id);
            return (
              <div
                key={item._id}
                className={`overflow-hidden rounded-2xl border transition ${
                  selected
                    ? 'border-cyan-400 bg-[#0E1629] shadow-[0_0_24px_rgba(34,211,238,0.16)]'
                    : 'border-white/10 bg-[#0B101D]'
                }`}
              >
                <div className="relative">
                  <img src={item.url} alt={item.filename} className="h-40 w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => toggleSelect(item._id)}
                    aria-label={`Select ${item.filename}`}
                    className="absolute left-2.5 top-2.5 rounded-lg bg-black/70 p-1 text-white backdrop-blur-sm hover:bg-black"
                  >
                    {selected ? (
                      <CheckSquare className="h-4 w-4 text-cyan-400" />
                    ) : (
                      <Square className="h-4 w-4 text-slate-300" />
                    )}
                  </button>
                  <span className="absolute right-2.5 top-2.5 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-cyan-300 backdrop-blur-sm">
                    {item.provider}
                  </span>
                </div>

                <div className="p-3 space-y-2">
                  <p className="truncate text-xs font-semibold text-white">{item.filename}</p>
                  <p className="truncate text-[10px] text-slate-400">
                    Section: <span className="text-cyan-300">{item.category || 'General'}</span>
                    {item.width && item.height ? ` · ${item.width}×${item.height}` : ''}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => copyUrl(item._id, item.url)}
                      className="inline-flex items-center gap-1 text-[11px] text-cyan-300 hover:underline"
                    >
                      {copiedId === item._id ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy URL</span>
                        </>
                      )}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setEditingItem({
                            _id: item._id,
                            filename: item.filename,
                            category: item.category || 'General',
                            altText: item.altText || '',
                            tagsText: (item.tags || []).join(', '),
                            url: item.url,
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-slate-200 hover:border-cyan-400/40 hover:text-cyan-300"
                        aria-label="Edit media"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(item._id)}
                        className="rounded-md p-1 text-slate-400 hover:bg-rose-500/10 hover:text-rose-400"
                        aria-label="Delete media"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0B101D]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 bg-[#070B14] font-mono text-[10px] uppercase tracking-wider text-slate-400">
              <tr>
                <th className="w-10 px-4 py-3">
                  <button type="button" onClick={toggleSelectAll} aria-label="Select all">
                    {allFilteredSelected ? (
                      <CheckSquare className="h-4 w-4 text-cyan-400" />
                    ) : (
                      <Square className="h-4 w-4 text-slate-500" />
                    )}
                  </button>
                </th>
                <th className="px-4 py-3">Preview</th>
                <th className="px-4 py-3">Filename</th>
                <th className="px-4 py-3">Section</th>
                <th className="px-4 py-3">Provider</th>
                <th className="px-4 py-3">Dimensions</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((item) => {
                const selected = selectedIds.has(item._id);
                return (
                  <tr
                    key={item._id}
                    className={`transition ${
                      selected ? 'bg-cyan-400/10' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <td className="px-4 py-2.5">
                      <button
                        type="button"
                        onClick={() => toggleSelect(item._id)}
                        aria-label={`Select ${item.filename}`}
                      >
                        {selected ? (
                          <CheckSquare className="h-4 w-4 text-cyan-400" />
                        ) : (
                          <Square className="h-4 w-4 text-slate-500" />
                        )}
                      </button>
                    </td>
                    <td className="px-4 py-2.5">
                      <img
                        src={item.url}
                        alt={item.filename}
                        className="h-11 w-16 rounded-lg border border-white/10 object-cover"
                      />
                    </td>
                    <td className="max-w-[220px] truncate px-4 py-2.5 font-semibold text-white">
                      {item.filename}
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-0.5 text-[10px] font-medium text-cyan-300">
                        {item.category || 'General'}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 font-mono text-[10px] uppercase text-slate-400">
                      {item.provider}
                    </td>
                    <td className="px-4 py-2.5 text-slate-400">
                      {item.width && item.height ? `${item.width}×${item.height}` : '—'}
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => copyUrl(item._id, item.url)}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-cyan-300 hover:bg-white/10"
                        >
                          {copiedId === item._id ? (
                            <>
                              <Check className="h-3 w-3" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setEditingItem({
                              _id: item._id,
                              filename: item.filename,
                              category: item.category || 'General',
                              altText: item.altText || '',
                              tagsText: (item.tags || []).join(', '),
                              url: item.url,
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-200 hover:border-cyan-400/40 hover:text-cyan-300"
                        >
                          <Pencil className="h-3 w-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item._id)}
                          className="rounded-lg border border-rose-500/20 bg-rose-500/10 p-1.5 text-rose-300 hover:bg-rose-500/20"
                          aria-label="Delete media"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit & Move Section Modal */}
      {editingItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setEditingItem(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md space-y-4 rounded-2xl border border-white/15 bg-[#0B101D] p-6 text-slate-100 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-white">
                Edit &amp; Move Image
              </h3>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <img
              src={editingItem.url}
              alt={editingItem.filename}
              className="h-36 w-full rounded-xl border border-white/10 object-cover"
            />

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Move to Section
              </label>
              <select
                value={editingItem.category}
                onChange={(e) =>
                  setEditingItem((prev) =>
                    prev ? { ...prev, category: e.target.value } : prev
                  )
                }
                className="w-full rounded-xl border border-white/15 bg-[#050810] px-3 py-2 text-xs text-white"
              >
                {SECTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Filename
              </label>
              <input
                type="text"
                value={editingItem.filename}
                onChange={(e) =>
                  setEditingItem((prev) =>
                    prev ? { ...prev, filename: e.target.value } : prev
                  )
                }
                className="w-full rounded-xl border border-white/15 bg-[#050810] px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Alt Text
              </label>
              <input
                type="text"
                value={editingItem.altText}
                onChange={(e) =>
                  setEditingItem((prev) =>
                    prev ? { ...prev, altText: e.target.value } : prev
                  )
                }
                placeholder="Describe this image..."
                className="w-full rounded-xl border border-white/15 bg-[#050810] px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={editingItem.tagsText}
                onChange={(e) =>
                  setEditingItem((prev) =>
                    prev ? { ...prev, tagsText: e.target.value } : prev
                  )
                }
                placeholder="hero, portrait, travel"
                className="w-full rounded-xl border border-white/15 bg-[#050810] px-3 py-2 text-xs text-white"
              />
            </div>

            <div className="rounded-xl border border-white/10 bg-[#050810] p-3 space-y-2">
              <p className="text-[11px] font-semibold text-slate-300">
                Create Record in MongoDB with this Cloudinary Link
              </p>
              <div className="flex flex-wrap gap-2">
                {(['projects', 'certifications', 'gallery'] as const).map((target) => (
                  <button
                    key={target}
                    type="button"
                    disabled={assigningTarget !== null}
                    onClick={() => handleAssignToMongoCollection(target)}
                    className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1.5 text-[11px] font-semibold capitalize text-cyan-300 hover:bg-cyan-400/20 disabled:opacity-50"
                  >
                    {assigningTarget === target ? 'Sending...' : `+ Add to ${target}`}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="rounded-xl bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-60"
              >
                {savingEdit ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
