import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { supabase } from '#lib/server/supabase.ts';

export const load: PageServerLoad = async () => {
  const { data: destinos } = await supabase.from('destinos').select('*').order('nombre');
  const { data: viajes } = await supabase
    .from('viajes')
    .select('*, destinos(nombre)')
    .order('creado_en', { ascending: false });
  return { destinos: destinos ?? [], viajes: viajes ?? [] };
};

export const actions: Actions = {
  crear: async ({ request }) => {
    const form = await request.formData();
    const titulo = form.get('titulo')?.toString().trim() ?? '';
    const destinoId = Number(form.get('destinoId'));
    const fechaInicio = form.get('fechaInicio')?.toString() ?? '';
    const fechaFin = form.get('fechaFin')?.toString() ?? '';
    const presupuesto = Number(form.get('presupuesto')) || 0;

    const errores: Record<string, string> = {};
    if (titulo.length < 3) errores.titulo = 'El título debe tener al menos 3 caracteres.';
    if (!destinoId) errores.destinoId = 'Selecciona un destino.';
    if (!fechaInicio) errores.fechaInicio = 'Ingresa la fecha de inicio.';
    if (!fechaFin) errores.fechaFin = 'Ingresa la fecha de fin.';
    if (fechaInicio && fechaFin && fechaFin < fechaInicio)
      errores.fechaFin = 'La fecha de fin debe ser posterior a la de inicio.';

    if (Object.keys(errores).length > 0) return fail(400, { errores, titulo });

    const { error } = await supabase.from('viajes').insert({
      titulo,
      destino_id: destinoId,
      fecha_inicio: fechaInicio,
      fecha_fin: fechaFin,
      presupuesto
    });

    if (error) return fail(500, { errores: { general: 'Error al guardar el viaje.' } });
    return { exito: true, titulo };
  },

  editar: async ({ request }) => {
    const form = await request.formData();
    const id = Number(form.get('id'));
    const titulo = form.get('titulo')?.toString().trim() ?? '';
    if (titulo.length < 3) return fail(400, { errores: { titulo: 'Título muy corto.' } });

    const { error } = await supabase.from('viajes').update({ titulo }).eq('id', id);
    if (error) return fail(500, { errores: { general: 'Error al editar.' } });
    return { exito: true };
  },

  excluir: async ({ request }) => {
    const form = await request.formData();
    const id = Number(form.get('id'));
    const { error } = await supabase.from('viajes').delete().eq('id', id);
    if (error) return fail(500, { errores: { general: 'Error al eliminar.' } });
    return { exito: true };
  }
};