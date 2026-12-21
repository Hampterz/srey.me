import React from 'react';
import { Check, Wrench } from 'lucide-react';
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
import { NovaPowerDiagram } from '../components/ArchDiagrams';

const BUILD_PHOTOS = [
  {
    src: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8159.jpg',
    caption: 'FIG. 02 — Completed quadruped standing square on all four legs with calibrated neutral stance.',
  },
  {
    src: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8128.jpg',
    caption: 'FIG. 03 — 3D-printed chassis and leg skeleton dry-fit assembly.',
  },
  {
    src: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8125.jpg',
    caption: 'FIG. 04 — Evolution of the custom Nova SM3 PCB shield with Teensy 4.0 and IMU headers.',
  },
  {
    src: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8143.jpg',
    caption: 'FIG. 05 — Bench-testing the 11.1V 3S LiPo feed through the aluminum-heatsink buck converter.',
  },
  {
    src: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8141.jpg',
    caption: 'FIG. 06 — Front head housing with integrated DFPlayer Pro USB-C audio board and speaker.',
  },
  {
    src: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8156.jpg',
    caption: 'FIG. 07 — Overhead chassis wiring harness, XT60 battery leads, and servo cable routing.',
  },
  {
    src: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8069.jpg',
    caption: 'FIG. 08 — Teensy 4.0 soldered into the custom shield with high-current screw terminals.',
  },
  {
    src: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8157.jpg',
    caption: 'FIG. 09 — Front leg servo joint close-up during manual PWM zeroing.',
  },
];

const LESSONS = [
  {
    num: '01',
    title: 'Wire gauge matters under servo stall load.',
    body: 'Rule settled on: 14 AWG battery leads, 18 AWG for every high-current power rail (12 DS3218 servos can pull 1–2A each under load), and 22 AWG strictly for logic and signal lines.',
  },
  {
    num: '02',
    title: 'PCA9685 has TWO separate power inputs.',
    body: 'Side-header VCC feeds only the logic chip (5V). The green screw terminal feeds all 12 servos (6.8V). Wiring logic alone leaves the servos completely dead.',
  },
  {
    num: '03',
    title: 'Never glue servo horns.',
    body: 'Supergluing horns prevented mechanical re-centering when joints were off-angle and stripped screw recesses during teardown. Always use the included horn screw only.',
  },
  {
    num: '04',
    title: 'Always read the firmware before blaming hardware.',
    body: 'Blank Serial Monitor output came from `const byte debug = 0` disabling `Serial.begin()`. The 9-blink watchdog crash loop came from `nrf_radio.begin()` hitting an infinite `while (1) {}` trap.',
  },
  {
    num: '05',
    title: 'Home every servo before building the legs.',
    body: 'Centering all 12 servos on a servo tester prior to mounting eliminates extreme spline offset errors and keeps software calibration within safe physical end-stops.',
  },
  {
    num: '06',
    title: 'Pin library versions & check polarity first.',
    body: 'Legacy 2021 NovaSM3 code breaks on newer Arduino library versions — downgrade when behavior shifts. Always verify polarity with a multimeter for 10 seconds before flipping power.',
  },
];

const STATUS_ITEMS = [
  { state: 'done', text: 'Mechanical 3D-printed chassis, legs, head housing, and hardware assembly completed' },
  { state: 'done', text: 'Dual-rail power architecture wired and verified (6.81V servo bus + 5.42V logic rail)' },
  { state: 'done', text: 'Custom PCB shield soldered with Teensy 4.0, Arduino Nano slave, and MPU-6050 IMU' },
  { state: 'done', text: 'PCA9685 configured at 25 MHz oscillator / 60 Hz PWM for digital DS3218 servos' },
  { state: 'done', text: 'Built custom interactive single-leg manual calibration firmware (Nova-SM3-calibrate)' },
  { state: 'done', text: 'Measured neutral stance calibrated across all 4 legs including inverted front tibia math' },
  { state: 'done', text: 'NRF24L01 radio link & full robot build completed' },
  { state: 'next', text: 'Fine-tuning walking gaits, balance response, and joint smoothness' },
  { state: 'next', text: 'Adding onboard camera module for upcoming vision & perception features' },
];

