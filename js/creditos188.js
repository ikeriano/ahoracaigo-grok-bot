/* v1.88 · Créditos finales en pantalla partida.
   Tras la despedida: montaje de las caídas y el chiste de ESTA partida
   a la izquierda (~65 %) y créditos que suben a la derecha (~35 %).
   Era clásica TV: fondo oscuro metálico y logo ¡AHORA CAIGO!.
   Segunda era 2025 (¡Acierta o Abismo!): azul eléctrico y logo propio.
   Cierre a pantalla completa, faldón, barrido circular y logo. */
(function () {
  const W = window;
  const api = () => { try { return W.__ac159 ? W.__ac159() : null; } catch (e) { return null; } };
  const engOf = () => (api() && api().Oe) || W.Xe || null;
  const three = () => (api() && api().T) || null;
  const etapaId = () => { try { return localStorage.getItem('ac_etapa') || '2021'; } catch (e) { return '2021'; } };
  const es2021 = () => etapaId() === '2021';

  let root = null;
  let token = 0;
  let reproduciendo = false;
  let pausa = false;
  let fase = 'fuera';
  let raf = 0;
  let caidaNuestra = false;
  let bloqueoCaida = false;
  let partida = nuevaPartida();
  let menuAntes = true;
  let resizeOrig = null;

  function nuevaPartida() {
    return { caidas: [], chiste: '', premio: '', concursantes: [], inicio: Date.now() };
  }

  const espera = (ms, mio) => new Promise((resolve) => {
    let left = ms;
    let last = performance.now();
    const paso = () => {
      if (mio != null && mio !== token) { resolve(false); return; }
      const now = performance.now();
      if (!pausa) left -= now - last;
      last = now;
      if (left <= 0) resolve(true);
      else setTimeout(paso, 30);
    };
    paso();
  });

  function vec(x, y, z) {
    const T = three();
    return T && T.Vector3 ? new T.Vector3(x, y, z) : { x, y, z };
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function nombreHueco(hueco) {
    const A = api();
    const n = Math.max(1, hueco | 0);
    try {
      if (A && A.Pe && A.Pe.rival) return A.Pe.rival(n) || ('Oponente ' + n);
    } catch (e) { }
    return 'Oponente ' + n;
  }

  function nombreCentral() {
    const A = api();
    try {
      if (A && A.Pe) return A.Pe.central || A.Pe.tu || 'Concursante';
    } catch (e) { }
    return 'Concursante';
  }

  function presentador() {
    if (es2021()) return 'Adrián Vega';
    try {
      if (W.__presentador162 && W.__presentador162.nombre) return W.__presentador162.nombre();
    } catch (e) { }
    return 'Arturo Valls';
  }

  // v1.89: «¡Acierta o Abismo!» solo en la era 2025 (Adrián Vega / Showtime TV España), nunca con Arturo ni en especiales.
  const abismo = () => {
    if (!es2021()) return false;
    try { const v = localStorage.getItem('ac_host162'); if (!(v === 'adrian' || v === 'adrianvega')) return false; } catch (e) { return false; }
    try { const a = W.__ac159 && W.__ac159(); const t = a && a.Oe && a.Oe.theme; if (t && t.id && t.id !== 'normal') return false; } catch (e) { }
    return true;
  };
  function logoEra() {
    return abismo() ? 'logo_acierta_o_abismo.png' : 'logo.png';
  }

  function tituloEra() {
    return es2021() ? '¡Acierta o Abismo!' : '¡Ahora Caigo!';
  }

  function premioActual() {
    try {
      const p = W.__mec188 && W.__mec188.programa && W.__mec188.programa();
      if (p && p.placar) return W.__mec188.eur ? W.__mec188.eur(p.placar) : (p.placar + ' €');
    } catch (e) { }
    const box = document.getElementById('scorebox');
    const t = box && (box.innerText || '').replace(/\s+/g, ' ').trim();
    if (t && /\d/.test(t)) return t;
    return partida.premio || '';
  }

  function concursantesAhora() {
    const vistos = [];
    const meter = (n) => {
      const s = String(n || '').trim();
      if (!s || vistos.indexOf(s) >= 0) return;
      vistos.push(s);
    };
    meter(nombreCentral());
    const A = api();
    const eng = engOf();
    const total = eng && eng.opps ? eng.opps.length : (es2021() ? 8 : 10);
    for (let i = 1; i <= total; i++) {
      try { meter(A && A.Pe && A.Pe.rival ? A.Pe.rival(i) : nombreHueco(i)); } catch (e) { meter(nombreHueco(i)); }
    }
    partida.caidas.forEach((c) => meter(c.nombre));
    return vistos;
  }

  function registrarCaida(fig, hueco) {
    const eng = engOf();
    if (!eng || !fig) return;
    if (fig === eng.host || fig === eng.player) return;
    if (document.body.classList.contains('outro') || reproduciendo) return;
    const idx = eng.opps ? eng.opps.indexOf(fig) : -1;
    const n = idx >= 0 ? idx + 1 : (hueco || 0);
    const nombre = nombreHueco(n || hueco);
    if (partida.caidas.some((c) => c.nombre === nombre && c.hueco === (hueco || n))) return;
    partida.caidas.push({ nombre, hueco: hueco || n, idx: idx >= 0 ? idx : Math.max(0, (hueco || 1) - 1), t: Date.now() });
  }

  function engancharCaidas() {
    const eng = engOf();
    if (!eng || eng.__creditos188 || typeof eng.fall !== 'function') return;
    const orig = eng.fall.bind(eng);
    eng.fall = function (fig, hueco) {
      if (bloqueoCaida && !caidaNuestra) return Promise.resolve();
      if (!caidaNuestra) registrarCaida(fig, hueco);
      return orig(fig, hueco);
    };
    eng.__creditos188 = true;
    eng.__fallOrig188 = orig;
    if (!eng.__upd188 && typeof eng.updateCamera === 'function') {
      const upd = eng.updateCamera.bind(eng);
      eng.updateCamera = function (dt) {
        const r = upd(dt);
        if (reproduciendo) sujetarCamara();
        return r;
      };
      eng.__upd188 = true;
    }
  }

  function vigilarPartida() {
    const menu = document.getElementById('menu');
    const enMenu = !menu || !menu.classList.contains('hidden');
    if (enMenu) menuAntes = true;
    else if (menuAntes) {
      menuAntes = false;
      partida = nuevaPartida();
    }
    engancharCaidas();
    const ch = document.getElementById('chiste188');
    if (ch && ch.classList.contains('on')) {
      const txt = (ch.innerText || '').replace(/\s+/g, ' ').trim();
      if (txt.length > 8) partida.chiste = txt;
    }
    const premio = premioActual();
    if (premio) partida.premio = premio;
    if (reproduciendo) {
      ['marcador188', 'hashtag', 'topbar', 'scorebox'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) { el.style.opacity = '0'; el.style.visibility = 'hidden'; }
      });
    }
    if (document.body.classList.contains('outro') && !reproduciendo) {
      try { W.__publico188 && W.__publico188.aplaudir('cierre', 3.4); } catch (e) { }
    }
  }

  function css() {
    const prev = document.getElementById('creditos188css');
    if (prev) prev.remove();
    const s = document.createElement('style');
    s.id = 'creditos188css';
    s.textContent = `
body.creditos188-on #credits,body.creditos188-on #creditos162,body.creditos188-on #mosca162,
body.creditos188-on #faldon162,body.creditos188-on #promo162,body.creditos188-on #lower3,
body.creditos188-on #publico188,body.creditos188-on #finCard,body.creditos188-on #scorebox,
body.creditos188-on #marcador188,body.creditos188-on #topbar,body.creditos188-on #chiste188,
body.creditos188-on #hashtag{
  opacity:0!important;visibility:hidden!important;pointer-events:none!important}
body.creditos188-split #bubble{opacity:0!important;visibility:hidden!important}
body.creditos188-foso #bubble{opacity:1!important;visibility:visible!important}
body.creditos188-split #c3d{right:auto!important;width:65%!important}
#creditos188{position:fixed;inset:0;z-index:48;pointer-events:none;font-family:Arial,Helvetica,sans-serif;color:#fff}
#creditos188 .panel{position:absolute;top:0;right:0;bottom:0;width:35%;overflow:hidden;
  box-shadow:-10px 0 24px rgba(0,0,0,.28)}
#creditos188.era-clasica .panel{
  background-color:#101216;
  background-image:
    linear-gradient(180deg,rgba(18,20,24,.55),rgba(6,7,9,.72)),
    radial-gradient(circle at 50% 50%,rgba(220,226,234,.28) 1.25px,transparent 1.85px),
    radial-gradient(circle at 50% 50%,rgba(0,0,0,.62) 1.1px,transparent 1.6px);
  background-size:auto,11px 19px,11px 19px;
  background-position:0 0,0 0,5.5px 9.5px;
  border-left:2px solid rgba(196,204,214,.38)}
#creditos188.era-2021 .panel{
  background:linear-gradient(180deg,#1d74ff 0%,#0d52ea 46%,#0836b4 100%);
  border-left:2px solid rgba(255,255,255,.95)}
#creditos188 .marca{position:absolute;left:50%;top:34%;width:86%;max-width:86%;height:auto;
  transform:translate(-50%,-50%);opacity:.40;pointer-events:none;object-fit:contain;
  image-rendering:auto}
#creditos188.era-clasica .marca{top:32%;opacity:.34;transform:translate(-50%,-50%)}
#creditos188.era-2021 .marca{top:36%;width:78%;max-width:78%;opacity:.46;
  transform:translate(-50%,-50%) rotate(-16deg)}
#creditos188 .bloqueFundido{position:absolute;left:12px;right:12px;top:50%;transform:translateY(-50%);
  text-align:center;opacity:0;transition:opacity .45s ease}
#creditos188 .bloqueFundido.on{opacity:1}
#creditos188 .ventana{position:absolute;inset:0;overflow:hidden;
  -webkit-mask-image:linear-gradient(180deg,transparent 0,#000 36px,#000 calc(100% - 28px),transparent 100%);
  mask-image:linear-gradient(180deg,transparent 0,#000 36px,#000 calc(100% - 28px),transparent 100%)}
#creditos188 .rollo{position:absolute;left:0;right:0;top:0;padding:28px 16px 48px;text-align:center;will-change:transform}
#creditos188 .bloque{margin:0 0 18px}
#creditos188 .rol{margin:0 0 3px;font:800 clamp(12px,1.25vw,16px)/1.2 Arial,Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase}
#creditos188 .nom{margin:0;font:600 clamp(14px,1.5vw,19px)/1.35 Arial,Helvetica,sans-serif}
#creditos188 .saltar{position:absolute;right:14px;bottom:12px;z-index:8;pointer-events:auto;border:0;cursor:pointer;
  padding:7px 13px;border-radius:16px;background:#0009;color:#fff;font:700 14px Arial,sans-serif}
#creditos188 .barrido{position:absolute;inset:0;z-index:7;pointer-events:none;background:linear-gradient(90deg,#05070c 0%,#12161d 70%,#2a313c 100%);
  transform:translateX(100%);opacity:0}
#creditos188 .barrido.on{opacity:1;animation:cred188barrido .62s cubic-bezier(.4,.0,.2,1) forwards}
@keyframes cred188barrido{0%{transform:translateX(100%)}100%{transform:translateX(-100%)}}
#creditos188 .faldon{display:none;position:absolute;left:6%;right:6%;bottom:7%;z-index:4;
  padding:12px 18px 13px;background:rgba(4,8,16,.72);border-left:5px solid #ffd23a}
#creditos188 .faldon b{display:block;font:800 clamp(16px,2vw,24px)/1.15 Arial,Helvetica,sans-serif}
#creditos188 .faldon span{display:block;margin-top:3px;font:600 clamp(13px,1.5vw,18px)/1.25 Arial,Helvetica,sans-serif;opacity:.95}
#creditos188 .circulos{display:none;position:absolute;inset:0;z-index:5;pointer-events:none}
#creditos188 .circulos i{position:absolute;left:50%;top:50%;border-radius:50%;border:12px solid #fff;
  transform:translate(-50%,-50%) scale(.04);opacity:0}
#creditos188 .circulos.on i{animation:cred188cir 1.05s cubic-bezier(.2,.7,.2,1) forwards}
#creditos188 .circulos i:nth-child(1){width:36vmax;height:36vmax;border-color:#9fd0ff}
#creditos188 .circulos i:nth-child(2){width:58vmax;height:58vmax;border-color:#fff;animation-delay:.07s}
#creditos188 .circulos i:nth-child(3){width:82vmax;height:82vmax;border-color:#1a6dff;animation-delay:.14s}
#creditos188 .circulos i:nth-child(4){width:120vmax;height:120vmax;border-width:22vmax;border-color:#062a86;animation-delay:.2s}
@keyframes cred188cir{0%{opacity:0;transform:translate(-50%,-50%) scale(.06)}30%{opacity:1}100%{opacity:1;transform:translate(-50%,-50%) scale(1)}}
#creditos188 .tarjeta{display:none;position:absolute;inset:0;z-index:6;align-items:center;justify-content:center;
  flex-direction:column;gap:12px;background:radial-gradient(circle at 50% 42%,#123a9a 0%,#061433 62%,#02060f 100%)}
#creditos188 .tarjeta .logoCierre{width:min(62vw,420px);height:auto;object-fit:contain}
#creditos188.era-2021 .tarjeta .logoCierre{width:min(46vw,340px)}
#creditos188 .tarjeta p{margin:0;font:800 clamp(16px,2vw,24px)/1.2 Arial,Helvetica,sans-serif;letter-spacing:.04em}
#creditos188 .tarjeta .notaPremios{display:none;font:600 clamp(13px,1.45vw,17px)/1.3 Arial,Helvetica,sans-serif;letter-spacing:0;opacity:.94}
#creditos188.era-2021 .tarjeta .notaPremios{display:block}
#creditos188 .tarjeta .prodCanal,#creditos188 .tarjeta .logoCanal,#creditos188 .cierreCanal{display:none}
#creditos188.era-2021 .tarjeta .prodCanal{display:block;max-width:min(86vw,640px);font:700 clamp(14px,1.6vw,20px)/1.3 Arial,Helvetica,sans-serif;letter-spacing:.01em}
#creditos188 .logoCanal{width:min(22vw,132px);height:min(22vw,132px);border-radius:50%;object-fit:cover;object-position:center;background:transparent}
#creditos188.era-2021 .tarjeta .logoCanal{display:block}
#creditos188 .cierreCanal{position:absolute;inset:0;z-index:6;align-items:center;justify-content:center;gap:0;
  background:radial-gradient(circle at 50% 46%,#3aa0ff 0%,#1460e0 42%,#0a2f9a 100%)}
#creditos188 .cierreCanal .logoCanal{width:min(28vw,168px);height:min(28vw,168px);margin-right:-18px;position:relative;z-index:2}
#creditos188 .copyright{display:inline-flex;align-items:center;justify-content:center;min-width:168px;padding:16px 34px 16px 42px;
  border-radius:999px;background:#f08a12;color:#fff;font:800 clamp(28px,4vw,46px)/1 Arial,Helvetica,sans-serif;letter-spacing:.02em}
#creditos188.fase-cierre .panel,#creditos188.fase-circulos .panel,#creditos188.fase-logo .panel,#creditos188.fase-copyright .panel{display:none}
#creditos188.fase-cierre .faldon{display:block}
#creditos188.fase-circulos .circulos,#creditos188.fase-logo .circulos,#creditos188.fase-copyright .circulos{display:block}
#creditos188.fase-logo .faldon,#creditos188.fase-copyright .faldon{display:none}
#creditos188.fase-logo .tarjeta{display:flex}
#creditos188.fase-logo .circulos{opacity:0;transition:opacity .25s ease}
#creditos188.fase-copyright .tarjeta{display:none}
#creditos188.era-2021.fase-copyright .cierreCanal{display:flex}
#creditos188.fase-copyright .circulos{opacity:.35}
@media (max-width:700px){
  body.creditos188-split #c3d{width:58%!important}
  #creditos188 .panel{width:42%}
}
`;
    document.head.appendChild(s);
  }

  function montar() {
    css();
    if (root) return root;
    root = document.createElement('div');
    root.id = 'creditos188';
    root.hidden = true;
    root.innerHTML = '<div class="panel"><img class="marca" src="logo.png" alt=""><div class="ventana"><div class="rollo"></div><div class="bloqueFundido"></div></div></div>'
      + '<div class="barrido"></div>'
      + '<div class="faldon"><b></b><span></span></div>'
      + '<div class="circulos"><i></i><i></i><i></i><i></i></div>'
      + '<div class="tarjeta"><img class="logoCierre" src="logo.png" alt="¡Ahora Caigo!"><p>¡Hasta el próximo programa!</p><p class="prodCanal">Una producción de Showtime TV España (YouTube, versión virtual)</p><img class="logoCanal" src="logo_showtime_tv.jpg" alt="Showtime TV España"><p class="notaPremios">Los premios de este juego son ficticios.</p></div>'
      + '<div class="cierreCanal"><img class="logoCanal" src="logo_showtime_tv.jpg" alt="Showtime TV España"><span class="copyright">© 2025</span></div>'
      + '<button type="button" class="saltar">Saltar</button>';
    root.querySelector('.saltar').onclick = (ev) => { ev.stopPropagation(); saltar(); };
    document.body.appendChild(root);
    return root;
  }

  function bloquesHtml() {
    const caidas = partida.caidas.length ? partida.caidas : [];
    const momentos = [];
    caidas.forEach((c) => momentos.push('Caída de ' + c.nombre));
    if (partida.chiste) momentos.push(partida.chiste);
    if (!momentos.length) momentos.push('Las mejores caídas de esta partida');
    const premio = partida.premio || premioActual() || 'Sin premio anotado';
    const bloques = es2021() ? [
      ['PROGRAMA', '¡Acierta o Abismo!'],
      ['PRESENTADOR', 'Adrián Vega'],
      ['EMISIÓN', 'YouTube', 'Showtime TV España'],
      ['CONCURSANTES'].concat(concursantesAhora()),
      ['MEJORES MOMENTOS'].concat(momentos.slice(0, 6)),
      ['PREMIO', premio],
      ['NOTA', 'Los premios de este juego son ficticios'],
      ['AGRADECIMIENTOS', 'Al público del plató', 'A los concursantes de hoy'],
      ['JUEGO', 'Creado por Iker']
    ] : [
      ['PRESENTADOR', presentador()],
      ['CONCURSANTES'].concat(concursantesAhora()),
      ['MEJORES MOMENTOS'].concat(momentos.slice(0, 6)),
      ['PREMIO', premio],
      ['REALIZACIÓN', 'Plató del programa'],
      ['AGRADECIMIENTOS', 'Al público del plató', 'A los concursantes de hoy'],
      ['JUEGO', 'Creado por Iker']
    ];
    return bloques.map((b) => {
      const rol = b[0];
      const noms = b.slice(1).map((n) => '<p class="nom">' + esc(n) + '</p>').join('');
      return '<div class="bloque"><p class="rol">' + esc(rol) + '</p>' + noms + '</div>';
    }).join('') + '<p class="nom">Juego de fans sin ánimo de lucro</p>';
  }

  function ponerLogos() {
    if (!root) return;
    const src = logoEra();
    const alt = tituloEra();
    root.querySelectorAll('.marca, .tarjeta .logoCierre').forEach((img) => {
      img.setAttribute('src', src);
      img.setAttribute('alt', alt);
    });
    root.querySelectorAll('.logoCanal').forEach((img) => {
      img.setAttribute('src', 'logo_showtime_tv.jpg');
      img.setAttribute('alt', 'Showtime TV España');
    });
  }

  function setFase(nombre) {
    fase = nombre;
    if (!root) return;
    root.classList.remove('fase-despedida', 'fase-rollo', 'fase-cierre', 'fase-circulos', 'fase-logo', 'fase-copyright');
    if (nombre && nombre !== 'fuera') root.classList.add('fase-' + nombre);
  }

  function aplicarSplit(on) {
    const eng = engOf();
    const canvas = document.getElementById('c3d');
    document.body.classList.toggle('creditos188-split', !!on);
    if (!eng) return;
    if (on) {
      if (!resizeOrig) resizeOrig = eng.resize.bind(eng);
      eng.resize = function () {
        const frac = innerWidth <= 700 ? 0.58 : 0.65;
        const w = Math.max(280, Math.round(innerWidth * frac));
        const h = innerHeight;
        this.renderer.setSize(w, h, false);
        this.camera.aspect = w / Math.max(1, h);
        this.camera.updateProjectionMatrix();
        if (canvas) {
          canvas.style.width = w + 'px';
          canvas.style.height = h + 'px';
        }
      };
      eng.resize();
    } else {
      if (resizeOrig) eng.resize = resizeOrig;
      resizeOrig = null;
      if (canvas) {
        canvas.style.width = '';
        canvas.style.height = '';
      }
      try { eng.resize(); } catch (e) { }
    }
  }

  function camara(pos, look) {
    const eng = engOf();
    camFija = { px: pos[0], py: pos[1], pz: pos[2], lx: look[0], ly: look[1], lz: look[2] };
    if (!eng || !eng.cut) return;
    try { eng.cut(vec(pos[0], pos[1], pos[2]), vec(look[0], look[1], look[2])); } catch (e) { }
    sujetarCamara();
  }

  function haciaCentro(h, dist) {
    const len = Math.hypot(h.x || 0, h.z || 0) || 1;
    return { x: (h.x || 0) - ((h.x || 0) / len) * dist, z: (h.z || 0) - ((h.z || 0) / len) * dist };
  }

  let camFija = null;
  function sujetarCamara() {
    const eng = engOf();
    if (!camFija || !eng || !eng.camera) return;
    try {
      eng.camera.position.set(camFija.px, camFija.py, camFija.pz);
      eng.camera.lookAt(camFija.lx, camFija.ly, camFija.lz);
      eng.mode = 'cine';
      eng.orbit = null;
      if (document.body.classList.contains('creditos188-foso') && eng.opps) {
        eng.opps.forEach((o) => {
          if (o && o.root && o.__caraFoso188 != null) o.root.rotation.y = o.__caraFoso188;
        });
      }
    } catch (e) { }
  }

  function delanteDe(fig, dist) {
    const p = fig && fig.root ? fig.root.position : { x: 0, y: 1.1, z: 0 };
    const yaw = fig && fig.root ? fig.root.rotation.y : 0;
    // El oponente mira al lado contrario de rotation.y: la cámara se pone delante de la cara.
    return {
      x: p.x - Math.sin(yaw) * dist,
      y: (p.y || 0) + 1.52,
      z: p.z - Math.cos(yaw) * dist,
      lx: p.x,
      ly: (p.y || 0) + 1.34,
      lz: p.z
    };
  }

  function planoCorto(hueco, fig) {
    if (fig && fig.root) {
      const d = delanteDe(fig, 2.05);
      camara([d.x, d.y, d.z], [d.lx, d.ly, d.lz]);
      return;
    }
    const h = huecoPos(hueco);
    const y = h.y || 0;
    const c = haciaCentro(h, -2.05);
    camara([c.x, y + 1.52, c.z], [h.x, y + 1.34, h.z]);
  }

  function planoCaida(hueco, fig) {
    const h = huecoPos(hueco);
    const y = h.y || 0;
    const yaw = fig && fig.root ? fig.root.rotation.y : Math.atan2(-(h.x || 0), -(h.z || 0));
    // Contrapicado a ras de plató, desde el lado de la cara, mirando el hueco.
    const dist = 2.7;
    camara(
      [h.x - Math.sin(yaw) * dist, y + 0.32, h.z - Math.cos(yaw) * dist],
      [h.x, y + 1.05, h.z]
    );
  }

  function huecoPos(n) {
    const eng = engOf();
    const h = eng && eng.studio && eng.studio.holes && eng.studio.holes[n];
    if (h && h.pos) return h.pos;
    return { x: 0, y: 0, z: 0 };
  }

  function figuraDe(caida) {
    const eng = engOf();
    if (!eng || !eng.opps) return null;
    return eng.opps[caida.idx] || eng.opps[Math.max(0, (caida.hueco || 1) - 1)] || null;
  }

  function prepararPlato(caidas) {
    const eng = engOf();
    if (!eng) return;
    try { eng.resetPositions(); } catch (e) { }
    (eng.opps || []).forEach((o, i) => {
      const usada = caidas.some((c) => c.idx === i);
      if (o && o.root) o.root.visible = true;
      if (!usada && o && o.root && caidas.length) {
        // Los que no cayeron siguen en su sitio; el montaje enseña a los caídos.
      }
    });
    if (eng.player && eng.player.root) {
      eng.player.root.visible = true;
      eng.player.root.position.set(-1.5, eng.player.root.position.y || 0, 2.2);
    }
  }

  function sonar(id) {
    try {
      if (W.__sintonias && W.__sintonias.sonar) return W.__sintonias.sonar(id);
    } catch (e) { }
    return Promise.resolve(false);
  }

  function ctxAudio() {
    try {
      const A = api();
      if (A && A.K && A.K.ctx) return A.K.ctx;
    } catch (e) { }
    return null;
  }

  function tono(freq0, freq1, dur, tipo, vol) {
    const ctx = ctxAudio();
    if (!ctx) return;
    try {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = tipo || 'sine';
      o.frequency.setValueAtTime(freq0, ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(Math.max(40, freq1), ctx.currentTime + dur);
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(vol || 0.08, ctx.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + dur + 0.02);
    } catch (e) { }
  }

  function whoosh() {
    const ctx = ctxAudio();
    if (!ctx) return;
    try {
      const n = Math.floor(ctx.sampleRate * 0.28);
      const buf = ctx.createBuffer(1, n, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
      const src = ctx.createBufferSource();
      const f = ctx.createBiquadFilter();
      const g = ctx.createGain();
      src.buffer = buf;
      f.type = 'bandpass';
      f.frequency.setValueAtTime(1800, ctx.currentTime);
      f.frequency.exponentialRampToValueAtTime(280, ctx.currentTime + 0.26);
      g.gain.value = 0.07;
      src.connect(f); f.connect(g); g.connect(ctx.destination);
      src.start();
    } catch (e) { }
  }

  function golpeCaida() {
    whoosh();
    tono(1280, 220, 0.42, 'sine', 0.055);
    setTimeout(() => tono(180, 70, 0.16, 'triangle', 0.06), 280);
  }

  let foso = null;
  function texturaPeligro() {
    const T = three();
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#1a1d22';
    g.fillRect(0, 0, 256, 256);
    for (let i = -256; i < 512; i += 36) {
      g.fillStyle = '#f0c400';
      g.beginPath();
      g.moveTo(i, 0); g.lineTo(i + 18, 0); g.lineTo(i + 18 - 256, 256); g.lineTo(i - 256, 256);
      g.closePath(); g.fill();
      g.fillStyle = '#141414';
      g.beginPath();
      g.moveTo(i + 18, 0); g.lineTo(i + 36, 0); g.lineTo(i + 36 - 256, 256); g.lineTo(i + 18 - 256, 256);
      g.closePath(); g.fill();
    }
    const tex = new T.CanvasTexture(c);
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(2, 1);
    return tex;
  }

  function montarFoso() {
    const T = three();
    const eng = engOf();
    if (!T || !eng || !eng.scene) return null;
    if (foso) return foso;
    const g = new T.Group();
    g.name = 'foso188';
    const suelo = new T.Mesh(new T.BoxGeometry(6.4, 0.12, 4.2), new T.MeshLambertMaterial({ color: 0x2a2e34 }));
    suelo.position.set(0, 0, 0);
    g.add(suelo);
    const fondo = new T.Mesh(new T.PlaneGeometry(6.2, 2.6), new T.MeshLambertMaterial({ map: texturaPeligro() }));
    fondo.position.set(0, 1.35, -1.7);
    g.add(fondo);
    const metal = new T.MeshLambertMaterial({ color: 0x8d97a3 });
    for (let i = 0; i < 6; i++) {
      const peld = new T.Mesh(new T.BoxGeometry(1.15, 0.08, 0.38), metal);
      peld.position.set(1.7, 0.12 + i * 0.28, -1.15 + i * 0.02);
      g.add(peld);
      const lado = new T.Mesh(new T.BoxGeometry(0.06, 0.7, 0.06), metal);
      lado.position.set(1.15, 0.4 + i * 0.28, -1.15);
      g.add(lado);
    }
    const barra = new T.Mesh(new T.BoxGeometry(0.06, 0.06, 1.8), metal);
    barra.position.set(1.15, 1.85, -0.7);
    barra.rotation.x = -0.7;
    g.add(barra);
    const luz = new T.PointLight(0xfff2d2, 1.4, 8);
    luz.position.set(0, 2.2, 1.4);
    g.add(luz);
    g.position.set(0, -2.85, 1.6);
    g.visible = false;
    eng.scene.add(g);
    foso = g;
    return g;
  }

  function mostrarFoso(on) {
    const g = montarFoso();
    if (g) g.visible = !!on;
    document.body.classList.toggle('creditos188-foso', !!on);
    if (!on) {
      const eng = engOf();
      (eng && eng.opps || []).forEach((o) => { if (o) o.__caraFoso188 = null; });
    }
  }

  async function entrevistaFoso(mio, caida) {
    const eng = engOf();
    if (!eng) return;
    mostrarFoso(true);
    const fig = caida ? figuraDe(caida) : null;
    const baseY = -2.78;
    try {
      (eng.opps || []).forEach((o) => { if (o && o.root && o !== fig) o.root.visible = false; });
      if (eng.player && eng.player.root) eng.player.root.visible = false;
      if (fig && fig.root) {
        fig.root.visible = true;
        fig.root.position.set(0.55, baseY, 1.85);
        if (fig.body) fig.body.rotation.x = 0;
        if (fig.armL) fig.armL.rotation.x = 0;
        if (fig.armR) fig.armR.rotation.x = 0;
        eng.face && eng.face(fig, vec(0.1, baseY, 4.6));
        // El oponente enseña la cara al girar media vuelta respecto al presentador.
        fig.root.rotation.y += Math.PI;
        fig.__caraFoso188 = fig.root.rotation.y;
      }
      if (eng.host && eng.host.root) {
        eng.host.root.visible = true;
        eng.host.root.position.set(-0.62, baseY, 1.95);
        eng.face && eng.face(eng.host, vec(0.2, baseY, 4.6));
      }
    } catch (e) { }
    camara([0.05, baseY + 1.52, 4.85], [0.02, baseY + 1.32, 1.9]);
    const quien = (caida && caida.nombre) || 'campeón';
    decir(quien + ', esa pregunta se te ha escapado por la trampilla. ¿Un último saludo al público?');
    await espera(1200, mio);
    if (mio !== token) return;
    decir('¡Me voy contento! La próxima vez miro el suelo… y la respuesta.');
    const b = document.getElementById('bubble');
    if (b && b.querySelector('b')) b.querySelector('b').textContent = quien;
    await espera(1400, mio);
    ocultarBocadillo();
    mostrarFoso(false);
  }

  function aplaudirCierre() {
    try { W.__publico188 && W.__publico188.aplaudir('cierre', 3.6); } catch (e) { }
  }

  function decir(texto) {
    const b = document.getElementById('bubble');
    if (!b) return;
    b.classList.remove('hidden');
    const bb = b.querySelector('b');
    const sp = b.querySelector('span');
    if (bb) bb.textContent = presentador();
    if (sp) sp.textContent = texto;
  }

  function ocultarBocadillo() {
    const b = document.getElementById('bubble');
    if (b) b.classList.add('hidden');
  }

  async function caer(fig, hueco, mio) {
    const eng = engOf();
    if (!eng || !fig) return;
    caidaNuestra = true;
    try { await eng.fall(fig, hueco); } catch (e) { }
    caidaNuestra = false;
    if (mio !== token) return;
  }

  async function stutter(fig, hueco, mio) {
    const eng = engOf();
    if (!eng || !fig) return;
    const y0 = fig.root.position.y;
    const hole = eng.studio && eng.studio.holes && eng.studio.holes[hueco];
    for (let k = 0; k < 3; k++) {
      if (mio !== token) return;
      sonar('caida');
      golpeCaida();
      caidaNuestra = true;
      try { eng.fall(fig, hueco); } catch (e) { }
      await espera(210, mio);
      caidaNuestra = false;
      if (eng.fallers) eng.fallers = eng.fallers.filter((f) => f.p !== fig);
      fig.root.visible = true;
      fig.root.position.y = y0;
      if (fig.body) fig.body.rotation.x = 0;
      if (fig.armL) fig.armL.rotation.x = 0;
      if (fig.armR) fig.armR.rotation.x = 0;
      if (hole) hole.target = 1;
      await espera(70, mio);
    }
  }

  function gruposClasicos() {
    const caidas = partida.caidas.length ? partida.caidas : [];
    const momentos = caidas.map((c) => 'Caída de ' + c.nombre);
    if (partida.chiste) momentos.push(partida.chiste);
    return [
      [['PRESENTADOR', presentador()], ['CONCURSANTES'].concat(concursantesAhora().slice(0, 6))],
      [['MEJORES MOMENTOS'].concat(momentos.slice(0, 4)), ['PREMIO', partida.premio || premioActual() || 'Sin premio anotado']],
      [['AGRADECIMIENTOS', 'Al público del plató', 'A los concursantes de hoy'], ['JUEGO', 'Creado por Iker']]
    ];
  }

  function htmlGrupo(grupo) {
    return grupo.map((b) => {
      const noms = b.slice(1).map((n) => '<p class="nom">' + esc(n) + '</p>').join('');
      return '<div class="bloque"><p class="rol">' + esc(b[0]) + '</p>' + noms + '</div>';
    }).join('');
  }

  async function fundirBloques(mio) {
    const caja = root.querySelector('.bloqueFundido');
    const rollo = root.querySelector('.rollo');
    rollo.style.opacity = '0';
    const grupos = gruposClasicos();
    for (let i = 0; i < grupos.length; i++) {
      if (mio !== token) return false;
      caja.innerHTML = htmlGrupo(grupos[i]);
      caja.classList.remove('on');
      await espera(80, mio);
      caja.classList.add('on');
      if (!await espera(2800, mio)) return false;
      caja.classList.remove('on');
      if (!await espera(420, mio)) return false;
    }
    rollo.style.opacity = '';
    return mio === token;
  }

  function animarRollo(ms, mio) {
    const rollo = root.querySelector('.rollo');
    const ventana = root.querySelector('.ventana');
    const alto = ventana.clientHeight || innerHeight;
    const recorrido = alto + rollo.scrollHeight;
    const t0 = performance.now();
    return new Promise((resolve) => {
      const paso = (ahora) => {
        if (mio !== token) { resolve(false); return; }
        const k = Math.min(1, (ahora - t0) / ms);
        rollo.style.transform = 'translateY(' + (alto * 0.72 - recorrido * k) + 'px)';
        if (k < 1) raf = requestAnimationFrame(paso);
        else resolve(true);
      };
      raf = requestAnimationFrame(paso);
    });
  }

  function caidasMontaje() {
    if (partida.caidas.length) return partida.caidas.slice(0, 3);
    const eng = engOf();
    const n = eng && eng.opps ? Math.min(3, eng.opps.length) : 0;
    const demo = [];
    const elegidos = [2, 5, 7];
    for (let i = 0; i < n; i++) {
      const idx = Math.min((eng.opps.length - 1), elegidos[i] || i);
      demo.push({ nombre: nombreHueco(idx + 1), hueco: idx + 1, idx, t: Date.now() });
    }
    return demo;
  }

  async function montaje(mio, caidas) {
    prepararPlato(caidas);
    const eng = engOf();
    const primera = caidas[0];
    if (primera) {
      const fig = figuraDe(primera);
      const p = fig && fig.root ? fig.root.position : huecoPos(primera.hueco);
      decir(partida.chiste || 'Mirad esa cara… todavía no sabe lo que viene.');
      planoCorto(primera.hueco, fig);
      await espera(1500, mio);
      if (mio !== token) return false;
      ocultarBocadillo();
      planoCaida(primera.hueco, fig);
      await stutter(fig, primera.hueco, mio);
      if (mio !== token) return false;
      sonar('caida');
      golpeCaida();
      planoCaida(primera.hueco, fig);
      await caer(fig, primera.hueco, mio);
    }
    for (let i = 1; i < caidas.length; i++) {
      if (mio !== token) return false;
      const c = caidas[i];
      const fig = figuraDe(c);
      if (fig && fig.root) {
        fig.root.visible = true;
        const hp = huecoPos(c.hueco);
        fig.root.position.set(hp.x, hp.y, hp.z);
      }
      planoCorto(c.hueco, fig);
      await espera(700, mio);
      if (mio !== token) return false;
      sonar('caida');
      golpeCaida();
      planoCaida(c.hueco, fig);
      await caer(fig, c.hueco, mio);
    }
    if (mio !== token) return false;
    if (es2021()) await entrevistaFoso(mio, caidas[0]);
    return mio === token;
  }

  function limpiar() {
    cancelAnimationFrame(raf);
    raf = 0;
    reproduciendo = false;
    pausa = false;
    camFija = null;
    bloqueoCaida = false;
    caidaNuestra = false;
    fase = 'fuera';
    document.body.classList.remove('creditos188-on', 'creditos188-split', 'creditos188-foso');
    mostrarFoso(false);
    aplicarSplit(false);
    ocultarBocadillo();
    if (root) root.querySelector('.barrido').classList.remove('on');
    if (root) {
      root.hidden = true;
      root.className = '';
      root.querySelector('.circulos').classList.remove('on');
    }
    try {
      const cred = document.getElementById('credits');
      if (cred) cred.classList.add('hidden');
    } catch (e) { }
  }

  function saltar() {
    token++;
    limpiar();
  }

  async function secuencia(opts) {
    const mio = ++token;
    const rapido = !!(opts && opts.rapido);
    reproduciendo = true;
    bloqueoCaida = true;
    montar();
    root.hidden = false;
    root.className = es2021() ? 'era-2021' : 'era-clasica';
    ponerLogos();
    root.querySelector('.rollo').innerHTML = bloquesHtml();
    root.querySelector('.rollo').style.transform = 'translateY(40%)';
    root.querySelector('.circulos').classList.remove('on');
    root.querySelector('.faldon b').textContent = presentador();
    root.querySelector('.faldon span').textContent = '¡Hasta el próximo programa! Gracias por jugar.';
    document.body.classList.add('creditos188-on');
    try { W.__creditos162 && W.__creditos162.saltar && W.__creditos162.estado && W.__creditos162.estado().reproduciendo && W.__creditos162.saltar(); } catch (e) { }

    // Despedida con aplauso, a pantalla completa, antes del montaje.
    setFase('despedida');
    aplicarSplit(false);
    aplaudirCierre();
    decir('Y hasta aquí el programa de hoy. ¡Gracias por jugar a ' + tituloEra() + '!');
    const eng = engOf();
    if (eng && eng.host && eng.host.root) {
      const p = eng.host.root.position;
      camara([p.x + 0.2, p.y + 1.6, p.z + 2.4], [p.x, p.y + 1.35, p.z]);
    }
    if (!await espera(rapido ? 900 : 2200, mio)) return false;

    // Barrido de derecha a izquierda hacia la pantalla partida.
    root.querySelector('.barrido').classList.remove('on');
    root.querySelector('.barrido').offsetWidth;
    root.querySelector('.barrido').classList.add('on');
    if (!await espera(rapido ? 180 : 300, mio)) return false;
    aplicarSplit(true);
    setFase('rollo');
    ocultarBocadillo();
    sonar('victoria');
    aplaudirCierre();
    if (!await espera(rapido ? 180 : 340, mio)) return false;
    root.querySelector('.barrido').classList.remove('on');
    const caidas = caidasMontaje();
    const rolloMs = rapido ? 7000 : 14500;
    const rolloP = es2021() ? animarRollo(rolloMs, mio) : fundirBloques(mio);
    const montajeP = montaje(mio, caidas);
    const okRollo = await rolloP;
    await montajeP;
    if (!okRollo || mio !== token) return false;

    // Cierre a pantalla completa. En la era clásica, entrevista en el foso y faldón.
    aplicarSplit(false);
    setFase('cierre');
    aplaudirCierre();
    if (!es2021()) {
      await entrevistaFoso(mio, caidas[0]);
      if (mio !== token) return false;
      try { eng && eng.resetPositions && eng.resetPositions(); } catch (e) { }
    }
    decir('Me voy, pero el sofá no. ¡Nos vemos en el próximo!');
    if (eng && eng.host && eng.player) {
      try {
        eng.resetPositions();
        eng.player.root.position.set(-1.6, eng.player.root.position.y || 0, 2.3);
        eng.host.root.position.set(0.3, eng.host.root.position.y || 0, 0.4);
        const hp = eng.host.root.position;
        camara([0.2, hp.y + 1.55, 3.3], [0, hp.y + 1.25, 0.2]);
      } catch (e) { }
    }
    if (!await espera(rapido ? 800 : 2400, mio)) return false;

    setFase('circulos');
    root.querySelector('.circulos').classList.add('on');
    aplaudirCierre();
    if (!await espera(rapido ? 700 : 1400, mio)) return false;

    setFase('logo');
    if (!await espera(rapido ? 900 : 2200, mio)) return false;
    if (mio !== token) return false;
    if (es2021()) {
      setFase('copyright');
      if (!await espera(rapido ? 800 : 1800, mio)) return false;
      if (mio !== token) return false;
    }
    limpiar();
    return true;
  }

  function play(opts) {
    if (reproduciendo) return Promise.resolve(false);
    partida.concursantes = concursantesAhora();
    if (!partida.premio) partida.premio = premioActual();
    return secuencia(opts || {});
  }

  function engancharHud() {
    const A = api();
    const hud = A && A.St;
    if (!hud || hud.__creditos188 || typeof hud.credits !== 'function') return;
    const orig = hud.credits.bind(hud);
    hud.credits = function () {
      const r = orig.apply(hud, arguments);
      try { if (!reproduciendo) play({ origen: 'programa' }); } catch (e) { }
      return r;
    };
    hud.__creditos188 = true;
  }

  function demoQuery() {
    let k = '';
    try { k = new URLSearchParams(location.search).get('v188') || ''; } catch (e) { }
    if (k !== 'creditos' && k !== 'creditosclasica') return;
    const esperaCarga = () => {
      const load = document.getElementById('loading');
      if (load && getComputedStyle(load).display !== 'none' && !load.classList.contains('hidden')) {
        setTimeout(esperaCarga, 250); return;
      }
      try {
        if (k === 'creditosclasica') localStorage.setItem('ac_etapa', '2017');
        if (W.__startMode) W.__startMode('explorar');
      } catch (e) { }
      setTimeout(() => {
        try {
          const eng = engOf();
          if (eng) {
            eng.resetPositions();
            partida = nuevaPartida();
            partida.chiste = 'Ha pedido planta baja y se la hemos dado con trampilla.';
            partida.premio = '15.000 €';
            [3, 6].forEach((n) => {
              const fig = eng.opps[n - 1];
              if (fig) registrarCaida(fig, n);
            });
          }
          play({ origen: 'demo' });
        } catch (e) { console.warn('demo creditos', e); }
      }, 1600);
    };
    setTimeout(esperaCarga, 400);
  }

  W.__creditos188 = {
    version: '1.88',
    play,
    saltar,
    pausar: (v) => { pausa = v !== false; },
    estado: () => ({ reproduciendo, fase, pausa, era: es2021() ? '2021' : 'clasica', foso: document.body.classList.contains('creditos188-foso'), caidas: partida.caidas.slice(), chiste: partida.chiste, premio: partida.premio }),
    partida: () => ({ caidas: partida.caidas.slice(), chiste: partida.chiste, premio: partida.premio, concursantes: concursantesAhora() }),
    registrarCaida,
    demo: (era) => {
      if (era === 'clasica') localStorage.setItem('ac_etapa', '2017');
      if (era === '2021' || era === '2025') localStorage.setItem('ac_etapa', '2021');
      const eng = engOf();
      if (eng && !partida.caidas.length) {
        try { eng.resetPositions(); } catch (e) { }
        partida.chiste = partida.chiste || 'Ha pedido planta baja y se la hemos dado con trampilla.';
        partida.premio = partida.premio || premioActual() || '15.000 €';
        [3, 6].forEach((n) => {
          const fig = eng.opps && eng.opps[n - 1];
          if (fig) registrarCaida(fig, n);
        });
      }
      return play({ origen: 'demo' });
    }
  };

  setInterval(() => { try { vigilarPartida(); engancharHud(); if (reproduciendo) sujetarCamara(); } catch (e) { } }, 280);
  setInterval(() => { try { if (reproduciendo) sujetarCamara(); } catch (e) { } }, 40);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { engancharHud(); demoQuery(); });
  else { engancharHud(); demoQuery(); }
})();
