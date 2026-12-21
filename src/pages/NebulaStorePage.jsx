import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  CodeCard,
  ProjectActions,
  ProjectBreadcrumb,
  ProjectPager,
  SectionHeading,
  SpecGrid,
} from '../components/ProjectChrome';
import { UmbrelStoreDiagram } from '../components/ArchDiagrams';

const base = import.meta.env.BASE_URL || '/';

export default function NebulaStorePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <article className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <ProjectBreadcrumb
            index="05"
            category="Infrastructure"
            year="2026"
            status="Shipped"
          />

          <header className="space-y-5 mb-10">
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05] text-[var(--fg)]">
              Nebula App Store
            </h1>
            <p className="text-base sm:text-xl text-[var(--fg-secondary)] leading-relaxed max-w-3xl">
              A custom Umbrel Community App Store registry built to package, distribute, and update self-hosted containerized applications via standardized manifest-v1 YAML definitions, GHCR container images, and Umbrel&apos;s <code className="font-mono-tech text-[17px] px-1.5 bg-[var(--bg-subtle)] border border-[var(--border)]">app_proxy</code> reverse proxy.
            </p>
            <ProjectActions githubUrl="https://github.com/Hampterz/nebula-app-store" />
          </header>

          <figure className="border border-[var(--border)] bg-[var(--bg-elevated)] mb-12 overflow-hidden">
            <img
              src={`${base}images/nebula-app-store.jpg`}
              alt="Isometric render of modular self-hosted server blade cubes"
              className="w-full h-auto block"
            />
            <figcaption className="px-4 py-2.5 border-t border-[var(--border)] font-mono-tech text-[11px] text-[var(--fg-secondary)]">
              FIG. 01 — Modular self-hosted registry concept: standardized manifest definitions docked into UmbrelOS.
            </figcaption>
          </figure>

          <section className="mb-16">
            <SectionHeading num="01" title="Registry &amp; Packaging Specifications" />
            <SpecGrid
              items={[
                ['Platform Target', 'UmbrelOS', 'Community App Stores import'],
                ['Store Identifier', 'id: "nebula"', 'umbrel-app-store.yml'],
                ['Manifest Schema', 'manifestVersion: 1', 'Per-app directory metadata'],
                ['Orchestration', 'Docker Compose v3.7', 'init: true · restart: on-failure'],
                ['Container Security', 'user: "1000:1000"', 'Non-root runtime execution'],
                ['Distribution', 'GitHub + GHCR', 'Zero manual server setup'],
              ]}
            />
          </section>

          <section className="mb-16">
            <SectionHeading
              num="02"
              title="Umbrel Registry Import &amp; Runtime Flow"
              subtitle="How a plain Git repository becomes a one-click installable app catalog inside any Umbrel home server."
            />
            <UmbrelStoreDiagram />
          </section>

          <section className="mb-16 space-y-6">
            <SectionHeading
              num="03"
              title="Registry &amp; Compose Definitions (From Source)"
              subtitle="Exact manifests used to declare the store identity, reverse-proxy forwarding, non-root runtime constraints, and host-persisted storage volumes."
            />

            <CodeCard
              title="Store Identity Manifest"
              file="umbrel-app-store.yml"
              code={`id: "nebula"
name: "Nebula"`}
            />

            <CodeCard
              title="Container Orchestration &amp; Reverse Proxy Pattern"
              file="docker-compose.yml"
              code={`version: "3.7"

services:
  app_proxy:
    environment:
      APP_HOST: <app-service-container>
      APP_PORT: 3000

  server:
    image: ghcr.io/hampterz/<image>:latest
    restart: on-failure
    user: "1000:1000"      # Non-root execution
    init: true             # Proper PID 1 signal forwarding
    volumes:
      - \${APP_DATA_DIR}/data:/data
      - \${APP_DATA_DIR}/public:/app/public
    environment:
      PORT: 3000
      DATA_DIR: /data
      NODE_ENV: production`}
            />
          </section>

          <section className="mb-16">
            <SectionHeading num="04" title="How to Add This Store to Umbrel" />
            <div className="border border-[var(--border)] divide-y divide-[var(--border)] bg-[var(--bg-elevated)]">
              {[
                ['01', 'Open your Umbrel dashboard and launch the App Store.'],
                ['02', 'Click the three-dot menu (...) in the upper-right corner.'],
                ['03', 'Select "Community App Stores".'],
                ['04', 'Paste https://github.com/Hampterz/nebula-app-store and click Add.'],
              ].map(([step, text]) => (
                <div key={step} className="px-5 py-4 flex items-center gap-4 text-sm">
                  <span className="font-mono-tech text-xs" style={{ color: 'var(--accent)' }}>{step}</span>
                  <span className="text-[var(--fg)]">{text}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading num="05" title="Engineering Details Worth Noting" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                ['Non-Root Isolation', 'Running containers explicitly as UID/GID 1000:1000 prevents root-owned files from leaking into host-mounted ${APP_DATA_DIR} volumes during upgrades or backups.'],
                ['Clean Signal Handling', 'Enabling init: true wraps the Node/app runtime with tini so SIGTERM shuts down cleanly when Umbrel restarts or updates a container.'],
                ['Proxy-First Exposure', 'Services never publish raw host ports directly — Umbrel’s app_proxy sidecar terminates routing internally and exposes the declared manifest port securely.'],
                ['Git-Native Distribution', 'Versioning and rollouts stay completely declarative in Git with container artifacts pulled from GitHub Container Registry (GHCR).'],
              ].map(([t, b]) => (
                <div key={t} className="border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                  <h3 className="font-display font-bold text-base text-[var(--fg)] mb-2">{t}</h3>
                  <p className="text-sm text-[var(--fg-secondary)] leading-relaxed">{b}</p>
                </div>
              ))}
            </div>
          </section>

          <ProjectPager currentId="nebula-app-store" />
        </article>
      </main>

      <Footer />
    </div>
  );
}
