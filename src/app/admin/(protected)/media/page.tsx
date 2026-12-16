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
} from 'lucide-react';

interface MediaItem {
  _id: string;
  filename: string;
  url: string;
  provider: string;
  category?: string;
  publicId?: string;
  width?: number;
  height?: number;
  createdAt: string;
}

const CATEGORIES = [
  'All',
  'General',
  'Profile',
  'Projects',
  'Certificates',
  'Travel',
  'Gallery',
  'Blog',
  'Site Assets',
  'Cloudinary Import',
];

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const [syncing, setSyncing] = useState<'import' | 'sync-local' | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [category, setCategory] = useState('All');
  const [uploadCategory, setUploadCategory] = useState('General');
  const [search, setSearch] = useState('');
  const [cloudStatus, setCloudStatus] = useState<{
    configured: boolean;
    cloudName: string;
    remoteCount: number;
  }>({ configured: false, cloudName: '', remoteCount: 0 });
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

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

  const handleUpload = async (file: File) => {
    setUploading(true);
    setStatusMsg(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('category', uploadCategory);
      const res = await fetch('/api/media', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      setStatusMsg(`Uploaded ${file.name} to ${data.item?.provider || 'Cloudinary'}.`);
      await load();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleCloudinarySync = async (action: 'import' | 'sync-local') => {
    setSyncing(action);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/media/cloudinary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Sync failed');
      if (action === 'import') {
        setStatusMsg(
          `Synced with console.cloudinary.com: ${data.importedCount} new asset(s) imported (${data.totalOnCloudinary} total on Cloudinary).`
        );
      } else {
        setStatusMsg(
          `Uploaded ${data.uploadedCount} local site image(s) to Cloudinary.`
        );
      }
      await load();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Cloudinary sync failed');
    } finally {
      setSyncing(null);
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/media/${id}`, { method: 'DELETE' });
    await load();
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
        (item.publicId || '').toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [items, category, search]);

  return (
    <div className="space-y-6">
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
            <span>All uploads route directly through the Cloudinary API.</span>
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
            className="rounded-xl border border-white/15 bg-[#101522] px-3 py-2.5 text-xs text-slate-200"
            aria-label="Upload category"
          >
            {CATEGORIES.filter((c) => c !== 'All').map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-300">
            <Upload className="h-4 w-4" />
            <span>{uploading ? 'Uploading...' : 'Upload to Cloudinary'}</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleUpload(f);
              }}
            />
          </label>
        </div>
      </div>

      {statusMsg && (
        <div className="rounded-xl border border-cyan-400/25 bg-cyan-400/10 px-4 py-2.5 text-xs text-cyan-200">
          {statusMsg}
        </div>
      )}

      {/* Search & Category Filter */}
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

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search filename or public ID..."
            className="w-full rounded-xl border border-white/10 bg-[#101522] py-2 pl-8 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#101522] p-12 text-center text-xs text-slate-400">
          No media assets match this filter. Upload an image or click &ldquo;Push Local Images&rdquo; / &ldquo;Import from Cloudinary&rdquo;.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((item) => (
            <div
              key={item._id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#101522]"
            >
              <div className="relative">
                <img src={item.url} alt={item.filename} className="h-40 w-full object-cover" />
                <span className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-cyan-300 backdrop-blur-sm">
                  {item.provider}
                </span>
              </div>
              <div className="p-3 space-y-2">
                <p className="truncate text-xs font-semibold text-white">{item.filename}</p>
                <p className="truncate text-[10px] text-slate-400">
                  {item.category || 'General'}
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
                  <button
                    type="button"
                    onClick={() => handleDelete(item._id)}
                    className="text-slate-400 hover:text-rose-400"
                    aria-label="Delete media"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
