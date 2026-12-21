export const LINKS = {
	email: "andrewafesenko@gmail.com",
	linkedin: "https://www.linkedin.com/in/andrewfesenko",
	github: "https://github.com/AndrewFesenko",
	resume: "/Andrew_Fesenko_Resume.pdf",
};

export type Status = "done" | "ongoing" | "in progress" | "starting" | "scheduled" | "open";

export const TRAVELER: { op: string; station: string; detail: string; status: Status }[] = [
	{ op: "10", station: "Palm Beach State College", detail: "Web dev, then app support", status: "done" },
	{ op: "20", station: "UF GLaDE Lab", detail: "VR research", status: "ongoing" },
	{ op: "30", station: "Motorola Solutions", detail: "NPI prototype builds", status: "done" },
	{ op: "40", station: "Lockheed Martin IPPD", detail: "Team lead, FLASH", status: "in progress" },
	{ op: "50", station: "Sentry Operations", detail: "UAS test engineer", status: "starting" },
	{ op: "60", station: "University of Florida", detail: "B.S. Computer Engineering", status: "scheduled" },
	{ op: "70", station: "Next station", detail: "Product or program role", status: "open" },
];

export const NOW = {
	org: "Sentry Operations",
	role: "UAS Software and Test Engineer",
	since: "Dec 2026",
	body: [
		"I just joined Sentry Operations, a Florida drone and edge vision startup. I’ll be leading test events and demonstrations for Gambit, building its software-in-the-loop simulation from the ground up, and helping develop new capabilities.",
		"I haven’t run an event yet, so the log below is empty on purpose. It fills in when there’s something real to write down.",
	],
	log: ["Test event 01", "SITL simulation, first flight", "Demo 01"],
};

export type Project = {
	name: string;
	line: string;
	kind: string;
	href?: string;
};

export const OTHER_WORK: Project[] = [
	{
		name: "Aegis",
		kind: "Hackathon",
		line: "PPE access control. A YOLO model checks safety gear at the door and an ESP32 handles RFID and PIN. I owned the embedded side. Best First Hack at SwampHacks XI.",
		href: "https://github.com/AndrewFesenko/Aegis",
	},
	{
		name: "Convolution accelerator on a KV260",
		kind: "Coursework",
		line: "A DRAM DMA interface and a 1-D convolution accelerator, built with a partner. I handled the Vivado side: IP integration, simulation, bitstream and board runs.",
	},
	{
		name: "SHA-256 system on chip",
		kind: "Coursework",
		line: "A MicroBlaze system on a Spartan-7 with a custom SHA-256 accelerator over DMA, running PetaLinux.",
	},
	{
		name: "VR statics trainer",
		kind: "Research",
		line: "A Unity VR game for engineering statics at the GLaDE Lab, with Python and C# scripts that generate randomized problems that stay solvable.",
	},
	{
		name: "GW Jets aircraft tools",
		kind: "Client work",
		line: "For a private jet brokerage: a cabin comparison tool that draws floor plans from cabin dimensions, an aircraft comparison covering about 150 aircraft, and a fix for contact forms that had quietly stopped arriving.",
		href: "https://gwjets.com",
	},
	{
		name: "Student Services automation",
		kind: "Job",
		line: "REST services at Palm Beach State that moved paper processes online, including a Node.js service that files JotForm submissions into Box over OAuth2.",
	},
];

export const EXPERIENCE: { org: string; role: string; dates: string }[] = [
	{ org: "Sentry Operations", role: "UAS Software and Test Engineer, contract", dates: "Dec 2026 – now" },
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
	{ src: "/photos/welding.jpg", alt: "Welding an aluminum frame in a garage shop, sparks flying", caption: "Welding with my dad", w: 900, h: 1344 },
];

export const ARCHIVE = [
	{ rev: "Rev A", years: "2025", stack: "React, Three.js", img: "/archive/v1.jpg", href: "https://v1.afesenko.com" },
	{ rev: "Rev B", years: "2026", stack: "Next.js, dark theme", img: "/archive/v2.jpg", href: "https://v2.afesenko.com" },
];
