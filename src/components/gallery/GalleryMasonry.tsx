'use client';

import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';

interface GalleryItem {
  _id?: string;
  title: string;
  caption?: string;
  imageUrl: string;
  category: string;
  location?: string;
  takenAt?: string;
}

export function GalleryMasonry({ images }: { images: GalleryItem[] }) {
  const [category, setCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(images.map((i) => i.category).filter(Boolean)))],
    [images]
  );

  const filtered = useMemo(
    () => (category === 'All' ? images : images.filter((i) => i.category === category)),
    [images, category]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, filtered.length]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategory(cat);
              setActiveIndex(null);
            }}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              category === cat
                ? 'theme-btn-primary'
                : 'border border-theme-border bg-theme-surface text-theme-muted hover:text-theme-text'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Responsive Masonry Layout */}
      <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
        {filtered.map((item, idx) => (
          <button
            key={`${item.title}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="theme-card group block w-full break-inside-avoid overflow-hidden text-left"
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="p-4">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-theme-primary">
                <span>{item.category}</span>
                {item.takenAt && <span className="text-theme-muted">{item.takenAt}</span>}
              </div>
              <h3 className="mt-1 font-display text-base font-bold text-theme-text">{item.title}</h3>
              {item.caption && <p className="mt-1 text-xs text-theme-muted">{item.caption}</p>}
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev === null ? null : (prev - 1 + filtered.length) % filtered.length));
            }}
            className="absolute left-4 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b101b]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.imageUrl}
              alt={activeItem.title}
              className="max-h-[75vh] w-full object-contain bg-black"
            />
            <div className="flex items-center justify-between gap-4 p-4 text-white">
              <div>
                <h4 className="font-display text-lg font-bold">{activeItem.title}</h4>
                {activeItem.caption && <p className="text-xs text-slate-300">{activeItem.caption}</p>}
              </div>
              {activeItem.location && (
                <span className="inline-flex items-center gap-1 font-mono text-xs text-cyan-300 shrink-0">
                  <MapPin className="h-3.5 w-3.5" />
                  {activeItem.location}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
            }}
            className="absolute right-4 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
}
