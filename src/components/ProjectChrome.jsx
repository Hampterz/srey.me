import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

export function ProjectBreadcrumb({ index, category, status, year }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-5 border-b border-[var(--border)]">
      <Link
        to="/#work"
        className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--fg-secondary)] hover:text-[var(--accent)] transition-colors"
      >
        <ArrowLeft size={13} />
        All Projects
      </Link>
      <div className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--fg-muted)] flex flex-wrap items-center gap-2.5">
        <span style={{ color: 'var(--accent)' }}>PROJECT {index}</span>
        <span>/</span>
        <span>{category}</span>
        <span>·</span>
        <span>{year}</span>
        <span>·</span>
        <span className="px-2 py-0.5 border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)]">
          {status}
        </span>
      </div>
    </div>
  );
}

export function ProjectActions({ githubUrl, relatedRepos }) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 font-mono-tech text-xs uppercase tracking-[0.06em] text-white hover:opacity-90 transition-opacity"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          <Github size={14} />
          View Source on GitHub
          <ArrowUpRight size={13} />
        </a>
      )}
      {relatedRepos?.map((r) => (
        <a
          key={r.url}
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-[var(--border-strong)] font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
        >
          <Github size={12} />
          {r.label}
        </a>
      ))}
    </div>
  );
}

export function SpecGrid({ items }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--border)]">
      {items.map(([label, value, note]) => (
        <div key={label} className="p-4 sm:p-5 border-r border-b border-[var(--border)] bg-[var(--bg-elevated)]">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.09em] text-[var(--fg-muted)]">
            {label}
          </div>
          <div className="font-display font-bold text-base text-[var(--fg)] mt-1.5">
            {value}
          </div>
          {note && (
            <div className="font-mono-tech text-[10px] text-[var(--fg-secondary)] mt-1">
              {note}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function SectionHeading({ num, title, subtitle }) {
  return (
    <div className="mb-6">
      <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--fg-muted)] mb-2 flex items-center gap-2">
        <span style={{ color: 'var(--accent)' }}>{num}</span>
        <span>/</span>
        <span>Section</span>
      </div>
      <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sm sm:text-[15px] text-[var(--fg-secondary)] leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function CodeCard({ title, file, code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (_) {}
  };

  return (
    <div className="border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden">
      <div className="px-4 py-2.5 border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-2 bg-[var(--bg-subtle)]">
        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
          <span className="font-display font-semibold text-sm text-[var(--fg)]">{title}</span>
          <span className="font-mono-tech text-[10px] text-[var(--fg-muted)]">{file}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 px-2 py-1 border border-[var(--border)] font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors"
        >
          {copied ? <Check size={11} style={{ color: 'var(--accent)' }} /> : <Copy size={11} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 sm:p-5 overflow-x-auto font-mono-tech text-xs leading-relaxed text-[var(--fg-secondary)] bg-[var(--bg)]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function ProjectPager({ currentId }) {
  const idx = PROJECTS.findIndex((p) => p.id === currentId);
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <nav
      aria-label="Adjacent projects"
      className="mt-20 pt-8 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      <Link
        to={prev.path}
        className="group p-5 border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--accent)] transition-colors"
      >
        <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] flex items-center gap-1.5 mb-2">
          <ArrowLeft size={11} />
          Previous · {prev.index}
        </div>
        <div className="font-display font-bold text-lg text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
          {prev.title}
        </div>
      </Link>

      <Link
        to={next.path}
        className="group p-5 border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--accent)] transition-colors sm:text-right"
      >
        <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] flex items-center sm:justify-end gap-1.5 mb-2">
          Next · {next.index}
          <ArrowRight size={11} />
        </div>
        <div className="font-display font-bold text-lg text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
          {next.title}
        </div>
      </Link>
    </nav>
  );
}
