// js/contacto.js
import { showAlert } from './ui.js';

export function initContacto() {
  const form = document.querySelector('.container-formulario form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault(); // Evita que la página se recargue o redirija a Formspree

    const btnSubmit = form.querySelector('button[type="submit"]');
    const textoOriginal = btnSubmit.textContent;

    // Estado de carga en el botón para evitar doble clic
    btnSubmit.disabled = true;
    btnSubmit.textContent = 'Enviando...';

    try {
      const formData = new FormData(form);

      const response = await fetch(form.action, {
        method: form.method,
        body: formData,
        headers: {
          'Accept': 'application/json' // Le indica a Formspree que responda con JSON y no con HTML
        }
      });

      if (response.ok) {
        showAlert('¡Consulta enviada con éxito! Te responderemos pronto.', 'success');
        form.reset(); // Limpia todos los campos del formulario
      } else {
        const data = await response.json();
        const mensajeError = data.errors
          ? data.errors.map(err => err.message).join(', ')
          : 'Hubo un problema al enviar el mensaje.';
        showAlert(mensajeError, 'error');
      }
    } catch (error) {
      showAlert('Error de conexión. Revisa tu internet e intenta nuevamente.', 'error');
    } finally {
      // Restaura el botón sin importar si salió bien o falló
      btnSubmit.disabled = false;
      btnSubmit.textContent = textoOriginal;
    }
  });
}
