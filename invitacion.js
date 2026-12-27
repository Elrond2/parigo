// Página parigo.app/join. La invitación va tras la almohadilla: el navegador no la
// manda al servidor y solo se entrega al navegador o a la app. Lleva la clave del grupo:
// se quita de la dirección (y así del historial) y queda solo en la memoria de la
// página. Si se recarga hay que volver a abrir el enlace desde el mensaje.
(() => {
  const ORIGEN = 'https://parigo.app/join#';
  let nueva = location.hash.slice(1);
  // La forma corta (empieza por el byte 2) mide siempre 148 bytes: 198 caracteres.
  // La larga, de la 1.4.0 de pruebas, es un JSON y termina en llave. De otra forma
  // que no conozca, decide la app.
  const cortada = clave => {
    if (/^A[g-v]/.test(clave)) return clave.length !== 198;
    if (!clave.startsWith('eyJ')) return false;
    try {
      return !atob(clave.replace(/-/g, '+').replace(/_/g, '/')).endsWith('}');
    } catch {
      return true;
    }
  };
  // Tope de la app: 1024 bytes el enlace entero (`maxInvitationBytes`).
  const valido = /^[A-Za-z0-9_-]{16,}$/.test(nueva) && (ORIGEN + nueva).length <= 1024 && !cortada(nueva);
  const apple = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const estado = !valido ? 'incompleto' : apple ? 'listo' : 'navegador';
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
  // En un ordenador, volver atrás no recupera la clave. En iPhone se conserva: el
  // primer paso es ir a la App Store y volver a esta página.
  if (!apple) {
    addEventListener('pagehide', () => { nueva = ''; });
    addEventListener('pageshow', event => { if (event.persisted) location.reload(); });
  }
  for (const nodo of document.querySelectorAll('[data-accion]')) {
    nodo.hidden = !valido && nodo.dataset.accion !== 'web' && !(apple && nodo.dataset.accion === 'app');
  }
  if (!valido) { nueva = ''; return; }

  for (const nodo of document.querySelectorAll('[data-accion="navegador"] button')) {
    nodo.addEventListener('click', () => {
      if (!nueva) return;
      const destino = 'https://web.parigo.app/join#' + nueva;
      nueva = '';
      location.replace(destino);
    });
  }
  for (const nodo of document.querySelectorAll('[data-accion="copiar"] button')) {
    nodo.addEventListener('click', async () => {
      if (!nueva) return;
      const aviso = nodo.parentElement.nextElementSibling;
      try {
        await navigator.clipboard.writeText(ORIGEN + nueva);
      } catch {
        aviso.textContent = aviso.dataset.fallo;
        return;
      }
      aviso.textContent = aviso.dataset.copiado;
      // Sin la clave: cualquier app podría registrar este esquema.
      if (!nueva) return;
      location.href = 'parigo://join';
    });
  }
})();
