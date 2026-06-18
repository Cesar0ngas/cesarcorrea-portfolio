'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

// Seeded pseudo-random — avoids hydration mismatch (SSR/client match)
function sr(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

const COLORS = ['#6366f1', '#a855f7', '#818cf8', '#3b82f6', '#14b8a6', '#8b5cf6'];

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  size: `${Math.round((sr(i * 3) * 4 + 2) * 100) / 100}px`,
  top: `${Math.round(sr(i * 3 + 1) * 10000) / 100}%`,
  left: `${Math.round(sr(i * 3 + 2) * 10000) / 100}%`,
  color: COLORS[i % 6],
  duration: Math.round((sr(i * 5) * 8 + 10) * 10) / 10,
  delay: Math.round((sr(i * 7) * 5) * 10) / 10,
  yRange: Math.round((sr(i * 11) * 25 + 15) * 10) / 10,
}));

export function GlobalBackground() {
  const { scrollYProgress } = useScroll();

  // Orbs drift slowly as you scroll — continuous, never restarts
  const orb1Y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const orb2Y = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const orb3Y = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const orb4Y = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);

  return (
    <div className="fixed inset-0 -z-10 bg-[#0a0e27] overflow-hidden pointer-events-none" aria-hidden>
      {/* Orb 1 — top left, indigo */}
      <motion.div
        style={{ y: orb1Y, backgroundColor: 'rgba(99,102,241,0.22)' }}
        className="absolute top-[-15%] left-[-8%] w-[55%] h-[60%] rounded-full blur-[130px]"
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Orb 2 — bottom right, purple */}
      <motion.div
        style={{ y: orb2Y, backgroundColor: 'rgba(168,85,247,0.20)' }}
        className="absolute bottom-[-15%] right-[-8%] w-[55%] h-[60%] rounded-full blur-[130px]"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      {/* Orb 3 — center-ish, teal */}
      <motion.div
        style={{ y: orb3Y, backgroundColor: 'rgba(20,184,166,0.13)' }}
        className="absolute top-[35%] left-[30%] w-[45%] h-[40%] rounded-full blur-[110px]"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />
      {/* Orb 4 — top right, violet accent */}
      <motion.div
        style={{ y: orb4Y, backgroundColor: 'rgba(139,92,246,0.15)' }}
        className="absolute top-[5%] right-[5%] w-[35%] h-[35%] rounded-full blur-[100px]"
        animate={{ scale: [1, 1.07, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right,#6366f1 1px,transparent 1px),linear-gradient(to bottom,#6366f1 1px,transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Floating particles */}
      {PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            top: p.top,
            left: p.left,
            backgroundColor: p.color,
          }}
          animate={{ y: [0, -p.yRange, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
