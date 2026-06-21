'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Skill, SkillCategory } from '@/lib/skills';

const CATEGORY_ICONS: Record<SkillCategory, string> = {
  'Languages':     '{ }',
  'Cloud':         '☁',
  'Data Tools':    '⚙',
  'Visualization': '📊',
  'DevOps':        '🔧',
  'Other':         '✦',
};

const CATEGORY_ORDER: SkillCategory[] = [
  'Languages', 'Cloud', 'Data Tools', 'Visualization', 'DevOps', 'Other',
];

const FALLBACK_SKILLS: Skill[] = [
  { id: '1', name: 'Python',       category: 'Languages',     proficiency: null, display_order: 1, created_at: '', featured: false },
  { id: '2', name: 'SQL',          category: 'Languages',     proficiency: null, display_order: 2, created_at: '', featured: false },
  { id: '3', name: 'R',            category: 'Languages',     proficiency: null, display_order: 3, created_at: '', featured: false },
  { id: '4', name: 'JavaScript',   category: 'Languages',     proficiency: null, display_order: 4, created_at: '', featured: false },
  { id: '5', name: 'AWS',          category: 'Cloud',         proficiency: null, display_order: 5, created_at: '', featured: false },
  { id: '6', name: 'Azure',        category: 'Cloud',         proficiency: null, display_order: 6, created_at: '', featured: false },
  { id: '7', name: 'Pandas',       category: 'Data Tools',    proficiency: null, display_order: 7, created_at: '', featured: false },
  { id: '8', name: 'Spark',        category: 'Data Tools',    proficiency: null, display_order: 8, created_at: '', featured: false },
  { id: '9', name: 'Kafka',        category: 'Data Tools',    proficiency: null, display_order: 9, created_at: '', featured: false },
  { id: '10', name: 'MongoDB',     category: 'Data Tools',    proficiency: null, display_order: 10, created_at: '', featured: false },
  { id: '11', name: 'PowerBI',     category: 'Visualization', proficiency: null, display_order: 11, created_at: '', featured: false },
  { id: '12', name: 'Tableau',     category: 'Visualization', proficiency: null, display_order: 12, created_at: '', featured: false },
  { id: '13', name: 'Docker',      category: 'DevOps',        proficiency: null, display_order: 13, created_at: '', featured: false },
  { id: '14', name: 'Git',         category: 'DevOps',        proficiency: null, display_order: 14, created_at: '', featured: false },
  { id: '15', name: 'FastAPI',     category: 'Other',         proficiency: null, display_order: 15, created_at: '', featured: false },
  { id: '16', name: 'ETL/ELT',    category: 'Other',         proficiency: null, display_order: 16, created_at: '', featured: false },
];

export default function SkillsClient({ skills }: { skills: Skill[] }) {
  const data = skills.length > 0 ? skills : FALLBACK_SKILLS;

  const byCategory = CATEGORY_ORDER.reduce<Record<string, Skill[]>>((acc, cat) => {
    const group = data.filter(s => s.category === cat);
    if (group.length) acc[cat] = group;
    return acc;
  }, {});

  const categories = Object.entries(byCategory);

  return (
    <section id="skills" className="relative py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
          className="text-center mb-4"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-headline mb-3">My Skills</h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-primary to-violet-400 rounded-full mx-auto" />
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="text-center text-muted-foreground mb-12 max-w-xl mx-auto"
        >
          Technologies and tools I work with across data engineering, cloud, and analytics.
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map(([cat, catSkills], i) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
            >
              <Card className="h-full bg-card/60 backdrop-blur-sm border-border/60 transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(99,102,241,0.12)]">
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg leading-none">{CATEGORY_ICONS[cat as SkillCategory]}</span>
                    <h3 className="font-semibold text-sm text-primary">{cat}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {catSkills.map(skill => (
                      <Badge
                        key={skill.id}
                        variant="outline"
                        className="text-xs border-border/60 text-foreground/80 hover:border-primary/50 hover:text-foreground transition-colors"
                      >
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
