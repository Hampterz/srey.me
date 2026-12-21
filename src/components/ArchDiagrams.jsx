import React from 'react';

/* Shared SVG styles: spacious, crisp, architectural Manhattan schematics */
const DiagramFrame = ({ title, subtitle, badge, children, caption }) => (
  <figure className="border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden">
    <div className="px-4 sm:px-5 py-3 border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-2 bg-[var(--bg-subtle)]">
      <div className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.09em] text-[var(--fg)]">
        {title}
      </div>
      <div className="flex items-center gap-3 font-mono-tech text-[10px] uppercase tracking-[0.08em]">
        {subtitle && <span className="text-[var(--fg-muted)]">{subtitle}</span>}
        {badge && (
          <span
            className="px-2 py-0.5 border border-[var(--accent)]/40 bg-[var(--accent-soft)]"
            style={{ color: 'var(--accent)' }}
          >
            {badge}
          </span>
        )}
      </div>
    </div>
    <div className="p-4 sm:p-6 bg-[var(--bg)] overflow-x-auto">
      <div className="min-w-[640px]">{children}</div>
    </div>
    {caption && (
      <figcaption className="px-4 sm:px-5 py-2.5 border-t border-[var(--border)] font-mono-tech text-[10px] sm:text-[11px] text-[var(--fg-muted)] leading-relaxed">
        {caption}
      </figcaption>
    )}
  </figure>
);

const ArrowDefs = () => (
  <defs>
    <marker id="arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--fg-muted)" />
    </marker>
    <marker id="arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--accent)" />
    </marker>
    <marker id="arr-light" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--border-strong)" />
    </marker>
  </defs>
);

const Node = ({ x, y, w, h, title, sub, accent = false, tag }) => (
  <g>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="2"
      fill="var(--bg-elevated)"
      stroke={accent ? 'var(--accent)' : 'var(--border-strong)'}
      strokeWidth={accent ? '1.5' : '1'}
    />
    {tag && (
      <text
        x={x + 12}
        y={y + 17}
        fill={accent ? 'var(--accent)' : 'var(--fg-muted)'}
        fontSize="8.5"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="0.06em"
      >
        {tag}
      </text>
    )}
    <text
      x={x + 12}
      y={tag ? y + 34 : y + h / 2 - 4}
      fill="var(--fg)"
      fontSize="11.5"
      fontWeight="600"
      fontFamily="Space Grotesk, Inter, sans-serif"
    >
      {title}
    </text>
    {sub && (
      <text
        x={x + 12}
        y={tag ? y + 50 : y + h / 2 + 12}
        fill="var(--fg-secondary)"
        fontSize="9"
        fontFamily="JetBrains Mono, monospace"
      >
        {sub}
      </text>
    )}
  </g>
);

