Rumbos – Plataforma de exploración y planificación de viajes

Aplicación web para explorar destinos turísticos, descubrir lugares de interés y organizar viajes en un único espacio.

Alcance del sistema: Explorar destinos turísticos, guardar destinos y puntos de interés turístico, crear viajes personalizados, organizar itinerarios por día, registrar presupuestos y gastos.
Base de datos planificada: PostgreSQL a través de Supabase.
Stack Tecnológico:
SvelteKit 
TypeScript
PostgreSQL / Supabase(Base de datos planificada)
integrante: Alexis Díaz

Cómo ejecutar el proyecto

---bash--
npm install
npm run dev

## Base de datos (Supabase / PostgreSQL)

### Tabla `destinos`

| Columna | Tipo | Descripción |
|---|---|---|
| id | int8 (PK) | Identificador |
| nombre | text | Nombre del destino |
| pais | text | País |
| continente | text | Continente |
| descripción | text | Descripción |

### Tabla `viajes`

| Columna | Tipo | Descripción |
|---|---|---|
| id | int8 (PK) | Identificador |
| titulo | text | Título del viaje |
| destino_id | int8 (FK → destinos.id) | Destino asociado |
| fecha_inicio | fecha | Fecha de inicio |
| fecha_fin | fecha | Fecha de fin |
| presupuesto | numérico | Presupuesto previsto |
| creado_en | timestamp | Fecha de creación |

## Configuración

Crear un archivo `.env` en la raíz con:
