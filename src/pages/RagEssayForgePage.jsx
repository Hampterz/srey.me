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
import { RagPipelineDiagram } from '../components/ArchDiagrams';

const base = import.meta.env.BASE_URL || '/';

const AGENTS = [
  ['01', 'The Distiller', '/api/start_chat', 'Embeds the student draft using all-MiniLM-L6-v2, queries ChromaDB ("essays") for the top-5 closest accepted benchmark essays, and writes a hidden structural gap report.'],
  ['02', 'The Counselor', '/api/start_chat', 'Reads the hidden gap report privately, scores the draft (A–F), and returns constructive admissions-mentor critique without leaking raw benchmark essays.'],
  ['03', 'The Rewriter', '/api/rewrite', 'Streams a structural baseline rewrite over Server-Sent Events (SSE) using the distillation report and Counselor notes while keeping a grounded teenage voice.'],
  ['04', 'The Surgeon', '/api/agent4', 'Consumes structured red-flag JSON (AI gloss phrases, voice breaks, structural clichés) and patches only flagged spans — preserving 95%+ of the student’s vivid specifics.'],
  ['05', 'The Humanizer', '/api/humanize', 'Performs sentence-level RAG against the 546k-sentence `human_patterns` collection to calibrate rhythm, burstiness, and natural phrasing.'],
  ['06', 'The Examiner', '/api/essay/analyze', 'General academic pipeline grader (Middle School → Undergraduate) checking thesis clarity, argument flow, transitions, and evidence rigor.'],
  ['07', 'Academic Rewriter', '/api/essay/rewrite', 'Rebuilds paragraph logic and transitions based on the Examiner’s critique without hallucinating external facts.'],
  ['08', 'The Coach', '/api/essay/coach', 'Delivers a concise post-rewrite summary explaining the top 3 improvements made and a concrete writing habit to practice next.'],
];

