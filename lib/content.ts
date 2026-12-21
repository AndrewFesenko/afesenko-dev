export const LINKS = {
	email: "andrewafesenko@gmail.com",
	linkedin: "https://www.linkedin.com/in/andrewfesenko",
	github: "https://github.com/AndrewFesenko",
	resume: "/Andrew_Fesenko_Resume.pdf",
};

export type Status = "done" | "ongoing" | "in progress" | "starting" | "scheduled" | "open";

export const TRAVELER: { op: string; station: string; detail: string; status: Status; href?: string }[] = [
	{ op: "10", station: "Palm Beach State College", detail: "Web dev, then app support", status: "done" },
	{ op: "20", station: "UF GLaDE Lab", detail: "VR research", status: "ongoing" },
	{ op: "30", station: "First PCB", detail: "Self-balancing cube", status: "done", href: "#cube" },
	{ op: "40", station: "Motorola Solutions", detail: "NPI prototype builds", status: "done", href: "#motorola" },
	{ op: "50", station: "Lockheed Martin IPPD", detail: "Team lead, FLASH", status: "in progress", href: "#flash" },
	{ op: "60", station: "GW Jets", detail: "Web developer, contract", status: "ongoing" },
	{ op: "70", station: "Sentry Operations", detail: "UAS Software & Test Engineer", status: "starting", href: "#sentry" },
	{ op: "80", station: "University of Florida", detail: "B.S. Computer Engineering", status: "scheduled" },
	{ op: "90", station: "Next station", detail: "Product or program role", status: "open", href: "#contact" },
];

export type StoryMeta = {
	id: string;
	op: string;
	when: string;
	goal: string;
	decision: string;
	tags: string[];
	status: Status;
	statusLabel?: string;
	link?: { href: string; label: string };
	next: { op: string; label: string; href: string };
};

export const STORIES: StoryMeta[] = [
	{
		id: "cube",
		op: "30",
		when: "2025",
		goal: "Learning to take a design from schematic to a working board",
		decision: "Lay out my own PCB in KiCad instead of copying the reference build’s wiring.",
		tags: ["Personal project", "Solo", "Hardware", "KiCad"],
		status: "done",
		statusLabel: "balances",
		link: { href: "https://github.com/AndrewFesenko/self-balancing-cube", label: "Code on GitHub" },
		next: { op: "40", label: "Motorola", href: "#motorola" },
	},
	{
		id: "motorola",
		op: "40",
		when: "Summer 2026",
		goal: "Learning how a product gets from design to production",
		decision: "Replace the camera line’s manual serial scanning and per-unit setup with a fixture that runs each bay on its own.",
		tags: ["Internship", "Manufacturing", "Cross-functional"],
		status: "done",
		statusLabel: "complete",
		next: { op: "50", label: "Lockheed FLASH", href: "#flash" },
	},
	{
		id: "flash",
		op: "50",
		when: "Aug 2026 – May 2027",
		goal: "Learning to lead a team on an open-ended problem",
		decision: "Set the limits before the features: the AI only acts through a fixed set of tools, never a shell.",
		tags: ["Senior design", "Lockheed Martin sponsor", "Team lead of 6"],
		status: "in progress",
		next: { op: "70", label: "Sentry", href: "#sentry" },
	},
	{
		id: "sentry",
		op: "70",
		when: "Dec 2026 – now",
		goal: "Learning how new technology gets tested in the field",
		decision: "None yet. I start this month, and the log below stays empty until there’s something real in it.",
		tags: ["Contract", "UAS", "Test and simulation"],
		status: "starting",
		link: { href: "https://sentryoperations.com", label: "sentryoperations.com" },
		next: { op: "90", label: "Next station", href: "#contact" },
	},
];

export const story = (id: string) => STORIES.find((s) => s.id === id)!;

export const FIELD_LOG = ["Test event 01", "Gambit SITL simulation, first run", "Demo 01"];

export type Project = {
	group: "Hardware and systems" | "Software and AI";
	name: string;
	line: string;
	kind: string;
	href?: string;
};

