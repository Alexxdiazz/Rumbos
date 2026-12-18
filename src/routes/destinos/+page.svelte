<script lang="ts">
  import type { PageProps } from './$types';

  let { data, form }: PageProps = $props();

  // Normalizamos los valores y errores de form para que TypeScript esté feliz
  const f = $derived((form ?? {}) as {
    exito?: boolean;
    titulo?: string;
    destinoId?: string | number;
    fechaInicio?: string;
    fechaFin?: string;
    presupuesto?: number;
    errores?: Record<string, string>;
  });
</script>

<h1>Nuevo Viaje</h1>

{#if f.exito && f.titulo}
  <p class="ok">✅ ¡Viaje "{f.titulo}" creado con éxito!</p>
{/if}

{#if f.errores?.general}
  <p class="err">{f.errores.general}</p>
{/if}

<form method="POST" action="?/crear">
  <label>
    Título
    <input name="titulo" value={f.titulo ?? ''} />
    {#if f.errores?.titulo}
      <span class="err">{f.errores.titulo}</span>
    {/if}
  </label>

  <label>
    Destino
    <select name="destinoId">
      <option value="">-- elige uno --</option>
      {#each data.destinos as d (d.id)}
        <option value={d.id} selected={String(f.destinoId ?? '') === String(d.id)}>
          {d.nombre} ({d.pais})
        </option>
      {/each}
    </select>
    {#if f.errores?.destinoId}
      <span class="err">{f.errores.destinoId}</span>
    {/if}
  </label>

  <label>
    Fecha de inicio
    <input type="date" name="fechaInicio" value={f.fechaInicio ?? ''} />
    {#if f.errores?.fechaInicio}
      <span class="err">{f.errores.fechaInicio}</span>
    {/if}
  </label>

  <label>
    Fecha de fin
    <input type="date" name="fechaFin" value={f.fechaFin ?? ''} />
    {#if f.errores?.fechaFin}
      <span class="err">{f.errores.fechaFin}</span>
    {/if}
  </label>

  <label>
    Presupuesto
    <input type="number" name="presupuesto" min="0" step="0.01" value={f.presupuesto ?? 0} />
    {#if f.errores?.presupuesto}
      <span class="err">{f.errores.presupuesto}</span>
    {/if}
  </label>

  <button type="submit">Crear viaje</button>
</form>
