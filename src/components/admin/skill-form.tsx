'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createSkill, updateSkill } from '@/lib/admin';
import type { Skill, SkillCategory } from '@/lib/skills';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2 } from 'lucide-react';

const CATEGORIES: SkillCategory[] = ['Languages', 'Cloud', 'Data Tools', 'Visualization', 'DevOps', 'Other'];

export default function SkillForm({ skill }: { skill?: Skill }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: skill?.name ?? '',
    category: skill?.category ?? 'Other',
    proficiency: skill?.proficiency?.toString() ?? '',
    display_order: skill?.display_order ?? 0,
  });

  const set = (key: string, value: string | number) => setForm(f => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = {
        name: form.name,
        category: form.category as SkillCategory,
        proficiency: form.proficiency !== '' ? Number(form.proficiency) : null,
        display_order: Number(form.display_order),
      };
      if (skill) {
        await updateSkill(skill.id, data);
      } else {
        await createSkill(data);
      }
      router.push('/negrita/skills');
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
        <Label htmlFor="name">Nombre *</Label>
        <Input id="name" value={form.name} onChange={e => set('name', e.target.value)} required />
      </div>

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
        <Label htmlFor="proficiency">
          Nivel (0–100){' '}
          <span className="text-muted-foreground font-normal text-xs">— vacío = no aparece en el gráfico</span>
        </Label>
        <Input
          id="proficiency"
          type="number"
          min={0}
          max={100}
          value={form.proficiency}
          onChange={e => set('proficiency', e.target.value)}
          placeholder="ej. 80"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="display_order">Orden</Label>
        <Input
          id="display_order"
          type="number"
          min={0}
          value={form.display_order}
          onChange={e => set('display_order', e.target.value)}
        />
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex gap-3">
        <Button type="submit" disabled={loading}>
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {skill ? 'Guardar cambios' : 'Crear skill'}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push('/negrita/skills')} disabled={loading}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