export function NovaPowerDiagram() {
  return (
    <DiagramFrame
      title="FIG. A — NOVA SM3 DUAL-RAIL POWER &amp; BUS ARCHITECTURE"
      subtitle="14 / 18 / 22 AWG"
      badge="VERIFIED HARDWARE"
      caption="Measured rail voltages under bench load: high-current servo bus at 6.81V DC (12A buck), logic/MCU rail at 5.42V DC. PCA9685 requires BOTH VCC (5V logic) and green screw terminal (6.8V servo power)."
    >
      <svg viewBox="0 0 820 310" className="w-full h-auto" role="img" aria-label="Nova SM3 power distribution and bus architecture">
        <ArrowDefs />
        {/* Band labels */}
        <rect x="10" y="10" width="800" height="128" fill="none" stroke="var(--border)" strokeDasharray="4 4" />
        <text x="22" y="28" fill="var(--accent)" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="0.08em">
          HIGH-CURRENT POWER RAIL (14 / 18 AWG)
        </text>

        <rect x="10" y="156" width="800" height="142" fill="none" stroke="var(--border)" strokeDasharray="4 4" />
        <text x="22" y="174" fill="var(--fg-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="0.08em">
          LOGIC &amp; CONTROL BUS (5.42V + 22 AWG SIGNAL — I2C / SPI / UART / PWM)
        </text>

        {/* Power Row */}
        <Node x={26} y={46} w={132} h={68} tag="BATTERY" title="3S LiPo" sub="11.1V · 14 AWG" />
        <line x1="158" y1="80" x2="196" y2="80" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#arr-accent)" />

        <Node x={200} y={46} w={122} h={68} tag="SWITCH" title="Rocker Power" sub="XT60 Harness" />
        <line x1="322" y1="80" x2="360" y2="80" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#arr-accent)" />

        <Node x={364} y={46} w={144} h={68} tag="12A BUCK" title="6.81V Servo Rail" sub="Measured Output" accent />
        <line x1="508" y1="80" x2="546" y2="80" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#arr-accent)" />

        <Node x={550} y={46} w={120} h={68} tag="DIST BLOCK" title="Servo Bus" sub="18 AWG Split" />
        <line x1="670" y1="80" x2="700" y2="80" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#arr-accent)" />

        <Node x={704} y={46} w={92} h={68} tag="ACTUATORS" title="12× DS3218" sub="60 Hz PWM" accent />

        {/* Vertical tap from 6.81V rail down to 5.42V buck */}
        <path d="M 436 114 L 436 142 L 106 142 L 106 194" fill="none" stroke="var(--border-strong)" strokeWidth="1.4" markerEnd="url(#arr-light)" />
        <text x="270" y="138" textAnchor="middle" fill="var(--fg-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          STEP-DOWN FEED → 5.42V RAIL
        </text>

        {/* Logic Row */}
        <Node x={26} y={198} w={148} h={74} tag="BUCK 2" title="5.42V Logic Rail" sub="Measured Output" />
        <line x1="174" y1="235" x2="216" y2="235" stroke="var(--fg-muted)" strokeWidth="1.4" markerEnd="url(#arr-muted)" />

        <Node x={220} y={198} w={162} h={74} tag="PRIMARY MCU" title="Teensy 4.0" sub="NovaSM3 Firmware" accent />

        {/* Teensy → PCA9685 */}
        <line x1="382" y1="220" x2="438" y2="220" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#arr-accent)" />
        <text x="410" y="213" textAnchor="middle" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace">I2C</text>

        {/* Teensy → Nano */}
        <line x1="382" y1="252" x2="438" y2="252" stroke="var(--fg-muted)" strokeWidth="1.3" markerEnd="url(#arr-muted)" />
        <text x="410" y="265" textAnchor="middle" fill="var(--fg-muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">BUS</text>

        <Node x={442} y={190} w={156} h={42} tag="" title="PCA9685 (VCC 5V)" sub="25MHz Osc · 16ch PWM" />
        <Node x={442} y={240} w={156} h={42} tag="" title="Arduino Nano" sub="Sensor Slave Firmware" />

        {/* Peripherals */}
        <line x1="598" y1="211" x2="640" y2="211" stroke="var(--fg-muted)" strokeWidth="1.3" markerEnd="url(#arr-muted)" />
        <line x1="598" y1="261" x2="640" y2="261" stroke="var(--fg-muted)" strokeWidth="1.3" markerEnd="url(#arr-muted)" />

        <Node x={644} y={190} w={152} h={42} tag="" title="NRF24L01 Radio" sub="2.4 GHz · SPI Link" />
        <Node x={644} y={240} w={152} h={42} tag="" title="DFPlayer Pro" sub="USB-C Audio + Speaker" />

        {/* Connection from PCA9685 up to Servo bus */}
        <path d="M 520 190 L 520 144 L 750 144 L 750 116" fill="none" stroke="var(--accent)" strokeWidth="1.1" strokeDasharray="4 3" markerEnd="url(#arr-accent)" />
        <text x="635" y="138" textAnchor="middle" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace">
          PWM CH 0–11 → 12 SERVOS
        </text>
      </svg>
    </DiagramFrame>
  );
}

