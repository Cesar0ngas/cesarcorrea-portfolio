'use client';

import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award, Building2, CalendarDays, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const experience = [
  {
    role: 'Data Engineer JR',
    company: 'XalDigital',
    period: 'January 2026 - Present',
    current: true,
    description: 'Building automated ETL pipelines using AWS Glue and related AWS tools. Developing data workflows for real-time processing, implementing quality checks, and optimizing data transformation processes to support business analytics and decision-making.',
    tags: ['AWS Glue', 'ETL', 'Python'],
  },
  {
    role: 'IT Consultant',
    company: 'Basteris Reyes & Asociados',
    period: 'January 2025 - January 2026',
    current: false,
    description: 'Built high-throughput invoice processing system handling 8M+ XML invoices using FastAPI, MongoDB, and AWS ECS. Developed related-party identification platform with NestJS, React, and AWS. Accelerated project delivery by 85% through optimized data pipelines.',
    tags: ['FastAPI', 'AWS ECS', 'MongoDB'],
  },
  {
    role: 'Data Engineer',
    company: 'Plenumsoft',
    period: 'May 2024 - August 2024',
    current: false,
    description: 'Engineered web scraping pipelines to extract structured data from public websites. Implemented ETL workflows in Dataiku with automated data ingestion, transformation, and quality checks. Collaborated with multidisciplinary teams to optimize operational efficiency.',
    tags: ['Dataiku', 'Python', 'Web Scraping'],
  },
  {
    role: 'Data Engineer (Internship)',
    company: 'Centro de Investigaciones Científicas de Yucatán (CICY)',
    period: 'January 2024 - May 2024',
    current: false,
    description: 'Implemented biomass analysis methods with satellite data and machine learning algorithms. Built Python scripts to automate data cleaning and reduce processing time for scientific research.',
    tags: ['Python', 'Machine Learning', 'Satellite Data'],
  },
  {
    role: 'Data Analyst (Internship)',
    company: 'Arithmos Data Science',
    period: 'January 2023 - April 2023',
    current: false,
    description: 'Conducted correlation analysis between votes cast and socio-economic factors in Oaxaca using Python. Presented key findings to executive panel, highlighting data-driven implications for decision-making.',
    tags: ['Python', 'Data Analysis'],
  },
];

const education = [
  {
    degree: 'Data Engineering',
    institution: 'Universidad Politécnica de Yucatán',
    period: '2021 - 2025',
  },
  {
    degree: 'Accounting Technician',
    institution: 'CECyT 12 José María Morelos',
    period: '2018 - 2021',
  },
];

const certifications = [
  {
    name: 'AWS Cloud Foundations & AWS Data Engineer',
    issuer: 'AWS',
    date: 'November 2024',
    url: null,
  },
  {
    name: 'IBM Data Engineering Professional Certificate',
    issuer: 'Coursera',
    date: 'Expected: January 2026',
    url: null,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
  }),
};

const AboutSection = () => {
  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden">

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-center mb-4 font-headline"
        >
          About Me
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-center text-muted-foreground max-w-2xl mx-auto mb-16 leading-relaxed"
        >
          I&apos;m a Data Engineer whose journey began analyzing socio-economic patterns with Python and has evolved into building
          production systems that process millions of records daily — from real-time Kafka streams to orchestrated ETL workflows on AWS.
          My focus: automate, optimize, and deliver measurable impact.
        </motion.p>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Experience — wider column */}
          <div className="lg:col-span-3">
            <motion.h3
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.4 }}
              className="text-2xl font-bold mb-8 flex items-center gap-3"
            >
              <Briefcase className="w-6 h-6 text-primary" /> Experience
            </motion.h3>

            {/* Timeline */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-primary/30 to-transparent" />

              <div className="space-y-8">
                {experience.map((item, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, margin: '-60px' }}
                    className="relative pl-10"
                  >
                    {/* Dot */}
                    <span
                      className={`absolute left-0 top-1.5 flex h-7 w-7 items-center justify-center rounded-full border-2 shadow-lg ${
                        item.current
                          ? 'bg-primary border-primary shadow-primary/40'
                          : 'bg-card border-border'
                      }`}
                    >
                      <Briefcase className={`h-3.5 w-3.5 ${item.current ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
                    </span>

                    <div className="rounded-xl border border-border/60 bg-card/60 backdrop-blur-sm p-5 hover:border-primary/40 transition-colors duration-300">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                        <h4 className="font-semibold text-base leading-tight">{item.role}</h4>
                        {item.current && (
                          <Badge className="bg-primary/20 text-primary border-primary/30 text-[10px]">Current</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <Building2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{item.company}</span>
                        <span className="text-border">•</span>
                        <CalendarDays className="w-3.5 h-3.5 shrink-0" />
                        <span>{item.period}</span>
                      </div>
                      <p className="text-sm text-foreground/80 leading-relaxed mb-3">{item.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map(tag => (
                          <Badge key={tag} variant="outline" className="text-[11px] border-primary/30 text-primary/80">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Education + Certifications — narrower column */}
          <div className="lg:col-span-2 space-y-12">
            {/* Education */}
            <div>
              <motion.h3
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.4 }}
                className="text-2xl font-bold mb-8 flex items-center gap-3"
              >
                <GraduationCap className="w-6 h-6 text-primary" /> Education
              </motion.h3>

              <div className="space-y-4">
                {education.map((item, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, margin: '-40px' }}
                    className="rounded-xl border border-border/60 bg-card/60 backdrop-blur-sm p-5 hover:border-primary/40 transition-colors duration-300"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <GraduationCap className="h-4.5 w-4.5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm leading-tight">{item.degree}</p>
                        <p className="text-xs text-muted-foreground">{item.period}</p>
                      </div>
                    </div>
                    <p className="text-sm text-foreground/70 pl-12">{item.institution}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <motion.h3
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.4 }}
                className="text-2xl font-bold mb-8 flex items-center gap-3"
              >
                <Award className="w-6 h-6 text-primary" /> Certifications
              </motion.h3>

              <div className="space-y-4">
                {certifications.map((cert, i) => (
                  <motion.div
                    key={i}
                    custom={i + 2}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, margin: '-40px' }}
                    className="rounded-xl border border-border/60 bg-card/60 backdrop-blur-sm p-5 hover:border-primary/40 transition-colors duration-300 group"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Award className="h-4.5 w-4.5 text-primary" />
                      </div>
                      {cert.url && (
                        <a href={cert.url} target="_blank" rel="noopener noreferrer"
                           className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <ExternalLink className="w-4 h-4 text-muted-foreground hover:text-primary" />
                        </a>
                      )}
                    </div>
                    <p className="font-semibold text-sm leading-snug mb-1">{cert.name}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[10px] border-primary/30 text-primary/80">{cert.issuer}</Badge>
                      <span className="text-xs text-muted-foreground">{cert.date}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
