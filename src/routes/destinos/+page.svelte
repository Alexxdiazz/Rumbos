<script lang="ts">
  let { data, form } = $props();
</script>

<h1>Nuevo Viaje</h1>

{#if form && 'exito' in form && form.exito && 'titulo' in form}
  <p class="ok">✅ ¡Viaje "{form.titulo}" creado con éxito!</p>
{/if}

{#if form && 'errores' in form && form.errores && 'general' in form.errores}
  <p class="err">{form.errores.general}</p>
{/if}

<form method="POST" action="?/crear">
  <label>
    Título
    <input
      name="titulo"
      value={form && 'titulo' in form ? form.titulo : ''}
    />
    {#if form && 'errores' in form && form.errores && 'titulo' in form.errores}
      <span class="err">{form.errores.titulo}</span>
    {/if}
  </label>

  <label>
    Destino
    <select name="destinoId">
      <option value="">-- elige uno --</option>
      {#each data.destinos as d (d.id)}
        <option
          value={d.id}
          selected={form && 'destinoId' in form && String(form.destinoId) === String(d.id)}
        >
          {d.nombre} ({d.pais})
        </option>
      {/each}
    </select>
    {#if form && 'errores' in form && form.errores && 'destinoId' in form.errores}
      <span class="err">{form.errores.destinoId}</span>
    {/if}
  </label>

  <label>
    Fecha de inicio
    <input
      type="date"
      name="fechaInicio"
      value={form && 'fechaInicio' in form ? form.fechaInicio : ''}
    />
    {#if form && 'errores' in form && form.errores && 'fechaInicio' in form.errores}
      <span class="err">{form.errores.fechaInicio}</span>
    {/if}
  </label>

  <label>
    Fecha de fin
    <input
      type="date"
      name="fechaFin"
      value={form && 'fechaFin' in form ? form.fechaFin : ''}
    />
    {#if form && 'errores' in form && form.errores && 'fechaFin' in form.errores}
      <span class="err">{form.errores.fechaFin}</span>
    {/if}
  </label>

  <label>
    Presupuesto
    <input
      type="number"
      name="presupuesto"
      min="0"
      step="0.01"
      value={form && 'presupuesto' in form ? form.presupuesto : 0}
    />
    {#if form && 'errores' in form && form.errores && 'presupuesto' in form.errores}
      <span class="err">{form.errores.presupuesto}</span>
    {/if}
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
        <strong>{v.titulo}</strong> — {v.destinos?.nombre} —
        {v.fecha_inicio} a {v.fecha_fin} — R$ {v.presupuesto}

        <form method="POST" action="?/excluir" class="delete-form">
          <input type="hidden" name="id" value={v.id} />
          <button type="submit">Eliminar</button>
        </form>
      </li>
    {/each}
  </ul>
{/if}

<style>
  form:not(.delete-form) {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    max-width: 420px;
  }

  label {
    display: flex;
    flex-direction: column;
    font-weight: 500;
  }

  input,
  select {
    padding: 0.4rem;
    border: 1px solid #ccc;
    border-radius: 4px;
  }

  button {
    padding: 0.6rem;
    background: #1e3a8a;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }

  .delete-form {
    display: inline;
  }

  .ok {
    color: green;
    font-weight: bold;
  }

  .err {
    color: #c00;
    font-size: 0.85rem;
  }
</style>