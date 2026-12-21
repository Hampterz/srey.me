import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-6 py-24">
        <div className="max-w-md w-full border border-[var(--border)] bg-[var(--bg-elevated)] p-8 space-y-4">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em]" style={{ color: 'var(--accent)' }}>
            ERROR 404
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight">
            Page not found.
          </h1>
          <p className="text-sm text-[var(--fg-secondary)] leading-relaxed">
            The route you requested doesn&apos;t exist on srey.me.
          </p>
          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2.5 font-mono-tech text-xs uppercase tracking-[0.06em] text-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <ArrowLeft size={13} />
              Back Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
