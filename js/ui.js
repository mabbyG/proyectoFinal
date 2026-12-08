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
