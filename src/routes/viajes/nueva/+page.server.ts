import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { supabase } from '#lib/server/supabase.ts';

type FormErrors = {
  titulo?: string;
  destinoId?: string;
  fechaInicio?: string;
  fechaFin?: string;
  general?: string;
};
export const load: PageServerLoad = async () => {
  const { data: destinos } = await supabase.from('destinos').select('*').order('nombre');
  const { data: viajes } = await supabase
    .from('viajes')
    .select('*, destinos(nombre)')
    .order('created_at', { ascending: false });
  return { destinos: destinos ?? [], viajes: viajes ?? [] };
};

export const actions: Actions = {
  default: async ({ request }) => {
    const data = await request.formData();

    const titulo = data.get('titulo')?.toString().trim() ?? '';
    const destinoId = Number(data.get('destinoId'));
    const fechaInicio = data.get('fechaInicio')?.toString() ?? '';
    const fechaFin = data.get('fechaFin')?.toString() ?? '';
    const presupuesto = Number(data.get('presupuesto')) || 0;

    const errores: FormErrors = {};

    if (titulo.length < 3) errores.titulo = 'El título debe tener al menos 3 caracteres.';
    if (!destinoId) errores.destinoId = 'Selecciona un destino.';
    if (!fechaInicio) errores.fechaInicio = 'Ingresa la fecha de inicio.';
    if (!fechaFin) errores.fechaFin = 'Ingresa la fecha de fin.';
    if (fechaInicio && fechaFin && fechaFin < fechaInicio)
      errores.fechaFin = 'La fecha de fin debe ser posterior a la de inicio.';

    if (Object.keys(errores).length > 0) {
      return fail(400, { errores, titulo, destinoId, fechaInicio, fechaFin, presupuesto });
    }

    const { error } = await supabase.from('viajes').insert({
      titulo,
      destino_id: destinoId,
      fecha_inicio: fechaInicio,
      fecha_fin: fechaFin,
      presupuesto
    });

    if (error) {
      return fail(500, {
        errores: {
          general: 'Error al guardar el viaje.'
        } satisfies FormErrors,
        titulo,
        destinoId,
        fechaInicio,
        fechaFin,
        presupuesto
      });
    }

    return {
      exito: true,
      titulo,
      destinoId,
      fechaInicio,
      fechaFin,
      presupuesto,
      errores
    };
  }
};