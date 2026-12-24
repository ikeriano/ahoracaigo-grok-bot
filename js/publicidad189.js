/* v1.89 Oficial · Bloques de publicidad TV 🆕 INVENTADO
   Tandas estilo tele: cortinillas «VOLVEMOS EN 7 / 3 / 1 MINUTOS», «VOLVEMOS EN 30 SEGUNDOS»,
   promos de concursos y especiales 🆕 INVENTADO, anuncios de broma 🆕 INVENTADO y «¡YA ESTAMOS DE VUELTA!».
   - Desactivado por defecto para la pausa automática entre rondas (opción Sí/No).
   - Botón directo «▶ Probar bloque ahora» en el menú Publicidad y en Opciones.
   - Dos ritmos: rápido (~30 s) o real (reloj 7:00 en pantalla).
   - Botón «Saltar publicidad» siempre visible.
   - Clips propios cortos: <input type=file accept=video/*>, reproducidos en memoria (URL.createObjectURL).
   - Mosca de Antena 3: pulso al irse a publicidad y al volver. Ligero para Redmi A2 (solo HTML/CSS). */
(function () {
  'use strict';
  const W = window, D = document;
  const LS_AUTO = 'ac189_pubTV_auto', LS_RITMO = 'ac189_pubTV_ritmo';
  const ls = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } };
  const setLs = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  const autoOn = () => ls(LS_AUTO, '0') === '1';
  const ritmo = () => (ls(LS_RITMO, 'rapido') === 'real' ? 'real' : 'rapido');
  const mosca = () => { try { W.__mosca162 && W.__mosca162.pulso({ forzar: true }); } catch (e) { } };

  const PROMOS = [
    { tipo: 'promo', marca: 'LA RULETA DE LA SUERTE', sub: 'De lunes a viernes · 14:00', pie: 'En Antena 3', bg: ['#7a0c2e', '#ff7a18'], ico: '🎡' },
    { tipo: 'promo', marca: 'PASAPALABRA', sub: 'El rosco vuelve esta noche', pie: 'Clásico · En Antena 3', bg: ['#0b2f7a', '#1e90ff'], ico: '🔵' },
    { tipo: 'promo', marca: 'RUEDA LA LETRA', sub: 'Muy pronto · Nueva temporada', pie: 'Promo de concurso', bg: ['#3b0a6b', '#d633ff'], ico: '🔤' },
    { tipo: 'promo', marca: 'JUEGO DE PELOTAS', sub: 'Risas, pruebas y muchas pelotas', pie: 'Promo de concurso', bg: ['#0a5c3a', '#6ee36e'], ico: '⚽' },
    { tipo: 'promo', marca: 'LO SABE, NO LO SABE', sub: '¿Lo sabe… o no lo sabe?', pie: 'Promo de concurso', bg: ['#7a4a00', '#ffd23a'], ico: '🤔' },
    { tipo: 'promo', marca: '¡AHORA CAIGO!', sub: 'Especial El Western 🤠', pie: 'Próximamente · En Antena 3', bg: ['#6b2e05', '#e0a040'], ico: '🌵', img: 'assets/especiales189/el_western.jpg' },
    { tipo: 'promo', marca: '¡AHORA CAIGO!', sub: 'Especial Circo 🎪', pie: 'Muy pronto · En Antena 3', bg: ['#7a0030', '#ff4f9a'], ico: '🎪', img: 'assets/especiales189/circo.jpg' },
    { tipo: 'promo', marca: '¡AHORA CAIGO!', sub: 'Especial Invasión Alienígena 👽', pie: 'Prepárate · En Antena 3', bg: ['#052b1a', '#39ff88'], ico: '👽', img: 'assets/especiales189/invasion_alienigena.jpg' },
    { tipo: 'promo', marca: '¡AHORA CAIGO!', sub: 'Campeón Edition 🏆', pie: 'Gran final · En Antena 3', bg: ['#1a1a40', '#bfc7ff'], ico: '🏆', img: 'assets/especiales189/campeon_edition_ikeriano_azul.png' }
  ];
  const ANUNCIOS = [
    { tipo: 'anuncio', marca: 'PARFUM «ABISMO»', sub: 'El perfume que te hace caer… ¡de amor!', pie: 'Eau de trampilla · 100 ml de pasión', bg: ['#2a0038', '#b14cff'], ico: '💐' },
    { tipo: 'anuncio', marca: 'COLCHONES NUBE-NUBE', sub: '¡Oferta! 2x1 y te llevas la almohada', pie: 'Duerme como un concursante salvado', bg: ['#063a6b', '#8fd3ff'], ico: '🛏️' },
    { tipo: 'anuncio', marca: 'SUPERMERCADO AHORRA-YA', sub: 'Lentejas, tomates y papel de cocina en oferta', pie: 'Esta semana, todo más barato', bg: ['#7a0000', '#ffb03a'], ico: '🛒' },
    { tipo: 'anuncio', marca: 'COCHE TURBO-CAÍDA', sub: '0 a 100 en lo que tarda en abrirse una trampilla', pie: 'Nuevo modelo · Pide tu prueba', bg: ['#101820', '#ff3b3b'], ico: '🚗' },
    { tipo: 'anuncio', marca: 'TELEFONÍA HABLA-MUCHO', sub: 'Tarifa plana de llamadas… ¡y de chistes!', pie: 'Sin permanencia', bg: ['#003b4a', '#35e0ff'], ico: '📱' },
    { tipo: 'anuncio', marca: 'PIZZERÍA LA TRAMPILLA', sub: 'Pizza familiar + helado de postre', pie: 'Pide ya · Reparto en 30 minutos', bg: ['#5a1a00', '#ffcf40'], ico: '🍕' },
    { tipo: 'anuncio', marca: 'JUGUETES SALTA-SALTA', sub: 'El muelle que nunca se cansa', pie: 'Estas navidades, ¡diversión asegurada!', bg: ['#1d5a00', '#b6ff3a'], ico: '🧸' },
    { tipo: 'anuncio', marca: 'AntenaPlayStation', sub: 'Tus programas, especiales y vídeos en un solo sitio', pie: 'Ábrelo desde el menú principal', bg: ['#071a4a', '#2f6bff'], ico: '📺' }
  ];
  const CORT = { 7: ['VOLVEMOS EN', '7 MINUTOS'], 3: ['VOLVEMOS EN', '3 MINUTOS'], 1: ['VOLVEMOS EN', '1 MINUTO'], 30: ['VOLVEMOS EN', '30 SEGUNDOS'] };

  let clips = [];
  let root = null, activo = false, timers = [], finCb = null, cuentaIv = 0;

  const css = D.createElement('style');
  css.textContent = [
    '#pub189{position:fixed;inset:0;z-index:2147483000;background:#000;color:#fff;font-family:Arial,Helvetica,sans-serif;overflow:hidden;display:none}',
    '#pub189.on{display:block}',
    '#pub189 .esc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:4vh 6vw;box-sizing:border-box}',
    '#pub189 .cort{background:radial-gradient(ellipse at 50% 45%,#1d4fd8 0%,#0a1f6b 55%,#03081f 100%)}',
    '#pub189 .cort .l1{font:900 clamp(22px,6vh,60px) Arial Black,Arial;letter-spacing:.12em;color:#ffe14a;text-shadow:0 4px 0 #7a4a00,0 0 18px #000}',
    '#pub189 .cort .l2{font:900 clamp(40px,13vh,130px) Arial Black,Arial;letter-spacing:.04em;color:#fff;text-shadow:0 6px 0 #0b2fa8,0 0 26px #66a3ff;margin-top:1vh}',
    '#pub189 .cort .sub{margin-top:2vh;font:700 clamp(12px,2.6vh,22px) Arial;opacity:.85}',
    '#pub189 .reloj{position:absolute;left:3vw;bottom:4vh;background:#000a;border:2px solid #ffe14a;border-radius:10px;padding:6px 14px;font:900 clamp(20px,5vh,44px) "Courier New",monospace;color:#ffe14a}',
    '#pub189 .spot .ico{font-size:clamp(40px,12vh,110px);line-height:1;margin-bottom:1vh}',
    '#pub189 .spot img.cart{max-height:26vh;max-width:50vw;border-radius:14px;box-shadow:0 6px 24px #000a;margin-bottom:1.4vh;object-fit:cover}',
    '#pub189 .spot .marca{font:900 clamp(26px,7.5vh,80px) Arial Black,Arial;text-shadow:0 4px 0 #0008,0 0 20px #000;letter-spacing:.02em}',
    '#pub189 .spot .sub{margin-top:1.6vh;font:700 clamp(16px,4vh,38px) Arial;text-shadow:0 2px 6px #000}',
    '#pub189 .spot .pie{margin-top:1.2vh;font:700 clamp(12px,2.8vh,26px) Arial;opacity:.9}',
    '#pub189 .etq{position:absolute;left:2vw;top:2.5vh;background:#ffcc00;color:#222;border-radius:8px;padding:3px 9px;font:900 clamp(10px,2vh,16px) Arial}',
    '#pub189 .a3{position:absolute;right:2.4vw;bottom:3vh;width:5.4vw;min-width:34px;opacity:.9}',
    '#pub189 video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000}',
    '#pub189 .saltar{position:absolute;right:2.2vw;top:2.5vh;z-index:3;background:#ffffffee;color:#0a1f6b;border:0;border-radius:22px;padding:9px 18px;font:900 clamp(13px,2.6vh,20px) Arial;box-shadow:0 3px 12px #000a;cursor:pointer}',
    '#pub189 .barra{position:absolute;left:0;bottom:0;height:6px;background:#ffe14a;width:0}',
    '#pub189BtnMenu{background:linear-gradient(90deg,#ff8a00,#ffcc00)!important;color:#1a1a1a!important}',
    '#pub189Panel{position:fixed;inset:0;z-index:2147483001;background:#000a;display:flex;align-items:center;justify-content:center;font-family:Arial,Helvetica,sans-serif}',
    '#pub189Panel .caja{background:linear-gradient(160deg,#0b1f5c,#06102e);color:#fff;border:2px solid #ffd23a;border-radius:18px;padding:16px 18px;width:min(92vw,560px);max-height:90vh;overflow:auto;box-shadow:0 10px 40px #000c}',
    '#pub189Panel h2{margin:0 0 8px;font:900 20px Arial;color:#ffd23a}',
    '#pub189Panel .fila{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}',
    '#pub189Panel button{border:0;border-radius:12px;padding:9px 14px;font:800 15px Arial;background:#1d4ed8;color:#fff;cursor:pointer}',
    '#pub189Panel button.sel{background:#ffd23a;color:#1a1a1a}',
    '#pub189Panel button.oro{background:linear-gradient(90deg,#ff8a00,#ffcc00);color:#1a1a1a}',
    '#pub189Panel .nota{font-size:13px;opacity:.85;line-height:1.35}',
    '#pub189Panel ul{margin:4px 0;padding-left:18px;font-size:13px}'
  ].join('\n');
  D.head.appendChild(css);

  function limpiarTimers() { timers.forEach(t => clearTimeout(t)); timers = []; if (cuentaIv) { clearInterval(cuentaIv); cuentaIv = 0; } }
  function montar() {
    if (root) return root;
    root = D.createElement('div'); root.id = 'pub189';
    root.innerHTML = '<div class="esc"></div><button type="button" class="saltar">Saltar publicidad ›</button><div class="barra"></div>';
    root.querySelector('.saltar').onclick = (e) => { e.stopPropagation(); terminar(true); };
    D.body.appendChild(root);
    return root;
  }
  const etq = '<span class="etq">🆕 INVENTADO</span><img class="a3" alt="" src="aps/logos/antena3_blanco.png" onerror="this.style.display=\'none\'">';
  function relojHtml() { return ritmo() === 'real' ? '<div class="reloj">7:00</div>' : ''; }
  function quitarVideo() { const v = root && root.querySelector('video'); if (v) { try { v.pause(); } catch (e) { } v.remove(); } }
  function pintarCortinilla(k) {
    const e = root.querySelector('.esc'); e.className = 'esc cort'; e.style.background = '';
    const c = CORT[k];
    e.innerHTML = '<div class="l1">' + c[0] + '</div><div class="l2">' + c[1] + '</div><div class="sub">No cambies de canal · ¡Ahora Caigo! sigue enseguida</div>' + etq + relojHtml();
    quitarVideo();
  }
  function pintarVuelta() {
    const e = root.querySelector('.esc'); e.className = 'esc cort'; e.style.background = '';
    e.innerHTML = '<div class="l2">¡YA ESTAMOS<br>DE VUELTA!</div><div class="sub">Seguimos con ¡Ahora Caigo!</div>' + etq;
    quitarVideo();
  }
  function pintarSpot(s) {
    const e = root.querySelector('.esc'); e.className = 'esc spot';
    e.style.background = 'radial-gradient(ellipse at 50% 40%,' + s.bg[1] + ' 0%,' + s.bg[0] + ' 70%,#000 100%)';
    e.innerHTML = (s.img ? '<img class="cart" alt="" src="' + s.img + '" onerror="this.style.display=\'none\'">' : '<div class="ico">' + s.ico + '</div>') +
      '<div class="marca">' + s.marca + '</div><div class="sub">' + s.sub + '</div><div class="pie">' + s.pie + '</div>' + etq + relojHtml();
    quitarVideo();
  }
  function pintarClip(c) {
    const e = root.querySelector('.esc'); e.className = 'esc'; e.style.background = '#000';
    quitarVideo();
    const v = D.createElement('video'); v.src = c.url; v.playsInline = true; v.setAttribute('playsinline', ''); v.autoplay = true;
    root.insertBefore(v, root.querySelector('.saltar'));
    v.play().catch(() => { v.muted = true; v.play().catch(() => { }); });
    e.innerHTML = '<span class="etq">📼 Tu clip</span>';
  }

  function barajar(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function secuencia() {
    const real = ritmo() === 'real';
    const pr = barajar(PROMOS), an = barajar(ANUNCIOS), cl = clips.slice();
    const pasos = [];
    if (!real) {
      pasos.push({ d: 3500, f: () => pintarCortinilla(7) });
      pasos.push({ d: 4500, f: () => pintarSpot(an[0]) });
      pasos.push({ d: 4500, f: () => pintarSpot(pr[0]) });
      if (cl.length) pasos.push({ d: 6000, f: () => pintarClip(cl[0]) });
      pasos.push({ d: 4500, f: () => pintarSpot(an[1]) });
      pasos.push({ d: 3000, f: () => pintarCortinilla(1) });
      pasos.push({ d: 4000, f: () => pintarSpot(pr[1]) });
      pasos.push({ d: 2500, f: () => pintarCortinilla(30) });
      pasos.push({ d: 3000, f: pintarVuelta });
    } else {
      pasos.push({ d: 6000, f: () => pintarCortinilla(7) });
      const mezcla = [];
      for (let i = 0; i < 4; i++) { mezcla.push(an[i]); mezcla.push(pr[i]); }
      cl.forEach(c => mezcla.push({ clip: c }));
      mezcla.push(an[4]); mezcla.push(pr[4]); mezcla.push(an[5]);
      mezcla.forEach((s, i) => {
        if (i === 3) pasos.push({ d: 4000, f: () => pintarCortinilla(3) });
        if (i === 6) pasos.push({ d: 4000, f: () => pintarCortinilla(1) });
        if (i === 9) pasos.push({ d: 3500, f: () => pintarCortinilla(30) });
        pasos.push(s.clip ? { d: 8000, f: () => pintarClip(s.clip) } : { d: 5000, f: () => pintarSpot(s) });
      });
      pasos.push({ d: 4000, f: pintarVuelta });
    }
    return pasos;
  }

  function lanzar(opts) {
    opts = opts || {};
    if (activo) return;
    montar(); activo = true;
    root.classList.add('on');
    mosca();
    const pasos = secuencia();
    const total = pasos.reduce((a, p) => a + p.d, 0);
    let t = 0;
    pasos.forEach(p => { timers.push(setTimeout(() => { if (!activo) return; try { p.f(); } catch (e) { } }, t)); t += p.d; });
    timers.push(setTimeout(() => terminar(false), total));
    const barra = root.querySelector('.barra'), t0 = Date.now(), tCort = pasos[0].d;
    cuentaIv = setInterval(() => {
      if (!activo) return;
      const el = Date.now() - t0;
      barra.style.width = (Math.min(1, el / total) * 100) + '%';
      const r = root.querySelector('.reloj');
      if (r) { const s = el < tCort ? 420 : Math.max(0, Math.round(420 * (1 - (el - tCort) / (total - tCort)))); r.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
    }, 250);
    finCb = typeof opts.onFin === 'function' ? opts.onFin : null;
  }
  function terminar(saltado) {
    if (!activo) return;
    activo = false; limpiarTimers(); quitarVideo();
    if (root) { root.classList.remove('on'); root.querySelector('.barra').style.width = '0'; }
    mosca();
    const cb = finCb; finCb = null;
    try { D.dispatchEvent(new CustomEvent('pub189:fin', { detail: { saltado: !!saltado } })); } catch (e) { }
    if (cb) try { cb(); } catch (e) { }
  }

  function elegirClips() {
    const inp = D.createElement('input'); inp.type = 'file'; inp.accept = 'video/*'; inp.multiple = true; inp.style.display = 'none';
    inp.onchange = () => {
      Array.from(inp.files || []).forEach(f => { if (/^video\//.test(f.type) || /\.(mp4|webm|m4v|mov|3gp)$/i.test(f.name)) clips.push({ url: URL.createObjectURL(f), nombre: f.name, size: f.size }); });
      inp.remove(); refrescarPanel();
    };
    D.body.appendChild(inp); inp.click();
  }
  function quitarClips() { clips.forEach(c => { try { URL.revokeObjectURL(c.url); } catch (e) { } }); clips = []; refrescarPanel(); }

  let panel = null;
  function abrirPanel() {
    if (panel) panel.remove();
    panel = D.createElement('div'); panel.id = 'pub189Panel';
    panel.innerHTML = '<div class="caja"><h2>📺 Bloques de publicidad TV <span style="font-size:.7em;background:#ffcc00;color:#222;border-radius:6px;padding:1px 5px">🆕 INVENTADO</span></h2>' +
      '<div class="nota">Tandas como en la tele: <b>VOLVEMOS EN 7 MINUTOS</b>, 3 minutos, 1 minuto, 30 segundos, anuncios de broma, promos de concursos y especiales, y <b>¡YA ESTAMOS DE VUELTA!</b> La mosca de Antena 3 se anima al irse a publicidad y al volver.</div>' +
      '<div class="fila"><span>Ritmo:</span><button type="button" data-r="rapido">⚡ Rápido (~30 s)</button><button type="button" data-r="real">🕖 Real (reloj 7:00)</button></div>' +
      '<div class="fila"><span>Pausa automática entre rondas:</span><button type="button" data-a="1">Sí</button><button type="button" data-a="0">No</button></div>' +
      '<div class="fila"><button type="button" class="oro" data-k="play">▶ Probar bloque ahora</button><button type="button" data-k="clips">📼 Añadir mis clips cortos</button><button type="button" data-k="quitar">🗑 Quitar mis clips</button></div>' +
      '<div class="nota" id="pub189Clips"></div>' +
      '<div class="fila"><button type="button" data-k="cerrar">Cerrar</button></div></div>';
    panel.onclick = (e) => { if (e.target === panel) cerrarPanel(); };
    panel.querySelectorAll('button').forEach(b => {
      b.onclick = (e) => {
        e.stopPropagation();
        if (b.dataset.r) { setLs(LS_RITMO, b.dataset.r); refrescarPanel(); }
        else if (b.dataset.a) { setLs(LS_AUTO, b.dataset.a); refrescarPanel(); }
        else if (b.dataset.k === 'play') { cerrarPanel(); lanzar(); }
        else if (b.dataset.k === 'clips') elegirClips();
        else if (b.dataset.k === 'quitar') quitarClips();
        else if (b.dataset.k === 'cerrar') cerrarPanel();
      };
    });
    D.body.appendChild(panel); refrescarPanel();
  }
  function cerrarPanel() { if (panel) { panel.remove(); panel = null; } }
  function refrescarPanel() {
    if (!panel) return;
    panel.querySelectorAll('[data-r]').forEach(b => b.classList.toggle('sel', b.dataset.r === ritmo()));
    panel.querySelectorAll('[data-a]').forEach(b => b.classList.toggle('sel', (b.dataset.a === '1') === autoOn()));
    const c = panel.querySelector('#pub189Clips');
    c.innerHTML = clips.length ? 'Tus clips (solo en memoria, no se suben a ningún sitio):<ul>' + clips.map(x => '<li>' + x.nombre.replace(/</g, '&lt;') + ' · ' + (x.size / 1048576).toFixed(1) + ' MB</li>').join('') + '</ul>' : 'Sin clips propios. Puedes añadir vídeos cortos del móvil; se reproducen al momento desde memoria.';
  }

  function accesos() {
    const menu = D.getElementById('menu');
    if (!menu || menu.classList.contains('hidden')) return;
    if (!menu.querySelector('#pub189BtnMenu')) {
      const ref = Array.from(menu.querySelectorAll('button')).find(b => /Pausa publicitaria completa/.test(b.textContent || ''));
      if (ref) {
        const b = D.createElement('button'); b.type = 'button'; b.className = ref.className; b.id = 'pub189BtnMenu';
        b.innerHTML = '<b>📺 Bloques de publicidad TV</b> <span style="font-size:.7em;background:#ffcc00;color:#222;border-radius:6px;padding:1px 5px">🆕 INVENTADO</span><br><small>VOLVEMOS EN 7 MINUTOS · anuncios · promos · ▶ Probar bloque ahora</small>';
        b.onclick = (e) => { e.stopPropagation(); abrirPanel(); };
        ref.parentNode.insertBefore(b, ref.nextSibling);
      }
    }
    if (!menu.querySelector('#pub189Row')) {
      const ref = menu.querySelector('#rowPublicidad');
      if (ref) {
        const r = D.createElement('div'); r.className = 'orow'; r.id = 'pub189Row';
        const l = D.createElement('label'); l.textContent = '📺 Bloques de publicidad TV 🆕 INVENTADO'; r.appendChild(l);
        const b = D.createElement('button'); b.type = 'button'; b.className = 'tbtn'; b.textContent = '▶ Probar / ajustar';
        b.onclick = (e) => { e.stopPropagation(); abrirPanel(); };
        r.appendChild(b); ref.parentNode.insertBefore(r, ref.nextSibling);
      }
    }
  }
  setInterval(() => { try { accesos(); } catch (e) { } }, 700);

  let caidosAntes = 0, enPartida = false, ultimoAuto = 0;
  function vigilarRondas() {
    const menu = D.getElementById('menu');
    const enMenu = !menu || !(menu.classList.contains('hidden') || menu.style.display === 'none');
    let caidos = 0;
    try { const X = W.__ac159 && W.__ac159(); const ops = X && X.Oe && X.Oe.opps; if (ops) caidos = ops.filter(o => o && (o.fallen || o.eliminado || o.caido || o.dead)).length; } catch (e) { }
    if (enMenu) { enPartida = false; caidosAntes = caidos; return; }
    if (!enPartida) { enPartida = true; caidosAntes = caidos; return; }
    if (autoOn() && !activo && caidos > caidosAntes && caidos > 0 && Date.now() - ultimoAuto > 60000) {
      const cred = D.getElementById('credits');
      const fin = (cred && !cred.classList.contains('hidden')) || /creditos1(62|88)-on/.test(D.body.className);
      if (!fin) { ultimoAuto = Date.now(); lanzar(); }
    }
    caidosAntes = caidos;
  }
  setInterval(() => { try { vigilarRondas(); } catch (e) { } }, 900);

  W.__pub189 = {
    lanzar, terminar, abrirPanel, activo: () => activo, auto: autoOn, ritmo,
    clips: () => clips.map(c => ({ nombre: c.nombre, size: c.size })),
    addClipFile: (f) => { clips.push({ url: URL.createObjectURL(f), nombre: f.name, size: f.size }); },
    paso: () => { const e = root && root.querySelector('.esc'); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }
  };
})();
