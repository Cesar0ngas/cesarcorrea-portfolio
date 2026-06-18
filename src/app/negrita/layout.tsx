'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, FolderKanban, Zap, Award, ExternalLink, LogOut } from 'lucide-react';

function getClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const isLoginPage = pathname === '/negrita/login';
  const [checking, setChecking] = useState(!isLoginPage);

  useEffect(() => {
    if (isLoginPage) return;

    getClient().auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.replace('/negrita/login');
      } else {
        setChecking(false);
      }
    });
  }, [isLoginPage, router]);

  if (isLoginPage) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        {children}
      </div>
    );
  }

  if (checking) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground text-sm">Verificando sesión...</p>
      </div>
    );
  }

  const handleSignOut = async () => {
    await getClient().auth.signOut();
    router.replace('/negrita/login');
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b bg-card px-6 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-6">
          <span className="font-semibold flex items-center gap-2">
            <LayoutDashboard className="h-4 w-4 text-primary" />
            Admin Panel
          </span>
          <Link
            href="/negrita/projects"
            className={`text-sm flex items-center gap-1.5 transition-colors ${
              pathname.startsWith('/negrita/projects')
                ? 'text-foreground font-medium'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <FolderKanban className="h-4 w-4" />
            Proyectos
          </Link>
          <Link
            href="/negrita/skills"
            className={`text-sm flex items-center gap-1.5 transition-colors ${
              pathname.startsWith('/negrita/skills')
                ? 'text-foreground font-medium'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Zap className="h-4 w-4" />
            Skills
          </Link>
          <Link
            href="/negrita/certifications"
            className={`text-sm flex items-center gap-1.5 transition-colors ${
              pathname.startsWith('/negrita/certifications')
                ? 'text-foreground font-medium'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Award className="h-4 w-4" />
            Certificaciones
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="sm">
            <a href="/" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-1 h-3 w-3" /> Ver sitio
            </a>
          </Button>
          <Button variant="outline" size="sm" onClick={handleSignOut}>
            <LogOut className="mr-1 h-3 w-3" /> Salir
          </Button>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-8 max-w-5xl">
        {children}
      </main>
    </div>
  );
}
