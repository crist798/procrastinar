/* ==========================================================================
   panico.js — el botón del pánico, compartido por todos los juegos.

   ESC         -> cierra la ventana (si el navegador no deja, se disfraza)
   TAB         -> se disfraza al instante de "Bloc de notas"
   Alt+Tab / cambiar de ventana / minimizar -> se disfraza solo
   F2          -> quitar el disfraz y volver al juego (queda en pausa)
   F8          -> modo discreto: casi invisible, hay que acercarse para verlo

   En el teléfono: botones de menú, pausa y pánico arriba (o a la derecha si
   está acostado). Para quitar el disfraz: 3 toques en la barra gris de abajo.
   ========================================================================== */
(function () {
  const Panico = window.Panico = {
    activo: false,
    discreto: false,
    oyentes: [],
    on(f) { this.oyentes.push(f); },
  };

  // --- Teléfono: se activa si la pantalla es táctil o al primer toque ---
  const HAY_JUEGO = !!document.querySelector('canvas');
  Panico.tactil = matchMedia('(hover: none) and (pointer: coarse)').matches;
  const acostado = () => innerWidth > innerHeight;
  // Espacio que le queda al juego después de los botones
  Panico.ancho = () => innerWidth - (Panico.tactil && acostado() ? 52 : 0);
  Panico.alto = () => innerHeight - (Panico.tactil && !acostado() ? 52 : 0);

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
    html.tactil #panico-disfraz .estado { padding:13px 16px; gap:18px; touch-action:manipulation;
      user-select:none; -webkit-user-select:none; }
    .solo-tactil { display:none !important; }
    html.tactil .solo-tactil { display:revert !important; }
    html.tactil .solo-teclado { display:none !important; }
    #botones-tactiles { display:none; position:fixed; top:0; right:0; z-index:1000; gap:8px; padding:4px; }
    html.tactil #botones-tactiles { display:flex; }
    #botones-tactiles button { width:44px; height:44px; padding:10px; border:1px solid #444; border-radius:10px;
      background:#1a1a1a; color:#ccc; touch-action:manipulation; }
    #botones-tactiles svg { display:block; width:100%; height:100%; fill:none; stroke:currentColor; stroke-width:2; stroke-linecap:round; }
    html.tactil.con-juego, html.tactil.con-juego body { touch-action:none; overscroll-behavior:none;
      user-select:none; -webkit-user-select:none; -webkit-touch-callout:none; }
    html.tactil.con-juego body { box-sizing:border-box; padding-top:52px; }
    @media (orientation:landscape) {
      html.tactil.con-juego body { padding-top:0; padding-right:52px; }
      html.tactil.con-juego #botones-tactiles { flex-direction:column; }
    }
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

  // --- Botones para el teléfono ---
  const ICONOS = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    pausa: '<path d="M8 5v14M16 5v14"/>',
    panico: '<path d="M5 3h14v18H5zM8 8h8M8 12h8M8 16h5"/>',
  };
  const botones = document.createElement('div');
  botones.id = 'botones-tactiles';
  function boton(icono, nombre, accion) {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', nombre);
    b.innerHTML = '<svg viewBox="0 0 24 24">' + ICONOS[icono] + '</svg>';
    b.addEventListener('click', e => { e.stopPropagation(); b.blur(); accion(); });
    botones.appendChild(b);
  }
  // Los juegos ya entienden estas teclas, así que el botón solo las "pulsa"
  function pulsar(code) {
    ['keydown', 'keyup'].forEach(t => dispatchEvent(new KeyboardEvent(t, { code: code, key: code, cancelable: true })));
  }
  if (HAY_JUEGO) {
    boton('menu', 'Volver al menú', () => pulsar('Backspace'));
    boton('pausa', 'Pausa', () => pulsar('KeyP'));
  }
  boton('panico', 'Pánico: disfrazar', () => Panico.disfrazar());
  // que tocar un botón no cuente también como tocar el juego
  botones.addEventListener('pointerdown', e => e.stopPropagation());

  function activarTactil() {
    document.documentElement.classList.add('tactil');
    document.documentElement.classList.toggle('con-juego', HAY_JUEGO);
  }
  if (Panico.tactil) activarTactil();
  else addEventListener('pointerdown', e => {
    if (e.pointerType !== 'touch' || Panico.tactil) return;
    Panico.tactil = true; activarTactil(); dispatchEvent(new Event('resize'));
  }, true);

  // Evita zoom, scroll y clics de ratón "fantasma" mientras se juega con el dedo
  if (HAY_JUEGO) document.addEventListener('touchstart', e => {
    if (!e.target.closest('#botones-tactiles, #panico-disfraz')) e.preventDefault();
  }, { passive: false });

  // Gestos de un dedo para los juegos: inicio(), mover(dx,dy), toque(), fin()
  Panico.gestos = function (g) {
    let id = null, x = 0, y = 0, recorrido = 0, cuando = 0;
    const soltar = () => { id = null; if (g.fin) g.fin(); };
    addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' || Panico.activo || id !== null) return;
      id = e.pointerId; x = e.clientX; y = e.clientY; recorrido = 0; cuando = performance.now();
      if (g.inicio) g.inicio();
    });
    addEventListener('pointermove', e => {
      if (e.pointerId !== id || Panico.activo) return;
      const dx = e.clientX - x, dy = e.clientY - y; x = e.clientX; y = e.clientY;
      recorrido += Math.abs(dx) + Math.abs(dy);
      if (g.mover) g.mover(dx, dy);
    });
    addEventListener('pointerup', e => {
      if (e.pointerId !== id) return;
      const corto = recorrido < 12 && performance.now() - cuando < 400;
      soltar();
      if (corto && g.toque && !Panico.activo) g.toque();
    });
    addEventListener('pointercancel', e => { if (e.pointerId === id) soltar(); });
    Panico.on(a => { if (a) soltar(); });
  };
  // Al perder, espera un momento antes de aceptar otro toque para no reiniciar sin querer
  let finEn = -1e9;
  Panico.fin = () => { finEn = performance.now(); };
  Panico.puedeReiniciar = () => performance.now() - finEn > 700;

  // 3 toques seguidos en la barra de estado quitan el disfraz
  let toques = 0, ultimoToque = 0;
  function contarToque(e) {
    if (!Panico.tactil || !e.target.closest || !e.target.closest('#panico-disfraz .estado')) { toques = 0; return; }
    const t = performance.now();
    toques = t - ultimoToque < 600 ? toques + 1 : 1;
    ultimoToque = t;
    if (toques >= 3) { toques = 0; Panico.volver(); }
  }

  function listo(f) {
    if (document.body) f(); else addEventListener('DOMContentLoaded', f);
  }
  listo(() => {
    document.body.appendChild(botones);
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
    if (!Panico.tactil) { // en el teléfono no, porque abriría el teclado
      area.focus();
      area.selectionStart = area.selectionEnd = area.value.length;
    }
    avisar();
  };
  Panico.volver = function () {
    if (!Panico.activo) return;
    Panico.activo = false;
    area.blur();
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
    addEventListener(t, e => {
      if (!Panico.activo) return;
      e.stopImmediatePropagation();
      if (t === 'click') contarToque(e);
    }, true));

  // --- Alt+Tab, clic en otra ventana o minimizar: disfraz automático ---
  addEventListener('blur', () => Panico.disfrazar());
  document.addEventListener('visibilitychange', () => { if (document.hidden) Panico.disfrazar(); });
})();
