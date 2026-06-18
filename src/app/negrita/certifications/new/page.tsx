import Link from 'next/link';
import CertificationForm from '@/components/admin/certification-form';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';

export default function NewCertificationPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Button asChild variant="ghost" size="sm">
          <Link href="/negrita/certifications"><ChevronLeft className="h-4 w-4" /></Link>
        </Button>
        <h1 className="text-2xl font-bold">Nueva certificación</h1>
      </div>
      <CertificationForm />
    </div>
  );
}
