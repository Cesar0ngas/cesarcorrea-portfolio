import { createClient } from '@supabase/supabase-js';

export type CertType = 'Certificate' | 'Course' | 'Badge';

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issued_date: string;
  type: CertType;
  credential_url: string | null;
  badge_url: string | null;
  display_order: number;
  featured: boolean;
  created_at: string;
}

export async function getCertifications(options?: { featuredOnly?: boolean }): Promise<Certification[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];

  let query = createClient(url, key)
    .from('certifications')
    .select('*')
    .order('display_order');

  if (options?.featuredOnly) {
    query = query.eq('featured', true);
  }

  const { data, error } = await query;
  if (error) { console.error('Error fetching certifications:', error); return []; }
  return (data as Certification[]) ?? [];
}
