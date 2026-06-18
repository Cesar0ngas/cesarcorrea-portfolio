'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { createProject, updateProject, uploadProjectImage } from '@/lib/admin';
import type { Project, ProjectCategory, ProjectStatus, ProjectVisibility } from '@/lib/projects';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Upload, X, Loader2 } from 'lucide-react';

interface ProjectFormProps {
  project?: Project;
}

const CATEGORIES: ProjectCategory[] = [
  'Data Engineering', 'Data Science', 'Data Analysis',
  'Cybersecurity', 'Full Stack', 'No-Code',
];
const STATUSES: ProjectStatus[] = ['Active', 'Done', 'In Progress', 'Soon'];
const VISIBILITIES: ProjectVisibility[] = ['Public', 'Private', 'Enterprise'];

export default function ProjectForm({ project }: ProjectFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(project?.image_url ?? null);

  const [form, setForm] = useState({
    title: project?.title ?? '',
    description: project?.description ?? '',
    insight: project?.insight ?? '',
    category: project?.category ?? 'Data Engineering',
    status: project?.status ?? 'Active',
    visibility: project?.visibility ?? 'Public',
    tags: project?.tags?.join(', ') ?? '',
    github_url: project?.github_url ?? '',
    demo_url: project?.demo_url ?? '',
    image_url: project?.image_url ?? '',
    start_date: project?.start_date ?? '',
    end_date: project?.end_date ?? '',
    display_order: project?.display_order ?? 0,
    featured: project?.featured ?? false,
  });

  const set = (key: string, value: string | number) =>
    setForm(f => ({ ...f, [key]: value }));

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    set('image_url', '');
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
    set('image_url', '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let image_url: string | null = form.image_url || null;

      if (imageFile) {
        image_url = await uploadProjectImage(imageFile);
      }

      const data = {
        title: form.title,
        description: form.description,
        insight: form.insight,
        category: form.category as ProjectCategory,
        status: form.status as ProjectStatus,
        visibility: form.visibility as ProjectVisibility,
        tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
        github_url: form.github_url || null,
        demo_url: form.demo_url || null,
        image_url,
        start_date: form.start_date,
        end_date: form.end_date || null,
        display_order: Number(form.display_order),
        featured: form.featured,
      };

      if (project) {
        await updateProject(project.id, data);
      } else {
        await createProject(data);
      }

      router.push('/negrita/projects');
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al guardar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Info básica */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Información básica</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2 space-y-1.5">
            <Label htmlFor="title">Título *</Label>
            <Input
              id="title"
              value={form.title}
              onChange={e => set('title', e.target.value)}
              required
            />
          </div>
          <div className="sm:col-span-2 space-y-1.5">
            <Label htmlFor="description">Descripción *</Label>
            <Textarea
              id="description"
              value={form.description}
              onChange={e => set('description', e.target.value)}
              rows={3}
              required
            />
          </div>
          <div className="sm:col-span-2 space-y-1.5">
            <Label htmlFor="insight">Insight / dato clave</Label>
            <Textarea
              id="insight"
              value={form.insight}
              onChange={e => set('insight', e.target.value)}
              rows={2}
              placeholder="💡 Qué lograste, qué resolviste, impacto medible..."
            />
          </div>
          <div className="sm:col-span-2 space-y-1.5">
            <Label htmlFor="tags">Tags <span className="text-muted-foreground font-normal">(separados por coma)</span></Label>
            <Input
              id="tags"
              value={form.tags}
              onChange={e => set('tags', e.target.value)}
              placeholder="Python, FastAPI, AWS S3"
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* Clasificación */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Clasificación</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label>Categoría *</Label>
            <Select value={form.category} onValueChange={v => set('category', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Estado *</Label>
            <Select value={form.status} onValueChange={v => set('status', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Visibilidad *</Label>
            <Select value={form.visibility} onValueChange={v => set('visibility', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {VISIBILITIES.map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      <Separator />

      {/* Links y fechas */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Links y fechas</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="github_url">GitHub URL</Label>
            <Input
              id="github_url"
              value={form.github_url}
              onChange={e => set('github_url', e.target.value)}
              placeholder="https://github.com/..."
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="demo_url">Demo URL <span className="text-muted-foreground font-normal">(deploy o YouTube)</span></Label>
            <Input
              id="demo_url"
              value={form.demo_url}
              onChange={e => set('demo_url', e.target.value)}
              placeholder="https://... o https://youtu.be/..."
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="start_date">Fecha inicio *</Label>
            <Input
              id="start_date"
              type="date"
              value={form.start_date}
              onChange={e => set('start_date', e.target.value)}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="end_date">Fecha fin <span className="text-muted-foreground font-normal">(vacío = presente)</span></Label>
            <Input
              id="end_date"
              type="date"
              value={form.end_date}
              onChange={e => set('end_date', e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="display_order">Orden en la lista</Label>
            <Input
              id="display_order"
              type="number"
              value={form.display_order}
              onChange={e => set('display_order', e.target.value)}
              min={0}
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* Imagen */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Imagen del proyecto</h2>

        {imagePreview ? (
          <div className="relative w-full max-w-sm h-48 rounded-lg overflow-hidden border">
            <Image src={imagePreview} alt="Preview" fill className="object-cover" />
            <button
              type="button"
              onClick={clearImage}
              className="absolute top-2 right-2 bg-background/80 hover:bg-background rounded-full p-1 border"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : null}

        <div className="space-y-3">
          <div>
            <Label className="mb-1.5 block">Subir imagen</Label>
            <label className="flex items-center gap-2 w-fit cursor-pointer">
              <div className="flex items-center gap-2 px-4 py-2 rounded-md border border-dashed hover:border-primary hover:bg-muted/30 transition-colors text-sm text-muted-foreground">
                <Upload className="h-4 w-4" />
                {imageFile ? imageFile.name : 'Elegir archivo'}
              </div>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </label>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="image_url">O pegar URL directa</Label>
            <Input
              id="image_url"
              value={form.image_url}
              onChange={e => {
                set('image_url', e.target.value);
                setImageFile(null);
                setImagePreview(e.target.value || null);
              }}
              placeholder="https://..."
              disabled={!!imageFile}
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* Featured */}
      <div className="flex items-center justify-between rounded-lg border border-border/60 p-4">
        <div>
          <p className="font-medium text-sm">Mostrar en página principal</p>
          <p className="text-xs text-muted-foreground mt-0.5">Aparece en la sección de proyectos del home</p>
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
          {project ? 'Guardar cambios' : 'Crear proyecto'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push('/negrita/projects')}
          disabled={loading}
        >
          Cancelar
        </Button>
      </div>
    </form>
  );
}
