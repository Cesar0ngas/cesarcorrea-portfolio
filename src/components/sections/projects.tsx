'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Code, ExternalLink, Lock, Sparkles, User, Rocket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const myProjects = [
  {
    title: 'SATisFACTURE',
    description: 'API for massive download of CFDIs and Metadata from Mexico\'s SAT platform. Handles authentication via FIEL, automated requests, verification, download, and secure cloud storage. Processes 8M+ invoices with automated workflows.',
    tags: ['Python', 'FastAPI', 'AWS S3', 'AWS EC2', 'Lambda', 'EventBridge', 'MongoDB', 'Tax Compliance'],
    liveUrl: null,
    sourceUrl: null,
    status: 'In Development',
    period: 'March 2025 - December 2025 (Production: March 2026)',
    details: 'Automated 5-step process: FIEL authentication, batch requests (64 requests in one click), SAT verification, package downloads, and MongoDB storage. Reduced project delivery time by 85%.',
  },
  {
    title: 'Cash Management App',
    description: 'AppSheet application for controlled cash flow management with role-based security protocols. Features email validation codes, hierarchical access (Admin, Manager, Intermediary), and real-time movement tracking.',
    tags: ['AppSheet', 'Supabase', 'Looker Studio', 'No-Code', 'Business Intelligence'],
    liveUrl: null,
    sourceUrl: null,
    status: 'Completed',
    period: 'June 2025 - August 2025',
    details: 'Solved client\'s cash control inconsistencies with role-based access, email verification for each transaction, and planned Looker Studio analytics integration.',
  },
  {
    title: 'CFDI Automation & Transfer Pricing',
    description: 'Automated CFDI processing system with parallel execution, reducing analysis time from hours to under 5 minutes. Identifies related-party transactions for transfer pricing analysis. Frontend on Vercel, backend on AWS EC2.',
    tags: ['React', 'Vite', 'JavaScript', 'AWS EC2', 'AWS S3', 'MongoDB', 'Parallel Processing', 'XML Processing'],
    liveUrl: null,
    sourceUrl: null,
    status: 'Completed',
    period: 'January 2025 - March 2025',
    details: 'Processes uploaded ZIP files with XMLs (issued/received invoices) and Excel with related RFCs. Extracts UUID, RFCs, concepts, taxes in parallel. Reduced manual analysis time by 70%.',
  },
  {
    title: 'Face Recognition Attendance System',
    description: 'Computer vision system for attendance tracking using facial recognition. Trained with keras-facenet for facial embeddings, SVM classifier, and deployed inference endpoint on Azure ML with Streamlit interface.',
    tags: ['Python', 'keras-facenet', 'sklearn', 'Azure ML', 'Streamlit', 'MongoDB Atlas', 'Computer Vision'],
    liveUrl: null,
    sourceUrl: 'https://github.com/GabrielIslas/face-recognition',
    status: 'Completed',
    period: 'November 2024',
    details: 'Facial embeddings with keras-facenet, label encoder for user IDs, SVM classifier. Azure ML endpoint for scalable inference. Streamlit UI for photo capture, user identification, and history tracking.',
  },
  {
    title: 'WALMEX Stock Trading Signal Predictor',
    description: 'Financial analysis system combining 20-day EMA with ARIMA/SARIMA time series models to identify optimal entry/exit points. Includes multi-factor validation (volume, volatility) to reduce false positives.',
    tags: ['Python', 'ARIMA', 'SARIMA', 'Pandas', 'NumPy', 'Matplotlib', 'Plotly', 'Time Series', 'Financial Analytics'],
    liveUrl: null,
    sourceUrl: null,
    status: 'In Development',
    period: 'October 2023 - Present',
    details: 'Combines EMA technical indicators with statistical models for trend prediction. Filters false signals through volume/volatility shields. Future: integrate sentiment analysis from social media (Twitter/X) and NLP for news correlation.',
  },
  {
    title: 'Real-Time Instagram Hashtag Analytics',
    description: 'Real-time data streaming application using Kafka + Python + FastAPI to track Instagram hashtags and analyze post engagement metrics with event-driven architecture.',
    tags: ['Apache Kafka', 'Python', 'FastAPI', 'Real-time Streaming', 'Data Analytics', 'Event-Driven Architecture'],
    liveUrl: null,
    sourceUrl: 'https://github.com/Cesar0ngas',
    status: 'Completed',
    period: '2024',
    details: 'Processes live social media data with event-driven architecture. Implements filtering by recency and engagement for actionable insights.',
  },
];

