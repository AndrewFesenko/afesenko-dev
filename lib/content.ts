export const LINKS = {
	email: "andrewafesenko@gmail.com",
	linkedin: "https://www.linkedin.com/in/andrewfesenko",
	github: "https://github.com/AndrewFesenko",
	resume: "/Andrew_Fesenko_Resume.pdf",
};

export type Status = "done" | "in progress" | "starting" | "scheduled" | "open";

export const TRAVELER: { op: string; station: string; detail: string; status: Status; label?: string; href?: string }[] = [
	{ op: "10", station: "Palm Beach State College", detail: "Web dev, then app support", status: "done" },
	{ op: "20", station: "UF GLaDE Lab", detail: "VR research", status: "in progress" },
	{ op: "30", station: "First PCB", detail: "Self-balancing cube", status: "done", href: "#cube" },
	{ op: "40", station: "Motorola Solutions", detail: "NPI prototype builds", status: "done", href: "#motorola" },
	{ op: "50", station: "Lockheed Martin project", detail: "Team lead, UF senior design", status: "in progress", href: "#flash" },
	{ op: "60", station: "GW Jets", detail: "Web developer", status: "in progress", href: "#gwjets" },
	{ op: "70", station: "Sentry Operations", detail: "UAS Software & Test Engineer", status: "in progress", href: "#sentry" },
	{ op: "80", station: "University of Florida", detail: "B.S. Computer Engineering", status: "scheduled" },
	{ op: "90", station: "Next station", detail: "To be seen", status: "open", label: "mystery", href: "#contact" },
];

export type StoryMeta = {
	id: string;
	short: string;
	op: string;
	when: string;
	goal: string;
	result?: string;
	decision?: string;
	tags: string[];
	status: Status;
	statusLabel?: string;
	link?: { href: string; label: string };
	next: { op: string; label: string; href: string };
};

export const STORIES: StoryMeta[] = [
	{
		id: "cube",
		short: "PCB",
		op: "30",
		when: "2025",
		goal: "Designing my first PCB, and finding out why it didn’t work",
		result: "It balances on an edge and on a single corner.",
		decision: "Lay out my own PCB in KiCad instead of copying the reference build’s wiring.",
		tags: ["Personal project", "Solo", "Hardware", "KiCad"],
		status: "done",
		statusLabel: "balances",
		link: { href: "https://github.com/AndrewFesenko/self-balancing-cube", label: "Code on GitHub" },
		next: { op: "40", label: "Motorola", href: "#motorola" },
	},
	{
		id: "motorola",
		short: "Motorola",
		op: "40",
		when: "Summer 2026",
		goal: "Taking a camera test from five steps to one",
		result: "The technician loads the camera and the fixture does the rest.",
		decision: "Replace the camera line’s manual serial scanning and per-unit setup with a fixture that runs each bay on its own.",
		tags: ["Internship", "Manufacturing", "Cross-functional"],
		status: "done",
		statusLabel: "complete",
		next: { op: "50", label: "Lockheed Martin", href: "#flash" },
	},
	{
		id: "flash",
		short: "Lockheed",
		op: "50",
		when: "Aug 2026 – now",
		goal: "Helping chip engineers spend less time on design errors",
		result: "From an open question to a working prototype in one semester.",
		decision: "Start with what mattered most to Lockheed’s engineers instead of trying to automate everything.",
		tags: ["Senior design", "Lockheed Martin sponsor", "Team lead of 6"],
		status: "in progress",
		next: { op: "70", label: "Sentry", href: "#sentry" },
	},
	{
		id: "sentry",
		short: "Sentry",
		op: "70",
		when: "Dec 2026 – now",
		goal: "Leading test events for an uncrewed aircraft",
		tags: ["Lead engineer", "UAS", "Test and simulation"],
		status: "in progress",
		link: { href: "https://sentryoperations.com", label: "sentryoperations.com" },
		next: { op: "90", label: "Next station", href: "#contact" },
	},
];

export const story = (id: string) => STORIES.find((s) => s.id === id)!;

export type Project = {
	group: "Products I’ve built" | "Chips and hardware" | "More software";
	name: string;
	line: string;
	kind: string;
	part?: string;
	stack?: string[];
	href?: string;
};

