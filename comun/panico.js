/* ==========================================================================
   panico.js — el botón del pánico, compartido por todos los juegos.

   ESC         -> cierra la ventana (si el navegador no deja, se disfraza)
   TAB         -> se disfraza al instante de "Bloc de notas"
   Alt+Tab / cambiar de ventana / minimizar -> se disfraza solo
   F2          -> quitar el disfraz y volver al juego (queda en pausa)
   F8          -> modo discreto: casi invisible, hay que acercarse para verlo
   ========================================================================== */
(function () {
  const Panico = window.Panico = {
    activo: false,
    discreto: false,
    oyentes: [],
    on(f) { this.oyentes.push(f); },
  };

  const TITULO_ORIGINAL = document.title;
  const TITULO_FALSO = 'notas_reunion.txt - Bloc de notas';
  const ICONO_FALSO = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect x="2" y="1" width="12" height="14" fill="#fff" stroke="#555"/>' +
    '<path d="M4 5h8M4 8h8M4 11h6" stroke="#7aa7d9"/></svg>');
  const ICONO_JUEGO = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="crispEdges"><rect width="8" height="8" fill="#000"/>' +
    '<path d="M2 1h4v1h1v2h-1v1h1v2h-1v-1h-1v1h-2v-1h-1v1h-1v-2h1v-1h-1v-2h1z" fill="#3f3"/><path d="M3 2h1v1h-1zM5 2h1v1h-1z" fill="#000"/></svg>');

  // --- Modo discreto: se recuerda mientras la ventana siga abierta ---
  const url = location.search + location.hash;
  if (/discreto/.test(url)) sessionStorage.setItem('discreto', '1');
  if (/normal/.test(url)) sessionStorage.removeItem('discreto');
  Panico.discreto = sessionStorage.getItem('discreto') === '1';

  // --- Estilos del disfraz ---
  const css = document.createElement('style');
  css.textContent = `
    html.discreto, html.discreto body { background:#f6f6f6 !important; }
    html.discreto canvas, html.discreto .juego {
      filter: grayscale(1) invert(1) contrast(.12) brightness(1.7);
    }
    #panico-disfraz { position:fixed; inset:0; z-index:2147483647; background:#fff; display:none;
      flex-direction:column; font-family:"Segoe UI",Arial,sans-serif; font-size:13px; color:#000; }
    #panico-disfraz.visible { display:flex; }
    #panico-disfraz .barra { display:flex; gap:18px; padding:4px 10px; border-bottom:1px solid #e5e5e5; }
    #panico-disfraz textarea { flex:1; border:0; outline:0; resize:none; padding:6px 8px;
      font:15px Consolas,"Courier New",monospace; color:#000; background:#fff; }
    #panico-disfraz .estado { display:flex; justify-content:flex-end; gap:26px; padding:3px 16px;
      border-top:1px solid #e5e5e5; color:#444; font-size:12px; background:#f3f3f3; }
  `;
  document.head.appendChild(css);

  const disfraz = document.createElement('div');
  disfraz.id = 'panico-disfraz';
  disfraz.innerHTML = `
    <div class="barra"><span>Archivo</span><span>Edición</span><span>Formato</span><span>Ver</span><span>Ayuda</span></div>
    <textarea spellcheck="false"></textarea>
    <div class="estado"><span>Lín 14, col 1</span><span>100%</span><span>Windows (CRLF)</span><span>UTF-8</span></div>`;
  const area = disfraz.querySelector('textarea');
  area.value = [
    'REUNIÓN DE SEGUIMIENTO - Q4',
    '==============================',
    '',
    'Asistentes: equipo completo (faltó alguien, revisar)',
    '',
    '1. Revisar los indicadores del trimestre anterior',
    '   - Pendiente: consolidar datos de la hoja compartida',
    '   - Validar cifras con contabilidad antes del viernes',
    '',
    '2. Planificación de la próxima fase',
    '   - Definir responsables por área',
    '   - Ajustar cronograma (ver correo del lunes)',
    '',
    '3. Varios',
    '   - ',
  ].join('\r\n');

  function listo(f) {
    if (document.body) f(); else addEventListener('DOMContentLoaded', f);
  }
  listo(() => {
    document.body.appendChild(disfraz);
    document.documentElement.classList.toggle('discreto', Panico.discreto);
    ponerIcono(ICONO_JUEGO);
  });

  function ponerIcono(href) {
    let l = document.querySelector('link[rel="icon"]');
    if (!l) { l = document.createElement('link'); l.rel = 'icon'; document.head.appendChild(l); }
    l.href = href;
  }
  function avisar() { Panico.oyentes.forEach(f => { try { f(Panico.activo); } catch (e) {} }); }

  Panico.disfrazar = function () {
    if (Panico.activo) return;
    Panico.activo = true;
    disfraz.classList.add('visible');
    document.title = TITULO_FALSO;
    ponerIcono(ICONO_FALSO);
    area.focus();
    area.selectionStart = area.selectionEnd = area.value.length;
    avisar();
  };
  Panico.volver = function () {
    if (!Panico.activo) return;
    Panico.activo = false;
    disfraz.classList.remove('visible');
    document.title = TITULO_ORIGINAL;
    ponerIcono(ICONO_JUEGO);
    avisar();
  };
  Panico.cerrar = function () {
    Panico.disfrazar();       // primero se disfraza, por si acaso
    window.close();           // funciona en las ventanas abiertas con los .bat
  };
  Panico.alternarDiscreto = function () {
    Panico.discreto = !Panico.discreto;
    if (Panico.discreto) sessionStorage.setItem('discreto', '1'); else sessionStorage.removeItem('discreto');
    document.documentElement.classList.toggle('discreto', Panico.discreto);
  };
  // Para ir de un juego a otro sin acumular historial (así ESC puede cerrar la ventana)
  Panico.ir = function (ruta) { location.replace(ruta); };

  // --- Teclado: se escucha antes que el juego ---
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); Panico.cerrar(); return; }
    if (e.key === 'Tab' && !e.altKey) { e.preventDefault(); e.stopImmediatePropagation(); Panico.disfrazar(); return; }
    if (e.key === 'F2') { e.preventDefault(); e.stopImmediatePropagation(); Panico.volver(); return; }
    if (e.key === 'F8' && !Panico.activo) { e.preventDefault(); e.stopImmediatePropagation(); Panico.alternarDiscreto(); return; }
    if (Panico.activo) e.stopImmediatePropagation(); // el juego no se entera; el texto sí se escribe
  }, true);
  addEventListener('keyup', e => { if (Panico.activo) e.stopImmediatePropagation(); }, true);
  ['pointerdown', 'mousedown', 'click', 'mousemove'].forEach(t =>
    addEventListener(t, e => { if (Panico.activo) e.stopImmediatePropagation(); }, true));

  // --- Alt+Tab, clic en otra ventana o minimizar: disfraz automático ---
  addEventListener('blur', () => Panico.disfrazar());
  document.addEventListener('visibilitychange', () => { if (document.hidden) Panico.disfrazar(); });
})();
