// Página parigo.app/join. La invitación va tras la almohadilla: el navegador no la
// manda al servidor y aquí no se envía a ningún sitio. Lleva la clave del grupo:
// se quita de la dirección (y así del historial) y queda solo en la memoria de la
// página. Si se recarga hay que volver a abrir el enlace desde el mensaje.
(() => {
  const ORIGEN = 'https://parigo.app/join#';
  const nueva = location.hash.slice(1);
  // Tope de la app: 1024 bytes el enlace entero (`maxInvitationBytes`).
  const valido = /^[A-Za-z0-9_-]{16,}$/.test(nueva) && (ORIGEN + nueva).length <= 1024;
  const estado = !valido ? 'incompleto'
    : /Android/i.test(navigator.userAgent) ? 'android' : 'listo';
  const idioma = /^es\b/i.test(navigator.language || 'es') ? 'es' : 'en';

  document.documentElement.lang = idioma;
  for (const nodo of document.querySelectorAll('main [lang]')) {
    nodo.hidden = nodo.lang !== idioma;
  }
  for (const nodo of document.querySelectorAll('[data-estado]')) {
    nodo.hidden = nodo.dataset.estado !== estado;
  }
  // Valga o no, puede llevar la clave: no se queda en la dirección. El estado se
  // vacía porque algunos navegadores lo escriben en disco.
  if (nueva || history.state) history.replaceState(null, '', location.pathname);
  // Otra invitación abierta en esta misma pestaña: se empieza de nuevo con ella.
  addEventListener('hashchange', () => location.reload());
  if (estado !== 'listo') return;

  for (const nodo of document.querySelectorAll('[data-accion]')) nodo.hidden = false;
  for (const nodo of document.querySelectorAll('[data-accion="copiar"] button')) {
    nodo.addEventListener('click', async () => {
      const aviso = nodo.parentElement.nextElementSibling;
      try {
        await navigator.clipboard.writeText(ORIGEN + nueva);
      } catch {
        aviso.textContent = aviso.dataset.fallo;
        return;
      }
      aviso.textContent = aviso.dataset.copiado;
      // Sin la clave: cualquier app podría registrar este esquema.
      location.href = 'parigo://join';
    });
  }
})();