export const OTHER_WORK: Project[] = [
	{
		group: "Products I’ve built",
		name: "GatorChef",
		kind: "For college students · Team of 5",
		line: "Scan a grocery receipt and get meals you can make with food you already own, plus a list of only what’s missing. The AI is only asked when normal matching fails, and its answer still has to be a real ingredient.",
		part: "Led the team, and built the first front end, sign-in and pantry.",
		stack: ["React", "TypeScript", "Python", "Firebase"],
	},
	{
		group: "Products I’ve built",
		name: "VR statics lab",
		kind: "For engineering students · UF GLaDE Lab",
		line: "Students take apart truss and beam problems by hand in VR. Every attempt uses new numbers, so they learn the method and can’t memorize the answer.",
		part: "Built the Unity simulation and the scripts that generate new problems and check that each one can be solved.",
		stack: ["Unity", "C#", "Python"],
	},
	{
		group: "Chips and hardware",
		name: "1-D convolution accelerator",
		kind: "FPGA coursework · Team of 2 · 2026",
		line: "A hardware accelerator on a KV260 board that reads data straight from memory, runs a convolution on it and writes the result back.",
		part: "Hardware integration: FIFO IP, the extended testbench, simulation, bitstream builds and testing on the board. My partner wrote most of the VHDL.",
		stack: ["VHDL", "Vivado", "KV260", "DMA"],
	},
	{
		group: "Chips and hardware",
		name: "SHA-256 system on chip",
		kind: "FPGA coursework",
		line: "A MicroBlaze processor on a Spartan-7 FPGA that hands SHA-256 hashing to a custom accelerator over DMA, all running Linux.",
		stack: ["MicroBlaze", "AXI DMA", "Vitis", "PetaLinux"],
	},
	{
		group: "More software",
		name: "City pathfinding",
		kind: "Team of 3",
		line: "Dijkstra and A* in C++ over 100,000+ real Los Angeles intersections, with traffic and road closures to see how the best route changes.",
		href: "https://github.com/AndrewFesenko/City-Pathfinding",
	},
	{
		group: "More software",
		name: "EchoHire",
		kind: "Personal",
		line: "A mock interview you talk to. A voice agent asks role-specific questions, then gives you written feedback and tracks how you improve.",
		href: "https://github.com/AndrewFesenko/ai_mock_interview",
	},
	{
		group: "More software",
		name: "Basketball analytics",
		kind: "Personal",
		line: "Started after UF won the 2025 national title. YOLO tracks players and the ball, and every possession is mapped onto a top-down court.",
		href: "https://github.com/AndrewFesenko/ai-basketball-analytics",
	},
	{
		group: "More software",
		name: "Black Clover NLP",
		kind: "Personal",
		line: "Maps the characters and themes across an entire anime’s dialogue, and lets you chat with a character through a model I fine-tuned.",
		href: "https://github.com/AndrewFesenko/black_clover_nlp",
	},
];

export const EXPERIENCE: { org: string; role: string; dates: string; result: string }[] = [
	{ org: "Sentry Operations", role: "UAS Software & Test Engineer", dates: "Dec 2026 – now", result: "Lead engineer for test events and demos of Gambit, an uncrewed aircraft system." },
	{ org: "Global Wings (GW Jets)", role: "Web Developer", dates: "Dec 2026 – now", result: "Launched tools that let buyers compare about 150 private jets." },
	{ org: "UF IPPD, sponsored by Lockheed Martin", role: "Team Lead, AI-Assisted Chip Design", dates: "Aug 2026 – now", result: "Lead a six-person team that got to a working prototype in one semester." },
	{ org: "Motorola Solutions", role: "New Product Introduction (NPI) Engineering Intern", dates: "Jun – Aug 2026", result: "Cut a camera test from five hands-on steps to one, and helped build 8 board types across 5 prototype builds." },
	{ org: "UF GLaDE Lab", role: "Undergraduate Researcher", dates: "Feb 2025 – now", result: "Built a VR lab where students work through statics problems by hand." },
	{ org: "Palm Beach State College", role: "Application Support Specialist", dates: "Aug 2025 – May 2026", result: "Cut manual data entry for 4 departments by sending forms straight to the database." },
	{ org: "Palm Beach State College", role: "Web Development Intern", dates: "Jun 2024 – Jun 2025", result: "Helped move nearly all of the college’s forms online." },
];

export const EDUCATION = {
	school: "University of Florida",
	degree: "B.S. Computer Engineering",
	dates: "May 2027",
	notes: "University Scholars Program. Engineering Project Management Certificate. Lean Six Sigma White Belt.",
};

export const PHOTOS = [
	{ src: "/photos/welding.jpg", alt: "Welding an aluminum frame in a garage shop, sparks flying", caption: "Welding with my dad", w: 900, h: 1344 },
	{ src: "/photos/pc-build.jpg", alt: "Inside a PC with an MSI GeForce RTX card and liquid cooler", caption: "The PC I built", w: 900, h: 1200 },
	{ src: "/photos/dog.jpg", alt: "A beagle smiling at the camera on a brick patio", caption: "My dog", w: 900, h: 1200 },
];

export const ARCHIVE = [
	{ rev: "Rev A", years: "2025", stack: "React, Three.js", img: "/archive/v1.jpg", href: "https://v1.afesenko.com" },
	{ rev: "Rev B", years: "2026", stack: "Next.js, dark theme", img: "/archive/v2.jpg", href: "/v2" },
];
