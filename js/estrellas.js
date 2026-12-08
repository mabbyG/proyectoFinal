// js/estrellas.js

export function initEstrellas() {
  document.addEventListener('click', (e) => {
    const estrellaClickeada = e.target.closest('.star');
    if (!estrellaClickeada) return;

    const contenedor = estrellaClickeada.closest('.rating-stars');
    const valorSeleccionado = Number(estrellaClickeada.dataset.valor);
    const todasLasEstrellas = contenedor.querySelectorAll('.star');

    contenedor.dataset.rating = valorSeleccionado;

    todasLasEstrellas.forEach((estrella) => {
      const valorEstrella = Number(estrella.dataset.valor);
      estrella.classList.toggle('activa', valorEstrella <= valorSeleccionado);
    });
  });
}
