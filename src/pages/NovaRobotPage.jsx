import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Github, Wrench } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { NOVA_LESSONS, NOVA_STATUS } from '../data/portfolio';

const GALLERY = [
  {
    src: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8158.jpg',
    caption: 'FIG. 01 — Fully assembled electronics bay, 12A buck converter, and 12× DS3218 servos.',
  },
  {
    src: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8159.jpg',
    caption: 'FIG. 02 — Calibrated neutral stance on all four legs after offset adjustment.',
  },
  {
    src: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8125.jpg',
    caption: 'FIG. 03 — Leg linkage assembly and internal wire routing.',
  },
  {
    src: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8141.jpg',
    caption: 'FIG. 04 — Bench wiring and power distribution testing.',
  },
];

export default function NovaRobotPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--fg-secondary)] hover:text-[var(--accent)] transition-colors mb-10"
          >
            <ArrowLeft size={13} />
            Back to Portfolio
          </Link>

          <div className="space-y-4 mb-10">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)] flex items-center gap-3">
              <span style={{ color: 'var(--accent)' }}>BUILD LOG</span>
              <span>·</span>
              <span>NOVA SM3 QUADRUPED</span>
              <span>·</span>
              <span>2026</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06] text-[var(--fg)]">
              I Built a Robot Dog from Scratch — Here&apos;s Everything That Went Wrong
            </h1>
            <p className="text-base sm:text-lg text-[var(--fg-secondary)] leading-relaxed">
              My hardware and firmware build of the open-source NovaSM3 (SpotMicro class) — a 12-servo quadruped powered by a Teensy 4.0, Arduino Nano slave, PCA9685 PWM driver, and NRF24L01 wireless link.
            </p>
            <div className="pt-2">
              <a
                href="https://github.com/Hampterz/My-Nova-Robot-Project"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--border-strong)] font-mono-tech text-xs uppercase tracking-[0.06em] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Github size={14} />
                Full README &amp; Firmware on GitHub
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Hero photo */}
          <figure className="border border-[var(--border)] bg-[var(--bg-elevated)] mb-12">
            <img
              src={GALLERY[0].src}
              alt="Nova SM3 quadruped robot dog"
              className="w-full h-auto block"
            />
            <figcaption className="px-4 py-2.5 border-t border-[var(--border)] font-mono-tech text-[11px] text-[var(--fg-secondary)]">
              {GALLERY[0].caption}
            </figcaption>
          </figure>

          {/* Hardware Specs */}
          <section className="mb-14">
            <h2 className="font-display text-2xl font-bold tracking-tight mb-5">
              Hardware Architecture
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[var(--border)]">
              {[
                ['Primary MCU', 'Teensy 4.0'],
                ['Sensor Co-Processor', 'Arduino Nano (Slave Firmware)'],
                ['Servo Driver', 'PCA9685 16-Channel PWM over I2C'],
                ['Actuators', '12× DS3218 High-Torque Servos'],
                ['Power Regulation', '12A DC-DC Buck + XL6009 Buck-Boost'],
                ['Wireless Link', 'NRF24L01 2.4 GHz Transceiver'],
              ].map(([label, val]) => (
                <div key={label} className="p-4 border-r border-b border-[var(--border)] bg-[var(--bg-elevated)]">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)]">
                    {label}
                  </div>
                  <div className="font-mono-tech text-sm text-[var(--fg)] mt-1">
                    {val}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Calibration note */}
          <section className="mb-14 border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] mb-2" style={{ color: 'var(--accent)' }}>
              CALIBRATION MATH
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight mb-3">
              Mirrored Front Tibia Offsets
            </h2>
            <p className="text-sm sm:text-[15px] text-[var(--fg-secondary)] leading-relaxed mb-4">
              To compensate for inverted front tibia mounting orientations, software limits in <code className="font-mono-tech text-xs px-1 py-0.5 bg-[var(--bg)] border border-[var(--border)]">servoLimit[][]</code> were swapped and neutral home values recalculated directly:
            </p>
            <div className="font-mono-tech text-xs sm:text-sm bg-[var(--bg)] border border-[var(--border)] p-4 space-y-1.5 text-[var(--fg)]">
              <div>RFT (Right Front Tibia): 375 + 617 − 510 = <span style={{ color: 'var(--accent)' }}>482</span></div>
              <div>LFT (Left Front Tibia):  425 + 183 − 225 = <span style={{ color: 'var(--accent)' }}>383</span></div>
            </div>
          </section>

          {/* Lessons */}
          <section className="mb-14">
            <h2 className="font-display text-2xl font-bold tracking-tight mb-5">
              What I Learned the Hard Way
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {NOVA_LESSONS.map((l, i) => (
                <div key={l.title} className="border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] mb-2" style={{ color: 'var(--accent)' }}>
                    0{i + 1}
                  </div>
                  <h3 className="font-display font-bold text-base text-[var(--fg)] mb-1.5">
                    {l.title}
                  </h3>
                  <p className="text-sm text-[var(--fg-secondary)] leading-relaxed">
                    {l.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Status Checklist */}
          <section className="mb-14">
            <h2 className="font-display text-2xl font-bold tracking-tight mb-5">
              Current Build Status
            </h2>
            <div className="border border-[var(--border)] divide-y divide-[var(--border)] bg-[var(--bg-elevated)]">
              {NOVA_STATUS.map((item) => (
                <div key={item.text} className="px-4 py-3 flex items-center gap-3 text-sm">
                  {item.done === true && (
                    <Check size={14} className="shrink-0 text-emerald-500" />
                  )}
                  {item.done === 'wip' && (
                    <Wrench size={14} className="shrink-0" style={{ color: 'var(--accent)' }} />
                  )}
                  {item.done === false && (
                    <span className="w-3.5 h-3.5 border border-[var(--border-strong)] shrink-0 inline-block" />
                  )}
                  <span className={item.done === false ? 'text-[var(--fg-muted)]' : 'text-[var(--fg)]'}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Gallery */}
          <section>
            <h2 className="font-display text-2xl font-bold tracking-tight mb-5">
              Build Gallery
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {GALLERY.slice(1).map((g) => (
                <figure key={g.src} className="border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={g.src} alt={g.caption} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <figcaption className="px-3.5 py-2.5 border-t border-[var(--border)] font-mono-tech text-[10px] text-[var(--fg-secondary)]">
                    {g.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