export function RagPipelineDiagram() {
  return (
    <DiagramFrame
      title="FIG. A — RAG ESSAY FORGE SYSTEM ARCHITECTURE (APP.PY · 1,094 LINES)"
      subtitle="FASTAPI + SSE + CHROMADB"
      badge="LOCAL-FIRST"
      caption="Both pipelines run through OpenAI-compatible LM Studio at http://localhost:1234/v1 with SentenceTransformer('all-MiniLM-L6-v2') embeddings persisted in ChromaDB ('essay_db')."
    >
      <svg viewBox="0 0 820 355" className="w-full h-auto" role="img" aria-label="RAG Essay Forge dual pipeline architecture">
        <ArrowDefs />

        {/* Top band: College Admissions Distillation */}
        <rect x="10" y="10" width="800" height="196" fill="none" stroke="var(--border)" strokeDasharray="4 4" />
        <text x="22" y="28" fill="var(--accent)" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="0.08em">
          PIPELINE 01 — 5-STAGE DISTILLATION &amp; HUMANIZER (/api/start_chat → /api/rewrite → /api/agent4 → /api/humanize)
        </text>

        <Node x={24} y={48} w={132} h={64} tag="AGENT 1" title="The Distiller" sub="/api/start_chat · RAG" accent />
        <line x1="156" y1="80" x2="180" y2="80" stroke="var(--fg-muted)" strokeWidth="1.4" markerEnd="url(#arr-muted)" />

        <Node x={184} y={48} w={132} h={64} tag="AGENT 2" title="The Counselor" sub="Grade A–F + Notes" />
        <line x1="316" y1="80" x2="340" y2="80" stroke="var(--fg-muted)" strokeWidth="1.4" markerEnd="url(#arr-muted)" />

        <Node x={344} y={48} w={132} h={64} tag="AGENT 3" title="The Rewriter" sub="/api/rewrite · SSE" />
        <line x1="476" y1="80" x2="500" y2="80" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#arr-accent)" />

        <Node x={504} y={48} w={132} h={64} tag="AGENT 4" title="The Surgeon" sub="/api/agent4 · 95%+" accent />
        <line x1="636" y1="80" x2="660" y2="80" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#arr-accent)" />

        <Node x={664} y={48} w={132} h={64} tag="AGENT 5" title="The Humanizer" sub="/api/humanize · RAG" accent />

        {/* Data stores row */}
        <line x1="90" y1="138" x2="90" y2="114" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#arr-accent)" />
        <Node x={24} y={140} w={204} h={52} tag="CHROMADB · essays" title="~200 Benchmark Essays" sub="all-MiniLM-L6-v2 · Top-5" />

        <line x1="570" y1="138" x2="570" y2="114" stroke="var(--fg-muted)" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#arr-muted)" />
        <Node x={338} y={140} w={278} h={52} tag="OPTIONAL ARCHIVE · critic_server.py" title="Multi-Model Council (JSON Flags)" sub="Mistral + Gemini 3 Flash → Local Qwen" />

        <line x1="730" y1="138" x2="730" y2="114" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#arr-accent)" />
        <Node x={630} y={140} w={166} h={52} tag="CHROMADB · human_patterns" title="546k Real Sentences" sub="Rhythm &amp; Perplexity" />

        {/* Bottom band: General Academic Essay Helper */}
        <rect x="10" y="222" width="800" height="120" fill="none" stroke="var(--border)" strokeDasharray="4 4" />
        <text x="22" y="240" fill="var(--fg-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="0.08em">
          PIPELINE 02 — GENERAL ACADEMIC ESSAY HELPER (MIDDLE SCHOOL → UNDERGRADUATE)
        </text>

        <Node x={24} y={258} w={210} h={66} tag="AGENT 6 · /api/essay/analyze" title="The Examiner" sub="Thesis, structure &amp; evidence" />
        <line x1="234" y1="291" x2="296" y2="291" stroke="var(--fg-muted)" strokeWidth="1.4" markerEnd="url(#arr-muted)" />

        <Node x={300} y={258} w={210} h={66} tag="AGENT 7 · /api/essay/rewrite" title="The Rewriter" sub="Flow rebuild, zero hallucinations" accent />
        <line x1="510" y1="291" x2="572" y2="291" stroke="var(--fg-muted)" strokeWidth="1.4" markerEnd="url(#arr-muted)" />

        <Node x={576} y={258} w={220} h={66} tag="AGENT 8 · /api/essay/coach" title="The Coach" sub="Top 3 edits + habit to practice" />
      </svg>
    </DiagramFrame>
  );
}

