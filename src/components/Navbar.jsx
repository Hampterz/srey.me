import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Github, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { label: 'Work', hash: '#work' },
  { label: '3D Garage', hash: '#garage' },
  { label: 'Notes', hash: '#notes' },
  { label: 'Stack', hash: '#stack' },
  { label: 'Contact', hash: '#contact' },
];

export default function Navbar() {
  const [theme, setTheme] = useState('dark');
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    setTheme(current);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('srey-theme', next);
    } catch (_) {}
    setTheme(next);
  };

  const handleNavClick = (hash) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className="sticky top-0 z-50 border-b border-[var(--border)] backdrop-blur-md"
      style={{ backgroundColor: 'var(--nav-bg)' }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        {/* Wordmark */}
        <Link
          to="/"
          className="font-display font-bold tracking-tight text-base text-[var(--fg)] flex items-center gap-1.5 shrink-0"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <span>srey</span>
          <span
            className="inline-block w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: 'var(--accent)' }}
            aria-hidden="true"
          />
          <span className="text-[var(--fg-muted)] font-medium">me</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.hash}
              type="button"
              onClick={() => handleNavClick(item.hash)}
              className="font-mono-tech text-[12px] uppercase tracking-[0.08em] text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="w-8 h-8 flex items-center justify-center border border-[var(--border)] text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3 border border-[var(--border)] font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <Github size={13} />
            <span>GitHub</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden w-8 h-8 flex items-center justify-center border border-[var(--border)] text-[var(--fg)]"
          >
            {mobileOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--bg)] px-5 py-4 flex flex-col gap-3">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.hash}
              type="button"
              onClick={() => handleNavClick(item.hash)}
              className="text-left py-1.5 font-mono-tech text-xs uppercase tracking-[0.08em] text-[var(--fg-secondary)] hover:text-[var(--fg)]"
            >
              {item.label}
            </button>
          ))}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pt-2 border-t border-[var(--border)] font-mono-tech text-xs uppercase tracking-[0.08em] text-[var(--accent)] flex items-center gap-2"
          >
            <Github size={14} />
            <span>github.com/Hampterz</span>
          </a>
        </div>
      )}
    </header>
  );
}
