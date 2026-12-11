/* ===================== LO OCULTO =====================
   Apocalipsis en gráficos, Daniel en gráficos y «Nueva luz» (con sus juegos y los enlaces que llevan a
   ellas) y los botones de compartir no se ven. Se muestran en este dispositivo tocando 5 veces seguidas
   un elemento con data-ver-todo (el icono de la portada o el del aviso) o escribiendo «compartir» con el
   teclado (fuera de las cajas de texto); lo mismo los vuelve a ocultar. Se recuerda en localStorage
   «verCompartir».
   Se carga en el <head> de todas las páginas, antes de pintar:
   - html.ver-todo: todo se ve. Sin esa clase, no se ve lo marcado .solo-privado y sí lo marcado
     .solo-publico (comun.css). VER_TODO dice si está activado al cargar la página.
   - Las páginas con <html data-oculta> (apocalipsis.html, daniel.html, nueva-luz.html y senal.html) muestran solo un
     aviso con un enlace a la portada.
   - Al cambiar, la página se vuelve a cargar, salvo si tiene <html data-sin-recarga> (la portada, que solo
     cambia lo que se ve y avisa con el evento «vertodo»). */
const VER_TODO = (() => { try { return localStorage.getItem('verCompartir') === '1'; } catch (e) { return false; } })();
document.documentElement.classList.toggle('ver-todo', VER_TODO);

function alternarVerTodo(){
  const ver = !document.documentElement.classList.contains('ver-todo');
  try { localStorage.setItem('verCompartir', ver ? '1' : '0'); } catch (e) {}
  if (!document.documentElement.hasAttribute('data-sin-recarga')) return location.reload();
  document.documentElement.classList.toggle('ver-todo', ver);
  document.dispatchEvent(new CustomEvent('vertodo', {detail:ver}));
}

// 5 toques seguidos (cada uno a menos de 0,6 s del anterior)
let toquesVerTodo = 0, ultimoToqueVerTodo = 0;
document.addEventListener('click', e => {
  if (!e.target.closest || !e.target.closest('[data-ver-todo]')) return;
  const ahora = Date.now();
  toquesVerTodo = ahora - ultimoToqueVerTodo < 600 ? toquesVerTodo + 1 : 1;
  ultimoToqueVerTodo = ahora;
  if (toquesVerTodo === 5){ toquesVerTodo = 0; alternarVerTodo(); }
});

// La palabra «compartir», escrita con el teclado fuera de las cajas de texto
let tecleadoVerTodo = '';
addEventListener('keydown', e => {
  const t = e.target;
  if (e.ctrlKey || e.altKey || e.metaKey || !e.key || e.key.length !== 1) return;
  if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
  tecleadoVerTodo = (tecleadoVerTodo + e.key.toLowerCase()).slice(-9);
  if (tecleadoVerTodo === 'compartir'){ tecleadoVerTodo = ''; alternarVerTodo(); }
});

// Una sección oculta: en lugar de la página, un aviso
if (!VER_TODO && document.documentElement.hasAttribute('data-oculta')){
  document.addEventListener('DOMContentLoaded', () => {
    document.title = 'Sección no disponible';
    const d = document.createElement('div');
    d.className = 'aviso-oculto';
    d.innerHTML = '<img src="icons/icon.svg" alt="" data-ver-todo>'
      + '<h1>Sección no disponible</h1>'
      + '<p>Esta sección de la aplicación no está disponible.</p>'
      + '<p><a href="./">Ir a la portada</a></p>';
    document.body.append(d);
  });
}
