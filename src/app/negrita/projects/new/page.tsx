import Link from 'next/link';
import ProjectForm from '@/components/admin/project-form';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';

export default function NewProjectPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Button asChild variant="ghost" size="sm">
          <Link href="/negrita/projects">
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">Nuevo proyecto</h1>
      </div>
      <ProjectForm />
    </div>
  );
}