const aiProjects: typeof myProjects = [];

const ProjectCard = ({ project }: { project: typeof myProjects[0] }) => (
  <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
    <CardHeader>
      <div className="flex items-start justify-between gap-2 mb-2">
        <CardTitle className="text-lg leading-tight">{project.title}</CardTitle>
        {project.status === 'Completed' ? (
          <Badge variant="default" className="bg-green-600 shrink-0">✓ Done</Badge>
        ) : (
          <Badge variant="secondary" className="shrink-0">Active</Badge>
        )}
      </div>
      <p className="text-xs text-muted-foreground mb-3">{project.period}</p>
      <div className="flex flex-wrap gap-2">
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
      <div className="text-xs text-muted-foreground mb-4 line-clamp-2">
        💡 {project.details}
      </div>
      <div className="flex gap-2 mt-auto">
        {project.sourceUrl ? (
          <Button asChild variant="outline" size="sm" className="flex-1">
            <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
              <Code className="mr-1 h-3 w-3" /> Code
            </a>
          </Button>
        ) : (
          <Button disabled size="sm" variant="outline" className="flex-1">
            <Lock className="mr-1 h-3 w-3" /> Private
          </Button>
        )}
        {project.liveUrl ? (
          <Button asChild size="sm" className="bg-accent hover:bg-accent/90 flex-1">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-1 h-3 w-3" /> Demo
            </a>
          </Button>
        ) : (
          <Button disabled size="sm" className="flex-1">
            <ExternalLink className="mr-1 h-3 w-3" /> Enterprise
          </Button>
        )}
      </div>
    </CardContent>
  </Card>
);

const ComingSoonPlaceholder = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="col-span-full flex flex-col items-center justify-center py-24 gap-6 text-center"
  >
    <div className="relative">
      <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
        <Rocket className="w-10 h-10 text-primary animate-bounce" />
      </div>
      <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-accent flex items-center justify-center">
        <Sparkles className="w-3 h-3 text-white" />
      </div>
    </div>
    <div>
      <h3 className="text-2xl font-bold mb-2">Coming Soon</h3>
      <p className="text-muted-foreground max-w-md">
        I&apos;m working on projects that showcase how AI amplifies my workflow — delivering more robust solutions, faster.
        Stay tuned.
      </p>
    </div>
    <div className="flex gap-2 flex-wrap justify-center">
      {['Claude Code', 'Next.js', 'AI Agents', 'Automation'].map((tag) => (
        <Badge key={tag} variant="outline" className="text-xs border-primary/40 text-primary/80">
          {tag}
        </Badge>
      ))}
    </div>
  </motion.div>
);

const tabs = [
  {
    id: 'mine',
    label: 'Built by Me',
    icon: User,
    description: 'Projects I built end-to-end on my own.',
  },
  {
    id: 'ai',
    label: 'Built with AI',
    icon: Sparkles,
    description: 'Projects where I leverage AI to ship faster and more robustly.',
  },
] as const;

const ProjectsSection = () => {
  const [activeTab, setActiveTab] = useState<'mine' | 'ai'>('mine');

  const activeProjects = activeTab === 'mine' ? myProjects : aiProjects;

  return (
    <section id="projects" className="relative py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 font-headline">My Work</h2>
        <p className="text-center text-muted-foreground mb-10 max-w-xl mx-auto">
          Two tracks, one mission — delivering value. See what I can build solo, and what becomes possible when I pair my skills with AI.
        </p>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-xl border border-border bg-background p-1 gap-1">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === id
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
                {id === 'ai' && (
                  <span className="ml-1 text-[10px] font-semibold uppercase tracking-wide bg-accent/20 text-accent px-1.5 py-0.5 rounded-full">
                    Soon
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab description */}
        <AnimatePresence mode="wait">
          <motion.p
            key={activeTab}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2 }}
            className="text-center text-sm text-muted-foreground mb-8"
          >
            {tabs.find(t => t.id === activeTab)?.description}
          </motion.p>
        </AnimatePresence>

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {activeProjects.length > 0
              ? activeProjects.map((project) => (
                  <ProjectCard key={project.title} project={project} />
                ))
              : <ComingSoonPlaceholder />
            }
          </motion.div>
        </AnimatePresence>

        {/* GitHub CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">Interested in seeing more technical details?</p>
          <Button asChild size="lg" variant="outline">
            <a href="https://github.com/Cesar0ngas" target="_blank" rel="noopener noreferrer">
              <Code className="mr-2 h-5 w-5" /> Visit My GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
