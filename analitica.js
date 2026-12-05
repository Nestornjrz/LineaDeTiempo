/* Google Analytics, por medio de Google Tag Manager (contenedor GTM-MX2QRXH4).
   Lo cargan todas las páginas desde el <head>. Para cambiar de contenedor, cambia ID.
   No se carga al probar la app en la PC (localhost o un archivo abierto), para no contar
   esas visitas.
   medir(nombre, datos) envía un evento (p. ej., medir('juego_inicio', {juego:'orden', nivel:'facil'})).
   Si Analytics no se cargó, no hace nada, así que las páginas pueden llamarla siempre. */
function medir(nombre, datos){
  try { if (window.gtag) gtag('event', nombre, datos || {}); } catch (e) {}
}
(function(){
  var ID = 'GTM-MX2QRXH4';
  var h = location.hostname;
  if (location.protocol === 'file:' || h === 'localhost' || h === '127.0.0.1' || h === '') return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ dataLayer.push(arguments); };
  gtag('js', new Date());

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + ID;
  document.head.appendChild(s);
})();
