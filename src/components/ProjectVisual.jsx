import React from 'react';

export default function ProjectVisual({ type, compact = false }) {
  const heightClass = compact ? 'h-44' : 'h-56 sm:h-64';

  if (type === 'rag') {
    return (
      <div className={`w-full ${heightClass} bg-[var(--bg-subtle)] border-b border-[var(--border)] flex flex-col justify-between p-5 overflow-hidden relative`}>
        <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--fg-muted)]">
          <span>PIPELINE // 8-AGENT LOCAL RAG</span>
          <span style={{ color: 'var(--accent)' }}>CHROMA · LM STUDIO</span>
        </div>
        <svg viewBox="0 0 460 118" className="w-full h-auto" role="img" aria-label="RAG Essay Forge pipeline schematic">
          {/* Connector lines */}
          <line x1="78" y1="42" x2="118" y2="42" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="194" y1="42" x2="234" y2="42" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="310" y1="42" x2="350" y2="42" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="156" y1="62" x2="156" y2="86" stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="388" y1="62" x2="388" y2="86" stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Nodes */}
          <rect x="6" y="22" width="72" height="40" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x="42" y="40" textAnchor="middle" fill="var(--fg)" fontSize="9" fontFamily="JetBrains Mono, monospace">DRAFT</text>
          <text x="42" y="52" textAnchor="middle" fill="var(--fg-muted)" fontSize="7" fontFamily="JetBrains Mono, monospace">INPUT</text>

          <rect x="118" y="22" width="76" height="40" fill="var(--bg-elevated)" stroke="var(--accent)" />
          <text x="156" y="40" textAnchor="middle" fill="var(--fg)" fontSize="9" fontFamily="JetBrains Mono, monospace">DISTILLER</text>
          <text x="156" y="52" textAnchor="middle" fill="var(--accent)" fontSize="7" fontFamily="JetBrains Mono, monospace">RAG · TOP-5</text>

          <rect x="234" y="22" width="76" height="40" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x="272" y="40" textAnchor="middle" fill="var(--fg)" fontSize="9" fontFamily="JetBrains Mono, monospace">COUNCIL</text>
          <text x="272" y="52" textAnchor="middle" fill="var(--fg-muted)" fontSize="7" fontFamily="JetBrains Mono, monospace">CRITIC + FIX</text>

          <rect x="350" y="22" width="76" height="40" fill="var(--bg-elevated)" stroke="var(--accent)" />
          <text x="388" y="40" textAnchor="middle" fill="var(--fg)" fontSize="9" fontFamily="JetBrains Mono, monospace">HUMANIZER</text>
          <text x="388" y="52" textAnchor="middle" fill="var(--accent)" fontSize="7" fontFamily="JetBrains Mono, monospace">RHYTHM RAG</text>

          {/* DB chips */}
          <rect x="108" y="86" width="96" height="24" fill="var(--bg)" stroke="var(--border)" />
          <text x="156" y="101" textAnchor="middle" fill="var(--fg-secondary)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">~200 BENCHMARKS</text>

          <rect x="340" y="86" width="96" height="24" fill="var(--bg)" stroke="var(--border)" />
          <text x="388" y="101" textAnchor="middle" fill="var(--fg-secondary)" fontSize="7.5" fontFamily="JetBrains Mono, monospace">546K SENTENCES</text>
        </svg>
        <div className="flex items-center justify-between font-mono-tech text-[10px] text-[var(--fg-muted)]">
          <span>EXAMINER → REWRITER → COACH</span>
          <span>100% LOCAL OPT.</span>
        </div>
      </div>
    );
  }

  if (type === 'shuto') {
    return (
      <div className={`w-full ${heightClass} bg-[var(--bg-subtle)] border-b border-[var(--border)] flex flex-col justify-between p-5 overflow-hidden relative`}>
        <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--fg-muted)]">
          <span>TOKYO EXPRESSWAY // WS MULTIPLAYER</span>
          <span style={{ color: 'var(--accent)' }}>THREE.JS · TS</span>
        </div>
        <svg viewBox="0 0 420 120" className="w-full h-auto" role="img" aria-label="Shuto Expressway lane wireframe">
          {/* Perspective highway */}
          <line x1="210" y1="12" x2="20" y2="116" stroke="var(--border-strong)" strokeWidth="1.2" />
          <line x1="210" y1="12" x2="400" y2="116" stroke="var(--border-strong)" strokeWidth="1.2" />
          <line x1="210" y1="12" x2="115" y2="116" stroke="var(--border)" strokeDasharray="6 6" strokeWidth="1" />
          <line x1="210" y1="12" x2="210" y2="116" stroke="var(--accent)" strokeDasharray="8 6" strokeWidth="1.2" />
          <line x1="210" y1="12" x2="305" y2="116" stroke="var(--border)" strokeDasharray="6 6" strokeWidth="1" />
          {/* Speed horizon ticks */}
          <line x1="158" y1="40" x2="262" y2="40" stroke="var(--border)" strokeWidth="0.7" />
          <line x1="120" y1="62" x2="300" y2="62" stroke="var(--border)" strokeWidth="0.7" />
          <line x1="80" y1="84" x2="340" y2="84" stroke="var(--border)" strokeWidth="0.7" />
          {/* Wireframe traffic blocks */}
          <rect x="148" y="64" width="22" height="10" fill="none" stroke="var(--fg-muted)" strokeWidth="1" />
          <rect x="246" y="48" width="18" height="8" fill="none" stroke="var(--fg-muted)" strokeWidth="1" />
          <rect x="195" y="90" width="30" height="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
        </svg>
        <div className="flex items-center justify-between font-mono-tech text-[10px] text-[var(--fg-muted)]">
          <span>ARCADE TRAFFIC WEAVING</span>
          <span>EXPRESS + DOCKER</span>
        </div>
      </div>
    );
  }

  if (type === 'vision') {
    return (
      <div className={`w-full ${heightClass} bg-[var(--bg-subtle)] border-b border-[var(--border)] flex flex-col justify-between p-5 overflow-hidden relative`}>
        <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--fg-muted)]">
          <span>CV PIPELINE // V1 → V2 → V3</span>
          <span style={{ color: 'var(--accent)' }}>YOLOv11</span>
        </div>
        <svg viewBox="0 0 420 120" className="w-full h-auto" role="img" aria-label="Facial detection bounding box diagram">
          {/* Frame grid */}
          <rect x="18" y="14" width="128" height="92" fill="var(--bg)" stroke="var(--border)" />
          {/* Corner brackets */}
          <path d="M52 32 H66 M52 32 V46" stroke="var(--accent)" strokeWidth="2" fill="none" />
          <path d="M112 32 H98 M112 32 V46" stroke="var(--accent)" strokeWidth="2" fill="none" />
          <path d="M52 88 H66 M52 88 V74" stroke="var(--accent)" strokeWidth="2" fill="none" />
          <path d="M112 88 H98 M112 88 V74" stroke="var(--accent)" strokeWidth="2" fill="none" />
          <circle cx="82" cy="54" r="14" fill="none" stroke="var(--fg-muted)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="72" y1="74" x2="92" y2="74" stroke="var(--fg-muted)" strokeWidth="1" />

          {/* Model stack list */}
          <g fontFamily="JetBrains Mono, monospace" fontSize="9">
            <rect x="176" y="18" width="222" height="18" fill="var(--bg-elevated)" stroke="var(--accent)" />
            <text x="186" y="30" fill="var(--fg)">01 · YOLOv11 (DEFAULT)</text>
            <rect x="176" y="42" width="222" height="18" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="186" y="54" fill="var(--fg-secondary)">02 · YOLOv8 / RETINAFACE</text>
            <rect x="176" y="66" width="222" height="18" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="186" y="78" fill="var(--fg-secondary)">03 · DEEPFACE ANALYSIS</text>
            <rect x="176" y="90" width="222" height="18" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="186" y="102" fill="var(--fg-secondary)">04 · SHEETS ATTENDANCE SYNC</text>
          </g>
        </svg>
        <div className="flex items-center justify-between font-mono-tech text-[10px] text-[var(--fg-muted)]">
          <span>OPENCV · TKINTER · GEMINI LIVE</span>
          <span>SMART ATTENDANCE</span>
        </div>
      </div>
    );
  }

  if (type === 'umbrel') {
    return (
      <div className={`w-full ${heightClass} bg-[var(--bg-subtle)] border-b border-[var(--border)] flex flex-col justify-between p-5 overflow-hidden`}>
        <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--fg-muted)]">
          <span>MANIFEST // UMBREL STORE</span>
          <span style={{ color: 'var(--accent)' }}>DOCKER</span>
        </div>
        <div className="font-mono-tech text-[11px] leading-relaxed bg-[var(--bg)] border border-[var(--border)] p-3.5 text-[var(--fg-secondary)]">
          <div><span style={{ color: 'var(--accent)' }}>id:</span> &quot;nebula&quot;</div>
          <div><span style={{ color: 'var(--accent)' }}>name:</span> &quot;Nebula&quot;</div>
          <div className="text-[var(--fg-muted)] mt-1.5"># Import via Umbrel App Store</div>
          <div className="text-[var(--fg-muted)]"># → Community App Stores</div>
        </div>
        <div className="flex items-center justify-between font-mono-tech text-[10px] text-[var(--fg-muted)]">
          <span>SELF-HOSTING REGISTRY</span>
          <span>YAML + COMPOSE</span>
        </div>
      </div>
    );
  }

  if (type === 'assets3d') {
    return (
      <div className={`w-full ${heightClass} bg-[var(--bg-subtle)] border-b border-[var(--border)] flex flex-col justify-between p-5 overflow-hidden`}>
        <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--fg-muted)]">
          <span>REPOSITORY // 11 .GLB MODELS</span>
          <span style={{ color: 'var(--accent)' }}>LIVE VIEWER ↓</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 font-mono-tech text-[9.5px] text-[var(--fg-secondary)]">
          {['rx7.glb', 'ae86.glb', 'f40.glb', 'nfr-90', 'jdm-99', 'kiri-94', 'low-poly', 'cheetah', '+3 more'].map((item) => (
            <div
              key={item}
              className="border border-[var(--border)] bg-[var(--bg)] px-2 py-2 text-center truncate"
            >
              {item}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between font-mono-tech text-[10px] text-[var(--fg-muted)]">
          <span>GLTF / BLENDER PIPELINE</span>
          <span>409 KB – 33.7 MB</span>
        </div>
      </div>
    );
  }

  // Default: srey.me architecture card
  return (
    <div className={`w-full ${heightClass} bg-[var(--bg-subtle)] border-b border-[var(--border)] flex flex-col justify-between p-5 overflow-hidden`}>
      <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--fg-muted)]">
        <span>SYSTEM // SREY.ME</span>
        <span style={{ color: 'var(--accent)' }}>LIVE</span>
      </div>
      <div className="font-display font-bold text-4xl sm:text-5xl tracking-tighter text-[var(--fg)] leading-none">
        srey<span style={{ color: 'var(--accent)' }}>.</span>me
      </div>
      <div className="flex items-center justify-between font-mono-tech text-[10px] text-[var(--fg-muted)]">
        <span>REACT · VITE · THREE.JS</span>
        <span>GH PAGES CI/CD</span>
      </div>
    </div>
  );
}
