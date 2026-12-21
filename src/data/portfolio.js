export const PROFILE = {
  name: 'Sreyas Rosh',
  handle: 'Hampterz',
  domain: 'srey.me',
  email: 'sreyas.rosh@gmail.com',
  github: 'https://github.com/Hampterz',
  linkedin: 'https://www.linkedin.com/in/sreyas-rosh-58750a239',
  heroImage: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8158.jpg',
  heroImageCaption: 'FIG. 01 — NOVA SM3 QUADRUPED · 12× DS3218 SERVOS · TEENSY 4.0',
};

export const CATEGORIES = [
  'All',
  'Robotics & Hardware',
  'AI & Vision',
  'Software',
  '3D',
];

export const PROJECTS = [
  {
    id: 'nova-sm3',
    index: '01',
    title: 'Nova SM3 Quadruped',
    subtitle: '12-servo SpotMicro-class robot dog built from scratch.',
    category: 'Robotics & Hardware',
    year: '2026',
    status: 'Active Build',
    featured: true,
    primaryLang: 'C++ / C',
    githubUrl: 'https://github.com/Hampterz/My-Nova-Robot-Project',
    caseStudyPath: '/projects/nova-sm3',
    image: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8158.jpg',
    imageAlt: 'Nova SM3 quadruped robot dog fully assembled with electronics bay',
    tags: ['C++', 'Teensy 4.0', 'Arduino Nano', 'PCA9685', 'NRF24L01', 'I2C'],
    summary:
      'Hardware and firmware build of the open-source NovaSM3 quadruped robot dog: dual-MCU control (Teensy 4.0 + Arduino Nano slave), 12 high-torque DS3218 servos driven over I2C via PCA9685, 12A step-down buck power rail, NRF24L01 wireless link, and manual per-joint home calibration.',
    highlights: [
      'Power rail verified with 12A DC-DC step-down buck converter and controller-first startup sequence.',
      'Diagnosed 9-blink crash loops and serial silence to firmware flags and library version pins.',
      'Derived custom mirrored home-position offsets for inverted front tibia servos (RFT: 482, LFT: 383).',
      'Documented the full build, wiring issues, and fixes in a first-person engineering write-up.',
    ],
    gallery: [
      {
        src: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8158.jpg',
        caption: 'Assembled electronics bay, buck converter, and 12 DS3218 servos powered up.',
      },
      {
        src: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8159.jpg',
        caption: 'Calibrated neutral stance on all four legs with verified center of gravity.',
      },
      {
        src: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8125.jpg',
        caption: 'Leg linkage and internal servo routing during assembly.',
      },
      {
        src: 'https://raw.githubusercontent.com/Hampterz/My-Nova-Robot-Project/main/images/IMG_8141.jpg',
        caption: 'Bench wiring and controller validation pass.',
      },
    ],
  },
  {
    id: 'rag-essay-forge',
    index: '02',
    title: 'RAG Essay Forge',
    subtitle: 'Local 8-agent academic writing & distillation pipeline.',
    category: 'AI & Vision',
    year: '2026',
    status: 'Shipped',
    featured: true,
    primaryLang: 'Python',
    githubUrl: 'https://github.com/Hampterz/RAG-essay-forge',
    visualType: 'rag',
    tags: ['Python', 'ChromaDB', 'LM Studio', 'FastAPI', 'Sentence Transformers'],
    summary:
      'Multi-agent Retrieval-Augmented Generation workspace running locally via LM Studio for privacy. Combines a 3-agent general essay pipeline (Examiner → Rewriter → Coach) with a 5-stage admissions distillation flow grounded against ~200 benchmark essays and a 546k-sentence human style corpus.',
    highlights: [
      'Vector retrieval over ChromaDB with sentence-transformers embeddings running 100% locally.',
      'Optional multi-model "Council" arbiter step (GPT-5.4 mini / Gemini 3 Flash / Qwen 3.5) to catch plastic AI phrasing.',
      'Surgical rewrite agent preserves 95%+ of the student’s original concrete details.',
      'FastAPI backend with dedicated web interface for Essay Helper, Distillation, and standalone Humanizer modes.',
    ],
  },
  {
    id: 'shuto-no-hesi',
    index: '03',
    title: 'Shuto No Hesi',
    subtitle: 'Retro multiplayer traffic-weaving arcade racer.',
    category: 'Software',
    year: '2026',
    status: 'Shipped',
    featured: false,
    primaryLang: 'TypeScript',
    githubUrl: 'https://github.com/Hampterz/shuto-no-hesi',
    visualType: 'shuto',
    tags: ['TypeScript', 'React 19', 'Three.js', 'Express', 'WebSockets', 'Docker'],
    summary:
      'High-speed 16-bit/32-bit pixel-art multiplayer traffic-weaving racer set on a rain-slicked Tokyo Shuto Expressway. Includes a Node/Express + WebSocket (`ws`) multiplayer server, Three.js rendering pipeline, and containerized deployment.',
    highlights: [
      'Real-time multiplayer state sync over WebSockets (`ws`) with Express server (`server.ts`).',
      'Built on React 19, Vite, Tailwind CSS v4, and Three.js.',
      'Dockerfile included for reproducible server deployment.',
    ],
  },
  {
    id: 'facial-recognition-v3',
    index: '04',
    title: 'FacialRecognition v3',
    subtitle: 'Multi-model real-time face detection & smart attendance.',
    category: 'AI & Vision',
    year: '2026',
    status: 'v3 Release',
    featured: false,
    primaryLang: 'Python',
    githubUrl: 'https://github.com/Hampterz/FacialRecognition-v3',
    visualType: 'vision',
    tags: ['Python', 'YOLOv11', 'RetinaFace', 'DeepFace', 'OpenCV', 'Google Sheets', 'Gemini Live'],
    summary:
      'Desktop computer vision application with dark-themed Tkinter GUI that tracks live attendance directly to Google Sheets, prevents duplicate logs, archives annotated photos, and supports swappable detection backends (YOLOv11 default, YOLOv8, RetinaFace, DeepFace).',
    highlights: [
      'Detection history smoothing reduces false positives and stabilizes live webcam tracking.',
      'Automated date-stamped attendance logging and duplicate prevention via `gspread` + Google Sheets.',
      'Optional facial analysis (emotion, age, gender) and voice interface via Gemini Live API.',
      'Third major iteration — evolved from v1 (`facialrecognition`) and v2 (`FacialRecognition-v2`).',
    ],
    relatedRepos: [
      { label: 'v3 (Current)', url: 'https://github.com/Hampterz/FacialRecognition-v3' },
      { label: 'v2 (Archive)', url: 'https://github.com/Hampterz/FacialRecognition-v2' },
      { label: 'v1 (Initial)', url: 'https://github.com/Hampterz/facialrecognition' },
    ],
  },
  {
    id: 'raspberry-pi-nas',
    index: '05',
    title: 'Raspberry Pi NAS Server',
    subtitle: 'RAID 1 Linux storage build with SMB3 & automated monitoring.',
    category: 'Robotics & Hardware',
    year: '2025',
    status: 'Documented',
    featured: false,
    primaryLang: 'Linux / Python',
    caseStudyPath: '/projects/raspberry-pi-nas',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1000&h=640&fit=crop',
    imageAlt: 'Raspberry Pi hardware circuit board',
    tags: ['Raspberry Pi 4', 'Linux', 'RAID 1', 'mdadm', 'Samba', 'Docker', 'Python'],
    summary:
      'Self-hosted Network Attached Storage build on a Raspberry Pi 4 (8GB) with dual 2TB WD Red drives in RAID 1 via `mdadm`, hardened with UFW/Fail2ban, tuned SMB3 file sharing, automated `rsync` backups, and Python health monitoring.',
    highlights: [
      'Dual-drive RAID 1 mirroring with persistent `mdadm.conf` and `initramfs` boot verification.',
      'Tuned Samba (`SMB3`, enlarged socket buffers) for faster cross-platform LAN transfers.',
      'Active cooling added after heavy I/O pushed CPU temps past 80°C.',
      'Full reproducible setup walkthrough and config files included in the case study.',
    ],
  },
  {
    id: 'nebula-app-store',
    index: '06',
    title: 'Nebula App Store',
    subtitle: 'Community app store repository for Umbrel.',
    category: 'Software',
    year: '2026',
    status: 'Shipped',
    featured: false,
    primaryLang: 'YAML / Docker',
    githubUrl: 'https://github.com/Hampterz/nebula-app-store',
    visualType: 'umbrel',
    tags: ['Umbrel', 'Docker Compose', 'YAML', 'Self-Hosting'],
    summary:
      'Custom Umbrel Community App Store manifest (`umbrel-app-store.yml`) enabling one-click installation of packaged self-hosted applications directly from the Umbrel App Store dashboard.',
    highlights: [
      'Standardized `umbrel-app-store.yml` registry structure compatible with Umbrel community store imports.',
      'Containerized service packaging via Docker Compose manifests.',
      'Simple add-by-GitHub-URL installation flow directly inside Umbrel.',
    ],
  },
  {
    id: '3d-assets',
    index: '07',
    title: '3D Assets Library',
    subtitle: 'Public repository of 11 automotive `.glb` 3D models.',
    category: '3D',
    year: '2026',
    status: 'Public Repo',
    featured: false,
    primaryLang: 'GLB / glTF',
    githubUrl: 'https://github.com/Hampterz/3d-assets',
    visualType: 'assets3d',
    anchorLink: '#garage',
    tags: ['Blender', 'GLB / glTF', 'Three.js', 'Low-Poly', 'Automotive'],
    summary:
      'Public collection of 11 `.glb` automotive models — from compact JDM classics (`mazda-rx7.glb`, `toyota-ae86.glb`) to exotics and patrol variants (`ferrari-f40.glb`, `grotti-cheetah-classic.glb`) — hosted for direct WebGL and game engine use.',
    highlights: [
      'All 11 `.glb` models are previewable live in the interactive 3D Garage below.',
      'Lightweight assets down to 400 KB (`mazda-rx7.glb`) for fast web loading.',
      'Served cleanly over GitHub Raw CDN for real-time Three.js `GLTFLoader` pipelines.',
    ],
  },
  {
    id: 'srey-me',
    index: '08',
    title: 'srey.me',
    subtitle: 'This portfolio — redesigned from scratch and CI-deployed.',
    category: 'Software',
    year: '2026',
    status: 'Live',
    featured: false,
    primaryLang: 'React / Vite',
    githubUrl: 'https://github.com/Hampterz/srey.me',
    visualType: 'portfolio',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Three.js', 'GitHub Actions'],
    summary:
      'Rebuilt from the ground up as a fast, zero-bloat engineering portfolio replacing a noisy template. Features dynamic Three.js GLB inspection, theme switching, SPA subpath routing for GitHub Pages, and automated CI builds.',
    highlights: [
      'Automated build and publish pipeline via GitHub Actions to GitHub Pages.',
      'Base-path aware React Router + `404.html` fallback for seamless deep links.',
      'Zero tracking scripts, zero external bloat, crisp dark & light architectural themes.',
    ],
  },
];

