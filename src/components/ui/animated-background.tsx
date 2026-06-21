'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

function sr(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

const COLORS = ['#6366f1', '#a855f7', '#818cf8', '#3b82f6', '#14b8a6', '#8b5cf6'];

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  size: `${Math.round((sr(i * 3) * 4 + 2) * 100) / 100}px`,
  top: `${Math.round(sr(i * 3 + 1) * 10000) / 100}%`,
  left: `${Math.round(sr(i * 3 + 2) * 10000) / 100}%`,
  topNum: Math.round(sr(i * 3 + 1) * 10000) / 100,
  leftNum: Math.round(sr(i * 3 + 2) * 10000) / 100,
  color: COLORS[i % 6],
  duration: Math.round((sr(i * 5) * 8 + 10) * 10) / 10,
  delay: Math.round((sr(i * 7) * 5) * 10) / 10,
  yRange: Math.round((sr(i * 11) * 25 + 15) * 10) / 10,
}));

const CONNECTIONS = (() => {
  const pairs: [number, number, number][] = [];
  for (let i = 0; i < PARTICLES.length; i++) {
    for (let j = i + 1; j < PARTICLES.length; j++) {
      const dx = PARTICLES[i].leftNum - PARTICLES[j].leftNum;
      const dy = PARTICLES[i].topNum - PARTICLES[j].topNum;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 28) pairs.push([i, j, dist]);
    }
  }
  return pairs;
})();

export function GlobalBackground() {
  const { scrollYProgress } = useScroll();

  const orb1Y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const orb2Y = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const orb3Y = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const orb4Y = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);

  return (
    <div className="fixed inset-0 -z-10 bg-[#0a0e27] overflow-hidden pointer-events-none" aria-hidden>

      {/* Orbs */}
      <motion.div
        style={{ y: orb1Y, backgroundColor: 'rgba(99,102,241,0.22)' }}
        className="absolute top-[-15%] left-[-8%] w-[55%] h-[60%] rounded-full blur-[130px]"
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        style={{ y: orb2Y, backgroundColor: 'rgba(168,85,247,0.20)' }}
        className="absolute bottom-[-15%] right-[-8%] w-[55%] h-[60%] rounded-full blur-[130px]"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        style={{ y: orb3Y, backgroundColor: 'rgba(20,184,166,0.13)' }}
        className="absolute top-[35%] left-[30%] w-[45%] h-[40%] rounded-full blur-[110px]"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />
      <motion.div
        style={{ y: orb4Y, backgroundColor: 'rgba(139,92,246,0.15)' }}
        className="absolute top-[5%] right-[5%] w-[35%] h-[35%] rounded-full blur-[100px]"
        animate={{ scale: [1, 1.07, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
      />

      {/* Radial hero glow — strong center spotlight */}
      <div
        className="absolute"
        style={{
          top: '5%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '800px',
          height: '500px',
          background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.35) 0%, rgba(139,92,246,0.18) 40%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right,#6366f1 1px,transparent 1px),linear-gradient(to bottom,#6366f1 1px,transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Connection lines — SVG overlay */}
      <svg
        className="absolute inset-0"
        style={{ width: '100%', height: '100%' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {CONNECTIONS.map(([i, j, dist], idx) => {
          const maxOpacity = parseFloat((0.55 - (dist / 28) * 0.4).toFixed(2));
          const animDelay = parseFloat(((idx * 0.35) % 4).toFixed(2));
          const animDuration = 3 + (idx % 4);
          return (
            <motion.line
              key={`${i}-${j}`}
              x1={`${PARTICLES[i].leftNum}%`}
              y1={`${PARTICLES[i].topNum}%`}
              x2={`${PARTICLES[j].leftNum}%`}
              y2={`${PARTICLES[j].topNum}%`}
              stroke="#818cf8"
              strokeWidth="0.8"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.05, maxOpacity, 0.05] }}
              transition={{
                duration: animDuration,
                repeat: Infinity,
                delay: animDelay,
                ease: 'easeInOut',
              }}
            />
          );
        })}
      </svg>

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
            boxShadow: `0 0 8px 2px ${p.color}88`,
          }}
          animate={{ y: [0, -p.yRange, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