export default function RagEssayForgePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <article className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <ProjectBreadcrumb
            index="02"
            category="AI & Vision"
            year="2026"
            status="Shipped"
          />

          <header className="space-y-5 mb-10">
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05] text-[var(--fg)]">
              RAG Essay Forge
            </h1>
            <p className="text-base sm:text-xl text-[var(--fg-secondary)] leading-relaxed max-w-3xl">
              A local-first, 8-agent academic writing and distillation workspace built in Python with FastAPI Server-Sent Events streaming, dual ChromaDB vector collections, Sentence Transformers embeddings, and OpenAI-compatible LM Studio inference.
            </p>
            <ProjectActions githubUrl="https://github.com/Hampterz/RAG-essay-forge" />
          </header>

          {/* Editorial Cover */}
          <figure className="border border-[var(--border)] bg-[var(--bg-elevated)] mb-12 overflow-hidden">
            <img
              src={`${base}images/rag-essay-forge.jpg`}
              alt="Dark architectural render of a staged retrieval and distillation pipeline"
              className="w-full h-auto block"
            />
            <figcaption className="px-4 py-2.5 border-t border-[var(--border)] font-mono-tech text-[11px] text-[var(--fg-secondary)]">
              FIG. 01 — Multi-stage local RAG architecture: dual ChromaDB stores feeding sequential LLM specialist agents.
            </figcaption>
          </figure>

          {/* Specs */}
          <section className="mb-16">
            <SectionHeading num="01" title="Core System Specifications" />
            <SpecGrid
              items={[
                ['Backend Server', 'FastAPI + SSE', 'app.py · 1,094 lines'],
                ['LLM Runtime', 'LM Studio (Local)', 'http://localhost:1234/v1'],
                ['Embedding Model', 'all-MiniLM-L6-v2', 'sentence-transformers'],
                ['Vector Database', 'ChromaDB Persistent', 'essay_db (2 collections)'],
                ['Collections', 'essays / human_patterns', '~200 essays · 546k sentences'],
                ['Frontend UI', 'HTML / CSS / JS', 'static/ (67 KB JS client)'],
              ]}
            />
          </section>

          {/* Architecture Diagram */}
          <section className="mb-16">
            <SectionHeading
              num="02"
              title="Dual-Pipeline Architecture"
              subtitle="Grounded directly in app.py, build_index.py, build_humanizer_index.py, and the archived critic_server.py council module."
            />
            <RagPipelineDiagram />
          </section>

          {/* All 8 Agents */}
          <section className="mb-16">
            <SectionHeading
              num="03"
              title="Breakdown of All 8 Specialist Agents"
              subtitle="Rather than throwing an essay into one giant prompt, responsibilities are separated into narrow, auditable stages backed by structured JSON payloads and Pydantic request schemas."
            />
            <div className="border-t border-[var(--border)] divide-y divide-[var(--border)] bg-[var(--bg-elevated)] border-x border-b">
              {AGENTS.map(([num, name, endpoint, desc]) => (
                <div key={num} className="p-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-5 items-start">
                  <div className="md:col-span-4 flex items-center gap-3">
                    <span className="font-mono-tech text-xs font-medium" style={{ color: 'var(--accent)' }}>
                      {num}
                    </span>
                    <div>
                      <div className="font-display font-bold text-base text-[var(--fg)]">{name}</div>
                      <code className="font-mono-tech text-[10px] text-[var(--fg-muted)]">{endpoint}</code>
                    </div>
                  </div>
                  <p className="md:col-span-8 text-sm text-[var(--fg-secondary)] leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Code Walkthrough */}
          <section className="mb-16 space-y-6">
            <SectionHeading
              num="04"
              title="Key Implementation Details (From Source)"
              subtitle="Real excerpts from the repository showing how ChromaDB initialization, SSE streaming, sentence indexing, and the optional multi-model critic jury work under the hood."
            />

            <CodeCard
              title="FastAPI Startup, Dual ChromaDB Collections &amp; SSE Helper"
              file="app.py"
              code={`chroma_client = chromadb.PersistentClient(path="essay_db")
collection = chroma_client.get_collection(name="essays")
embedding_model = SentenceTransformer("all-MiniLM-L6-v2")

# Agent 5 (Humanizer) sentence-level style collection
human_patterns_collection = chroma_client.get_collection(name="human_patterns")

# Local OpenAI-compatible LM Studio inference server
openai_client = OpenAI(base_url="http://localhost:1234/v1", api_key="lm-studio")

# Real newlines (\\n\\n) required for browser EventSource / SSE chunk parsing
def sse(payload: dict) -> str:
    return f"data: {json.dumps(payload)}\\n\\n"`}
            />

            <CodeCard
              title="Corpus Ingestion &amp; Regex Sentence Splitting"
              file="build_index.py · build_humanizer_index.py"
              code={`# build_index.py merges 3 benchmark CSV sources (dropping drafts < 100 chars):
csv_files = [
    "openessays_essays.csv",
    "collegebase_essays.csv",
    "essaysthatworked_essays.csv",
]

# build_humanizer_index.py avoids heavy NLTK deps with clean regex splitting:
def split_sentences(text: str) -> list[str]:
    text = re.sub(r'\\s+', ' ', text.strip())
    parts = re.split(r'(?<=[.!?])\\s+(?=[A-Z"\\u201c])', text)
    return [p.strip() for p in parts if len(p.strip()) >= 40]`}
            />

            <CodeCard
              title="Optional Multi-Model Red-Team Council (Archived)"
              file="critic_server.py"
              code={`# Runs a parallel Flask council (Mistral Small + Gemini 3 Flash) with strict
# JSON schema output flagging AI-isms ("delving", "tapestry", "multifaceted"),
# voice breaks, structural clichés, and forced transitions — then hands the
# verdict JSON to local Qwen / Agent 4 ("The Surgeon") for minimal patching.`}
            />
          </section>

          {/* Engineering Trade-offs */}
          <section>
            <SectionHeading num="05" title="Engineering Trade-Offs &amp; Design Decisions" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                ['Why Local Inference First?', 'Running via LM Studio on localhost:1234 keeps student drafts off third-party cloud APIs by default and eliminates per-token cost during multi-pass distillation loops.'],
                ['Why Two Separate ChromaDB Stores?', 'Whole-essay similarity works for structural benchmarking (essays), but fails at rhythm calibration. Indexing 546k individual sentences in human_patterns enables fine-grained style retrieval.'],
                ['Windows Console UTF-8 Fix', 'Reconfiguring sys.stdout / sys.stderr to UTF-8 at startup prevents cp1252 UnicodeEncodeError crashes when logging checkmarks and symbols during long streaming runs.'],
                ['Bring-Your-Own-Dataset Design', 'Raw essay CSVs and SQLite vector databases (essay_db) stay excluded via .gitignore; index builders recreate both collections deterministically on any machine.'],
              ].map(([title, body]) => (
                <div key={title} className="border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                  <h3 className="font-display font-bold text-base text-[var(--fg)] mb-2">{title}</h3>
                  <p className="text-sm text-[var(--fg-secondary)] leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </section>

          <ProjectPager currentId="rag-essay-forge" />
        </article>
      </main>

      <Footer />
    </div>
  );
}
