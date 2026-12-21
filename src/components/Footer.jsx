import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--fg-muted)]">
          © {new Date().getFullYear()} {PROFILE.name} — {PROFILE.domain}
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--fg-secondary)]">
          <Link to="/projects/nova-sm3" className="hover:text-[var(--fg)] transition-colors">
            Nova SM3
          </Link>
          <Link to="/projects/rag-essay-forge" className="hover:text-[var(--fg)] transition-colors">
            RAG Forge
          </Link>
          <Link to="/projects/facial-recognition-v3" className="hover:text-[var(--fg)] transition-colors">
            Vision v3
          </Link>
          <Link to="/projects/raspberry-pi-nas" className="hover:text-[var(--fg)] transition-colors">
            Pi NAS
          </Link>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--fg)] transition-colors"
          >
            GitHub <ArrowUpRight size={11} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--fg)] transition-colors"
          >
            LinkedIn <ArrowUpRight size={11} />
          </a>
        </div>
      </div>
    </footer>
  );
}
