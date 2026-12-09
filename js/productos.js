// js/productos.js
const API_URL = "https://6b18ae12024dcaf4a4c16b67.mockapi.io/productos";

export async function obtenerProductos() {
  const respuesta = await fetch(API_URL);
  if (!respuesta.ok) {
    throw new Error("Error al cargar los productos desde la API");
  }
  return await respuesta.json();
}
