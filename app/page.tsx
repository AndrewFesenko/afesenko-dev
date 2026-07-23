import { BootIntro } from "@/components/BootIntro";
import { CircuitBackground } from "@/components/CircuitBackground";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { OffTheClock } from "@/components/sections/OffTheClock";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <BootIntro />
      <CircuitBackground />
      <NavBar />
      <main>
        <Hero />
        <WhatIDo />
        <Projects />
        <Experience />
        <OffTheClock />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
