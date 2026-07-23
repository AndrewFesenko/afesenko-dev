export const LINKS = {
  github: "https://github.com/AndrewFesenko",
  linkedin: "https://www.linkedin.com/in/andrewfesenko",
  email: "andrewafesenko@gmail.com",
};

export const HERO = {
  eyebrow: "ANDREW FESENKO · COMPUTER ENGINEERING · UF '27",
  headline: "I build intelligent systems, from the circuit up.",
  sub: "Hardware, firmware, and the AI that runs on it. I bring up boards, write the firmware that drives them, and put intelligence on the device itself. Currently building prototype hardware at Motorola Solutions.",
};

export const CAPABILITIES = [
  {
    title: "Hardware & bring-up",
    body: "The bridge between design and production — board bring-up and debug, design-for-manufacturability feedback to design teams, and the fixtures and SMT programs that get real boards built and tested.",
    tags: ["BOARD BRING-UP", "DFM FEEDBACK", "SMT / FUJI FLEXA", "PTC CREO"],
    wide: true,
  },
  {
    title: "Embedded firmware",
    body: "C/C++ on ESP32-class parts, learned by building — sensor reads, motor control, PID loops, UART/GPIO plumbing between chips.",
    tags: ["C / C++", "ESP32", "PID CONTROL"],
    wide: false,
  },
  {
    title: "Digital design & FPGA",
    body: "SystemVerilog and VHDL through Quartus, ModelSim, and Vitis — coursework-deep now, headed toward computer architecture and chip design.",
    tags: ["SYSTEMVERILOG", "VHDL", "QUARTUS"],
    wide: false,
  },
  {
    title: "AI & perception",
    body: "Project-taught computer vision — YOLO pipelines, OpenCV, and the unglamorous work of getting models running against real camera feeds.",
    tags: ["YOLO / OPENCV", "PYTHON"],
    wide: false,
  },
  {
    title: "Software systems",
    body: "The stack around the hardware — TypeScript, Next.js, REST APIs, and dashboards that make embedded projects usable.",
    tags: ["TYPESCRIPT", "NEXT.JS", "REST APIS"],
    wide: false,
  },
];

export type Project = {
  name: string;
  domains: string[];
  award?: string;
  status?: string;
  summary: string;
  tech: string[];
  href?: string;
};

export const PROJECTS: Project[] = [
  {
    name: "Aegis",
    domains: ["EMBEDDED", "COMPUTER VISION", "FULL-STACK"],
    award: "SWAMPHACKS XI WINNER",
    summary:
      "PPE compliance in labs usually runs on trust. Aegis enforces it: a camera and YOLO model verify safety equipment at the door, an ESP32 handles RFID and PIN authentication over UART and GPIO, and a Flask + React dashboard tracks compliance events in real time.",
    tech: ["ESP32", "YOLO", "Python", "Flask", "React", "MongoDB"],
    href: "https://github.com/AndrewFesenko/Aegis",
  },
  {
    name: "Self-balancing cube",
    domains: ["CONTROLS", "EMBEDDED"],
    summary:
      "A cube that balances on an edge or a vertex. ESP32 reads an MPU6050 IMU and drives Nidec brushless motors through a PID loop, with Bluetooth calibration so the controller can be tuned live while the cube fights to stay upright.",
    tech: ["ESP32", "C++", "MPU6050", "PID", "3D printing"],
    href: "https://github.com/AndrewFesenko/self-balancing-cube",
  },
  {
    name: "Sensor fusion & mapping station",
    domains: ["EDGE AI", "PERCEPTION", "EMBEDDED"],
    status: "UP NEXT",
    summary:
      "A defense-inspired sensing platform — not a robot that moves, a system that understands. LiDAR, camera, and IMU fused on a Raspberry Pi + ESP32 stack to build real-time SLAM maps and detect objects, with a live dashboard for situational awareness.",
    tech: ["Raspberry Pi 5", "ESP32", "LiDAR", "ROS2", "SLAM", "YOLO"],
  },
  {
    name: "EchoHire",
    domains: ["AI", "FULL-STACK"],
    summary:
      "A mock-interview platform you talk to. A voice agent runs role-specific technical and behavioral interviews, Gemini generates structured feedback, and a dashboard tracks performance across sessions.",
    tech: ["Next.js", "TypeScript", "Firebase", "Gemini"],
    href: "https://github.com/AndrewFesenko/ai_mock_interview",
  },
];

