import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  CATEGORIES,
  NOTES,
  PROFILE,
  PROJECTS,
  STACK_GROUPS,
} from '../data/portfolio';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ─────────────── HERO ─────────────── */}
        <section className="relative bg-arch-grid border-b border-[var(--border)]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-14 sm:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2.5 px-3 py-1 border border-[var(--border)] bg-[var(--bg-elevated)] font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--fg-secondary)]">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  <span>{PROFILE.name} · {PROFILE.handle}</span>
                </div>

                <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[58px] leading-[1.03] tracking-[-0.035em] text-[var(--fg)]">
                  I build robots, local AI pipelines, and Linux systems.
                </h1>

                <p className="text-base sm:text-[17px] leading-relaxed text-[var(--fg-secondary)] max-w-xl">
                  Hardware engineering, computer vision, multi-agent RAG workflows, and self-hosted infrastructure — each documented with architecture diagrams and real implementation notes.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 px-5 py-3 font-mono-tech text-xs uppercase tracking-[0.07em] text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    Explore Projects
                    <ArrowRight size={14} />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono-tech text-xs uppercase tracking-[0.07em] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    <Github size={14} />
                    GitHub
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              {/* Hero Feature Photo — opens full Nova SM3 page */}
              <div className="lg:col-span-5">
                <Link
                  to="/projects/nova-sm3"
                  className="group block w-full border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--accent)] transition-colors overflow-hidden"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--bg-subtle)]">
                    <img
                      src={PROFILE.heroImage}
                      alt="Completed Nova SM3 quadruped robot dog build by Sreyas Rosh"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="px-3.5 py-2.5 border-t border-[var(--border)] flex items-center justify-between gap-3">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[var(--fg-secondary)]">
                      {PROFILE.heroImageCaption}
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="shrink-0 text-[var(--fg-muted)] group-hover:text-[var(--accent)] transition-colors"
                    />
                  </div>
                </Link>
              </div>
            </div>

            {/* Bottom Index Strip */}
            <div className="mt-14 pt-6 border-t border-[var(--border)] grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <div className="font-display font-bold text-2xl tracking-tight text-[var(--fg)] font-mono-tech">
                  0{PROJECTS.length}
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mt-1">
                  Deep-Dive Case Studies
                </div>
              </div>
              <div>
                <div className="font-display font-bold text-2xl tracking-tight text-[var(--fg)] font-mono-tech">
                  12×
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mt-1">
                  Servo Quadruped Build
                </div>
              </div>
              <div>
                <div className="font-display font-bold text-2xl tracking-tight text-[var(--fg)] font-mono-tech">
                  08
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mt-1">
                  Local RAG Agents
                </div>
              </div>
              <div>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display font-bold text-lg sm:text-xl tracking-tight text-[var(--fg)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1"
                >
                  Hampterz
                  <ArrowUpRight size={15} style={{ color: 'var(--accent)' }} />
                </a>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mt-1">
                  Source &amp; Documentation
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────── SELECTED WORK ─────────────── */}
        <section id="work" className="scroll-mt-14">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)] mb-3 flex items-center gap-2">
                  <span style={{ color: 'var(--accent)' }}>01</span>
                  <span>/</span>
                  <span>Selected Engineering Work — {filteredProjects.length}</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]">
                  Projects &amp; Case Studies
                </h2>
                <p className="mt-2 text-sm sm:text-[15px] text-[var(--fg-secondary)] max-w-xl">
                  Select any project to open its full engineering breakdown, architecture diagrams, source walkthrough, and build photos.
                </p>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects by category">
                {CATEGORIES.map((cat) => {
                  const active = cat === activeCategory;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.06em] border transition-colors ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'border-[var(--border)] text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Project Grid — every card opens its full dedicated page */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProjects.map((project, i) => {
                const isLead = activeCategory === 'All' && i === 0;
                return (
                  <article
                    key={project.id}
                    className={`group flex flex-col border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--accent)] transition-colors overflow-hidden ${
                      isLead ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                    }`}
                  >
                    <Link
                      to={project.path}
                      className={`block overflow-hidden bg-[var(--bg-subtle)] relative ${
                        isLead
                          ? 'md:col-span-7 border-b md:border-b-0 md:border-r border-[var(--border)]'
                          : 'border-b border-[var(--border)]'
                      }`}
                    >
                      <div className={isLead ? 'aspect-[16/10] md:h-full w-full' : 'aspect-[16/10] w-full'}>
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          loading={i < 2 ? 'eager' : 'lazy'}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/75 border border-[#2c2c2c] font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#f4f4f1]">
                        {project.index} · {project.primaryLang}
                      </div>
                    </Link>

                    <div
                      className={`p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                        isLead ? 'md:col-span-5' : 'flex-1'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mb-3">
                          <span>{project.category}</span>
                          <span style={i === 0 ? { color: 'var(--accent)' } : undefined}>
                            {project.year} · {project.status}
                          </span>
                        </div>

                        <h3 className={`font-display font-bold tracking-tight text-[var(--fg)] ${isLead ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
                          <Link
                            to={project.path}
                            className="hover:text-[var(--accent)] transition-colors"
                          >
                            {project.title}
                          </Link>
                        </h3>

                        <p className="mt-3 text-sm sm:text-[15px] text-[var(--fg-secondary)] leading-relaxed">
                          {project.subtitle}
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono-tech text-[10px] px-2 py-0.5 border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-secondary)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between gap-3">
                          <Link
                            to={project.path}
                            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.07em] font-medium hover:underline"
                            style={{ color: 'var(--accent)' }}
                          >
                            Read Full Case Study
                            <ArrowRight size={13} />
                          </Link>

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors"
                            >
                              <Github size={12} />
                              Source
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─────────────── ENGINEERING NOTES ─────────────── */}
        <section id="notes" className="border-t border-[var(--border)] scroll-mt-14">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <div className="mb-10">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)] mb-3 flex items-center gap-2">
                <span style={{ color: 'var(--accent)' }}>02</span>
                <span>/</span>
                <span>Long-Form Technical Write-Ups</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]">
                Engineering Notes
              </h2>
            </div>

            <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
              {NOTES.map((note) => (
                <Link
                  key={note.id}
                  to={note.to}
                  className="group py-7 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-[var(--bg-elevated)] -mx-4 px-4 transition-colors"
                >
                  <div className="max-w-2xl">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] flex flex-wrap items-center gap-3 mb-2">
                      <span style={{ color: 'var(--accent)' }}>{note.tag}</span>
                      <span>{note.date}</span>
                      <span>{note.readTime}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                      {note.title}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--fg-secondary)] leading-relaxed">
                      {note.excerpt}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--fg-secondary)] group-hover:text-[var(--accent)] shrink-0 sm:pt-7">
                    Read
                    <ArrowUpRight size={14} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────────── STACK & CAPABILITIES ─────────────── */}
        <section id="stack" className="border-t border-[var(--border)] bg-[var(--bg-elevated)] scroll-mt-14">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <div className="mb-10">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)] mb-3 flex items-center gap-2">
                <span style={{ color: 'var(--accent)' }}>03</span>
                <span>/</span>
                <span>Capabilities</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]">
                Technical Stack
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-[var(--fg-secondary)] max-w-xl">
                Tools, frameworks, and hardware platforms used directly across these five builds.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--border)]">
              {STACK_GROUPS.map((group) => (
                <div
                  key={group.code}
                  className="p-6 border-r border-b border-[var(--border)] bg-[var(--bg)]"
                >
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--fg-muted)] mb-1">
                    {group.code}
                  </div>
                  <h3 className="font-display font-bold text-lg text-[var(--fg)] mb-5">
                    {group.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="font-mono-tech text-[12px] text-[var(--fg-secondary)] flex items-center gap-2"
                      >
                        <span
                          className="w-1 h-1 shrink-0"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────────── CONNECT (NO EMAIL) ─────────────── */}
        <section id="contact" className="border-t border-[var(--border)] scroll-mt-14">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
              <div className="max-w-xl">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)] mb-3 flex items-center gap-2">
                  <span style={{ color: 'var(--accent)' }}>04</span>
                  <span>/</span>
                  <span>Connect</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]">
                  Follow the builds or get in touch.
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] text-[var(--fg-secondary)] leading-relaxed">
                  All source code, wiring notes, and documentation live on GitHub. Reach out directly on LinkedIn for collaborations or questions.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between sm:justify-center gap-3 px-6 py-4 font-mono-tech text-xs uppercase tracking-[0.07em] text-white hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  <span className="inline-flex items-center gap-2">
                    <Github size={15} />
                    github.com/Hampterz
                  </span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between sm:justify-center gap-3 px-6 py-4 border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono-tech text-xs uppercase tracking-[0.07em] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Linkedin size={15} />
                    LinkedIn Profile
                  </span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
