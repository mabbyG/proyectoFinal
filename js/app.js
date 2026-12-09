
// js/app.js
import { initCarrito } from './carrito.js';
import { initModalCompra, renderizarProductos } from './ui.js';
import { obtenerProductos } from './productos.js';

import { initScrollTop } from './scroll.js';
import { initContacto } from './contacto.js';

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const productos = await obtenerProductos();
    renderizarProductos(productos);
  } catch (error) {
    console.error("Error al cargar catálogo:", error);
  }

  initCarrito();
  initModalCompra();
  initScrollTop();
  initContacto();
});
