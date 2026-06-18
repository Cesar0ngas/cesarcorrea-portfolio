'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getAllCertifications, deleteCertification } from '@/lib/admin';
import type { Certification } from '@/lib/certifications';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Plus, Pencil, Trash2, ExternalLink } from 'lucide-react';

const TYPE_COLORS: Record<string, string> = {
  'Certificate': 'bg-violet-600 text-white',
  'Course': 'bg-blue-600 text-white',
  'Badge': 'bg-amber-600 text-white',
};

export default function CertificationsAdminPage() {
  const [certs, setCerts] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try { setCerts(await getAllCertifications()); } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id: string) => {
    await deleteCertification(id);
    setCerts(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Certificaciones</h1>
        <Button asChild>
          <Link href="/negrita/certifications/new">
            <Plus className="mr-1 h-4 w-4" /> Nueva certificación
          </Link>
        </Button>
      </div>

      {loading ? (
        <p className="text-muted-foreground text-sm">Cargando...</p>
      ) : certs.length === 0 ? (
        <p className="text-muted-foreground text-sm">No hay certificaciones todavía.</p>
      ) : (
        <div className="rounded-lg border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 border-b">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground w-8">#</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Título</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Emisor</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Tipo</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Fecha</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {certs.map((cert, i) => (
                <tr key={cert.id} className={`border-b last:border-0 ${i % 2 === 0 ? '' : 'bg-muted/20'}`}>
                  <td className="px-4 py-3 text-muted-foreground">{cert.display_order}</td>
                  <td className="px-4 py-3 font-medium">
                    {cert.title}
                    {cert.credential_url && (
                      <a href={cert.credential_url} target="_blank" rel="noopener noreferrer"
                        className="ml-1.5 inline-text text-muted-foreground hover:text-foreground">
                        <ExternalLink className="inline h-3 w-3" />
                      </a>
                    )}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{cert.issuer}</td>
                  <td className="px-4 py-3">
                    <Badge className={`text-xs ${TYPE_COLORS[cert.type] ?? ''}`}>{cert.type}</Badge>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {new Date(cert.issued_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 justify-end">
                      <Button asChild variant="ghost" size="sm">
                        <Link href={`/negrita/certifications/${cert.id}/edit`}>
                          <Pencil className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>¿Eliminar certificación?</AlertDialogTitle>
                            <AlertDialogDescription>
                              Se eliminará <strong>{cert.title}</strong> permanentemente.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction
                              className="bg-destructive hover:bg-destructive/90"
                              onClick={() => handleDelete(cert.id)}
                            >
                              Eliminar
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
