'use client';

import Link from 'next/link';
import { useState } from 'react';
import { MapPin, ArrowRight } from 'lucide-react';

interface DestinationPin {
  slug: string;
  title: string;
  city: string;
  country: string;
  visitDate?: string;
  coordinates?: { lat: number; lng: number };
}

function projectLatLng(lat: number, lng: number) {
  const x = ((lng + 180) / 360) * 1000;
  const y = ((90 - lat) / 180) * 500;
  return { x, y };
}

export function WorldMapInteractive({ destinations }: { destinations: DestinationPin[] }) {
  const [selected, setSelected] = useState<DestinationPin | null>(destinations[0] || null);

  return (
    <div className="theme-card p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-theme-primary">
            Interactive Destination Map
          </span>
          <p className="text-xs text-theme-muted">
            Click any pin to preview the destination and open its travel journal.
          </p>
        </div>
        {selected && (
          <Link
            href={`/travel/${selected.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-theme-border bg-theme-surface-2 px-3 py-1.5 text-xs font-semibold text-theme-primary hover:border-theme-primary"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>{selected.title}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      <div className="relative overflow-hidden rounded-xl border border-theme-border bg-theme-surface-2/80">
        <svg viewBox="0 0 1000 500" className="w-full h-auto" role="img" aria-label="Interactive travel map">
          {/* Latitude / Longitude grid */}
          {[100, 200, 300, 400].map((y) => (
            <line
              key={`h-${y}`}
              x1="0"
              y1={y}
              x2="1000"
              y2={y}
              stroke="currentColor"
              strokeOpacity="0.08"
              strokeDasharray="4 4"
            />
          ))}
          {[200, 400, 600, 800].map((x) => (
            <line
              key={`v-${x}`}
              x1={x}
              y1="0"
              x2={x}
              y2="500"
              stroke="currentColor"
              strokeOpacity="0.08"
              strokeDasharray="4 4"
            />
          ))}

          {/* Stylized continent silhouettes */}
          <g fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1">
            {/* North America */}
            <path d="M110,95 L230,75 L290,130 L265,205 L205,230 L165,200 L125,155 Z" />
            {/* South America */}
            <path d="M235,250 L305,270 L325,355 L280,440 L245,410 L230,315 Z" />
            {/* Europe */}
            <path d="M455,90 L555,85 L575,145 L495,165 L455,140 Z" />
            {/* Africa */}
            <path d="M460,185 L560,185 L595,265 L540,385 L485,365 L455,255 Z" />
            {/* Asia */}
            <path d="M575,85 L815,95 L845,195 L775,260 L690,265 L620,215 L580,155 Z" />
            {/* Australia */}
            <path d="M745,325 L850,320 L870,395 L780,410 L735,365 Z" />
          </g>

          {/* Destination Pins */}
          {destinations.map((dest) => {
            const coords = dest.coordinates || { lat: 20, lng: 78 };
            const { x, y } = projectLatLng(coords.lat, coords.lng);
            const active = selected?.slug === dest.slug;
            return (
              <g
                key={dest.slug}
                transform={`translate(${x}, ${y})`}
                onClick={() => setSelected(dest)}
                className="cursor-pointer"
              >
                <circle
                  r={active ? 14 : 9}
                  fill="var(--theme-primary)"
                  fillOpacity={active ? 0.25 : 0.14}
                />
                <circle
                  r={active ? 6 : 4.5}
                  fill="var(--theme-primary)"
                  stroke="var(--theme-bg)"
                  strokeWidth="2"
                />
                <title>{`${dest.title} (${dest.city})`}</title>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
