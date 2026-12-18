<script lang="ts">
  import type { PageProps } from './$types';
  let { data, form }: PageProps = $props();
  let editandoId = $state<number | null>(null);

  const f = $derived((form ?? {}) as {
    exito?: boolean;
     mensaje?: string;
    valores?: {
      titulo?: string;
      destinoId?: string;
      fechaInicio?: string;
      fechaFin?: string;
      presupuesto?: string;
    };
    errores?: Record<string, string>;
  });
</script>

<h1>Nuevo Viaje</h1>

{#if f.exito && f.valores?.titulo}
  <p class="ok">✅ ¡Viaje "{f.valores.titulo}" creado con éxito!</p>
{/if}

{#if f.mensaje}
  <p class="ok">{f.mensaje}</p>
{/if}
{#if f.errores?.general}
  <p class="err">{f.errores.general}</p>
  
{/if}


<form method="POST" action="?/crear">
  <label>
    Título
    <input name="titulo" value={f.valores?.titulo ?? ''} />
    {#if f.errores?.titulo}<span class="err">{f.errores.titulo}</span>{/if}
  </label>

  <label>
    Destino
    <select name="destinoId">
      <option value="">-- elige uno --</option>
      {#each data.destinos as d (d.id)}
        <option value={d.id} selected={f.valores?.destinoId === String(d.id)}>
          {d.nombre} ({d.pais})
        </option>
      {/each}
    </select>
    {#if f.errores?.destinoId}<span class="err">{f.errores.destinoId}</span>{/if}
  </label>

  <label>
    Fecha de inicio
    <input type="date" name="fechaInicio" value={f.valores?.fechaInicio ?? ''} />
    {#if f.errores?.fechaInicio}<span class="err">{f.errores.fechaInicio}</span>{/if}
  </label>

  <label>
    Fecha de fin
    <input type="date" name="fechaFin" value={f.valores?.fechaFin ?? ''} />
    {#if f.errores?.fechaFin}<span class="err">{f.errores.fechaFin}</span>{/if}
  </label>

  <label>
    Presupuesto
    <input type="number" name="presupuesto" min="0" step="0.01" value={f.valores?.presupuesto ?? '0'} />
    {#if f.errores?.presupuesto}<span class="err">{f.errores.presupuesto}</span>{/if}
  </label>

  <button type="submit">Crear viaje</button>
</form>

<h2>Viajes guardados</h2>

{#if data.viajes.length === 0}
  <p>Aún no hay viajes.</p>
{:else}
  <ul>
    {#each data.viajes as v (v.id)}
      <li>
        {#if editandoId === v.id}
          <form method="POST" action="?/editar" class="editar">
            <input type="hidden" name="id" value={v.id} />

            <label>
              Título
              <input type="text" name="titulo" value={v.titulo} required />
            </label>

            <label>
              Destino
              <select name="destinoId">
                {#each data.destinos as d (d.id)}
                  <option value={d.id} selected={d.id === v.destino_id}>
                    {d.nombre} ({d.pais})
                  </option>
                {/each}
              </select>
            </label>

            <label>
              Fecha de inicio
              <input type="date" name="fechaInicio" value={v.fecha_inicio} required />
            </label>

            <label>
              Fecha de fin
              <input type="date" name="fechaFin" value={v.fecha_fin} required />
            </label>

            <label>
              Presupuesto
              <input type="number" name="presupuesto" min="0" step="0.01" value={v.presupuesto} />
            </label>

            <button type="submit">Guardar</button>
            <button type="button" onclick={() => (editandoId = null)}>Cancelar</button>
          </form>
        {:else}
          <strong>{v.titulo}</strong> — {v.destinos?.nombre} — {v.fecha_inicio} a {v.fecha_fin} — R$ {v.presupuesto}
          <button type="button" onclick={() => (editandoId = v.id)}>Editar</button>
          <form method="POST" action="?/excluir" style="display:inline">
            <input type="hidden" name="id" value={v.id} />
            <button type="submit">Eliminar</button>
          </form>
        {/if}
      </li>
    {/each}
  </ul>
{/if}

<style>
  form { display: flex; flex-direction: column; gap: 0.75rem; max-width: 420px; }
  label { display: flex; flex-direction: column; font-weight: 500; }
  input, select { padding: 0.4rem; border: 1px solid #ccc; border-radius: 4px; }
  button { padding: 0.4rem 0.8rem; background: #1e3a8a; color: white; border: none; border-radius: 4px; cursor: pointer; margin-top: 0.2rem; }
  .ok { color: green; font-weight: bold; }
  .err { color: #c00; font-size: 0.85rem; }
  ul { list-style: none; padding: 0; }
  li { padding: 0.5rem 0; border-bottom: 1px solid #ddd; }
</style>