export type Role = { title: string; dates?: string; line: string };

export const EXPERIENCE: { org: string; dates: string; roles: Role[] }[] = [
  {
    org: "Motorola Solutions",
    dates: "Jun 2026 — Present",
    roles: [
      {
        title: "NPI Engineering Intern",
        line: "First-article prototype builds and board bring-up for new radio platforms — DFM feedback to design teams and SMT process improvement, working the bridge between design and production.",
      },
    ],
  },
  {
    org: "UF GLaDE Lab",
    dates: "Feb 2025 — Present",
    roles: [
      {
        title: "Undergraduate Researcher",
        line: "VR simulations in Unity that teach engineering statics through interactive problem solving.",
      },
    ],
  },
  {
    org: "Palm Beach State College",
    dates: "Jun 2024 — May 2026",
    roles: [
      {
        title: "Application Support Specialist",
        dates: "Aug 2025 — May 2026",
        line: "Backend services and OAuth2 integrations automating student-services workflows.",
      },
      {
        title: "Web Development Intern",
        dates: "Jun 2024 — Jun 2025",
        line: "REST APIs and digital workflows for the college's website and mobile app.",
      },
    ],
  },
];

export const OTHER_PROJECTS = [
  {
    name: "Black Clover NLP",
    line: "Maps character networks and themes across an entire anime's scripts — and lets you chat with the main character via a custom-trained model.",
    tech: ["Python", "Hugging Face", "Scrapy", "NetworkX"],
    href: "https://github.com/AndrewFesenko/black_clover_nlp",
  },
  {
    name: "AI basketball analytics",
    line: "YOLOv8 player and ball tracking with zero-shot team assignment, mapped to a top-down court for possession and movement stats.",
    tech: ["Python", "OpenCV", "YOLOv8"],
    href: "https://github.com/AndrewFesenko/ai-basketball-analytics",
  },
  {
    name: "GatorChef",
    line: "Turns pantry photos and grocery receipts into budget-friendly meal plans for students, with OCR receipt parsing.",
    tech: ["React", "FastAPI", "Firebase"],
    href: "https://github.com/AndrewFesenko/GatorChef",
  },
  {
    name: "GRMR tutoring platform",
    line: "Tutoring platform for a nonprofit serving refugee and underserved K-12 learners — sign-up flows, lesson browsing, session management.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
  },
];

// images live in public/photos
export const OFF_THE_CLOCK_PHOTOS = [
  { src: "/photos/pc-build.jpg", label: "FIRST PC BUILD", status: "STILL RUNNING" },
  { src: "/photos/dog.jpg", label: "PROJECT SUPERVISOR", status: "ON DUTY" },
  { src: "/photos/welding.jpg", label: "FIRST WELD", status: "W/ DAD, YEARS AGO" },
  { src: "/photos/coc-base.jpg", label: "CLASH OF CLANS BASE", status: "NO REGRETS" },
  { src: "/photos/pcb.jpg", label: "FIRST SELF-DESIGNED PCB", status: "IT WORKED EVENTUALLY" },
];

export const OFF_THE_CLOCK = [
  { label: "CAR MOD W/ DAD", status: "LEDS DIED — NO KILL SWITCH" },
  { label: "ON REPEAT", status: "POLYPHIA / TYLER / DENZEL" },
  { label: "LANGUAGES (HUMAN)", status: "ENGLISH / RUSSIAN" },
  { label: "LEGO BUDGET", status: "EXCEEDED" },
];

export const RESUME_PATH = "/Andrew_Fesenko_Resume.pdf";

// switch href to v1.afesenko.com after the domain moves to vercel
export const ARCHIVE = [
  {
    version: "V1",
    years: "2025 — 2026",
    tech: "REACT · VITE · THREE.JS · GSAP",
    img: "/archive/v1.jpg",
    href: "https://www.afesenko.com",
  },
];
