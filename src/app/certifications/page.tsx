import Link from 'next/link';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { getCertifications } from '@/lib/certifications';
import CertificationsClient from '@/components/sections/certifications-client';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export const revalidate = 0;
export const metadata = { title: 'Certifications — Cesar Correa' };

export default async function CertificationsPage() {
  const certifications = await getCertifications();
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 md:px-6 pt-8">
          <Button asChild variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            <Link href="/#certifications">
              <ArrowLeft className="mr-1 h-4 w-4" /> Back to home
            </Link>
          </Button>
        </div>
        <CertificationsClient certifications={certifications} showViewAll={false} />
      </main>
      <Footer />
    </div>
  );
}
