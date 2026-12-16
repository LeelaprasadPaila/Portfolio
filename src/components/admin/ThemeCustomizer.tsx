'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Palette, Sparkles, AlertTriangle } from 'lucide-react';
import { THEME_METADATA } from '@/themes/themeRegistry';
import type { ThemeConfig, ThemeId } from '@/types/cms';

export function ThemeCustomizer() {
  const router = useRouter();
  const [config, setConfig] = useState<ThemeConfig | null>(null);
  const [pendingTheme, setPendingTheme] = useState<ThemeId | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string>('');

  useEffect(() => {
    fetch('/api/themes')
      .then((r) => r.json())
      .then((d) => setConfig(d.theme))
      .catch(() => {});
  }, []);

  const saveThemeConfig = async (nextConfig: ThemeConfig) => {
    setSaving(true);
    setToast('');
    try {
      const res = await fetch('/api/themes', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextConfig),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update theme');
      setConfig(data.theme);
      setToast(`Applied "${THEME_METADATA[nextConfig.activeTheme].name}" across all 12 public pages.`);
      router.refresh();
    } catch (err) {
      setToast(err instanceof Error ? err.message : 'Failed to save theme');
    } finally {
      setSaving(false);
      setPendingTheme(null);
    }
  };

  if (!config) {
    return <div className="text-sm text-slate-400">Loading theme configuration...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-white">Theme Customization</h2>
        <p className="text-xs text-slate-400">
          Switch the global visual design system across all 12 public pages without altering any
          MongoDB content.
        </p>
      </div>

      {toast && (
        <div className="rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-3 text-xs font-medium text-cyan-200">
          {toast}
        </div>
      )}

      {/* 4 Theme Preview Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {(Object.keys(THEME_METADATA) as ThemeId[]).map((id) => {
          const meta = THEME_METADATA[id];
          const isActive = config.activeTheme === id;
          return (
            <div
              key={id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                isActive
                  ? 'border-cyan-400 bg-[#101522] shadow-[0_0_24px_rgba(18,230,232,0.18)]'
                  : 'border-white/10 bg-[#101522]/70 hover:border-white/25'
              }`}
            >
              <div>
                {/* Mini Visual Mockup */}
                <div
                  className="mb-4 h-36 rounded-xl border p-3 flex flex-col justify-between"
                  style={{
                    backgroundColor: meta.previewPalette.bg,
                    borderColor: `${meta.previewPalette.primary}40`,
                    color: meta.previewPalette.text,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="h-2.5 w-16 rounded-full"
                      style={{ backgroundColor: meta.previewPalette.primary }}
                    />
                    <div className="flex gap-1.5">
                      <span
                        className="h-2 w-6 rounded-full opacity-50"
                        style={{ backgroundColor: meta.previewPalette.text }}
                      />
                      <span
                        className="h-2 w-6 rounded-full opacity-50"
                        style={{ backgroundColor: meta.previewPalette.text }}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="h-14 rounded-lg p-2"
                        style={{
                          backgroundColor: meta.previewPalette.surface,
                          border: `1px solid ${meta.previewPalette.primary}30`,
                        }}
                      >
                        <div
                          className="h-2 w-8 rounded"
                          style={{
                            backgroundColor:
                              i === 0 ? meta.previewPalette.primary : meta.previewPalette.secondary,
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                    {meta.badge}
                  </span>
                  {isActive && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300 border border-emerald-500/30">
                      <Check className="h-3 w-3" />
                      Active
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-white">{meta.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{meta.description}</p>
              </div>

              <button
                type="button"
                disabled={isActive || saving}
                onClick={() => setPendingTheme(id)}
                className={`mt-5 w-full rounded-xl py-2.5 text-xs font-bold transition ${
                  isActive
                    ? 'border border-white/10 bg-white/5 text-slate-400 cursor-default'
                    : 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                }`}
              >
                {isActive ? 'Currently Active' : 'Select Theme'}
              </button>
            </div>
          );
        })}
      </div>

      {/* Fine-grained Customization */}
      <div className="rounded-2xl border border-white/10 bg-[#101522] p-6 space-y-6">
        <div className="flex items-center gap-2">
          <Palette className="h-5 w-5 text-cyan-400" />
          <h3 className="font-display text-lg font-bold text-white">Theme Customization</h3>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Default Color Mode
            </label>
            <select
              value={config.colorMode || (config.activeTheme === 'minimal-white' ? 'light' : 'dark')}
              onChange={(e) =>
                setConfig({
                  ...config,
                  colorMode: e.target.value as ThemeConfig['colorMode'],
                })
              }
              className="w-full rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white"
            >
              <option value="light">Light Mode</option>
              <option value="dark">Dark Mode</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Accent Color Override (Optional)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={config.accentOverride || ''}
                onChange={(e) => setConfig({ ...config, accentOverride: e.target.value })}
                placeholder="#12E6E8 (blank = default)"
                className="w-full rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Typography Preset
            </label>
            <select
              value={config.fontPreset}
              onChange={(e) =>
                setConfig({
                  ...config,
                  fontPreset: e.target.value as ThemeConfig['fontPreset'],
                })
              }
              className="w-full rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white"
            >
              <option value="modern">Modern (Space Grotesk)</option>
              <option value="editorial">Editorial (Playfair Display)</option>
              <option value="geometric">Geometric</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Border Radius
            </label>
            <select
              value={config.borderRadius}
              onChange={(e) =>
                setConfig({
                  ...config,
                  borderRadius: e.target.value as ThemeConfig['borderRadius'],
                })
              }
              className="w-full rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-white"
            >
              <option value="sharp">Sharp</option>
              <option value="rounded">Rounded (Default)</option>
              <option value="pill">Soft / Pill</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-6">
          <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={config.animationsEnabled}
              onChange={(e) => setConfig({ ...config, animationsEnabled: e.target.checked })}
              className="rounded border-white/20"
            />
            <span>Enable Entrance &amp; Hover Animations</span>
          </label>

          <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={config.visualEffectsEnabled}
              onChange={(e) => setConfig({ ...config, visualEffectsEnabled: e.target.checked })}
              className="rounded border-white/20"
            />
            <span>Enable Ambient Grids &amp; Glow Effects</span>
          </label>
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={() => saveThemeConfig(config)}
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-60"
        >
          <Sparkles className="h-4 w-4" />
          <span>{saving ? 'Saving...' : 'Save Customization'}</span>
        </button>
      </div>

      {/* Confirmation Dialog */}
      {pendingTheme && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#101522] p-6 space-y-4">
            <div className="flex items-center gap-3 text-amber-300">
              <AlertTriangle className="h-5 w-5" />
              <h4 className="font-display text-lg font-bold text-white">Confirm Theme Switch</h4>
            </div>
            <p className="text-xs leading-relaxed text-slate-300">
              Switch the live public website to{' '}
              <strong className="text-white">{THEME_METADATA[pendingTheme].name}</strong>? All
              existing MongoDB content will remain intact.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setPendingTheme(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() =>
                  saveThemeConfig({
                    ...config,
                    activeTheme: pendingTheme,
                    colorMode: pendingTheme === 'minimal-white' ? 'light' : 'dark',
                  })
                }
                className="rounded-xl bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-300"
              >
                {saving ? 'Applying...' : 'Confirm & Apply'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
