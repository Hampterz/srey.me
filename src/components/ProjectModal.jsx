import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, X, Check } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function ProjectModal({ project, onClose }) {
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    setActiveImg(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasGallery = Array.isArray(project.gallery) && project.gallery.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-3.5 border-b border-[var(--border)] bg-[var(--bg-elevated)]">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--fg-muted)] flex items-center gap-2">
            <span style={{ color: 'var(--accent)' }}>{project.index}</span>
            <span>/</span>
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 flex items-center justify-center border border-[var(--border)] text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {/* Media */}
        {hasGallery ? (
          <div className="border-b border-[var(--border)] bg-[var(--bg)]">
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src={project.gallery[activeImg].src}
                alt={project.gallery[activeImg].caption}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[var(--border)]">
              <p className="font-mono-tech text-[11px] text-[var(--fg-secondary)]">
                {project.gallery[activeImg].caption}
              </p>
              <div className="flex items-center gap-1.5 shrink-0">
                {project.gallery.map((g, i) => (
                  <button
                    key={g.src}
                    type="button"
                    onClick={() => setActiveImg(i)}
                    className={`w-7 h-7 font-mono-tech text-[10px] border transition-colors ${
                      i === activeImg
                        ? 'border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    0{i + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : project.image ? (
          <div className="aspect-[16/8] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]">
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <ProjectVisual type={project.visualType} />
        )}

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 border border-[var(--border)] text-[var(--fg-secondary)]">
                {project.status}
              </span>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)]">
                {project.primaryLang}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
              {project.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--fg-secondary)]">
              {project.summary}
            </p>
          </div>

          {/* Highlights */}
          <div className="border-t border-[var(--border)] pt-5">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mb-3">
              Key Technical Details
            </h3>
            <ul className="space-y-2.5">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-[var(--fg-secondary)] leading-relaxed">
                  <Check size={14} className="mt-1 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack */}
          <div className="border-t border-[var(--border)] pt-5">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mb-3">
              Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span
                  key={t}
                  className="font-mono-tech text-[11px] px-2.5 py-1 border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-secondary)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Related repo versions (e.g. FacialRecognition v1/v2/v3) */}
          {project.relatedRepos && (
            <div className="border-t border-[var(--border)] pt-5">
              <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--fg-muted)] mb-3">
                Repository History
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.relatedRepos.map((repo) => (
                  <a
                    key={repo.url}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] px-3 py-1.5 border border-[var(--border)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    <Github size={12} />
                    {repo.label}
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="border-t border-[var(--border)] pt-5 flex flex-wrap items-center gap-3">
            {project.caseStudyPath && (
              <Link
                to={project.caseStudyPath}
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2.5 font-mono-tech text-xs uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Read Full Build Log
                <ArrowUpRight size={14} />
              </Link>
            )}
            {project.anchorLink && (
              <a
                href={project.anchorLink}
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2.5 font-mono-tech text-xs uppercase tracking-[0.06em] text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Open 3D Garage
                <ArrowUpRight size={14} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--border-strong)] font-mono-tech text-xs uppercase tracking-[0.06em] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Github size={14} />
                View Source on GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
