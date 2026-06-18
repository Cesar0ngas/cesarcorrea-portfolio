import { createClient } from '@supabase/supabase-js';
import type { Project } from './projects';
import type { Skill } from './skills';
import type { Certification } from './certifications';

export type SkillInput = Omit<Skill, 'id' | 'created_at'>;
export type CertificationInput = Omit<Certification, 'id' | 'created_at'>;

export type ProjectInput = Omit<Project, 'id' | 'created_at'>;

function sb() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}

export async function getAllProjects(): Promise<Project[]> {
  const { data, error } = await sb().from('projects').select('*').order('display_order');
  if (error) throw error;
  return data as Project[];
}

export async function getProject(id: string): Promise<Project> {
  const { data, error } = await sb().from('projects').select('*').eq('id', id).single();
  if (error) throw error;
  return data as Project;
}

export async function createProject(input: ProjectInput): Promise<void> {
  const { error } = await sb().from('projects').insert(input);
  if (error) throw error;
}

export async function updateProject(id: string, input: Partial<ProjectInput>): Promise<void> {
  const { error } = await sb().from('projects').update(input).eq('id', id);
  if (error) throw error;
}

export async function deleteProject(id: string): Promise<void> {
  const { error } = await sb().from('projects').delete().eq('id', id);
  if (error) throw error;
}

export async function uploadProjectImage(file: File): Promise<string> {
  const client = sb();
  const ext = file.name.split('.').pop();
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await client.storage.from('project-images').upload(path, file);
  if (error) throw error;
  const { data } = client.storage.from('project-images').getPublicUrl(path);
  return data.publicUrl;
}

// Skills
export async function getAllSkills(): Promise<Skill[]> {
  const { data, error } = await sb().from('skills').select('*').order('display_order');
  if (error) throw error;
  return data as Skill[];
}

export async function createSkill(input: SkillInput): Promise<void> {
  const { error } = await sb().from('skills').insert(input);
  if (error) throw error;
}

export async function updateSkill(id: string, input: Partial<SkillInput>): Promise<void> {
  const { error } = await sb().from('skills').update(input).eq('id', id);
  if (error) throw error;
}

export async function deleteSkill(id: string): Promise<void> {
  const { error } = await sb().from('skills').delete().eq('id', id);
  if (error) throw error;
}

// Certifications
export async function getAllCertifications(): Promise<Certification[]> {
  const { data, error } = await sb().from('certifications').select('*').order('display_order');
  if (error) throw error;
  return data as Certification[];
}

export async function createCertification(input: CertificationInput): Promise<void> {
  const { error } = await sb().from('certifications').insert(input);
  if (error) throw error;
}

export async function updateCertification(id: string, input: Partial<CertificationInput>): Promise<void> {
  const { error } = await sb().from('certifications').update(input).eq('id', id);
  if (error) throw error;
}

export async function deleteCertification(id: string): Promise<void> {
  const { error } = await sb().from('certifications').delete().eq('id', id);
  if (error) throw error;
}

export async function uploadBadgeImage(file: File): Promise<string> {
  const client = sb();
  const ext = file.name.split('.').pop();
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await client.storage.from('project-images').upload(path, file);
  if (error) throw error;
  const { data } = client.storage.from('project-images').getPublicUrl(path);
  return data.publicUrl;
}
