"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { SectionHeading } from "../SectionHeading";
import { OFF_THE_CLOCK, OFF_THE_CLOCK_PHOTOS } from "@/lib/content";

const TILTS = [
  "-rotate-2",
  "rotate-1",
  "-rotate-1",
  "rotate-2",
  "-rotate-1",
];

function PhotoCard({
  photo,
  index,
}: {
  photo: (typeof OFF_THE_CLOCK_PHOTOS)[number];
  index: number;
}) {
  const [missing, setMissing] = useState(false);

  // catch images that failed before onError attached
  const checkBroken = (el: HTMLImageElement | null) => {
    if (el && el.complete && el.naturalWidth === 0) setMissing(true);
  };

  return (
    <motion.figure
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className={`shrink-0 w-56 lg:w-52 rounded-lg border border-line bg-surface p-3 pb-4 ${TILTS[index % TILTS.length]} hover:rotate-0 hover:border-line-bright transition-transform duration-300`}
    >
      <div className="aspect-square w-full rounded-md overflow-hidden bg-surface-2 border border-line">
        {missing ? (
          <div className="h-full w-full flex flex-col items-center justify-center gap-2 p-4 text-center">
            <svg
              width="18"
              height="18"
              viewBox="0 0 14 14"
              aria-hidden="true"
              className="text-faint"
            >
              <circle cx="7" cy="7" r="4.5" stroke="currentColor" fill="none" />
              <line x1="0" y1="7" x2="14" y2="7" stroke="currentColor" />
              <line x1="7" y1="0" x2="7" y2="14" stroke="currentColor" />
            </svg>
            <p className="font-mono text-[9px] tracking-[0.1em] text-faint leading-relaxed">
              PHOTO PENDING
              <br />
              {photo.src}
            </p>
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={checkBroken}
            src={photo.src}
            alt={photo.label.toLowerCase()}
            className="h-full w-full object-cover"
            onError={() => setMissing(true)}
          />
        )}
      </div>
      <figcaption className="mt-3 font-mono text-[10px] tracking-[0.1em] leading-relaxed">
        <span className="text-muted">{photo.label}</span>
        <span className="text-faint"> .......... </span>
        <span className="text-text">{photo.status}</span>
      </figcaption>
    </motion.figure>
  );
}

export function OffTheClock() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <SectionHeading
        label="OFF THE CLOCK"
        title="Not everything I build has a datasheet."
      />
      <div className="no-scrollbar flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 lg:mx-0 lg:px-0 lg:justify-between">
        {OFF_THE_CLOCK_PHOTOS.map((photo, i) => (
          <PhotoCard key={photo.src} photo={photo} index={i} />
        ))}
      </div>

      <div className="mt-12 font-mono text-xs sm:text-sm leading-loose max-w-2xl">
        {OFF_THE_CLOCK.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.35, delay: i * 0.07 }}
            className="flex items-baseline gap-3 py-1"
          >
            <span className="text-muted shrink-0">{item.label}</span>
            <span
              className="flex-1 border-b border-dotted border-line-bright translate-y-[-4px]"
              aria-hidden="true"
            />
            <span className="text-text text-right">{item.status}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
