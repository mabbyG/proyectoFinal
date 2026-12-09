// js/ui.js

export function showAlert(message, type) {
  const nonRepeatAlert = document.querySelector('.alert');
  if (nonRepeatAlert) nonRepeatAlert.remove();

  const div = document.createElement('div');
  div.classList.add('alert', type);
  div.textContent = message;

  document.body.appendChild(div);

  setTimeout(() => {
    div.remove();
  }, 5000);
}

export function initModalCompra() {
  const modalCompra = document.getElementById('modalCompra');
  const btnCopiarAlias = document.getElementById('btnCopiarAlias');
  const btnCerrarModal = document.getElementById('btnCerrarModal');

  if (!modalCompra) return;

  btnCopiarAlias?.addEventListener('click', () => {
    const alias = document.getElementById('aliasTexto').textContent;
    navigator.clipboard.writeText(alias).then(() => {
      btnCopiarAlias.textContent = '¡Copiado!';
      btnCopiarAlias.classList.add('copiado');

      setTimeout(() => {
        btnCopiarAlias.textContent = 'Copiar alias';
        btnCopiarAlias.classList.remove('copiado');
      }, 2000);
    });
  });

  btnCerrarModal?.addEventListener('click', () => {
    modalCompra.classList.remove('activo');
  });

  modalCompra.addEventListener('click', (e) => {
    if (e.target === modalCompra) {
      modalCompra.classList.remove('activo');
    }
  });
}

export function abrirModalCompra(montoTotal) {
  const modalCompra = document.getElementById('modalCompra');
  const modalTotal = document.getElementById('modalTotal');
  if (modalCompra && modalTotal) {
    modalTotal.textContent = montoTotal;
    modalCompra.classList.add('activo');
  }
}

// Renderizado de productos

export function renderizarProductos(productos) {
  const contenedor = document.querySelector("#productsGrid");
  if (!contenedor) return; 

  contenedor.innerHTML = "";

  productos.forEach((producto) => {
    const card = document.createElement("div");
    card.classList.add("product");

    card.innerHTML = `
      <div class="card-img-box">
        <img src="${producto.imagen}" alt="${producto.nombre}">
      </div>
      <div class="product-info">
        <h4>${producto.nombre}</h4>
        <p class="product-text">${producto.descripcion || "Amigurumi tejido artesanalmente al crochet en hilo de algodón."}</p>
        <button type="button" class="btn-fav" aria-label="Agregar a favoritos">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
                <div class="price">
          <p id="currentPrice">$${producto.precio.toLocaleString("es-AR")}</p>
        </div>

        <button class="btn-add" type="button" data-id="${producto.id}">Add Cart</button>
      </div>
    `;

    contenedor.appendChild(card);
  });
}
