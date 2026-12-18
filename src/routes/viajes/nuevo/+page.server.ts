import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { supabase } from '#lib/server/supabase.ts';

type Errores = {
	general?: string;
	titulo?: string;
	destinoId?: string;
	fechaInicio?: string;
	fechaFin?: string;
	presupuesto?: string;
};

const valoresVacios = {
	titulo: '',
	destinoId: '',
	fechaInicio: '',
	fechaFin: '',
	presupuesto: '0'
};

export const load: PageServerLoad = async () => {
	const [destinosRes, viajesRes] = await Promise.all([
		supabase.from('destinos').select('*').order('nombre'),
		supabase.from('viajes').select('*, destinos(nombre)').order('id', { ascending: false })
	]);

	if (destinosRes.error) console.error('Error destinos:', destinosRes.error.message);
	if (viajesRes.error) console.error('Error viajes:', viajesRes.error.message);

	return {
		destinos: destinosRes.data ?? [],
		viajes: viajesRes.data ?? []
	};
};

export const actions: Actions = {
	crear: async ({ request }) => {
		const f = await request.formData();
		const valores = {
			titulo: String(f.get('titulo') ?? '').trim(),
			destinoId: String(f.get('destinoId') ?? ''),
			fechaInicio: String(f.get('fechaInicio') ?? ''),
			fechaFin: String(f.get('fechaFin') ?? ''),
			presupuesto: String(f.get('presupuesto') ?? '0')
		};

		const errores: Errores = {};
		if (!valores.titulo) errores.titulo = 'El título es obligatorio';
		if (!valores.destinoId) errores.destinoId = 'Elige un destino';
		if (!valores.fechaInicio) errores.fechaInicio = 'Indica la fecha de inicio';
		if (!valores.fechaFin) errores.fechaFin = 'Indica la fecha de fin';
		if (valores.fechaInicio && valores.fechaFin && valores.fechaFin < valores.fechaInicio) {
			errores.fechaFin = 'La fecha de fin no puede ser anterior al inicio';
		}
		if (Number(valores.presupuesto) < 0) errores.presupuesto = 'No puede ser negativo';

		if (Object.keys(errores).length > 0) {
			return fail(400, { exito: false, valores, errores });
		}

		const { error } = await supabase.from('viajes').insert({
			titulo: valores.titulo,
			destino_id: Number(valores.destinoId),
			fecha_inicio: valores.fechaInicio,
			fecha_fin: valores.fechaFin,
			presupuesto: Number(valores.presupuesto)
		});

		if (error) {
			console.error('Error al crear viaje:', error.message);
			const e: Errores = { general: 'No se pudo guardar el viaje' };
			return fail(500, { exito: false, valores, errores: e });
		}

		return { exito: true, valores: { ...valoresVacios, titulo: valores.titulo }, errores: {} as Errores };
	},

	excluir: async ({ request }) => {
		const f = await request.formData();
		const id = Number(f.get('id'));

		if (!id) {
			const e: Errores = { general: 'ID inválido' };
			return fail(400, { exito: false, valores: valoresVacios, errores: e });
		}

		const { error } = await supabase.from('viajes').delete().eq('id', id);
		if (error) {
			console.error('Error al excluir:', error.message);
			const e: Errores = { general: 'No se pudo eliminar el viaje' };
			return fail(500, { exito: false, valores: valoresVacios, errores: e });
		}

		return { exito: false, mensaje: 'Viaje eliminado con éxito', valores: valoresVacios, errores: {} as Errores };
	},

	editar: async ({ request }) => {
  const f = await request.formData();

  const id = Number(f.get('id'));
  const valores = {
    titulo: String(f.get('titulo') ?? '').trim(),
    destinoId: String(f.get('destinoId') ?? ''),
    fechaInicio: String(f.get('fechaInicio') ?? ''),
    fechaFin: String(f.get('fechaFin') ?? ''),
    presupuesto: String(f.get('presupuesto') ?? '0')
  };

  const errores: Errores = {};
  if (!id) errores.general = 'ID inválido';
  if (!valores.titulo) errores.titulo = 'El título es obligatorio';
  if (!valores.destinoId) errores.destinoId = 'Elige un destino';
  if (!valores.fechaInicio) errores.fechaInicio = 'Indica la fecha de inicio';
  if (!valores.fechaFin) errores.fechaFin = 'Indica la fecha de fin';
  if (valores.fechaInicio && valores.fechaFin && valores.fechaFin < valores.fechaInicio) {
    errores.fechaFin = 'La fecha de fin no puede ser anterior al inicio';
  }
  if (Number(valores.presupuesto) < 0) errores.presupuesto = 'No puede ser negativo';

  if (Object.keys(errores).length > 0) {
    return fail(400, { exito: false, valores, errores });
  }

  const { error } = await supabase
    .from('viajes')
    .update({
      titulo: valores.titulo,
      destino_id: Number(valores.destinoId),
      fecha_inicio: valores.fechaInicio,
      fecha_fin: valores.fechaFin,
      presupuesto: Number(valores.presupuesto)
    })
    .eq('id', id);

  if (error) {
    console.error('Error al editar:', error.message);
    const e: Errores = { general: 'No se pudo editar el viaje' };
    return fail(500, { exito: false, valores, errores: e });
  }

  return { exito: false, mensaje: 'Viaje editado con éxito', valores: valoresVacios, errores: {} as Errores };
}
};