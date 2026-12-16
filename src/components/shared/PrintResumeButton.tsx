'use client';

import { Printer } from 'lucide-react';

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="theme-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
    >
      <Printer className="h-4 w-4" />
      <span>Print / Save PDF</span>
    </button>
  );
}
