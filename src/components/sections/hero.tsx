'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown, MapPin, Download } from 'lucide-react';

const ROLES = [
  'Data Engineer',
  'Cloud Architect',
  'Pipeline Builder',
];

function useTypewriter(words: string[], speed = 90, deleteSpeed = 45, pause = 2200) {
  const [displayed, setDisplayed] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    if (!isDeleting && displayed === current) {
      const t = setTimeout(() => setIsDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setWordIndex(i => (i + 1) % words.length);
      return;
    }
    const t = setTimeout(() => {
      setDisplayed(prev =>
        isDeleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
      );
    }, isDeleting ? deleteSpeed : speed);
    return () => clearTimeout(t);
  }, [displayed, isDeleting, wordIndex, words, speed, deleteSpeed, pause]);

  return displayed;
}

const HeroSection = () => {
  const role = useTypewriter(ROLES);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 max-w-4xl mx-auto"
      >
        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-6"
        >
          <div className="relative w-24 h-24 rounded-full ring-2 ring-primary/40 ring-offset-4 ring-offset-background overflow-hidden shadow-[0_0_30px_rgba(99,102,241,0.3)]">
            <Image src="/yo.jpeg" alt="César Correa" fill className="object-cover" />
          </div>
        </motion.div>

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs sm:text-sm font-medium mb-6 text-center"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Currently @ XalDigital — Solution Consultant
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tight mb-4 font-headline leading-none"
        >
          <span className="bg-gradient-to-br from-white via-white to-white/50 bg-clip-text text-transparent">
            César
          </span>{' '}
          <span className="bg-gradient-to-br from-primary via-violet-400 to-indigo-300 bg-clip-text text-transparent">
            Correa
          </span>
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="h-9 mb-6 flex items-center justify-center"
        >
          <p className="text-xl md:text-2xl text-muted-foreground font-mono tracking-wide">
            {role}
            <span className="inline-block w-[2px] h-6 bg-primary ml-1 animate-pulse align-middle rounded-full" />
          </p>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-base md:text-lg text-foreground/50 max-w-lg mx-auto mb-8 leading-relaxed text-center md:text-justify"
        >
          Building scalable data pipelines and real-time systems with Python & AWS.
          Turning raw data into reliable infrastructure and measurable business impact.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-col sm:flex-row gap-3 justify-center mb-8"
        >
          <Button
            asChild
            size="lg"
            className="shadow-[0_0_25px_rgba(99,102,241,0.4)] hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] transition-all duration-300"
          >
            <Link href="#projects">View My Work</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
          >
            <Link href="#contact">Contact Me</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
          >
            <a href="/cv-cesar-correa.pdf" download>
              <Download className="mr-2 h-4 w-4" /> Download CV
            </a>
          </Button>
        </motion.div>

        {/* Location */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground/40"
        >
          <MapPin className="h-3 w-3" />
          México · Open to remote
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/30"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