export function VisionPipelineDiagram() {
  return (
    <DiagramFrame
      title="FIG. A — FACIALRECOGNITION V3 MULTI-MODEL DETECTION &amp; ATTENDANCE FLOW"
      subtitle="APP.PY · 4,301 LINES"
      badge="YOLOv11 DEFAULT"
      caption="Each detector maintains its own isolated embedding cache (output/encodings_<model>.pkl) so switching between YOLOv11n, YOLOv8, RetinaFace, and DeepFace never corrupts trained encodings."
    >
      <svg viewBox="0 0 820 300" className="w-full h-auto" role="img" aria-label="FacialRecognition v3 architecture diagram">
        <ArrowDefs />

        {/* Input */}
        <Node x={20} y={108} w={132} h={82} tag="INPUT" title="OpenCV Capture" sub="Live Webcam · Video · Batch Img" />
        <line x1="152" y1="149" x2="188" y2="149" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#arr-accent)" />

        {/* Detector Layer Box */}
        <rect x="192" y="20" width="188" height="258" fill="none" stroke="var(--border)" strokeDasharray="4 4" />
        <text x="204" y="37" fill="var(--accent)" fontSize="8.5" fontFamily="JetBrains Mono, monospace" letterSpacing="0.06em">
          SWAPPABLE DETECTORS
        </text>
        <Node x={204} y={48} w={164} h={48} title="YOLOv11n (Default)" sub="HF Auto-DL · 94.2% AP" accent />
        <Node x={204} y={106} w={164} h={48} title="YOLOv8 Face" sub="Fast fallback backend" />
        <Node x={204} y={164} w={164} h={48} title="RetinaFace" sub="Lazy TF-Keras landmarks" />
        <Node x={204} y={222} w={164} h={44} title="DeepFace" sub="Emotion · Age · Gender" />

        {/* Encoding & Stabilization */}
        <line x1="380" y1="149" x2="416" y2="149" stroke="var(--fg-muted)" strokeWidth="1.5" markerEnd="url(#arr-muted)" />
        <Node x={420} y={64} w={168} h={72} tag="ENCODINGS" title="Model-Keyed .pkl" sub="face_recognition 128-d" />
        <line x1="504" y1="136" x2="504" y2="164" stroke="var(--fg-muted)" strokeWidth="1.3" markerEnd="url(#arr-muted)" />
        <Node x={420} y={168} w={168} h={72} tag="STABILIZER" title="Detection History" sub="Temporal false-pos filter" accent />

        {/* Outputs */}
        <path d="M 588 188 L 620 188 L 620 62 L 642 62" fill="none" stroke="var(--accent)" strokeWidth="1.3" markerEnd="url(#arr-accent)" />
        <line x1="588" y1="196" x2="642" y2="152" stroke="var(--fg-muted)" strokeWidth="1.3" markerEnd="url(#arr-muted)" />
        <path d="M 588 212 L 620 212 L 620 242 L 642 242" fill="none" stroke="var(--fg-muted)" strokeWidth="1.3" markerEnd="url(#arr-muted)" />

        <Node x={646} y={26} w={156} h={72} tag="ATTENDANCE" title="Google Sheets" sub="gspread · Dedup + Archive" accent />
        <Node x={646} y={116} w={156} h={72} tag="DESKTOP UI" title="Tkinter + Capture" sub="Annotated photos + boxes" />
        <Node x={646} y={206} w={156} h={72} tag="VOICE" title="Gemini Live API" sub="WS · 16kHz in / 24kHz out" />
      </svg>
    </DiagramFrame>
  );
}