export const OTHER_WORK: Project[] = [
	{
		group: "Hardware and systems",
		name: "Aegis",
		kind: "Hackathon",
		line: "PPE access control. A YOLO model checks safety gear at the door and an ESP32 handles RFID and PIN. I owned the embedded side. Best First Hack at SwampHacks XI.",
		href: "https://github.com/AndrewFesenko/Aegis",
	},
	{
		group: "Hardware and systems",
		name: "Convolution accelerator on a KV260",
		kind: "Coursework",
		line: "A DRAM DMA interface and a 1-D convolution accelerator, built with a partner. I handled the Vivado side: IP integration, simulation, bitstream and board runs.",
	},
	{
		group: "Hardware and systems",
		name: "SHA-256 system on chip",
		kind: "Coursework",
		line: "A MicroBlaze system on a Spartan-7 with a custom SHA-256 accelerator over DMA, running PetaLinux.",
	},
	{
		group: "Hardware and systems",
		name: "City pathfinding",
		kind: "Team of 3",
		line: "Dijkstra and A* in C++ over 100,000+ real Los Angeles intersections, with traffic multipliers and road closures to see how the best route changes.",
		href: "https://github.com/AndrewFesenko/City-Pathfinding",
	},
	{
		group: "Software and AI",
		name: "GatorChef",
		kind: "Team of 5",
		line: "Scan a grocery receipt, get meals you can cook from what you already own. Receipt text is matched to real ingredients first, an LLM is only asked when that fails, and its answer still has to match a real ingredient before it reaches your pantry.",
		href: "https://github.com/AndrewFesenko/GatorChef",
	},
	{
		group: "Software and AI",
		name: "EchoHire",
		kind: "Personal",
		line: "A mock interview you talk to. A voice agent runs role-specific technical and behavioral questions, then Gemini writes structured feedback and tracks how you improve.",
		href: "https://github.com/AndrewFesenko/ai_mock_interview",
	},
	{
		group: "Software and AI",
		name: "Black Clover NLP",
		kind: "Personal",
		line: "Scrapes an entire anime’s dialogue, maps its character network and themes, and lets you chat with a character through a Llama 3.1 8B model I fine-tuned and published on Hugging Face.",
		href: "https://github.com/AndrewFesenko/black_clover_nlp",
	},
	{
		group: "Software and AI",
		name: "Basketball analytics",
		kind: "Personal",
		line: "Started after UF won the 2025 national title. YOLO tracks players and the ball, teams are assigned by jersey color, and every possession is mapped onto a top-down court.",
		href: "https://github.com/AndrewFesenko/ai-basketball-analytics",
	},
	{
		group: "Software and AI",
		name: "GW Jets aircraft tools",
		kind: "Client work",
		line: "For a private jet brokerage: a cabin comparison tool that draws floor plans from cabin dimensions, an aircraft comparison covering about 150 aircraft, and a fix for contact forms that had quietly stopped arriving.",
		href: "https://gwjets.com",
	},
];

export const EXPERIENCE: { org: string; role: string; dates: string }[] = [
	{ org: "Sentry Operations", role: "UAS Software & Test Engineer, contract", dates: "Dec 2026 – now" },
	{ org: "Global Wings (GW Jets)", role: "Web Developer, contract", dates: "Dec 2026 – now" },
	{ org: "Lockheed Martin, UF IPPD", role: "Team Lead, AI-assisted chip design", dates: "Aug 2026 – now" },
	{ org: "Motorola Solutions", role: "NPI Engineering Intern", dates: "Jun – Aug 2026" },
	{ org: "UF GLaDE Lab", role: "Undergraduate Researcher", dates: "Feb 2025 – now" },
	{ org: "Palm Beach State College", role: "Application Support Specialist", dates: "Aug 2025 – May 2026" },
	{ org: "Palm Beach State College", role: "Web Development Intern", dates: "Jun 2024 – Jun 2025" },
];

export const EDUCATION = {
	school: "University of Florida",
	degree: "B.S. Computer Engineering",
	dates: "May 2027",
	notes: "University Scholars Program. Engineering Project Management Certificate. Lean Six Sigma White Belt.",
};

export const PHOTOS = [
	{ src: "/photos/dog.jpg", alt: "A beagle smiling at the camera on a brick patio", caption: "My dog", w: 900, h: 1200 },
	{ src: "/photos/pc-build.jpg", alt: "Inside a PC with an MSI GeForce RTX card and liquid cooler", caption: "The PC I built", w: 900, h: 1200 },
	{ src: "/photos/welding.jpg", alt: "Welding an aluminum frame in a garage shop, sparks flying", caption: "Welding with my dad, years ago", w: 900, h: 1344 },
];

export const ARCHIVE = [
	{ rev: "Rev A", years: "2025", stack: "React, Three.js", img: "/archive/v1.jpg", href: "https://v1.afesenko.com" },
	{ rev: "Rev B", years: "2026", stack: "Next.js, dark theme", img: "/archive/v2.jpg", href: "https://v2.afesenko.com" },
];
