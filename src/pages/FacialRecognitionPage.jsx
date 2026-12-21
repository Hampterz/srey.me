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
import { VisionPipelineDiagram } from '../components/ArchDiagrams';

const base = import.meta.env.BASE_URL || '/';

const MODELS_TABLE = [
  ['YOLOv11n (Default)', 'yolo_face_detector.py', 'AdamCodd/YOLOv11n-face-detection (auto-downloaded via Hugging Face Hub). WIDERFACE Easy AP 94.2%, Medium AP 92.1%, Hard AP 81.0%.'],
  ['YOLOv8 Face', 'yolov8_detector.py', 'Fast alternative YOLO detector backend with independent encoding cache (`encodings_yolov8.pkl`).'],
  ['RetinaFace', 'retinaface_detector.py', 'Deep-learning face detector with facial landmarks. Lazily imported to protect app startup when `tf-keras` is absent.'],
  ['DeepFace', 'deepface_detector.py', 'Detection + attribute analysis (emotion, age, gender, race). Paired with `deepface_calibration.py` for threshold tuning.'],
];

export default function FacialRecognitionPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <article className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <ProjectBreadcrumb
            index="03"
            category="AI & Vision"
            year="2026"
            status="v3 Release"
          />

          <header className="space-y-5 mb-10">
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05] text-[var(--fg)]">
              FacialRecognition v3
            </h1>
            <p className="text-base sm:text-xl text-[var(--fg-secondary)] leading-relaxed max-w-3xl">
              A 4,300-line Python desktop computer vision system with four swappable face detection backends (YOLOv11n default, YOLOv8, RetinaFace, DeepFace), temporal false-positive smoothing, automated Google Sheets smart attendance, and real-time Gemini Live voice conversations.
            </p>
            <ProjectActions
              githubUrl="https://github.com/Hampterz/FacialRecognition-v3"
              relatedRepos={[
                { label: 'v2 Archive', url: 'https://github.com/Hampterz/FacialRecognition-v2' },
                { label: 'v1 Initial', url: 'https://github.com/Hampterz/facialrecognition' },
              ]}
            />
          </header>

          {/* Editorial Cover */}
          <figure className="border border-[var(--border)] bg-[var(--bg-elevated)] mb-12 overflow-hidden">
            <img
              src={`${base}images/facial-recognition-v3.jpg`}
              alt="Industrial optical computer vision sensor macro render"
              className="w-full h-auto block"
            />
            <figcaption className="px-4 py-2.5 border-t border-[var(--border)] font-mono-tech text-[11px] text-[var(--fg-secondary)]">
              FIG. 01 — Multi-model real-time vision pipeline spanning webcam capture, swappable neural detectors, and attendance logging.
            </figcaption>
          </figure>

          {/* Specs */}
          <section className="mb-16">
            <SectionHeading num="01" title="System Specifications" />
            <SpecGrid
              items={[
                ['Main Application', 'Tkinter Desktop GUI', 'app.py · 4,301 lines · Dark theme'],
                ['Runtime', 'Python 3.12.7', 'PyTorch 2.9.1 · OpenCV 4.11'],
                ['Default Detector', 'YOLOv11n Face', '94.2% Easy / 92.1% Med AP'],
                ['Encodings Engine', 'face_recognition 1.3.0', 'Model-isolated .pkl caches'],
                ['Attendance Sync', 'Google Sheets API', 'gspread + service account'],
                ['Voice Interface', 'Gemini Live API', 'WebSockets + PyAudio (16k/24k)'],
              ]}
            />
          </section>

          {/* Architecture Diagram */}
          <section className="mb-16">
            <SectionHeading
              num="02"
              title="Multi-Model Detection &amp; Attendance Architecture"
              subtitle="Derived directly from app.py, yolo_face_detector.py, retinaface_detector.py, deepface_detector.py, attendance_sheet.py.example, and gemini_live_api.py."
            />
            <VisionPipelineDiagram />
          </section>

          {/* Detector Matrix */}
          <section className="mb-16">
            <SectionHeading
              num="03"
              title="Four Swappable Detection Backends"
              subtitle="Each detector module conforms to a shared `detect_faces(image)` interface returning `(top, right, bottom, left)` bounding coordinates and isolates its own trained encoding database."
            />
            <div className="border border-[var(--border)] divide-y divide-[var(--border)] bg-[var(--bg-elevated)]">
              {MODELS_TABLE.map(([name, file, desc]) => (
                <div key={name} className="p-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-5 items-start">
                  <div className="md:col-span-4">
                    <div className="font-display font-bold text-base text-[var(--fg)]">{name}</div>
                    <code className="font-mono-tech text-[10px]" style={{ color: 'var(--accent)' }}>{file}</code>
                  </div>
                  <p className="md:col-span-8 text-sm text-[var(--fg-secondary)] leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Code Details */}
          <section className="mb-16 space-y-6">
            <SectionHeading
              num="04"
              title="Implementation Walkthrough (From Source)"
              subtitle="How v3 prevents cross-model encoding collisions, handles heavy ML dependencies lazily, and streams bidirectional audio via the official Google GenAI SDK."
            />

            <CodeCard
              title="Isolated Per-Model Encoding &amp; File Tracking Maps"
              file="app.py"
              code={`ENCODINGS_PATHS = {
    "yolov8":     Path("output/encodings_yolov8.pkl"),
    "yolov11":    Path("output/encodings_yolov11.pkl"),
    "retinaface": Path("output/encodings_retinaface.pkl"),
    "deepface":   Path("output/encodings_deepface.pkl"),
}

PROCESSED_FILES_PATHS = {
    "yolov8":     Path("output/processed_files_yolov8.pkl"),
    "yolov11":    Path("output/processed_files_yolov11.pkl"),
    "retinaface": Path("output/processed_files_retinaface.pkl"),
    "deepface":   Path("output/processed_files_deepface.pkl"),
}

DEFAULT_MODEL = "yolov11"`}
            />

            <CodeCard
              title="Automatic Hugging Face YOLOv11n Model Provisioning"
              file="yolo_face_detector.py"
              code={`model_path = Path("models") / "yolov11n_face_detection.pt"
if not model_path.exists():
    downloaded = hf_hub_download(
        repo_id="AdamCodd/YOLOv11n-face-detection",
        filename="model.pt",
        local_dir="models",
        local_dir_use_symlinks=False,
    )
    Path(downloaded).rename(model_path)

self.model = YOLO(str(model_path))`}
            />

            <CodeCard
              title="Real-Time Gemini Live Bidirectional Audio Config"
              file="gemini_live_api.py"
              code={`class GeminiLiveAPI:
    INPUT_SAMPLE_RATE  = 16000  # 16 kHz microphone input
    OUTPUT_SAMPLE_RATE = 24000  # 24 kHz model voice playback
    CHANNELS           = 1      # Mono
    CHUNK_SIZE         = 1024
    BYTES_PER_SAMPLE   = 2      # 16-bit PCM

    # Runs async WebSocket session on background thread with queue buffering
    # so the Tkinter webcam loop never blocks during live speech.` }
            />
          </section>

          {/* Version Evolution */}
          <section>
            <SectionHeading
              num="05"
              title="Evolution Across v1 → v2 → v3"
              subtitle="Why this project spans three repositories and what fundamentally improved at each stage."
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                ['v1', 'facialrecognition', 'Initial prototype proving live webcam recognition and local attendance workflows on Windows.'],
                ['v2', 'FacialRecognition-v2', 'Expanded into modular detector files, video training utilities, DeepFace calibration, and initial Gemini Live integration.'],
                ['v3', 'FacialRecognition-v3', 'Added Windows dlib fix scripts, automated setup verification, YOLOv11n default upgrade, UI polish, and full installation docs.'],
              ].map(([ver, repo, desc]) => (
                <div key={ver} className="border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] mb-1" style={{ color: 'var(--accent)' }}>
                    {ver} · {repo}
                  </div>
                  <p className="text-sm text-[var(--fg-secondary)] leading-relaxed mt-2">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          <ProjectPager currentId="facial-recognition-v3" />
        </article>
      </main>

      <Footer />
    </div>
  );
}
