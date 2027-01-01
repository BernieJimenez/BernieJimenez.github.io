// Por defecto manda el sistema. Si se pulsa el botón, se recuerda la elección.
const raiz = document.documentElement;
const sistema = matchMedia('(prefers-color-scheme: dark)');
let guardado = null;
try { guardado = localStorage.getItem('tema'); } catch {}
if (guardado === 'claro' || guardado === 'oscuro') raiz.dataset.tema = guardado;

const esOscuro = () => (raiz.dataset.tema ? raiz.dataset.tema === 'oscuro' : sistema.matches);

document.addEventListener('DOMContentLoaded', () => {
  const boton = document.getElementById('tema');
  const pintar = () => {
    const destino = esOscuro() ? 'claro' : 'oscuro';
    boton.dataset.destino = destino;
    boton.title = `Cambiar a modo ${destino}`;
    boton.setAttribute('aria-label', boton.title);
    if (raiz.dataset.tema) {
      const fondo = getComputedStyle(document.body).backgroundColor;
      for (const m of document.querySelectorAll('meta[name="theme-color"]')) m.content = fondo;
    }
  };
  boton.hidden = false;
  boton.addEventListener('click', () => {
    raiz.dataset.tema = esOscuro() ? 'claro' : 'oscuro';
    try { localStorage.setItem('tema', raiz.dataset.tema); } catch {}
    pintar();
  });
  sistema.addEventListener('change', pintar);
  pintar();
});
