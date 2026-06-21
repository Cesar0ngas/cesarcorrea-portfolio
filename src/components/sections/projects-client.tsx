'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Code, ExternalLink, Lock, Building2, Youtube, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project, ProjectCategory } from '@/lib/projects';

const CATEGORY_COLORS: Record<string, string> = {
  'Data Engineering': '#F59E0B',
  'Data Science': '#8B5CF6',
  'Data Analysis': '#06B6D4',
  'Cybersecurity': '#EF4444',
  'Full Stack': '#10B981',
  'No-Code': '#F97316',
};

const STATUS_CONFIG: Record<string, { label: string; className: string }> = {
  'Done': { label: '✓ Done', className: 'bg-green-600 text-white' },
  'Active': { label: '● Active', className: 'bg-blue-600 text-white' },
  'In Progress': { label: '⟳ In Progress', className: 'bg-amber-600 text-white' },
  'Soon': { label: '◷ Soon', className: 'bg-muted text-muted-foreground border' },
};

function formatPeriod(startDate: string, endDate: string | null): string {
  const start = new Date(startDate);
  const startStr = start.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  if (!endDate) return `${startStr} – Present`;
  const end = new Date(endDate);
  return `${startStr} – ${end.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`;
}

const ProjectCard = ({ project }: { project: Project }) => {
  const statusConfig = STATUS_CONFIG[project.status] ?? STATUS_CONFIG['Active'];
  const accentColor = CATEGORY_COLORS[project.category] ?? '#6366F1';
  const period = formatPeriod(project.start_date, project.end_date);

  return (
    <Card className="overflow-hidden flex flex-col transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(99,102,241,0.12)]">
      {/* Image — only shown when set */}
      {project.image_url && (
        <div className="relative h-36 w-full overflow-hidden">
          <Image
            src={project.image_url}
            alt={project.title}
            fill
            className="object-cover"
          />
        </div>
      )}

      <CardHeader>
        <div className="flex items-start justify-between gap-2 mb-2">
          <CardTitle className="text-lg leading-tight">{project.title}</CardTitle>
          <Badge className={`shrink-0 text-xs ${statusConfig.className}`}>
            {statusConfig.label}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground mb-3">{period}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
          ))}
          {project.tags.length > 4 && (
            <Badge variant="outline" className="text-xs">+{project.tags.length - 4}</Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-grow flex flex-col">
        <CardDescription className="mb-4 text-sm line-clamp-3">{project.description}</CardDescription>
        {project.insight && (
          <div className="text-xs text-muted-foreground mb-4 line-clamp-2">
            💡 {project.insight}
          </div>
        )}

        <div className="flex gap-2 mt-auto">
          {/* Code / source button */}
          {project.github_url ? (
            <Button asChild variant="outline" size="sm" className="flex-1">
              <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                <Code className="mr-1 h-3 w-3" /> Code
              </a>
            </Button>
          ) : project.visibility === 'Enterprise' ? (
            <Button disabled size="sm" variant="outline" className="flex-1">
              <Building2 className="mr-1 h-3 w-3" /> Enterprise
            </Button>
          ) : (
            <Button disabled size="sm" variant="outline" className="flex-1">
              <Lock className="mr-1 h-3 w-3" /> Private
            </Button>
          )}

          {/* Demo button */}
          {project.demo_url ? (
            <Button asChild size="sm" className="bg-accent hover:bg-accent/90 flex-1">
              <a href={project.demo_url} target="_blank" rel="noopener noreferrer">
                {/youtube\.com|youtu\.be/.test(project.demo_url)
                  ? <Youtube className="mr-1 h-3 w-3" />
                  : <ExternalLink className="mr-1 h-3 w-3" />
                }
                Demo
              </a>
            </Button>
          ) : (
            <Button disabled size="sm" className="flex-1">
              <ExternalLink className="mr-1 h-3 w-3" /> No Demo
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

const ALL_CATEGORIES: ProjectCategory[] = [
  'Data Engineering',
  'Data Science',
  'Data Analysis',
  'Cybersecurity',
  'Full Stack',
  'No-Code',
];

export default function ProjectsClient({ projects, showViewAll }: { projects: Project[]; showViewAll?: boolean }) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'All'>('All');

  const availableCategories = ALL_CATEGORIES.filter((cat) =>
    projects.some((p) => p.category === cat)
  );

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-4">
          <h2 className="text-3xl md:text-4xl font-bold font-headline mb-3">My Work</h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-primary to-violet-400 rounded-full mx-auto" />
        </div>
        <p className="text-center text-muted-foreground mb-10 max-w-xl mx-auto">
          A collection of projects across data engineering, analytics, security, and full-stack development.
        </p>

        {/* Category filter pills */}
        {availableCategories.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <button
              onClick={() => setActiveCategory('All')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                activeCategory === 'All'
                  ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                  : 'border-border text-muted-foreground hover:text-foreground hover:border-foreground/40'
              }`}
            >
              All
            </button>
            {availableCategories.map((cat) => {
              const color = CATEGORY_COLORS[cat];
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border"
                  style={
                    isActive
                      ? { backgroundColor: color, borderColor: color, color: '#fff' }
                      : { borderColor: `${color}50`, color: `${color}CC` }
                  }
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filtered.length > 0 ? (
              filtered.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))
            ) : (
              <div className="col-span-full text-center py-16 text-muted-foreground">
                No projects in this category yet.
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <div className="text-center mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
          {showViewAll && (
            <Button asChild size="lg">
              <Link href="/projects">
                Explorar todos los proyectos <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          )}
          <Button asChild size="lg" variant="outline">
            <a href="https://github.com/Cesar0ngas" target="_blank" rel="noopener noreferrer">
              <Code className="mr-2 h-5 w-5" /> Visit My GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
