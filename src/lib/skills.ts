import { createClient } from '@supabase/supabase-js';

export type SkillCategory = 'Languages' | 'Cloud' | 'Data Tools' | 'Visualization' | 'DevOps' | 'Other';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: number | null;
  display_order: number;
  created_at: string;
}

export async function getSkills(): Promise<Skill[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];

  const { data, error } = await createClient(url, key)
    .from('skills')
    .select('*')
    .order('display_order');

  if (error) { console.error('Error fetching skills:', error); return []; }
  return (data as Skill[]) ?? [];
}
