'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu, Code2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '#about',          label: 'About',   id: 'about' },
  { href: '#projects',       label: 'Work',    id: 'projects' },
  { href: '#certifications', label: 'Certs',   id: 'certifications' },
  { href: '#skills',         label: 'Skills',  id: 'skills' },
  { href: '#contact',        label: 'Contact', id: 'contact' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.25, rootMargin: '-64px 0px -50% 0px' }
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className={cn(
      'sticky top-0 z-50 transition-all duration-300',
      isScrolled
        ? 'bg-background/75 backdrop-blur-lg border-b border-border/30 shadow-[0_1px_20px_rgba(0,0,0,0.3)]'
        : 'bg-transparent'
    )}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center group-hover:bg-primary/25 group-hover:border-primary/50 transition-all duration-200">
              <Code2 className="h-4 w-4 text-primary" />
            </div>
            <span className="font-bold text-sm tracking-wide text-foreground/80 group-hover:text-foreground transition-colors">
              CC
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(({ href, label, id }) => (
              <Link
                key={id}
                href={href}
                className={cn(
                  'relative px-3.5 py-1.5 text-sm font-medium rounded-md transition-all duration-200',
                  activeSection === id
                    ? 'text-primary bg-primary/10'
                    : 'text-foreground/50 hover:text-foreground/90 hover:bg-white/5'
                )}
              >
                {label}
                {activeSection === id && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-3 h-[2px] bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Mobile */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <div className="flex flex-col gap-1 pt-10">
                  {navItems.map(({ href, label, id }) => (
                    <Link
                      key={id}
                      href={href}
                      className={cn(
                        'px-4 py-3 text-base font-medium rounded-lg transition-colors',
                        activeSection === id
                          ? 'text-primary bg-primary/10'
                          : 'text-foreground/60 hover:text-foreground hover:bg-muted/50'
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