export const MODELS_3D = [
  { file: 'mazda-rx7.glb', label: 'Mazda RX-7', size: '409 KB', bytes: 408876 },
  { file: 'toyota-ae86.glb', label: 'Toyota AE86', size: '931 KB', bytes: 931332 },
  { file: 'low-poly-car.glb', label: 'Low-Poly Car', size: '1.9 MB', bytes: 1971356 },
  { file: 'cop-car-thunderbolt-96.glb', label: 'Thunderbolt 96 Patrol', size: '7.3 MB', bytes: 7258268 },
  { file: 'thunderbolt-96.glb', label: 'Thunderbolt 96', size: '7.4 MB', bytes: 7423156 },
  { file: 'kiri-94-racemod.glb', label: 'Kiri 94 Racemod', size: '7.5 MB', bytes: 7519232 },
  { file: 'jdm-sport-99.glb', label: 'JDM Sport 99', size: '7.5 MB', bytes: 7534464 },
  { file: 'nfr-90.glb', label: 'NFR 90', size: '7.6 MB', bytes: 7628196 },
  { file: 'cop-car-gallo-99.glb', label: 'Gallo 99 Patrol', size: '7.7 MB', bytes: 7724696 },
  { file: 'grotti-cheetah-classic.glb', label: 'Cheetah Classic', size: '12.4 MB', bytes: 12408104 },
  { file: 'ferrari-f40.glb', label: 'Ferrari F40', size: '33.7 MB', bytes: 33678592 },
];

