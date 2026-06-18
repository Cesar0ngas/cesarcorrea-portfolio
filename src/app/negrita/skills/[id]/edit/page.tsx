import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import SkillForm from '@/components/admin/skill-form';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import type { Skill } from '@/lib/skills';

export default async function EditSkillPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const { data } = await sb.from('skills').select('*').eq('id', id).single();

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Button asChild variant="ghost" size="sm">
          <Link href="/negrita/skills"><ChevronLeft className="h-4 w-4" /></Link>
        </Button>
        <h1 className="text-2xl font-bold">Editar skill</h1>
      </div>
      <SkillForm skill={data as Skill} />
    </div>
  );
}
