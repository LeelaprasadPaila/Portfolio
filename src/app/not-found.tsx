import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-4 text-center space-y-5">
      <span className="font-mono text-xs uppercase tracking-[0.25em] text-theme-primary">
        Error 404
      </span>
      <h1 className="font-display text-5xl font-bold text-theme-text sm:text-6xl">
        Page Not Found
      </h1>
      <p className="max-w-md text-sm text-theme-muted">
        The route you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className="theme-btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm">
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Home</span>
      </Link>
    </div>
  );
}
