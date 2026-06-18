import { createClient } from '@supabase/supabase-js';

export type ProjectCategory =
  | 'Data Engineering'
  | 'Data Science'
  | 'Data Analysis'
  | 'Cybersecurity'
  | 'Full Stack'
  | 'No-Code';

export type ProjectStatus = 'Active' | 'Done' | 'In Progress' | 'Soon';
export type ProjectVisibility = 'Public' | 'Private' | 'Enterprise';

export interface Project {
  id: string;
  title: string;
  description: string;
  insight: string;
  category: ProjectCategory;
  status: ProjectStatus;
  visibility: ProjectVisibility;
  tags: string[];
  github_url: string | null;
  demo_url: string | null;
  image_url: string | null;
  start_date: string;
  end_date: string | null;
  display_order: number;
  featured: boolean;
  created_at: string;
}

export async function getProjects(options?: { featuredOnly?: boolean }): Promise<Project[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];

  let query = createClient(url, key)
    .from('projects')
    .select('*')
    .order('display_order', { ascending: true });

  if (options?.featuredOnly) {
    query = query.eq('featured', true);
  }

  const { data, error } = await query;
  if (error) { console.error('Error fetching projects:', error); return []; }
  return (data as Project[]) ?? [];
}
