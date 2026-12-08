// js/app.js
// js/app.js
import { initCarrito } from './carrito.js';
import { initModalCompra } from './ui.js';
import { initEstrellas } from './estrellas.js';
import { initScrollTop } from './scroll.js';
import { initContacto } from './contacto.js';

document.addEventListener('DOMContentLoaded', () => {
  initCarrito();
  initModalCompra();
  initEstrellas();
  initScrollTop();
  initContacto();
});
