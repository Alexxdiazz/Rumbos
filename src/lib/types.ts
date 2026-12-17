export type Destino = {
  id: number;
  nombre: string;
  pais: string;
  continente: string | null;
  descripcion: string | null;
};

export type Viaje = {
  id: number;
  titulo: string;
  destino_id: number;
  fecha_inicio: string;
  fecha_fin: string;
  presupuesto: number;
  created_at: string;
  destinos?: { nombre: string } | null;
};