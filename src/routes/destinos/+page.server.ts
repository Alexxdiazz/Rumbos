import type { PageServerLoad } from './$types';
import { supabase } from '#lib/server/supabase.ts';

export const load: PageServerLoad = async () => {
  const { data } = await supabase.from('destinos').select('*').order('nombre');
  return { destinos: data ?? [] };
};