export function NasTopologyDiagram() {
  return (
    <DiagramFrame
      title="FIG. A — RASPBERRY PI 4 RAID 1 STORAGE &amp; HARDENING TOPOLOGY"
      subtitle="MDADM + SMB3 + UFW"
      badge="REDUNDANT STORAGE"
      caption="Mirrored dual-drive RAID 1 array with persistent mdadm.conf + initramfs boot recovery, tuned SMB3 socket buffers, firewall lockdown, and scheduled 02:00 rsync snapshots."
    >
      <svg viewBox="0 0 820 275" className="w-full h-auto" role="img" aria-label="Raspberry Pi NAS RAID 1 topology">
        <ArrowDefs />

        {/* Drives */}
        <Node x={20} y={42} w={132} h={68} tag="/dev/sda1" title="WD Red 2TB" sub="Drive A · Mirror" />
        <Node x={20} y={154} w={132} h={68} tag="/dev/sdb1" title="WD Red 2TB" sub="Drive B · Mirror" />

        <path d="M 152 76 L 184 76 L 184 120 L 210 120" fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#arr-accent)" />
        <path d="M 152 188 L 184 188 L 184 144 L 210 144" fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#arr-accent)" />

        {/* RAID + FS */}
        <Node x={214} y={92} w={154} h={82} tag="mdadm · LEVEL 1" title="/dev/md0" sub="ext4 → /mnt/nas (fstab)" accent />
        <line x1="368" y1="133" x2="412" y2="133" stroke="var(--fg-muted)" strokeWidth="1.4" markerEnd="url(#arr-muted)" />

        {/* Service layer */}
        <rect x="416" y="20" width="186" height="232" fill="none" stroke="var(--border)" strokeDasharray="4 4" />
        <text x="428" y="38" fill="var(--fg-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace" letterSpacing="0.06em">
          PI 4 (8GB) SERVICES
        </text>
        <Node x={428} y={50} w={162} h={54} title="Samba (SMB3)" sub="TCP_NODELAY · 128KB buf" accent />
        <Node x={428} y={114} w={162} h={54} title="UFW + Fail2ban" sub="SSH keys · Allowlist only" />
        <Node x={428} y={178} w={162} h={54} title="Cron + Monitor" sub="rsync 02:00 · Thermals" />

        {/* LAN Clients */}
        <line x1="602" y1="77" x2="646" y2="77" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#arr-accent)" />
        <line x1="602" y1="141" x2="646" y2="141" stroke="var(--fg-muted)" strokeWidth="1.3" markerEnd="url(#arr-muted)" />
        <line x1="602" y1="205" x2="646" y2="205" stroke="var(--fg-muted)" strokeWidth="1.3" markerEnd="url(#arr-muted)" />

        <Node x={650} y={50} w={150} h={54} title="LAN Clients" sub="Win / macOS / Linux" />
        <Node x={650} y={114} w={150} h={54} title="Admin SSH" sub="Static IP · Key-only" />
        <Node x={650} y={178} w={150} h={54} title="Active Cooling" sub="Heatsink + PWM Fan" />
      </svg>
    </DiagramFrame>
  );
}

export function UmbrelStoreDiagram() {
  return (
    <DiagramFrame
      title="FIG. A — UMBREL COMMUNITY APP STORE PACKAGING &amp; RUNTIME FLOW"
      subtitle="MANIFEST V1 + COMPOSE V3.7"
      badge="SELF-HOSTED"
      caption="Importing the GitHub URL in UmbrelOS registers the store catalog ('umbrel-app-store.yml'), resolves per-app metadata and Docker Compose topology, and exposes services safely via app_proxy."
    >
      <svg viewBox="0 0 820 230" className="w-full h-auto" role="img" aria-label="Umbrel community app store architecture">
        <ArrowDefs />

        <Node x={20} y={76} w={152} h={82} tag="REGISTRY" title="GitHub Store Repo" sub="umbrel-app-store.yml" accent />
        <line x1="172" y1="117" x2="216" y2="117" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#arr-accent)" />

        <Node x={220} y={76} w={152} h={82} tag="UMBREL OS" title="App Store Importer" sub="Community Store URL" />
        <line x1="372" y1="117" x2="416" y2="117" stroke="var(--fg-muted)" strokeWidth="1.4" markerEnd="url(#arr-muted)" />

        <Node x={420} y={32} w={166} h={74} tag="METADATA" title="umbrel-app.yml" sub="manifestVersion: 1 · port" />
        <Node x={420} y={124} w={166} h={74} tag="ORCHESTRATION" title="docker-compose.yml" sub="GHCR image · user 1000" accent />

        <line x1="586" y1="161" x2="628" y2="161" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#arr-accent)" />
        <line x1="586" y1="69" x2="628" y2="69" stroke="var(--fg-muted)" strokeWidth="1.3" markerEnd="url(#arr-muted)" />

        <Node x={632} y={32} w={168} h={74} tag="REVERSE PROXY" title="app_proxy" sub="External :7080 → :3000" />
        <Node x={632} y={124} w={168} h={74} tag="PERSISTENCE" title="${APP_DATA_DIR}" sub="Host-mounted /data vol" />
      </svg>
    </DiagramFrame>
  );
}
