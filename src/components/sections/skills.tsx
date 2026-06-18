import { getSkills } from '@/lib/skills';
import SkillsClient from './skills-client';

export default async function SkillsSection() {
  const skills = await getSkills();
  return <SkillsClient skills={skills} />;
}
