import Link from 'next/link';
import SkillForm from '@/components/admin/skill-form';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';

export default function NewSkillPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Button asChild variant="ghost" size="sm">
          <Link href="/negrita/skills"><ChevronLeft className="h-4 w-4" /></Link>
        </Button>
        <h1 className="text-2xl font-bold">Nueva skill</h1>
      </div>
      <SkillForm />
    </div>
  );
}
