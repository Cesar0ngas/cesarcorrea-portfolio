'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { createCertification, updateCertification, uploadBadgeImage } from '@/lib/admin';
import type { Certification, CertType } from '@/lib/certifications';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Loader2, Upload, X } from 'lucide-react';

const TYPES: CertType[] = ['Certificate', 'Course', 'Badge'];

export default function CertificationForm({ cert }: { cert?: Certification }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [badgeFile, setBadgeFile] = useState<File | null>(null);
  const [badgePreview, setBadgePreview] = useState<string | null>(cert?.badge_url ?? null);

  const [form, setForm] = useState({
    title: cert?.title ?? '',
    issuer: cert?.issuer ?? '',
    issued_date: cert?.issued_date ?? '',
    type: cert?.type ?? 'Certificate',
    credential_url: cert?.credential_url ?? '',
    badge_url: cert?.badge_url ?? '',
    display_order: cert?.display_order ?? 0,
    featured: cert?.featured ?? false,
  });

  const set = (key: string, value: string | number) => setForm(f => ({ ...f, [key]: value }));

  const handleBadgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBadgeFile(file);
    setBadgePreview(URL.createObjectURL(file));
    set('badge_url', '');
  };

  const clearBadge = () => {
    setBadgeFile(null);
    setBadgePreview(null);
    set('badge_url', '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      let badge_url: string | null = form.badge_url || null;
      if (badgeFile) badge_url = await uploadBadgeImage(badgeFile);

      const data = {
        title: form.title,
        issuer: form.issuer,
        issued_date: form.issued_date,
        type: form.type as CertType,
        credential_url: form.credential_url || null,
        badge_url,
        display_order: Number(form.display_order),
        featured: form.featured,
      };

      if (cert) {
        await updateCertification(cert.id, data);
      } else {
        await createCertification(data);
      }
      router.push('/negrita/certifications');
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al guardar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-lg">
      <div className="space-y-1.5">
        <Label htmlFor="title">Título *</Label>
        <Input id="title" value={form.title} onChange={e => set('title', e.target.value)} required />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="issuer">Emisor * <span className="text-muted-foreground font-normal text-xs">(ej. Google, AWS, Coursera)</span></Label>
        <Input id="issuer" value={form.issuer} onChange={e => set('issuer', e.target.value)} required />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Tipo *</Label>
          <Select value={form.type} onValueChange={v => set('type', v)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="issued_date">Fecha *</Label>
          <Input id="issued_date" type="date" value={form.issued_date} onChange={e => set('issued_date', e.target.value)} required />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="credential_url">Link del certificado <span className="text-muted-foreground font-normal text-xs">(URL para verificar)</span></Label>
        <Input
          id="credential_url"
          value={form.credential_url}
          onChange={e => set('credential_url', e.target.value)}
          placeholder="https://..."
        />
      </div>

      {/* Badge image */}
      <div className="space-y-3">
        <Label>Badge / Logo</Label>
        {badgePreview && (
          <div className="relative w-24 h-24 rounded-lg overflow-hidden border bg-muted/30 flex items-center justify-center">
            <Image src={badgePreview} alt="Badge preview" fill className="object-contain p-2" />
            <button type="button" onClick={clearBadge}
              className="absolute top-1 right-1 bg-background/80 rounded-full p-0.5 border">
              <X className="h-3 w-3" />
            </button>
          </div>
        )}
        <label className="flex items-center gap-2 w-fit cursor-pointer">
          <div className="flex items-center gap-2 px-4 py-2 rounded-md border border-dashed hover:border-primary hover:bg-muted/30 transition-colors text-sm text-muted-foreground">
            <Upload className="h-4 w-4" />
            {badgeFile ? badgeFile.name : 'Subir badge/logo'}
          </div>
          <input type="file" accept="image/*" className="hidden" onChange={handleBadgeChange} />
        </label>
        <div className="space-y-1.5">
          <Input
            value={form.badge_url}
            onChange={e => { set('badge_url', e.target.value); setBadgeFile(null); setBadgePreview(e.target.value || null); }}
            placeholder="O pegar URL del badge..."
            disabled={!!badgeFile}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="display_order">Orden</Label>
        <Input id="display_order" type="number" min={0} value={form.display_order} onChange={e => set('display_order', e.target.value)} />
      </div>

      {/* Featured */}
      <div className="flex items-center justify-between rounded-lg border border-border/60 p-4">
        <div>
          <p className="font-medium text-sm">Mostrar en página principal</p>
          <p className="text-xs text-muted-foreground mt-0.5">Aparece en la sección de certificaciones del home</p>
        </div>
        <Switch
          checked={form.featured}
          onCheckedChange={v => setForm(f => ({ ...f, featured: v }))}
        />
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex gap-3">
        <Button type="submit" disabled={loading}>
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {cert ? 'Guardar cambios' : 'Crear certificación'}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push('/negrita/certifications')} disabled={loading}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
