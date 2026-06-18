import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import ProjectForm from '@/components/admin/project-form';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import type { Project } from '@/lib/projects';

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const sb = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );

  const { data, error } = await sb.from('projects').select('*').eq('id', id).single();

  if (error || !data) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground">Proyecto no encontrado.</p>
        <Button asChild variant="link" className="mt-2">
          <Link href="/negrita/projects">Volver</Link>
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Button asChild variant="ghost" size="sm">
          <Link href="/negrita/projects">
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">Editar proyecto</h1>
      </div>
      <ProjectForm project={data as Project} />
    </div>
  );
}
