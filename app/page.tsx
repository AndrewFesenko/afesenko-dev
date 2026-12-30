import Image from "next/image";
import FlashFlow from "@/components/FlashFlow";
import ProjectCard from "@/components/ProjectCard";
import StatusTag from "@/components/StatusTag";
import Story, { Beat } from "@/components/Story";
import TestRack from "@/components/TestRack";
import Traveler from "@/components/Traveler";
import ThreadView from "@/components/ThreadView";
import { ARCHIVE, EDUCATION, EXPERIENCE, LINKS, OTHER_WORK, PHOTOS, STORIES, story } from "@/lib/content";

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
							I build hardware and software, and I like figuring out what’s worth building.
						</h1>
						<p className="enter mt-6 max-w-[36rem] text-[20px] leading-[1.5] text-ink-2" style={{ "--i": 2 } as React.CSSProperties}>
							I’m a computer engineer working toward product management. At Motorola I took a camera test from five steps to one. Now I lead a six-person project sponsored by Lockheed Martin, work on autonomous drone development and testing at Sentry Operations, and do web development at GW Jets.
						</p>
						<div className="enter mt-8 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ "--i": 3 } as React.CSSProperties}>
							<a
								href="#work"
								className="inline-flex h-12 items-center whitespace-nowrap rounded-[10px] bg-ink px-5 font-medium text-card transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] hover:bg-[#3a332b]"
							>
								See my work
							</a>
							<a href={`mailto:${LINKS.email}`} className="link inline-flex min-h-11 items-center text-ink-2 hover:text-ink">
								{LINKS.email}
							</a>
						</div>
					</div>
					<div className="enter lg:col-span-5" style={{ "--i": 2 } as React.CSSProperties}>
						<Traveler />
						<p className="mt-6 font-mono text-[12px] leading-5 text-ink-3">In a factory, a build traveler follows a board from station to station. This one follows me.</p>
					</div>
				</section>

				<section aria-labelledby="work" className="border-t rule bg-card/60">
					<div className={`${wrap} pt-16 sm:pt-24`}>
						<div className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
							<h2 id="work" className={`${h2} lg:col-span-4`}>
								One thread, four stops
							</h2>
							<p className="max-w-[60ch] leading-[1.6] text-ink-2 lg:col-span-8">
								Each one covers the problem, what I did, what came out of it and what I took into the next one. Grid has the quick version. My other projects, including the FPGA work, are further down.
							</p>
						</div>

						<ThreadView stories={STORIES}>
							<Story
								{...story("cube")}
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
								{...story("motorola")}
								figure={
									<div className="grid gap-6">
										<figure>
											<div className="grid grid-cols-2 gap-3">
												{[
													{ src: "/photos/motorola.jpg", alt: "The Motorola Solutions office building behind palm trees on a sunny day" },
													{ src: "/photos/motorola-lobby.jpg", alt: "The lit Motorola Solutions sign behind the lobby front desk" },
												].map((ph) => (
													<div key={ph.src} className="overflow-hidden rounded-[14px] bg-raised">
														<Image src={ph.src} alt={ph.alt} width={900} height={675} sizes="(min-width: 1024px) 375px, 50vw" className="photo aspect-[4/3] h-auto w-full object-cover" />
													</div>
												))}
											</div>
											<figcaption className="mt-3 font-mono text-[12px] leading-4 text-ink-3">Where I spent summer 2026, building prototype boards for radio systems and other devices. No photos from inside the lab, so these are from the front door.</figcaption>
										</figure>
										<TestRack />
									</div>
								}
							>
								<Beat label="The problem">
									<p>
										New two-way radio boards get built a handful of times in the NPI lab before mass production moves to the factory in Mexico. Anything missed there gets found later, at volume, where it costs far more. Separately, testing a security camera took a technician five steps every time: load it, lock the latch, scan its code, enter that into the test system and start the test.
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
									<p>With the fixture, the technician only loads the camera. It locks, reads the serial number, connects to the test system and starts the test on its own. It’s designed to run up to four cameras at once.</p>
								</Beat>
								<Beat label="What I took from it">
									<p>
										My favorite part was knowing these radios end up with police officers and soldiers, where they can help save lives. Close behind it was working next to so many design, RF and test engineers, and the program, product and project managers who kept every build moving, and watching a board go from idea to prototype to final prototype. Seeing how those managers carried a product forward is a big part of why I wanted to lead work next.
									</p>
								</Beat>
							</Story>

							<Story
								{...story("flash")}
								figure={
									<div className="grid gap-6">
										<FlashFlow />
										<figure>
											<div className="grid grid-cols-2 gap-3 sm:grid-cols-[16fr_9fr_9fr]">
												<div className="col-span-2 overflow-hidden rounded-[14px] bg-raised sm:col-span-1">
													<Image
														src="/photos/flash-team.jpg"
														alt="Andrew presenting with two teammates at the front of a room during the design review, in suits with FLASH name badges"
														width={840}
														height={630}
														sizes="(min-width: 1024px) 360px, 100vw"
														className="photo aspect-[4/3] h-full w-full object-cover"
													/>
												</div>
												<div className="overflow-hidden rounded-[14px] bg-raised">
													<Image
														src="/photos/flash-talk.jpg"
														alt="Andrew mid-sentence, gesturing as he presents"
														width={288}
														height={384}
														sizes="(min-width: 1024px) 200px, 50vw"
														className="photo aspect-[3/4] h-full w-full object-cover"
													/>
												</div>
												<div className="overflow-hidden rounded-[14px] bg-raised">
													<Image
														src="/photos/flash-profile.jpg"
														alt="Andrew in a suit and FLASH badge, listening beside the projector screen"
														width={600}
														height={800}
														sizes="(min-width: 1024px) 200px, 50vw"
														className="photo aspect-[3/4] h-full w-full object-cover"
													/>
												</div>
											</div>
											<figcaption className="mt-3 font-mono text-[12px] leading-4 text-ink-3">Presenting FLASH at our system-level design review, fall 2026. Lockheed owns the slides, so they stay off this site.</figcaption>
										</figure>
									</div>
								}
							>
								<Beat label="The problem">
									<p>
										Before a chip can be manufactured, its layout has to pass thousands of foundry design rules. Real designs come back with long reports of violations, and engineers spend days clearing ones that are tedious rather than hard. That work is part of what the industry calls non-recurring engineering (NRE) cost, and it comes back with every new design. Lockheed asked our team how much of it an AI assistant could take on.
									</p>
								</Beat>
								<Beat label="How it works">
									<p>
										FLASH is an AI assistant that works alongside standard chip design tools to help engineers find design rule errors and correct them. The goal is to take the repetitive work off their plate, so they have more time for the hard problems.
									</p>
								</Beat>
								<Beat label="What I did">
									<p>
										I lead the team of six: I run our weekly scrums, keep task owners clear, and lead the weekly check-in with Lockheed’s engineers, where we show progress and confirm requirements. With them, I narrowed a long list of needs to what mattered most to their engineers, and that decided what we built first.
									</p>
									<p>
										On the technical side, I ran an open-source design end to end through the Synopsys flow, from SystemVerilog RTL through synthesis and static timing analysis, to set the power, performance and area baseline we measure against.
									</p>
								</Beat>
								<Beat label="What I’m taking from it so far">
									<p>Getting six people to agree on what done means has been harder than I expected. The part I like most is working on a problem nobody has a clean answer to yet.</p>
								</Beat>
							</Story>

							<Story
								{...story("sentry")}
							>
								<Beat label="The role">
									<p>
										Sentry Operations is a veteran-owned company that takes new technology out of the lab and into operators’ hands. I’m the lead engineer for test events and demonstrations of Gambit, its uncrewed aircraft system. I also keep its engineering milestones and schedules with the Head of Products, and I’m building a software-in-the-loop simulation so we can test Gambit before it flies.
									</p>
								</Beat>
								<Beat label="Why it’s the next step">
									<p>It uses what I learned at the last three stops: real hardware, a test plan other people depend on, and running an event from setup to debrief. I started in December 2026, so I’ll add more here as test events happen.</p>
								</Beat>
							</Story>
						</ThreadView>
					</div>
				</section>

				<section aria-labelledby="more" className={`${wrap} border-t rule pt-20 sm:pt-28`}>
					<div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
						<h2 id="more" className={h2}>
							Projects
						</h2>
						<p className="font-mono text-[12px] text-ink-3">Products, FPGA and hardware, software</p>
					</div>
					<article aria-labelledby="aegis" className="mt-8 grid gap-x-12 gap-y-8 rounded-[14px] bg-card p-5 shadow-[0_0_0_1px_var(--hairline),var(--shadow-sm)] sm:p-8 lg:grid-cols-12">
						<div className="lg:col-span-5">
							<p className="font-mono text-[12px] text-ink-3">Hackathon · SwampHacks XI · Team of 4, my idea</p>
							<h3 id="aegis" className="mt-3 font-serif text-[32px] leading-[1.15] tracking-[-0.01em]">
								Aegis
							</h3>
							<ul className="mt-4 flex flex-wrap gap-2" aria-label="Context">
								<li>
									<StatusTag status="done" label="Best Beginner Hack" />
								</li>
								<li className="inline-flex h-6 items-center rounded-[4px] bg-raised px-2 font-mono text-[12px] leading-none text-ink-2">Led the team</li>
								<li className="inline-flex h-6 items-center rounded-[4px] bg-raised px-2 font-mono text-[12px] leading-none text-ink-2">Vision model and embedded</li>
							</ul>
							<div className="mt-6 grid gap-4 leading-[1.6]">
								<p>
									Labs, shops and construction sites count on someone noticing when safety gear is missing. Aegis checks at the door instead. A camera looks for gear like a vest and goggles, and a badge reader and keypad check who you are. If gear is missing, the door stays locked.
								</p>
								<p>
									It was my idea, and I ended up running the team: I split the work, gave each person a piece to own and kept checking in so everything landed before the demo. I also trained the vision model on 8,000 images to recognize 17 types of objects, and worked on the ESP32 badge and keypad hardware, the dashboard and the connections between them.
								</p>
								<p className="text-ink-2">We built it in a weekend and won Best Beginner Hack.</p>
							</div>
							<a href="https://github.com/AndrewFesenko/Aegis" target="_blank" rel="noreferrer" className="link mt-5 inline-flex min-h-11 items-center gap-1.5">
								Code on GitHub
								<ExternalIcon />
							</a>
						</div>
						<div className="grid grid-cols-2 gap-3 lg:col-span-7">
							{[
								{ src: "/photos/aegis-demo.jpg", w: 1400, h: 933, alt: "Andrew demoing Aegis on a laptop to a judge while a teammate in a safety vest and goggles watches", cap: "Demoing it to a judge", span: "col-span-2", aspect: "aspect-[3/2]" },
								{ src: "/photos/aegis-denied.jpg", w: 1200, h: 512, alt: "The Aegis dashboard showing Entry denied, next to the keypad, RFID reader and ESP32 on the table", cap: "No gear, no entry", span: "", aspect: "aspect-[4/3] object-[18%_50%]" },
								{ src: "/photos/aegis-win.jpg", w: 1200, h: 803, alt: "The four Aegis teammates smiling with their prize boxes", cap: "The team, after the awards", span: "", aspect: "aspect-[4/3]" },
							].map((ph) => (
								<figure key={ph.src} className={ph.span}>
									<div className="overflow-hidden rounded-[10px] bg-raised">
										<Image src={ph.src} alt={ph.alt} width={ph.w} height={ph.h} sizes="(min-width: 1024px) 680px, 100vw" className={`photo ${ph.aspect} h-auto w-full object-cover`} />
									</div>
									<figcaption className="mt-2 font-mono text-[12px] leading-4 text-ink-3">{ph.cap}</figcaption>
								</figure>
							))}
						</div>
					</article>
					<article aria-labelledby="gwjets" className="mt-6 grid gap-x-12 gap-y-8 rounded-[14px] bg-card p-5 shadow-[0_0_0_1px_var(--hairline),var(--shadow-sm)] sm:p-8 lg:grid-cols-12">
						<div className="lg:order-2 lg:col-span-5">
							<p className="font-mono text-[12px] text-ink-3">For private jet buyers · GW Jets</p>
							<h3 id="gwjets" className="mt-3 scroll-mt-16 font-serif text-[32px] leading-[1.15] tracking-[-0.01em]">
								Aircraft comparison tools
							</h3>
							<ul className="mt-4 flex flex-wrap gap-2" aria-label="Context">
								<li>
									<StatusTag status="in progress" />
								</li>
								{["Web developer", "JavaScript", "WordPress"].map((t) => (
									<li key={t} className="inline-flex h-6 items-center rounded-[4px] bg-raised px-2 font-mono text-[12px] leading-none text-ink-2">
										{t}
									</li>
								))}
							</ul>
							<div className="mt-6 grid gap-4 leading-[1.6]">
								<p>
									Buyers can compare about 150 private jets side by side, and see cabin floor plans drawn to size for jets from 9+ manufacturers.
								</p>
								<p>
									I rebuilt and launched the comparison tool, checked its data against manufacturer specs, and designed the cabin page. I also found out why the contact forms had stopped sending and fixed them.
								</p>
							</div>
							<a href="https://gwjets.com" target="_blank" rel="noreferrer" className="link mt-5 inline-flex min-h-11 items-center gap-1.5">
								gwjets.com
								<ExternalIcon />
							</a>
						</div>
						<div className="grid grid-cols-2 gap-3 self-start lg:order-1 lg:col-span-7">
							{[
								{ src: "/photos/gwjets-floorplan.jpg", w: 1512, h: 945, alt: "Floor plans of the Gulfstream G700 and G650ER drawn to the same scale, with seats, galley and cabin length labeled", cap: "Cabin floor plans, drawn to the same scale", span: "col-span-2" },
								{ src: "/photos/gwjets-cabin.jpg", w: 1200, h: 750, alt: "Cabin cross sections of the G700 and G650ER with height and width marked and a six-foot line for reference", cap: "Cabin height and width", span: "" },
								{ src: "/photos/gwjets-compare.jpg", w: 1200, h: 750, alt: "A side-by-side table comparing the HondaJet, PC-24 and Praetor 600", cap: "Specs side by side", span: "" },
							].map((ph) => (
								<figure key={ph.src} className={ph.span}>
									<div className="overflow-hidden rounded-[10px] bg-raised">
										<Image src={ph.src} alt={ph.alt} width={ph.w} height={ph.h} sizes={ph.span ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 320px, 50vw"} className="photo aspect-[16/10] h-auto w-full object-cover" />
									</div>
									<figcaption className="mt-2 font-mono text-[12px] leading-4 text-ink-3">{ph.cap}</figcaption>
								</figure>
							))}
						</div>
					</article>
					<article aria-labelledby="budget" className="mt-6 grid gap-x-12 gap-y-8 rounded-[14px] bg-card p-5 shadow-[0_0_0_1px_var(--hairline),var(--shadow-sm)] sm:p-8 lg:grid-cols-12">
						<div className="lg:col-span-5">
							<p className="font-mono text-[12px] text-ink-3">Personal product · Built for me</p>
							<h3 id="budget" className="mt-3 font-serif text-[32px] leading-[1.15] tracking-[-0.01em]">
								Personal finance app
							</h3>
							<ul className="mt-4 flex flex-wrap gap-2" aria-label="Context">
								<li>
									<StatusTag status="in progress" />
								</li>
								{["Solo", "React", "TypeScript", "Python", "FastAPI"].map((t) => (
									<li key={t} className="inline-flex h-6 items-center rounded-[4px] bg-raised px-2 font-mono text-[12px] leading-none text-ink-2">
										{t}
									</li>
								))}
							</ul>
							<div className="mt-6 grid gap-4 leading-[1.6]">
								<p>
									I wanted Monarch’s budgeting and Rocket Money’s subscription tracking in one place, without a monthly fee. I compared both, listed what I’d really use, and built that.
								</p>
								<p>
									I decided what went in and what didn’t, directed the design and took it through eight rounds of changes, with AI-assisted development for the code. My favorite part is Money ahead, which looks five weeks out and shows the day my balance will be lowest.
								</p>
								<p>
									It’s made to run on a Raspberry Pi at home, so the data stays with me. I designed a stand for the Pi too, with five 3D-printed parts made to snap together without screws.
								</p>
								<p className="text-ink-2">It runs on sample data today. Real accounts and printing the stand come next.</p>
							</div>
						</div>
						<div className="grid grid-cols-2 gap-3 self-start lg:col-span-7">
							{[
								{ src: "/photos/budget-app.jpg", w: 1600, h: 1000, alt: "The finance app on a computer and a phone, showing what’s left to spend this month, account balances and upcoming bills", cap: "The home screen, with made-up numbers", span: "col-span-2" },
								{ src: "/photos/budget-flow.jpg", w: 1200, h: 697, alt: "A money-flow chart splitting a paycheck into housing, food, transportation, savings and other categories", cap: "Where a paycheck goes", span: "" },
								{ src: "/photos/budget-stand.jpg", w: 1200, h: 750, alt: "A 3D render of a black ribbed Raspberry Pi stand with walnut-brown sides and a knob on the front", cap: "The Pi stand, a render for now", span: "" },
							].map((ph) => (
								<figure key={ph.src} className={ph.span}>
									<div className="overflow-hidden rounded-[10px] bg-raised">
										<Image src={ph.src} alt={ph.alt} width={ph.w} height={ph.h} sizes={ph.span ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 320px, 50vw"} className="photo aspect-[16/10] h-auto w-full object-cover" />
									</div>
									<figcaption className="mt-2 font-mono text-[12px] leading-4 text-ink-3">{ph.cap}</figcaption>
								</figure>
							))}
						</div>
					</article>
					<div id="projects" className="mt-16 grid scroll-mt-10 gap-14">
						{(["Products I’ve built", "Chips and hardware"] as const).map((group) => (
							<div key={group}>
								<h3 className="font-serif text-[24px] leading-[1.2]">{group}</h3>
								<ul className="mt-5 grid gap-4 md:grid-cols-2">
									{OTHER_WORK.filter((p) => p.group === group).map((p) => (
										<ProjectCard key={p.name} project={p} />
									))}
								</ul>
							</div>
						))}
						{(["More software"] as const).map((group) => (
							<div key={group}>
								<h3 className="font-serif text-[24px] leading-[1.2]">{group}</h3>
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
								<span className="sm:col-span-3">{e.role}</span>
								<span className="font-mono text-[12px] leading-6 text-ink-3 tabular-nums sm:col-span-2 sm:text-right">{e.dates}</span>
								<span className="leading-[1.6] text-ink-2 sm:col-span-6 sm:-mt-4">{e.result}</span>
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
								I got into engineering through my dad. He did metal work, and growing up next to him I learned to weld and use power tools, and found out how much I love building things with my hands. That turned into projects of my own: the PC I built, a car we modified together, and eventually my first PCB.
							</p>
							<p>My interest in management came from my mom. I still like engineering, but the decisions I care about most are what gets built, who it’s for and what comes first. I’ve been talking with working product managers, and a lot of what they said sounded like me. I want to be the person who knows what I’m asking engineers for, and why.</p>
							<div className="grid gap-3">
								<p className="text-ink-2">
									Outside of work: climbing, running, the gym, PC games and my dog. I also love to travel: going somewhere I’ve never been, trying the food and doing whatever people there do for fun.
								</p>
								<div>
									<StatusTag status="scheduled" label="Next trip abroad: booked" />
								</div>
							</div>
						</div>
					</div>
					<ul className="grid grid-cols-3 gap-3 self-start sm:gap-4 lg:col-span-7 lg:pt-20">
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
								Still a mystery
							</h2>
							<p className="mt-4 max-w-[48ch] text-[20px] leading-[1.5] text-[#d9d1c4]">
								I graduate in May 2027 and I’m looking for a full-time role. I’m interested in associate product management, embedded software and hardware. If you’re hiring, or just want to chat about something you’re building, reach out and say hi.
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
