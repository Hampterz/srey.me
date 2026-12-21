import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectVisual from '../components/ProjectVisual';
import ProjectModal from '../components/ProjectModal';
import CarGarage from '../components/CarGarage';
import {
  CATEGORIES,
  NOTES,
  PROFILE,
  PROJECTS,
  STACK_GROUPS,
} from '../data/portfolio';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Mailto form state
  const [senderName, setSenderName] = useState('');
  const [senderSubject, setSenderSubject] = useState('');
  const [senderBody, setSenderBody] = useState('');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch (_) {}
  };

  const handleMailSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(senderSubject || `Hello from ${senderName || 'srey.me'}`);
    const body = encodeURIComponent(
      `${senderBody}\n\n— ${senderName || 'Visitor'}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ─────────────── HERO ─────────────── */}
        <section className="relative bg-arch-grid border-b border-[var(--border)]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-14 sm:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2.5 px-3 py-1 border border-[var(--border)] bg-[var(--bg-elevated)] font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--fg-secondary)]">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  <span>{PROFILE.name} · {PROFILE.handle}</span>
                </div>

                <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[58px] leading-[1.03] tracking-[-0.035em] text-[var(--fg)]">
                  I build robots, local AI pipelines, and fast software.
                </h1>

                <p className="text-base sm:text-[17px] leading-relaxed text-[var(--fg-secondary)] max-w-xl">
                  Hardware, computer vision, multi-agent RAG tooling, Linux infrastructure, and real-time 3D — built hands-on and documented openly.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 px-5 py-3 font-mono-tech text-xs uppercase tracking-[0.07em] text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    Selected Work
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

              {/* Right Real Hardware Photo Frame */}
              <div className="lg:col-span-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(PROJECTS[0])}
                  className="group block w-full text-left border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--accent)] transition-colors overflow-hidden"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--bg-subtle)]">
                    <img
                      src={PROFILE.heroImage}
                      alt="Nova SM3 quadruped robot dog build by Sreyas Rosh"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="px-3.5 py-2.5 border-t border-[var(--border)] flex items-center justify-between gap-3">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[var(--fg-secondary)] truncate">
                      {PROFILE.heroImageCaption}
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="shrink-0 text-[var(--fg-muted)] group-hover:text-[var(--accent)] transition-colors"
                    />
                  </div>
                </button>
              </div>
            </div>

            {/* Bottom Index Strip */}
            <div className="mt-14 pt-6 border-t border-[var(--border)] grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <div className="font-display font-bold text-2xl tracking-tight text-[var(--fg)] font-mono-tech">
                  0{PROJECTS.length}
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mt-1">
                  Featured Builds
                </div>
              </div>
              <div>
                <div className="font-display font-bold text-2xl tracking-tight text-[var(--fg)] font-mono-tech">
                  11
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mt-1">
                  Public 3D Models (.glb)
                </div>
              </div>
              <div>
                <div className="font-display font-bold text-2xl tracking-tight text-[var(--fg)] font-mono-tech">
                  04
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mt-1">
                  Domains: HW · AI · Web · 3D
                </div>
              </div>
              <div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-display font-bold text-lg sm:text-xl tracking-tight text-[var(--fg)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1"
                >
                  srey.me
                  <ArrowUpRight size={15} style={{ color: 'var(--accent)' }} />
                </a>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mt-1">
                  Open to Collaborations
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
                  <span>Index — {filteredProjects.length} Projects</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]">
                  Selected Work
                </h2>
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

            {/* Project Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className={`group flex flex-col border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)] transition-colors ${
                    activeCategory === 'All' && project.featured ? 'md:col-span-1' : ''
                  }`}
                >
                  {/* Visual Header */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="block w-full text-left overflow-hidden focus:outline-none"
                    aria-label={`Inspect ${project.title}`}
                  >
                    {project.image ? (
                      <div className="w-full h-56 sm:h-64 overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)] relative">
                        <img
                          src={project.image}
                          alt={project.imageAlt || project.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute top-3 left-3 px-2 py-0.5 bg-black/75 border border-[#2a2a2a] font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#f4f4f1]">
                          {project.index} · {project.primaryLang}
                        </div>
                      </div>
                    ) : (
                      <ProjectVisual type={project.visualType} />
                    )}
                  </button>

                  {/* Body */}
                  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mb-2">
                        <span>{project.index} / {project.category}</span>
                        <span>{project.year} · {project.status}</span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--fg)]">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-left hover:text-[var(--accent)] transition-colors"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm text-[var(--fg-secondary)] leading-relaxed">
                        {project.subtitle}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 5).map((tag) => (
                          <span
                            key={tag}
                            className="font-mono-tech text-[10px] px-2 py-0.5 border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
                        >
                          Details
                          <ArrowRight size={12} />
                        </button>

                        <div className="flex items-center gap-4">
                          {project.caseStudyPath && (
                            <Link
                              to={project.caseStudyPath}
                              className="inline-flex items-center gap-1 font-mono-tech text-[11px] uppercase tracking-[0.06em] hover:underline"
                              style={{ color: 'var(--accent)' }}
                            >
                              Build Log
                              <ArrowUpRight size={12} />
                            </Link>
                          )}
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
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────────── 3D GARAGE ─────────────── */}
        <CarGarage />

        {/* ─────────────── ENGINEERING NOTES ─────────────── */}
        <section id="notes" className="border-t border-[var(--border)] scroll-mt-14">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <div className="mb-10">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)] mb-3 flex items-center gap-2">
                <span style={{ color: 'var(--accent)' }}>03</span>
                <span>/</span>
                <span>Write-Ups &amp; Build Logs</span>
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
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] flex items-center gap-3 mb-2">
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
                <span style={{ color: 'var(--accent)' }}>04</span>
                <span>/</span>
                <span>Capabilities</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]">
                Technical Stack
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-[var(--fg-secondary)] max-w-xl">
                Tools and technologies used directly across my public repositories and hardware builds — no arbitrary percentage bars.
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

        {/* ─────────────── CONTACT ─────────────── */}
        <section id="contact" className="border-t border-[var(--border)] scroll-mt-14">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)] mb-3 flex items-center gap-2">
                    <span style={{ color: 'var(--accent)' }}>05</span>
                    <span>/</span>
                    <span>Contact</span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]">
                    Let&apos;s build something real.
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] text-[var(--fg-secondary)] leading-relaxed">
                    Questions about the Nova SM3 build, local RAG tooling, or collaborating on a project? Reach out directly.
                  </p>
                </div>

                <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
                  <div className="py-3.5 flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2.5 text-sm text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
                    >
                      <Mail size={15} className="text-[var(--fg-muted)]" />
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.06em] px-2 py-1 border border-[var(--border)] text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors"
                    >
                      {copiedEmail ? <Check size={11} style={{ color: 'var(--accent)' }} /> : <Copy size={11} />}
                      {copiedEmail ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 flex items-center justify-between text-sm text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Github size={15} className="text-[var(--fg-muted)]" />
                      github.com/Hampterz
                    </span>
                    <ArrowUpRight size={14} className="text-[var(--fg-muted)]" />
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 flex items-center justify-between text-sm text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Linkedin size={15} className="text-[var(--fg-muted)]" />
                      LinkedIn
                    </span>
                    <ArrowUpRight size={14} className="text-[var(--fg-muted)]" />
                  </a>
                </div>
              </div>

              {/* Working mailto composer (no fake setTimeout submit) */}
              <div className="lg:col-span-7 border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mb-5">
                  Send a Message — Opens Your Mail Client
                </div>
                <form onSubmit={handleMailSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-name" className="block font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mb-1.5">
                        Name
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg)] border border-[var(--border)] text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-subject" className="block font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mb-1.5">
                        Subject
                      </label>
                      <input
                        id="c-subject"
                        type="text"
                        required
                        value={senderSubject}
                        onChange={(e) => setSenderSubject(e.target.value)}
                        placeholder="Project inquiry / question"
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg)] border border-[var(--border)] text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="c-msg" className="block font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="c-msg"
                      required
                      rows={5}
                      value={senderBody}
                      onChange={(e) => setSenderBody(e.target.value)}
                      placeholder="Write your note..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg)] border border-[var(--border)] text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-3 font-mono-tech text-xs uppercase tracking-[0.07em] text-white hover:opacity-90 transition-opacity"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    Compose Email
                    <ArrowUpRight size={14} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