export const MODEL_BASE_URL = 'https://raw.githubusercontent.com/Hampterz/3d-assets/main/';

export const STACK_GROUPS = [
  {
    code: '01',
    title: 'Robotics & Hardware',
    items: [
      'C / C++',
      'Teensy 4.0',
      'Arduino Nano',
      'PCA9685 PWM / I2C',
      'NRF24L01 Wireless',
      'Raspberry Pi 4',
      'Power Electronics',
      'Servo Calibration',
    ],
  },
  {
    code: '02',
    title: 'AI & Computer Vision',
    items: [
      'Python',
      'YOLOv11 / YOLOv8',
      'RetinaFace & DeepFace',
      'OpenCV',
      'ChromaDB Vector RAG',
      'Sentence Transformers',
      'Local LLMs (LM Studio)',
      'Gemini Live API',
    ],
  },
  {
    code: '03',
    title: 'Web, Servers & Ops',
    items: [
      'TypeScript',
      'React & Vite',
      'Tailwind CSS',
      'Express & WebSockets',
      'FastAPI',
      'Docker & Umbrel',
      'Linux / RAID 1 / Samba',
      'Git & GitHub Actions',
    ],
  },
  {
    code: '04',
    title: '3D & Visualization',
    items: [
      'Blender',
      'glTF / GLB Pipelines',
      'Three.js',
      'Low-Poly Modeling',
      'Automotive Assets',
      'Real-Time Shaders',
    ],
  },
];