export default function NovaRobotPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <article className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <ProjectBreadcrumb
            index="01"
            category="Robotics & Hardware"
            year="2026"
            status="Completed · Fine-Tuning"
          />

          {/* Header */}
          <header className="space-y-5 mb-10">
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05] text-[var(--fg)]">
              Nova SM3 Quadruped Robot Dog
            </h1>
            <p className="text-base sm:text-xl text-[var(--fg-secondary)] leading-relaxed max-w-3xl">
              My fully completed 12-servo SpotMicro-class robot dog built from scratch on a Teensy 4.0, Arduino Nano slave, PCA9685 PWM driver, custom PCB shield, and dual-rail LiPo power system — now fine-tuning gaits and adding an onboard camera module soon.
            </p>
            <ProjectActions githubUrl="https://github.com/Hampterz/My-Nova-Robot-Project" />
          </header>

          {/* Hero photo */}
          <figure className="border border-[var(--border)] bg-[var(--bg-elevated)] mb-12 overflow-hidden">
            <img
              src="https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8158.jpg"
              alt="Completed Nova SM3 quadruped robot dog powered up"
              className="w-full h-auto block"
            />
            <figcaption className="px-4 py-2.5 border-t border-[var(--border)] font-mono-tech text-[11px] text-[var(--fg-secondary)]">
              FIG. 01 — Completed Nova SM3 with electronics bay, high-current buck converter, DFPlayer Pro head assembly, and 12× high-torque DS3218 servos.
            </figcaption>
          </figure>

          {/* Key Specs */}
          <section className="mb-16">
            <SectionHeading num="01" title="Hardware &amp; Control Specifications" />
            <SpecGrid
              items={[
                ['Primary MCU', 'Teensy 4.0', 'NovaSM3 kinematics & radio'],
                ['Co-Processor', 'Arduino Nano', 'Slave sensor firmware'],
                ['Servo Driver', 'PCA9685 (I2C)', '25 MHz osc · 60 Hz digital PWM'],
                ['Actuators', '12× DS3218', '3 DOF per leg (Coxa / Femur / Tibia)'],
                ['Power Rails', '6.81V / 5.42V DC', '11.1V 3S LiPo → Dual Buck Converters'],
                ['Audio & RF', 'NRF24L01 + DFPlayer', '2.4 GHz link + USB-C speaker head'],
              ]}
            />
          </section>

          {/* Power & Bus Diagram */}
          <section className="mb-16">
            <SectionHeading
              num="02"
              title="Power Distribution &amp; Bus Architecture"
              subtitle="Designed around strict separation between high-current servo rails and sensitive 5V logic, using 14 AWG battery leads, 18 AWG power runs, and 22 AWG signal wiring."
            />
            <NovaPowerDiagram />
          </section>

          {/* Calibration Deep Dive */}
          <section className="mb-16 space-y-6">
            <SectionHeading
              num="03"
              title="Why Automatic Calibration Failed — Building Nova-SM3-calibrate"
              subtitle="The original automatic routine powered all 12 high-torque servos at once and swept hardcoded limits blindly, risking leg collisions and stripped splines. I replaced it with an isolated single-leg interactive tool over Serial (19200 baud)."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-5 space-y-2">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em]" style={{ color: 'var(--accent)' }}>
                  PROBLEM // BLIND SWEEPING
                </div>
                <h3 className="font-display font-bold text-lg text-[var(--fg)]">
                  Mechanical Variance Breaks Hardcoded Limits
                </h3>
                <p className="text-sm text-[var(--fg-secondary)] leading-relaxed">
                  3D-printing tolerances, 25T spline teeth offsets, and inverted servo mounts mean default home positions slam joints straight into the printed frame. Automatic calibration has no feedback to know when a leg is truly square and orthogonal.
                </p>
              </div>
              <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-5 space-y-2">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em]" style={{ color: 'var(--accent)' }}>
                  SOLUTION // ISOLATED SINGLE-LEG TOOL
                </div>
                <h3 className="font-display font-bold text-lg text-[var(--fg)]">
                  Pinpoint Tick-by-Tick Zeroing
                </h3>
                <p className="text-sm text-[var(--fg-secondary)] leading-relaxed">
                  All 12 servos boot unpowered (<code className="font-mono-tech text-xs px-1 bg-[var(--bg)]">0, 0</code>). Selecting <code className="font-mono-tech text-xs px-1 bg-[var(--bg)]">leg1</code>–<code className="font-mono-tech text-xs px-1 bg-[var(--bg)]">leg4</code> powers only the 3 joints on that leg, lets you jog individual PWM ticks (e.g., <code className="font-mono-tech text-xs px-1 bg-[var(--bg)]">1 320</code>), discover safe min/max stops, and print a ready-to-paste <code className="font-mono-tech text-xs px-1 bg-[var(--bg)]">servoHome[]</code> array with <code className="font-mono-tech text-xs px-1 bg-[var(--bg)]">done</code>.
                </p>
              </div>
            </div>

            <CodeCard
              title="PCA9685 Digital Servo Timing &amp; Measured Neutral Stance"
              file="NovaServos.h · Teensy 4.0"
              code={`// Digital DS3218 servos expect 60 Hz PWM (not 50 Hz analog default)
pwm1.setOscillatorFrequency(25000000);  // 25 MHz internal oscillator
pwm1.setPWMFreq(60);                    // 60 Hz PWM update rate

// Default values from original upstream project:
float servoHome[TOTAL_SERVOS] = {
  328, 280, 520,   // RF (Coxa, Femur, Tibia)
  370, 472, 280,   // LF (Coxa, Femur, Tibia)
  375, 331, 370,   // RR (Coxa, Femur, Tibia)
  374, 451, 213,   // LR (Coxa, Femur, Tibia)
};

// Actual measured physical neutral values via Nova-SM3-calibrate:
float servoHome[TOTAL_SERVOS] = {
  390, 290, 580,   // RFx
  390, 510, 250,   // LFx
  420, 210, 560,   // RRx
  400, 540, 250,   // LRx
};`}
            />

            <CodeCard
              title="Software Inversion for 180° Flipped Front Tibia Servos"
              file="Calibration Math"
              code={`// Because front tibia joints were mounted opposite CAD orientation,
// software limits in servoLimit[][] were swapped and home inverted:
//
//   inverted_home = min + max - current_home
//
// RFT (Right Front Tibia): 375 + 617 - 510 = 482
// LFT (Left Front Tibia):  425 + 183 - 225 = 383`}
            />
          </section>

          {/* Build Debugging & Lessons */}
          <section className="mb-16">
            <SectionHeading
              num="04"
              title="Debugging Notes &amp; Lessons Learned"
              subtitle="Every major failure encountered across power distribution, radio addressing, Serial initialization, and mechanical assembly — and how each was fixed."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {LESSONS.map((l) => (
                <div key={l.num} className="border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] mb-2" style={{ color: 'var(--accent)' }}>
                    NOTE {l.num}
                  </div>
                  <h3 className="font-display font-bold text-base text-[var(--fg)] mb-2">
                    {l.title}
                  </h3>
                  <p className="text-sm text-[var(--fg-secondary)] leading-relaxed">
                    {l.body}
                  </p>
                </div>
              ))}
            </div>

            <CodeCard
              title="NRF24L01 Pipe Addressing &amp; Teensy Watchdog Trap"
              file="Teensy Firmware Diagnosis"
              code={`// 1) Teensy blinks 9x repeatedly → watchdog reset from infinite trap:
if (!nrf_radio.begin()) {
  if (debug8) Serial.println(F("radio hardware is not responding!!"));
  while (1) {}  // Triggered when NRF24L01 wasn't detected on SPI
}

// 2) Pipe mismatch fix:
// Robot sets radioNumber = 1 (reads address[0] = "1Node")
// Transmitter MUST use radioNumber = 0 to write to "1Node".

// 3) Silent Serial Monitor fix in Arduino IDE 2.x:
const byte debug = 1;  // Enables Serial.begin() (default 0 skips it)
delay(3000);           // Allows time to attach usb:80003/0/0/1 monitor`}
            />
          </section>

          {/* Current Status & Next Upgrades */}
          <section className="mb-16">
            <SectionHeading
              num="05"
              title="Current Status &amp; What's Next"
              subtitle="The quadruped build is fully complete. Current work focuses on gait smoothness tuning and integrating a camera module for onboard vision."
            />
            <div className="border border-[var(--border)] divide-y divide-[var(--border)] bg-[var(--bg-elevated)]">
              {STATUS_ITEMS.map((item) => (
                <div key={item.text} className="px-4 sm:px-5 py-3.5 flex items-start gap-3 text-sm">
                  {item.state === 'done' ? (
                    <Check size={15} className="shrink-0 mt-0.5 text-emerald-500" />
                  ) : (
                    <Wrench size={15} className="shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
                  )}
                  <span className="text-[var(--fg)]">
                    {item.text}
                    {item.state === 'next' && (
                      <span
                        className="ml-2 font-mono-tech text-[10px] uppercase tracking-[0.06em] px-1.5 py-0.5 border border-[var(--accent)]/40 bg-[var(--accent-soft)]"
                        style={{ color: 'var(--accent)' }}
                      >
                        Up Next
                      </span>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Full Build Gallery */}
          <section>
            <SectionHeading num="06" title="Full Build Gallery" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BUILD_PHOTOS.map((p) => (
                <figure key={p.src} className="border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden bg-[var(--bg-subtle)]">
                    <img src={p.src} alt={p.caption} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <figcaption className="px-3.5 py-2.5 border-t border-[var(--border)] font-mono-tech text-[10px] text-[var(--fg-secondary)] leading-relaxed">
                    {p.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <ProjectPager currentId="nova-sm3" />
        </article>
      </main>

      <Footer />
    </div>
  );
}
