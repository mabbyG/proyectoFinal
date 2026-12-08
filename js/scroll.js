// js/scroll.js

export function initScrollTop() {
  const btnSubir = document.querySelector('.btn_subir');
  if (!btnSubir) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btnSubir.classList.add('visible');
    } else {
      btnSubir.classList.remove('visible');
    }
  });
}