export const NOTES = [
  {
    id: 'nova-sm3-note',
    date: '2026',
    readTime: '6 min read',
    tag: 'ROBOTICS BUILD LOG',
    title: 'Building a 12-Servo Robot Dog from Scratch — and Everything That Went Wrong',
    excerpt:
      'Power rails, 9-blink crash loops, mirrored front tibia calibration math, and debugging NRF24L01 wireless control on the Nova SM3.',
    to: '/projects/nova-sm3',
  },
  {
    id: 'rpi-nas-note',
    date: '2025',
    readTime: '5 min read',
    tag: 'LINUX CASE STUDY',
    title: 'Raspberry Pi 4 RAID 1 NAS: Storage, SMB3 Tuning & Thermal Fixes',
    excerpt:
      'A practical walkthrough covering mdadm arrays, Samba throughput optimization, active cooling, firewall hardening, and automated rsync backups.',
    to: '/projects/raspberry-pi-nas',
  },
];

export const NOVA_STATUS = [
  { done: true, text: 'Power system fully wired and verified' },
  { done: true, text: 'Teensy 4.0 running NovaSM3 firmware' },
  { done: true, text: 'Arduino Nano running slave sensor firmware' },
  { done: true, text: 'PCA9685 communicating with Teensy via I2C' },
  { done: true, text: 'Serial Monitor working on both boards' },
  { done: true, text: 'Servo calibration code running, home positions measured' },
  { done: true, text: 'NRF24L01 transmitter wired on breadboard and detecting radio' },
  { done: 'wip', text: 'Front tibia servo orientations corrected in software' },
  { done: 'wip', text: 'NRF24L01 wireless link between transmitter and robot' },
  { done: false, text: 'Full walking gait testing' },
  { done: false, text: 'End-to-end wireless control from laptop' },
];

export const NOVA_LESSONS = [
  {
    title: 'Check polarity before powering on.',
    body: 'Ten seconds with a multimeter beats replacing components and waiting on shipping. No exceptions.',
  },
  {
    title: 'Never glue servo horns.',
    body: 'The center screw is there for a reason — you will need to reposition horns during calibration.',
  },
  {
    title: 'Home servos before assembly.',
    body: 'Use a servo tester to center all 12 servos first, then assemble each leg around them. Reverse order creates painful offset math.',
  },
  {
    title: 'Controller first, then servos.',
    body: 'Power sequencing matters. Always let the Teensy boot and initialize PWM before feeding servo power.',
  },
  {
    title: 'Read the code before blaming hardware.',
    body: 'The 9-blink crash loop looked like a dead board — it was one line of code. Blank Serial output was a debug flag set to 0.',
  },
  {
    title: 'Pin library versions.',
    body: 'The original NovaSM3 code dates back to 2021. Updating libraries blindly breaks assumptions; downgrade when needed.',
  },
];
