import Image from "next/image";
import FlashFlow from "@/components/FlashFlow";
import StatusTag from "@/components/StatusTag";
import Story, { Beat } from "@/components/Story";
import TestRack from "@/components/TestRack";
import Traveler from "@/components/Traveler";
import { ARCHIVE, EDUCATION, EXPERIENCE, LINKS, NOW, OTHER_WORK, PHOTOS } from "@/lib/content";

function ExternalIcon() {
	return (
		<svg aria-label="opens in a new tab" role="img" width="12" height="12" viewBox="0 0 12 12" className="shrink-0">
			<path d="M4 3h5v5M9 3 3.5 8.5" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
}

const wrap = "mx-auto w-full max-w-[1200px] px-6 sm:px-8";

function SectionHead({ id, title, note }: { id: string; title: string; note?: string }) {
	return (
		<div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
			<h2 id={id} className="font-serif text-[32px] leading-[1.15] tracking-[-0.01em]">
				{title}
			</h2>
			{note && <p className="font-mono text-[12px] text-ink-3">{note}</p>}
		</div>
	);
}

export default function Home() {
	return (
		<>
			<a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-20 focus:rounded-[8px] focus:bg-card focus:px-4 focus:py-2">
				Skip to work
			</a>

			<header className={`${wrap} flex h-16 items-center justify-between`}>
				<a href="#top" className="-mx-2 inline-flex min-h-11 items-center px-2 font-medium">
					Andrew Fesenko
				</a>
				<nav aria-label="Main" className="flex items-center gap-1 text-[16px] text-ink-2 sm:gap-2">
					<a href="#work" className="hidden min-h-11 items-center px-2 transition-colors duration-150 hover:text-ink sm:inline-flex">
						Work
					</a>
					<a href="#about" className="hidden min-h-11 items-center px-2 transition-colors duration-150 hover:text-ink sm:inline-flex">
						About
					</a>
					<a href="#contact" className="inline-flex min-h-11 items-center px-2 transition-colors duration-150 hover:text-ink">
						Contact
					</a>
					<a href={LINKS.resume} target="_blank" rel="noreferrer" className="ml-1 inline-flex h-11 items-center rounded-[8px] bg-card px-3 text-ink transition-colors duration-150 hairline hover:bg-raised">
						Resume
					</a>
				</nav>
			</header>

			<main id="top">
				<section className={`${wrap} grid items-center gap-12 pb-20 pt-12 sm:pt-20 lg:grid-cols-12 lg:gap-16 lg:pb-28 lg:pt-24`}>
					<div className="lg:col-span-7">
						<p className="enter font-mono text-[12px] text-ink-3" style={{ "--i": 0 } as React.CSSProperties}>
							Computer engineering · UF · May 2027
						</p>
						<h1
							className="enter mt-5 font-serif text-[40px] leading-[1.08] tracking-[-0.015em] sm:text-[56px] sm:tracking-[-0.022em]"
							style={{ "--i": 1 } as React.CSSProperties}
						>
							I build hardware and the software around it, and I like owning the whole problem.
						</h1>
						<p className="enter mt-6 max-w-[36rem] text-[20px] leading-[1.5] text-ink-2" style={{ "--i": 2 } as React.CSSProperties}>
							I’ve built prototype radio boards at Motorola Solutions, I lead a six-person chip design team sponsored by Lockheed Martin, and I just started running drone test events at Sentry Operations.
						</p>
						<div className="enter mt-8 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ "--i": 3 } as React.CSSProperties}>
							<a
								href="#work"
								className="inline-flex h-12 items-center whitespace-nowrap rounded-[10px] bg-ink px-5 font-medium text-card transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] hover:bg-[#3a332b]"
							>
								Read the work
							</a>
							<a href={`mailto:${LINKS.email}`} className="link inline-flex min-h-11 items-center text-ink-2 hover:text-ink">
								{LINKS.email}
							</a>
						</div>
					</div>
					<div className="enter lg:col-span-5" style={{ "--i": 2 } as React.CSSProperties}>
						<Traveler />
					</div>
				</section>

				<section aria-labelledby="now" className="border-y rule bg-card">
					<div className={`${wrap} grid gap-x-12 gap-y-6 py-12 sm:py-16 lg:grid-cols-12`}>
						<div className="lg:col-span-4">
							<h2 id="now" className="font-serif text-[32px] leading-[1.15] tracking-[-0.01em]">
								Right now
							</h2>
							<p className="mt-3 text-ink-2">
								{NOW.role}, {NOW.org}
							</p>
							<div className="mt-5">
								<StatusTag status="starting" label={`starting ${NOW.since}`} />
							</div>
						</div>
						<div className="grid max-w-[66ch] gap-6 lg:col-span-8">
							<div className="grid gap-4 leading-[1.6]">
								{NOW.body.map((p) => (
									<p key={p}>{p}</p>
								))}
							</div>
							<ol className="rounded-[10px] bg-paper hairline" aria-label="Field log">
								{NOW.log.map((entry, i) => (
									<li key={entry} className={`flex items-center justify-between gap-4 px-4 py-3 ${i > 0 ? "border-t rule" : ""}`}>
										<span className="text-ink-2">{entry}</span>
										<span className="font-mono text-[12px] text-ink-3">not yet</span>
									</li>
								))}
							</ol>
						</div>
					</div>
				</section>

				<section aria-labelledby="work" className={`${wrap} pt-20 sm:pt-28`}>
					<SectionHead id="work" title="Selected work" note="Three stories, in my own words" />
					<div className="mt-10 grid gap-16 sm:gap-20">
						<Story
							id="flash"
							n="01"
							title="Teaching an AI to clear chip design errors"
							org="FLASH, a Lockheed Martin sponsored senior design project at UF"
							status="in progress"
							meta={[
								{ k: "My role", v: "Team lead, six engineers" },
								{ k: "When", v: "Aug 2026 – May 2027" },
								{ k: "Tools", v: "Synopsys flow, SystemVerilog, Python" },
							]}
							figure={<FlashFlow />}
						>
							<Beat label="The problem">
								<p>
									Before a chip can be manufactured, its layout has to pass thousands of foundry design rules. A real design comes back with long reports of violations, and engineers spend days clearing ones that are tedious rather than hard. Lockheed asked our team how much of that work an AI assistant could take on, inside their own tools and with their own data.
								</p>
							</Beat>
							<Beat label="What I did">
								<p>
									I lead a team of six. The early calls that mattered most were about limits, not features. The assistant only acts through a fixed set of tools and never gets a shell. The same code has to run on the university server and inside Lockheed with only a config file changing. Design data only goes to models approved to see it.
								</p>
								<p>
									On the technical side, I ran a design end to end through the Synopsys flow, from SystemVerilog RTL through synthesis and static timing analysis, to set the power, performance and area baseline we measure against. I also built a test generation loop into the pipeline that keeps generating, correcting and verifying until the design passes.
								</p>
							</Beat>
							<Beat label="Where it stands">
								<p>
									In progress through May 2027. The sponsor owns the work, so I keep the details here high level.
								</p>
							</Beat>
						</Story>

						<Story
							id="motorola"
							n="02"
							title="Proving new radio boards before they reach the factory"
							org="NPI Engineering Intern, Motorola Solutions, Plantation, Florida"
							status="done"
							statusLabel="internship complete"
							meta={[
								{ k: "When", v: "Jun – Aug 2026" },
								{ k: "Scale", v: "5 build cycles, 8 board types" },
								{ k: "Tools", v: "Fuji Flexa, SPI, PTC Creo, Python, NI DAQ" },
							]}
							figure={<TestRack />}
						>
							<Beat label="The problem">
								<p>
									New two-way radio boards get built a handful of times in our lab before mass production moves to the factory in Mexico. Anything we missed there would be found later, at volume, where it costs far more. Separately, the camera test line had operators scanning serial numbers and setting up every unit by hand.
								</p>
							</Beat>
							<Beat label="What I did">
								<p>
									I worked first-article builds for 5G mobile radios, handheld radios and control heads. I ran build setup and board review for the control head assemblies myself: bring-up, fault isolation, solder rework and part swaps before issues reached production. When placement or solder paste defects repeated build over build, I traced them through inspection data, tuned the Fuji Flexa and SPI programs, and brought design-for-manufacturability feedback to the design engineers in product reviews.
								</p>
								<p>
									For the camera line, I designed a multi-bay test fixture in PTC Creo, with a shielded enclosure, a solenoid guard lock and a status light tower per bay. Then I wrote its control software: an NI USB-6501 DAQ driving the relays, a state machine for each bay, and a Flask and React dashboard with a simulator mode and a hardware mode.
								</p>
							</Beat>
							<Beat label="What came out of it">
								<p>The fixture took manual serial scanning and per-unit setup off the test line.</p>
							</Beat>
						</Story>

						<Story
							id="cube"
							n="03"
							title="My first PCB, and the one part that stopped it"
							org="Self-balancing cube, a personal project"
							status="done"
							statusLabel="balances"
							meta={[
								{ k: "Hardware", v: "ESP32, MPU6050 IMU, Nidec 24H brushless motors" },
								{ k: "Control", v: "PID, tuned live over Bluetooth" },
							]}
							link={{ href: "https://github.com/AndrewFesenko/self-balancing-cube", label: "Code on GitHub" }}
							figure={
								<figure>
									<div className="overflow-hidden rounded-[14px] bg-[#24201b]">
										<Image
											src="/photos/pcb.jpg"
											alt="The bare cube PCB: ESP32-WROOM-32 footprint, two Nidec motor connectors, battery header"
											width={1400}
											height={1867}
											sizes="(min-width: 1024px) 760px, 100vw"
											className="photo aspect-[4/3] h-auto w-full object-cover object-[50%_62%]"
										/>
									</div>
									<figcaption className="mt-3 font-mono text-[12px] leading-4 text-ink-3">The bare board before assembly. I laid it out myself.</figcaption>
								</figure>
							}
						>
							<Beat label="The idea">
								<p>
									A cube that balances on one edge, then on a single corner, using spinning reaction wheels. I designed my own board for it around an ESP32, an MPU6050 IMU and two Nidec 24H brushless motors.
								</p>
							</Beat>
							<Beat label="What went wrong first">
								<p>
									The first power-up did nothing. I worked back through the board one section at a time until I found the cause: the active buzzer. Fixing that one part brought the board up.
								</p>
							</Beat>
							<Beat label="Where it ended up">
								<p>
									A PID loop reads the IMU and drives the motors, with Bluetooth calibration so I could tune it live instead of reflashing. It balances on an edge and on a vertex.
								</p>
							</Beat>
						</Story>
					</div>
				</section>

				<section aria-labelledby="more" className={`${wrap} pt-24 sm:pt-32`}>
					<SectionHead id="more" title="Other work" note="Hackathon, coursework, research and client work" />
					<ul className="mt-8 border-b rule">
						{OTHER_WORK.map((p) => {
							const body = (
								<>
									<span className="font-medium sm:col-span-4">{p.name}</span>
									<span className="leading-[1.6] text-ink-2 sm:col-span-6">{p.line}</span>
									<span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-ink-3 sm:col-span-2 sm:justify-end">
										{p.kind}
										{p.href && <ExternalIcon />}
									</span>
								</>
							);
							const row = "grid gap-1 py-5 sm:grid-cols-12 sm:gap-6";
							return (
								<li key={p.name} className="border-t rule">
									{p.href ? (
										<a href={p.href} target="_blank" rel="noreferrer" className={`${row} -mx-3 rounded-[8px] px-3 transition-colors duration-150 hover:bg-raised/60`}>
											{body}
										</a>
									) : (
										<div className={row}>{body}</div>
									)}
								</li>
							);
						})}
					</ul>
				</section>

				<section aria-labelledby="experience" className={`${wrap} grid gap-x-12 gap-y-8 pt-24 sm:pt-32 lg:grid-cols-12`}>
					<div className="lg:col-span-4">
						<h2 id="experience" className="font-serif text-[32px] leading-[1.15] tracking-[-0.01em]">
							Experience
						</h2>
						<div className="mt-6 rounded-[10px] bg-card p-4 hairline">
							<p className="font-medium">{EDUCATION.school}</p>
							<p className="mt-1 text-ink-2">
								{EDUCATION.degree}, {EDUCATION.dates}
							</p>
							<p className="mt-3 leading-6 text-ink-2">{EDUCATION.notes}</p>
						</div>
					</div>
					<ol className="lg:col-span-8">
						{EXPERIENCE.map((e, i) => (
							<li key={e.role} className={`grid gap-1 py-4 sm:grid-cols-8 sm:gap-6 ${i > 0 ? "border-t rule" : ""}`}>
								<span className="font-medium sm:col-span-3">{e.org}</span>
								<span className="text-ink-2 sm:col-span-3">{e.role}</span>
								<span className="font-mono text-[12px] leading-6 text-ink-3 tabular-nums sm:col-span-2 sm:text-right">{e.dates}</span>
							</li>
						))}
					</ol>
				</section>

				<section aria-labelledby="about" className={`${wrap} grid gap-x-12 gap-y-10 pt-24 sm:pt-32 lg:grid-cols-12`}>
					<div className="lg:col-span-5">
						<h2 id="about" className="font-serif text-[32px] leading-[1.15] tracking-[-0.01em]">
							About me
						</h2>
						<div className="mt-6 grid max-w-[60ch] gap-4 leading-[1.6]">
							<p>
								I grew up in Wellington, Florida, in a Ukrainian family, and Russian is what we speak at home. Watching the war is a big part of why I care about defense work.
							</p>
							<p>
								I got into engineering through things I could hold: a PC, a car I modified with my dad, boards on a bench. Somewhere between NPI build reviews and leading the FLASH team, I noticed the part I enjoy most is the work around the engineering. Deciding what to build, getting a team lined up behind it, and running the test day.
							</p>
							<p>
								That’s where I’m heading: product and technical program roles, with enough hardware behind me to know what I’m asking engineers for.
							</p>
							<p className="text-ink-2">Outside of work: climbing, running, the gym, PC games and my dog.</p>
						</div>
					</div>
					<ul className="grid grid-cols-3 gap-3 self-end sm:gap-4 lg:col-span-7">
						{PHOTOS.map((p, i) => (
							<li key={p.src} className={i === 1 ? "translate-y-0 lg:-translate-y-6" : ""}>
								<figure>
									<Image
										src={p.src}
										alt={p.alt}
										width={p.w}
										height={p.h}
										sizes="(min-width: 1024px) 240px, 33vw"
										className="photo aspect-[3/4] h-auto w-full rounded-[10px] object-cover"
									/>
									<figcaption className="mt-2 font-mono text-[12px] leading-4 text-ink-3">{p.caption}</figcaption>
								</figure>
							</li>
						))}
					</ul>
				</section>

				<section aria-labelledby="contact" className={`${wrap} pb-20 pt-24 sm:pt-32`}>
					<div className="grid gap-8 rounded-[20px] bg-ink p-8 text-card sm:p-12 lg:grid-cols-12">
						<div className="lg:col-span-7">
							<h2 id="contact" className="font-serif text-[32px] leading-[1.15] tracking-[-0.01em]">
								Get in touch
							</h2>
							<p className="mt-4 max-w-[48ch] text-[20px] leading-[1.5] text-[#d9d1c4]">
								Email is the fastest way to reach me. I’m looking at product, technical program and hardware roles for after May 2027.
							</p>
						</div>
						<div className="flex flex-col gap-4 lg:col-span-5 lg:items-end lg:justify-end">
							<a
								href={`mailto:${LINKS.email}`}
								className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-[10px] bg-card px-5 font-medium text-ink transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] hover:bg-raised"
							>
								Email me
							</a>
							<div className="flex flex-wrap gap-x-5 gap-y-2 text-[#d9d1c4]">
								<a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center hover:text-card">
									LinkedIn
								</a>
								<a href={LINKS.github} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center hover:text-card">
									GitHub
								</a>
								<a href={LINKS.resume} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center hover:text-card">
									Resume (PDF)
								</a>
							</div>
						</div>
					</div>
				</section>
			</main>

			<footer className={`${wrap} border-t rule pb-12 pt-10`}>
				<div className="flex flex-wrap items-end justify-between gap-8">
					<div>
						<p className="font-mono text-[12px] text-ink-3">Earlier revisions of this site</p>
						<ul className="mt-4 grid grid-cols-2 gap-4 sm:flex">
							{ARCHIVE.map((a) => (
								<li key={a.rev}>
									<a href={a.href} target="_blank" rel="noreferrer" className="group block w-full sm:w-[168px]">
										<Image src={a.img} alt={`${a.rev} of this site`} width={1200} height={750} sizes="168px" className="photo aspect-[16/10] h-auto w-full rounded-[8px] object-cover object-top" />
										<span className="mt-2 flex items-baseline justify-between gap-2">
											<span className="font-mono text-[12px] text-ink-2 group-hover:underline">{a.rev}</span>
											<span className="font-mono text-[12px] text-ink-3">{a.years}</span>
										</span>
									</a>
								</li>
							))}
						</ul>
					</div>
					<p className="font-mono text-[12px] text-ink-3">Rev C · © 2026 Andrew Fesenko</p>
				</div>
			</footer>
		</>
	);
}
