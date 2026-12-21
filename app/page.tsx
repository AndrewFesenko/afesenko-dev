import Image from "next/image";
import FlashFlow from "@/components/FlashFlow";
import Story, { Beat } from "@/components/Story";
import TestRack from "@/components/TestRack";
import Traveler from "@/components/Traveler";
import { ARCHIVE, EDUCATION, EXPERIENCE, FIELD_LOG, LINKS, OTHER_WORK, PHOTOS } from "@/lib/content";

function ExternalIcon() {
	return (
		<svg aria-label="opens in a new tab" role="img" width="12" height="12" viewBox="0 0 12 12" className="shrink-0">
			<path d="M4 3h5v5M9 3 3.5 8.5" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
}

const wrap = "mx-auto w-full max-w-[1200px] px-6 sm:px-8";
const h2 = "font-serif text-[32px] leading-[1.15] tracking-[-0.01em]";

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
				<nav aria-label="Main" className="flex items-center gap-1 text-ink-2 sm:gap-2">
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
				<section className={`${wrap} grid items-center gap-12 pb-20 pt-10 sm:pt-16 lg:grid-cols-12 lg:gap-16 lg:pb-28 lg:pt-16`}>
					<div className="lg:col-span-7">
						<p className="enter font-mono text-[12px] leading-5 text-ink-3" style={{ "--i": 0 } as React.CSSProperties}>
							UAS Software & Test Engineer, Sentry Operations · Computer Engineering, UF ’27
						</p>
						<h1
							className="enter mt-5 font-serif text-[40px] leading-[1.08] tracking-[-0.015em] sm:text-[56px] sm:tracking-[-0.022em]"
							style={{ "--i": 1 } as React.CSSProperties}
						>
							I build hardware and the software around it, and I like owning the whole problem.
						</h1>
						<p className="enter mt-6 max-w-[36rem] text-[20px] leading-[1.5] text-ink-2" style={{ "--i": 2 } as React.CSSProperties}>
							This site follows one thread: my first PCB, prototype radio builds at Motorola, leading a six-person chip design team for Lockheed Martin, and now drone testing at Sentry. Each step changed how I work, and together they point toward product and program roles.
						</p>
						<div className="enter mt-8 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ "--i": 3 } as React.CSSProperties}>
							<a
								href="#work"
								className="inline-flex h-12 items-center whitespace-nowrap rounded-[10px] bg-ink px-5 font-medium text-card transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] hover:bg-[#3a332b]"
							>
								Follow the thread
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

				<section aria-labelledby="work" className="border-t rule bg-card/60">
					<div className={`${wrap} pt-16 sm:pt-24`}>
						<div className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
							<h2 id="work" className={`${h2} lg:col-span-4`}>
								One thread, four stops
							</h2>
							<p className="max-w-[60ch] leading-[1.6] text-ink-2 lg:col-span-8">
								Each project is written the same way: what I set out to learn, the decision that mattered, what happened, and what I carried into the next one. The op numbers match the traveler above. Op 60, contract web work for GW Jets, is under Experience.
							</p>
						</div>

						<div className="mt-12 grid gap-16 pb-20 sm:gap-20 sm:pb-28">
							<Story
								id="cube"
								op="30"
								when="2025"
								goal="Learning to take a design from schematic to a working board"
								decision="Lay out my own PCB in KiCad instead of copying the reference build’s wiring."
								tags={["Personal project", "Solo", "Hardware", "KiCad"]}
								status="done"
								statusLabel="balances"
								link={{ href: "https://github.com/AndrewFesenko/self-balancing-cube", label: "Code on GitHub" }}
								next={{ op: "40", label: "Motorola", href: "#motorola" }}
								figure={
									<figure>
										<div className="overflow-hidden rounded-[14px] bg-[#24201b]">
											<Image
												src="/photos/pcb.jpg"
												alt="The bare cube PCB: ESP32-WROOM-32 footprint, Nidec motor connectors and a battery header"
												width={1400}
												height={1867}
												sizes="(min-width: 1024px) 760px, 100vw"
												className="photo aspect-[16/10] h-auto w-full object-cover object-[50%_60%]"
											/>
										</div>
										<figcaption className="mt-3 font-mono text-[12px] leading-4 text-ink-3">The bare board before assembly, laid out in KiCad.</figcaption>
									</figure>
								}
							>
								<Beat label="Why I built it">
									<p>
										I came across{" "}
										<a href="https://github.com/remrc/Self-Balancing-Cube" target="_blank" rel="noreferrer" className="link">
											remrc’s self-balancing cube
										</a>
										, a small cube that stands up on one corner and refuses to fall over, and I couldn’t stop thinking about it. I wanted to build my own, and I wanted the board inside it to be mine.
									</p>
								</Beat>
								<Beat label="How it works">
									<p>
										Three Nidec 24H brushless motors spin reaction wheels, one per axis. An ESP32 reads tilt from an MPU6050 IMU and runs a PID loop that speeds each wheel up or slows it down, and the reaction torque pushes the cube back upright. I can tune the loop over Bluetooth while it balances. The control code builds on remrc’s open-source firmware, adapted to my board and parts.
									</p>
								</Beat>
								<Beat label="What happened">
									<p>
										I wired the circuit on stripboard first, then laid out my own PCB in KiCad, powered by a 3S LiPo. My first schematic had mistakes in it. I fixed them and checked the circuit in an online ESP32 simulator, where everything passed. Then the real board didn’t work, because one part I had ordered wasn’t the part I simulated. With the right part in, the cube balances on an edge and on a single vertex.
									</p>
								</Beat>
								<Beat label="What I took from it">
									<p>A simulation only checks the design you drew, not the parts that arrive. Closing the gap between the drawing and real hardware is exactly what a first-article build is for, and that’s where I went next.</p>
								</Beat>
							</Story>

							<Story
								id="motorola"
								op="40"
								when="Summer 2026"
								goal="Learning how a product gets from design to production"
								decision="Replace the camera line’s manual serial scanning and per-unit setup with a fixture that runs each bay on its own."
								tags={["Internship", "Manufacturing", "Cross-functional"]}
								status="done"
								statusLabel="complete"
								next={{ op: "50", label: "Lockheed FLASH", href: "#flash" }}
								figure={<TestRack />}
							>
								<Beat label="The problem">
									<p>
										New two-way radio boards get built a handful of times in the NPI lab before mass production moves to the factory in Mexico. Anything missed there gets found later, at volume, where it costs far more. Separately, the camera test line had operators scanning serial numbers and setting up every unit by hand.
									</p>
								</Beat>
								<Beat label="What I did">
									<p>
										I worked five build cycles across eight board types: 5G mobile radios, handheld radios and control heads. I ran build setup and board review for the control head assemblies myself, from bring-up and fault isolation to rework. When defects repeated build over build, I traced them through inspection data, tuned the Fuji Flexa and SPI programs, and shared design-for-manufacturability feedback with design engineering in product reviews.
									</p>
									<p>
										For the camera line, I designed a multi-bay test fixture in PTC Creo, with a shielded enclosure, a solenoid guard lock and a status light tower per bay, then wrote its control software: an NI USB-6501 DAQ driving the relays, a state machine for each bay, and a Flask and React dashboard.
									</p>
								</Beat>
								<Beat label="What came out of it">
									<p>The fixture took manual serial scanning and per-unit setup off the test line.</p>
								</Beat>
								<Beat label="What I took from it">
									<p>
										My favorite part was knowing these radios end up with police officers and soldiers, where they can help save lives. Close behind it was working next to so many design, RF and test engineers, and the program, product and project managers who kept every build moving, and watching a board go from idea to prototype to final prototype. Seeing how those managers carried a product forward is a big part of why I wanted to lead work next.
									</p>
								</Beat>
							</Story>

							<Story
								id="flash"
								op="50"
								when="Aug 2026 – May 2027"
								goal="Learning to lead a team on an open-ended problem"
								decision="Set the limits before the features: the AI only acts through a fixed set of tools, never a shell."
								tags={["Senior design", "Lockheed Martin sponsor", "Team lead of 6"]}
								status="in progress"
								next={{ op: "70", label: "Sentry", href: "#sentry" }}
								figure={<FlashFlow />}
							>
								<Beat label="The problem">
									<p>
										Before a chip can be manufactured, its layout has to pass thousands of foundry design rules. Real designs come back with long reports of violations, and engineers spend days clearing ones that are tedious rather than hard. Lockheed asked our team how much of that an AI assistant could take on, inside their own tools and with their own data.
									</p>
								</Beat>
								<Beat label="How it works">
									<p>
										FLASH reads a design rule check report, groups the violations, looks up the foundry rule behind each one, explains it with a citation and suggests a fix. Routine violations get cleared. Hard ones go to an engineer with the explanation attached.
									</p>
								</Beat>
								<Beat label="What I did">
									<p>
										I lead the team of six. Our early calls were about limits: fixed tools instead of a shell, one codebase that runs on the university server and inside Lockheed with only a config file changing, and design data that only goes to models approved to see it.
									</p>
									<p>
										On the technical side, I ran a design end to end through the Synopsys flow, from SystemVerilog RTL through synthesis and static timing analysis, to set the power, performance and area baseline we measure against, and built a test generation loop that keeps generating, correcting and verifying until the design passes.
									</p>
								</Beat>
								<Beat label="What I’m taking from it so far">
									<p>The hard part of leading six people hasn’t been the tooling. It’s agreeing on what done means, and finding an approach to a problem nobody has a clean answer to yet. That second part is also what makes it fun. Lockheed owns the work, so the details here stay high level.</p>
								</Beat>
							</Story>

							<Story
								id="sentry"
								op="70"
								when="Dec 2026 – now"
								goal="Learning how new technology gets tested in the field"
								decision="None yet. I start this month, and the log below stays empty until there’s something real in it."
								tags={["Contract", "UAS", "Test and simulation"]}
								status="starting"
								link={{ href: "https://sentryoperations.com", label: "sentryoperations.com" }}
								next={{ op: "90", label: "Next station", href: "#contact" }}
								figure={
									<figure className="rounded-[14px] bg-card p-5 sm:p-6" style={{ boxShadow: "0 0 0 1px var(--hairline), var(--shadow-sm)" }}>
										<p className="font-mono text-[12px] text-ink-3">Field log</p>
										<ol className="mt-3">
											{FIELD_LOG.map((entry, i) => (
												<li key={entry} className={`flex items-center justify-between gap-4 py-3 ${i > 0 ? "border-t rule" : ""}`}>
													<span className="text-ink-2">{entry}</span>
													<span className="font-mono text-[12px] text-ink-3">not yet</span>
												</li>
											))}
										</ol>
									</figure>
								}
							>
								<Beat label="The role">
									<p>
										Sentry Operations is a veteran-owned company that takes new technology out of the lab and into operators’ hands. As a UAS Software & Test Engineer, I’ll be the lead engineer for test events and demonstrations of Gambit, build its software-in-the-loop simulation from the start, and help develop new capabilities.
									</p>
								</Beat>
								<Beat label="Why it’s the next step">
									<p>It puts the last three stops together: real hardware, a test plan that has to hold up in front of other people, and owning an event from setup to debrief.</p>
								</Beat>
							</Story>
						</div>
					</div>
				</section>

				<section aria-labelledby="more" className={`${wrap} border-t rule pt-20 sm:pt-28`}>
					<div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
						<h2 id="more" className={h2}>
							Other work
						</h2>
						<p className="font-mono text-[12px] text-ink-3">Hackathons, coursework, team, personal and client projects</p>
					</div>
					<div className="mt-8 grid gap-12">
						{(["Hardware and systems", "Software and AI"] as const).map((group) => (
							<div key={group}>
								<h3 className="font-mono text-[12px] text-ink-3">{group}</h3>
								<ul className="mt-3 border-b rule">
									{OTHER_WORK.filter((p) => p.group === group).map((p) => {
										const body = (
											<>
												<span className="font-medium sm:col-span-4">{p.name}</span>
												<span className="leading-[1.6] text-ink-2 sm:col-span-6">{p.line}</span>
												<span className="inline-flex items-center gap-1.5 self-start font-mono text-[12px] leading-6 text-ink-3 sm:col-span-2 sm:justify-end">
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
							</div>
						))}
					</div>
				</section>

				<section aria-labelledby="experience" className={`${wrap} grid gap-x-12 gap-y-8 pt-24 sm:pt-32 lg:grid-cols-12`}>
					<div className="lg:col-span-4">
						<h2 id="experience" className={h2}>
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
						<h2 id="about" className={h2}>
							About me
						</h2>
						<div className="mt-6 grid max-w-[60ch] gap-4 leading-[1.6]">
							<p>I’m Ukrainian, and some of my favorite memories are visits to my family’s farm there, running through fields of crops and flowers all day.</p>
							<p>
								I got into engineering through things I could hold: a PC I built, a car I modified with my dad, welding in the shop, boards on a bench. Along the way I noticed the part I enjoy most is the work around the engineering: deciding what to build, getting a team lined up behind it, and running the test day. That’s where I’m heading, with enough hardware behind me to know what I’m asking engineers for.
							</p>
							<p className="text-ink-2">Outside of work: climbing, running, the gym, PC games and my dog.</p>
						</div>
					</div>
					<ul className="grid grid-cols-3 gap-3 self-end sm:gap-4 lg:col-span-7">
						{PHOTOS.map((p, i) => (
							<li key={p.src} className={i === 1 ? "lg:-translate-y-6" : ""}>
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

				<section aria-labelledby="contact" className={`${wrap} scroll-mt-6 pb-20 pt-24 sm:pt-32`} id="contact-section">
					<div className="grid gap-8 rounded-[20px] bg-ink p-8 text-card sm:p-12 lg:grid-cols-12">
						<div className="lg:col-span-7">
							<p className="font-mono text-[12px] text-[#b5ab9b] [font-variant-numeric:slashed-zero]">Op 90 · Next station</p>
							<h2 id="contact" className={`${h2} mt-3 scroll-mt-16`}>
								A product or program role
							</h2>
							<p className="mt-4 max-w-[48ch] text-[20px] leading-[1.5] text-[#d9d1c4]">
								I’m looking for product, technical program and hardware roles after May 2027. Email is the fastest way to reach me.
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
				<div className="grid gap-10 lg:grid-cols-12">
					<div className="lg:col-span-5">
						<p className="font-mono text-[12px] text-ink-3">About this site</p>
						<p className="mt-3 max-w-[48ch] leading-[1.6] text-ink-2">
							Rev C, designed around an NPI build traveler: the sheet that follows a prototype board from station to station so every team knows where it is and what’s next. Built with Next.js.
						</p>
					</div>
					<div className="lg:col-span-7 lg:justify-self-end">
						<p className="font-mono text-[12px] text-ink-3">Earlier revisions</p>
						<ul className="mt-3 grid grid-cols-2 gap-4 sm:flex">
							{ARCHIVE.map((a) => (
								<li key={a.rev}>
									<a href={a.href} target="_blank" rel="noreferrer" className="group block w-full sm:w-[168px]">
										<Image src={a.img} alt={`${a.rev} of this site`} width={1200} height={750} sizes="168px" className="photo aspect-[16/10] h-auto w-full rounded-[8px] object-cover object-top" />
										<span className="mt-2 flex min-h-6 items-baseline justify-between gap-2">
											<span className="font-mono text-[12px] text-ink-2 group-hover:underline">{a.rev}</span>
											<span className="font-mono text-[12px] text-ink-3">{a.years}</span>
										</span>
									</a>
								</li>
							))}
						</ul>
					</div>
				</div>
				<p className="mt-10 font-mono text-[12px] text-ink-3">© 2026 Andrew Fesenko</p>
			</footer>
		</>
	);
}
