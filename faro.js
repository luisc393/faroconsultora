// Formularios: todavía no envían nada, solo avisan.
for (const b of document.querySelectorAll('[data-enviar]'))
  b.addEventListener('click', () => { b.closest('form').querySelector('[data-aviso]').hidden = false; });

// Buscador del directorio.
const buscar = document.querySelector('[data-buscar]');
if (buscar) {
  const municipio = document.querySelector('[data-municipio]');
  const tipo = document.querySelector('[data-tipo]');
  const todos = document.querySelector('[data-todos]');
  const cuenta = document.querySelector('[aria-live]');
  const filas = [...document.querySelectorAll('tbody tr')];
  const limpiar = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let verTodos = false;
  const pintar = () => {
    const q = limpiar(buscar.value.trim());
    const si = filas.filter((f) => limpiar(f.cells[0].textContent).includes(q)
      && (!municipio.value || f.dataset.m === municipio.value)
      && (!tipo.value || f.dataset.t === tipo.value));
    const vistas = new Set(verTodos ? si : si.slice(0, 12));
    for (const f of filas) f.hidden = !vistas.has(f);
    todos.hidden = vistas.size === si.length;
    cuenta.textContent = si.length === 0 ? 'Ningún colegio coincide. Pruebe con otro nombre o municipio.'
      : (si.length === 1 ? '1 colegio' : si.length + ' colegios') + (vistas.size < si.length ? ', se muestran ' + vistas.size : '');
  };
  buscar.addEventListener('input', pintar);
  municipio.addEventListener('change', pintar);
  tipo.addEventListener('change', pintar);
  todos.addEventListener('click', () => { verTodos = true; pintar(); });
  pintar();
}
