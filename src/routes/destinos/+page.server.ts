import type { PageServerLoad } from './$types';
import { supabase } from '#lib/server/supabase.ts';

export const load: PageServerLoad = async () => {
  const { data, error } = await supabase.from('destinos').select('*').order('nombre');
  if (error) {
    console.error('Error cargando destinos:', error.message);
    return { destinos: [] };
  }
  return { destinos: data ?? [] };
};