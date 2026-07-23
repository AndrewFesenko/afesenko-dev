"use client";

import { motion } from "motion/react";

const CHIP = { x: 500, y: 330, w: 200, h: 140 };

const TRACES = [
  // right edge
  "M700 350 H780 L830 300 H1080",
  "M700 375 H820 L870 325 H1140",
  "M700 400 H1100",
  "M700 425 H820 L870 475 H1140",
  "M700 450 H780 L830 500 H1080",
  // left edge
  "M500 350 H420 L370 300 H120",
  "M500 375 H380 L330 325 H60",
  "M500 400 H100",
  "M500 425 H380 L330 475 H60",
  "M500 450 H420 L370 500 H120",
  // top edge
  "M540 330 V260 L490 210 V80",
  "M570 330 V230 L530 190 V60",
  "M600 330 V90",
  "M630 330 V230 L670 190 V60",
  "M660 330 V260 L710 210 V80",
  // bottom edge
  "M540 470 V540 L490 590 V720",
  "M570 470 V570 L530 610 V740",
  "M600 470 V710",
  "M630 470 V570 L670 610 V740",
  "M660 470 V540 L710 590 V720",
];

const PADS: [number, number][] = [
  [1080, 300], [1140, 325], [1100, 400], [1140, 475], [1080, 500],
  [120, 300], [60, 325], [100, 400], [60, 475], [120, 500],
  [490, 80], [530, 60], [600, 90], [670, 60], [710, 80],
  [490, 720], [530, 740], [600, 710], [670, 740], [710, 720],
];

const FIDUCIALS: [number, number][] = [
  [80, 80], [1120, 80], [80, 720], [1120, 720],
];

function Fiducial({ x, y, stroke }: { x: number; y: number; stroke: string }) {
  return (
    <g stroke={stroke} strokeWidth="1" fill="none">
      <circle cx={x} cy={y} r="7" />
      <line x1={x - 12} y1={y} x2={x + 12} y2={y} />
      <line x1={x} y1={y - 12} x2={x} y2={y + 12} />
    </g>
  );
}

const draw = (delay: number, duration: number) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { delay, duration, ease: "easeInOut" as const },
});

export function CircuitBoard({
  animated = false,
  traceStart = 0.3,
  traceStep = 0.04,
  staticStroke = "var(--line-bright)",
  className,
}: {
  animated?: boolean;
  traceStart?: number;
  traceStep?: number;
  staticStroke?: string;
  className?: string;
}) {
  const stroke = animated ? "var(--accent)" : staticStroke;
  const padStroke = animated ? "var(--accent)" : staticStroke;

  return (
    <svg
      viewBox="0 0 1200 800"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {animated ? (
        <motion.rect
          x={CHIP.x}
          y={CHIP.y}
          width={CHIP.w}
          height={CHIP.h}
          rx="3"
          stroke={stroke}
          strokeWidth="1.5"
          {...draw(0.1, 0.6)}
        />
      ) : (
        <rect
          x={CHIP.x}
          y={CHIP.y}
          width={CHIP.w}
          height={CHIP.h}
          rx="3"
          stroke={stroke}
          strokeWidth="1.5"
        />
      )}

      <circle
        cx={CHIP.x + 22}
        cy={CHIP.y + 22}
        r="4"
        stroke={stroke}
        strokeWidth="1"
      />

      {!animated && (
        <text
          x={CHIP.x + CHIP.w / 2}
          y={CHIP.y + CHIP.h / 2 + 5}
          textAnchor="middle"
          fill="var(--faint)"
          fontSize="15"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="3"
        >
          AF·2027
        </text>
      )}

      {TRACES.map((d, i) =>
        animated ? (
          <motion.path
            key={d}
            d={d}
            stroke={stroke}
            strokeWidth="1.5"
            {...draw(traceStart + i * traceStep, 0.5)}
          />
        ) : (
          <path key={d} d={d} stroke={stroke} strokeWidth="1.5" />
        )
      )}

      {PADS.map(([x, y], i) =>
        animated ? (
          <motion.circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="5"
            fill="var(--bg)"
            stroke={padStroke}
            strokeWidth="1.5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: traceStart + 0.35 + i * traceStep,
              duration: 0.25,
            }}
          />
        ) : (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="5"
            fill="var(--bg)"
            stroke={padStroke}
            strokeWidth="1.5"
          />
        )
      )}

      {FIDUCIALS.map(([x, y]) =>
        animated ? (
          <motion.g
            key={`${x}-${y}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            <Fiducial x={x} y={y} stroke={stroke} />
          </motion.g>
        ) : (
          <Fiducial key={`${x}-${y}`} x={x} y={y} stroke={stroke} />
        )
      )}
    </svg>
  );
}
