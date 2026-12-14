// Comunicación con el servidor (Google Apps Script).
// Se usa text/plain para que el navegador no haga una consulta previa (CORS).
window.API = {
  async llamar(accion, datos) {
    const url = window.API_URL || '';
    if (!/^https?:\/\//.test(url)) throw new Error('Falta configurar la dirección del servidor en config.js.');
    let r;
    try {
      r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(Object.assign({ accion: accion }, datos || {}))
      });
    } catch (e) {
      throw new Error('No hay conexión con el servidor. Revisá tu internet y probá de nuevo.');
    }
    let j;
    try { j = await r.json(); } catch (e) { throw new Error('El servidor respondió algo inesperado. Revisá la URL en config.js.'); }
    if (!j.ok) throw new Error(j.error || 'Error del servidor.');
    return j;
  }
};
