'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Award, BookOpen, Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { Certification, CertType } from '@/lib/certifications';

const TYPE_CONFIG: Record<CertType, { label: string; icon: React.ElementType; badgeClass: string; color: string }> = {
  'Certificate': { label: 'Certificate', icon: Award,    badgeClass: 'bg-violet-600 text-white', color: '#8B5CF6' },
  'Course':      { label: 'Course',      icon: BookOpen, badgeClass: 'bg-blue-600 text-white',   color: '#3B82F6' },
  'Badge':       { label: 'Badge',       icon: Star,     badgeClass: 'bg-amber-600 text-white',  color: '#F59E0B' },
};

const ALL_TYPES: CertType[] = ['Certificate', 'Course', 'Badge'];

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

const CertCard = ({ cert }: { cert: Certification }) => {
  const config = TYPE_CONFIG[cert.type];
  const Icon = config.icon;

  return (
    <Card className="overflow-hidden flex flex-col transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(99,102,241,0.12)]">
      <div className="flex items-center justify-center h-32 bg-muted/30 border-b border-border/40">
        {cert.badge_url ? (
          <div className="relative w-20 h-20">
            <Image src={cert.badge_url} alt={cert.title} fill className="object-contain" />
          </div>
        ) : (
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Icon className="w-8 h-8 text-primary" />
          </div>
        )}
      </div>

      <CardContent className="flex flex-col flex-grow p-4">
        <Badge className={`text-xs shrink-0 w-fit ${config.badgeClass}`}>
          {config.label}
        </Badge>
        <h3 className="font-semibold text-sm leading-snug mt-2 mb-1">{cert.title}</h3>
        <p className="text-xs text-muted-foreground mb-1">{cert.issuer}</p>
        <p className="text-xs text-muted-foreground mb-4">{formatDate(cert.issued_date)}</p>

        {cert.credential_url ? (
          <Button asChild size="sm" variant="outline" className="mt-auto w-full text-xs">
            <a href={cert.credential_url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-1 h-3 w-3" /> Ver credencial
            </a>
          </Button>
        ) : (
          <div className="mt-auto" />
        )}
      </CardContent>
    </Card>
  );
};

export default function CertificationsClient({
  certifications,
  showViewAll,
}: {
  certifications: Certification[];
  showViewAll?: boolean;
}) {
  const [activeType, setActiveType] = useState<CertType | 'All'>('All');

  const availableTypes = ALL_TYPES.filter(t => certifications.some(c => c.type === t));

  const filtered = activeType === 'All'
    ? certifications
    : certifications.filter(c => c.type === activeType);

  return (
    <section id="certifications" className="relative py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
          className="text-center mb-4"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-headline mb-3">Certifications</h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-primary to-violet-400 rounded-full mx-auto" />
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="text-center text-muted-foreground mb-10 max-w-xl mx-auto"
        >
          Courses, certificates and badges that back up my technical skills.
        </motion.p>

        {/* Filter pills — solo si hay más de un tipo */}
        {availableTypes.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            <button
              onClick={() => setActiveType('All')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                activeType === 'All'
                  ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                  : 'border-border text-muted-foreground hover:text-foreground hover:border-foreground/40'
              }`}
            >
              All
            </button>
            {availableTypes.map(type => {
              const { color, label } = TYPE_CONFIG[type];
              const isActive = activeType === type;
              return (
                <button
                  key={type}
                  onClick={() => setActiveType(type)}
                  className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border"
                  style={
                    isActive
                      ? { backgroundColor: color, borderColor: color, color: '#fff' }
                      : { borderColor: `${color}50`, color: `${color}CC` }
                  }
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeType}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {filtered.length > 0 ? (
              filtered.map(cert => <CertCard key={cert.id} cert={cert} />)
            ) : (
              <div className="col-span-full text-center py-16 text-muted-foreground">
                No hay certificaciones en esta categoría.
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {showViewAll && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-center mt-10"
          >
            <Button asChild size="lg">
              <Link href="/certifications">
                Ver todas las certificaciones <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
