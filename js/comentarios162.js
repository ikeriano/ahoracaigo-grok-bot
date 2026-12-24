/* v1.62 · Comentarios en directo sobre vídeos (Recreaciones e historias y Chat · Foto / vídeo).
   Banner blanco arriba al centro: [NOMBRE · CARGO] + comentario, hablado con las voces de siempre.
   El interruptor Comentarios: sí / no vive solo en la barra inferior. */
(function () {
  const W = window;
  const KEY = 'ac_comentarios';
  const api = () => { try { return W.__ac159 ? W.__ac159() : null; } catch (e) { return null; } };
  const three = () => (api() && api().T) || W.THREE || null;
  const eng = () => (api() && api().Oe) || W.Xe || W.__eng || null;

  const on = () => { try { return localStorage.getItem(KEY) !== '0'; } catch (e) { return true; } };
  const setOn = (v) => { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) { } pintaToggle(); if (!v) ocultarBanner(); };

  let banner = null, barra = null, chat = null;
  let sesion = null;
  let hablaLock = false;

  function hostNombre() {
    try { if (W.__presentador162) return W.__presentador162.nombre(); } catch (e) { }
    return 'Arturo Valls';
  }

  function css() {
    if (document.getElementById('coment162css')) return;
    const s = document.createElement('style');
    s.id = 'coment162css';
    s.textContent = `
#coment162{position:fixed;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);
z-index:10060;max-width:min(78vw,640px);background:#fff;color:#10204a;border-radius:18px;
padding:10px 16px 12px;font:700 clamp(13px,2.2vw,18px)/1.25 Arial,Roboto,sans-serif;
box-shadow:0 6px 20px #0009;pointer-events:none;text-align:center}
#coment162 b{display:block;font:900 11px Arial,sans-serif;color:#e8890c;text-transform:uppercase;letter-spacing:.05em;margin-bottom:3px}
#coment162.hidden{display:none!important}
#barra162{position:fixed;left:50%;bottom:max(10px,env(safe-area-inset-bottom));transform:translateX(-50%);
z-index:10055;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center;
background:#050f32e6;border:2px solid #8fc4ff;border-radius:22px;padding:8px 12px;pointer-events:auto}
#barra162 button{font:900 13px Arial,Roboto,sans-serif;color:#fff;background:linear-gradient(#2a5ae6,#0b2a9a);
border:2px solid #8fc4ff;border-radius:18px;padding:6px 12px;cursor:pointer}
#barra162 button.sel{background:linear-gradient(#ffe27a,#f39a12);color:#3a1a00;border-color:#fff3c0}
#chat162{position:fixed;inset:0;z-index:10050;background:#000c;display:flex;align-items:center;justify-content:center}
#chat162 .caja{width:min(92vw,560px);background:linear-gradient(#0d2a8a,#061440);border:3px solid #8fc4ff;
border-radius:18px;padding:16px 18px;color:#fff;font:700 15px Arial,Roboto,sans-serif}
#chat162 h2{margin:0 0 8px;color:#ffd23a;font-size:22px}
#chat162 .fila{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
#pantalla162{position:fixed;inset:0;z-index:10045;background:#000;display:flex;align-items:center;justify-content:center}
#pantalla162 video,#pantalla162 img{max-width:100%;max-height:100%;object-fit:contain;background:#000}
#pantalla162 .marco{position:relative;width:min(96vw,1280px);height:min(86vh,720px);background:#000;
border:4px solid #8fc4ff;border-radius:12px;overflow:hidden;box-shadow:0 0 40px #2a6aff88}
#topPillComent162{display:none!important}
`;
    document.head.appendChild(s);
  }

  function asegurarBanner() {
    css();
    if (banner) return banner;
    banner = document.createElement('div');
    banner.id = 'coment162';
    banner.className = 'hidden';
    banner.innerHTML = '<b></b><span></span>';
    document.body.appendChild(banner);
    return banner;
  }

  function ocultarBanner() {
    if (banner) banner.classList.add('hidden');
  }

  function mostrarBanner(quien, rol, texto) {
    const el = asegurarBanner();
    el.querySelector('b').textContent = quien + ' · ' + rol;
    el.querySelector('span').textContent = texto;
    el.classList.remove('hidden');
  }

  function asegurarBarra() {
    css();
    if (barra) return barra;
    barra = document.createElement('div');
    barra.id = 'barra162';
    barra.innerHTML = '<button type="button" data-k="play">Pausa</button><button type="button" data-k="com">Comentarios: sí</button><button type="button" data-k="cerrar">Cerrar</button>';
    barra.querySelector('[data-k="com"]').onclick = (ev) => { ev.stopPropagation(); setOn(!on()); };
    barra.querySelector('[data-k="cerrar"]').onclick = (ev) => { ev.stopPropagation(); cerrarTodo(); };
    barra.querySelector('[data-k="play"]').onclick = (ev) => {
      ev.stopPropagation();
      const v = sesion && sesion.video;
      if (!v) return;
      if (v.paused) v.play().catch(() => { });
      else v.pause();
    };
    document.body.appendChild(barra);
    barra.style.display = 'none';
    return barra;
  }

  function pintaToggle() {
    asegurarBarra();
    const b = barra.querySelector('[data-k="com"]');
    if (b) {
      b.textContent = on() ? 'Comentarios: sí' : 'Comentarios: no';
      b.classList.toggle('sel', on());
    }
    const play = barra.querySelector('[data-k="play"]');
    const v = sesion && sesion.video;
    if (play) play.textContent = v && !v.paused ? 'Pausa' : 'Play';
    barra.style.display = sesion ? 'flex' : 'none';
    // Nunca dejar una pastilla arriba a la izquierda
    document.querySelectorAll('#topPillComent162, .comentPillTop').forEach((n) => n.remove());
  }

  function elenco() {
    const host = hostNombre();
    const lista = [
      { n: host, r: 'PRESENTADOR', k: /adri/i.test(host) ? 'adrian' : 'arturo' },
      { n: 'Mireia', r: 'COPRESENTADORA', k: 'mireia' },
      { n: 'Paco', r: 'CONCURSANTE', k: 'paco' },
      { n: 'Lola', r: 'CONCURSANTE', k: 'lola' },
      { n: 'Público', r: 'GRADA', k: 'publico' }
    ];
    // Adrián puede asomarse aunque Arturo presente
    if (!/adri/i.test(host)) lista.push({ n: 'Adrián Vega', r: 'SHOWTIME TV', k: 'adrian' });
    return lista;
  }

  function frase(tipo, ctx) {
    const tit = ctx.titulo || 'este vídeo';
    const dur = ctx.durTxt || '';
    const pct = Math.round((ctx.progreso || 0) * 100);
    const bancos = {
      abre: [
        '¡Arrancamos con «' + tit + '»' + (dur ? ', ' + dur : '') + '! A ver qué nos trae.',
        'Pantalla grande, luces… y «' + tit + '». ¡Que empiece el espectáculo!',
        'Hoy en el plató: «' + tit + '». Yo ya tengo las palomitas.'
      ],
      corte: [
        '¡Cambio de plano! Esto se pone interesante.',
        'Corte limpio. El realizador está despierto, ¿eh?',
        '¡Uy, otro escenario! Aquí no se aburre nadie.'
      ],
      accion: [
        '¡Madre mía, qué ritmo! Esto va más rápido que una trampilla.',
        '¡Acción, acción! Que alguien sujete el café.',
        'Se mueve todo. Yo me agarro al atril.'
      ],
      oscuro: [
        'Se ha puesto dramático… luces bajas y suspense.',
        'Uy, qué oscuro. ¿Esto es cine negro o se ha fundido un foco?',
        'Momento tenso. Hasta el público contiene la respiración.'
      ],
      claro: [
        '¡Qué luminoso! Parece un final feliz de anuncio.',
        'Se abre la luz. ¡Qué revelación más bonita!',
        'Colores a tope. Esto pide aplauso.'
      ],
      medio: [
        'Vamos por la mitad. Aquí suele llegar el lío gordo.',
        'Clímax en camino. Yo no me despego de la pantalla.',
        'Mitad del vídeo y ya hay tema para comentar.'
      ],
      final: [
        'Esto se acaba… «' + tit + '» llega al final. ¡Qué viaje!',
        'Últimos segundos. Aplauso preparado.',
        'Cierre de «' + tit + '». Gracias por verlo en el plató.'
      ],
      pausa: [
        'Pausa. ¿Alguien quiere palomitas o seguimos?',
        'Han parado el vídeo. Yo aprovecho para beber agua.',
        'Pausa técnica. El plató espera.'
      ],
      seek: [
        '¡Han saltado en el tiempo! A ver dónde caemos.',
        'Rebobinado o avance… el vídeo se ha movido de sitio.',
        'Cambio de minuto. Me recoloco y sigo comentando.'
      ],
      sigue: [
        'Seguimos en «' + tit + '», por el ' + pct + ' %.',
        'La pantalla no para. Yo tampoco.',
        'Esto va cogiendo forma, ¿eh?'
      ]
    };
    const L = bancos[tipo] || bancos.sigue;
    return L[Math.floor(Math.random() * L.length)];
  }

  function habla(quien, texto) {
    try {
      if (W.__presentador162 && W.__presentador162.habla) return W.__presentador162.habla(texto, quien);
    } catch (e) { }
    try {
      const zn = W.__voice;
      if (zn && zn.say) return zn.say([texto], { tts: true });
    } catch (e) { }
    return { ms: 2000, done: Promise.resolve() };
  }

  async function di(quien, rol, texto, ms) {
    if (!on() || hablaLock) return;
    hablaLock = true;
    const nom = (quien && quien.n) || quien;
    mostrarBanner(nom, rol, texto);
    const r = habla(nom, texto);
    const espera = Math.max(ms || 2800, (r && r.ms) || 0, 1800);
    try { if (r && r.done) await Promise.race([r.done, new Promise((ok) => setTimeout(ok, espera + 800))]); }
    catch (e) { }
    await new Promise((ok) => setTimeout(ok, 200));
    hablaLock = false;
  }

  function muestra(video) {
    const c = muestra.cv || (muestra.cv = document.createElement('canvas'));
    c.width = 16; c.height = 16;
    const g = c.getContext('2d', { willReadFrequently: true });
    try { g.drawImage(video, 0, 0, 16, 16); } catch (e) { return null; }
    const d = g.getImageData(0, 0, 16, 16).data;
    let lum = 0, sat = 0;
    const pix = [];
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], gv = d[i + 1], b = d[i + 2];
      const y = 0.2126 * r + 0.7152 * gv + 0.0722 * b;
      lum += y;
      sat += Math.max(r, gv, b) - Math.min(r, gv, b);
      pix.push(y);
    }
    lum /= pix.length; sat /= pix.length;
    return { lum, sat, pix };
  }

  function diff(a, b) {
    if (!a || !b) return 0;
    let s = 0;
    for (let i = 0; i < a.pix.length; i++) s += Math.abs(a.pix[i] - b.pix[i]);
    return s / a.pix.length;
  }

  function fmtDur(s) {
    if (!isFinite(s) || s <= 0) return '';
    const m = Math.floor(s / 60), r = Math.round(s % 60);
    return m + ':' + String(r).padStart(2, '0');
  }

  function tituloDe(video, fallback) {
    if (sesion && sesion.titulo) return sesion.titulo;
    const src = (video && (video.currentSrc || video.src)) || '';
    const nom = decodeURIComponent((src.split('/').pop() || '').split('?')[0] || '');
    return fallback || nom.replace(/\.[a-z0-9]+$/i, '') || 'vídeo';
  }

  function arrancaComentario(video, meta) {
    paraComentario();
    const st = {
      video,
      titulo: (meta && meta.titulo) || tituloDe(video),
      prev: null,
      ultimo: 0,
      habloAbre: false,
      habloMedio: false,
      habloFinal: false,
      lastT: video.currentTime || 0,
      timer: 0,
      turno: 0
    };
    sesion = Object.assign(sesion || {}, st, meta || {});
    sesion.video = video;
    pintaToggle();

    const tick = async () => {
      if (!sesion || sesion.video !== video) return;
      pintaToggle();
      if (!on()) { ocultarBanner(); return; }
      if (hablaLock) return;
      const ahora = performance.now();
      if (ahora - (sesion.ultimo || 0) < 4200) return;
      const t = video.currentTime || 0;
      const dur = video.duration || 0;
      const prog = dur ? t / dur : 0;
      const ctx = { titulo: sesion.titulo, durTxt: fmtDur(dur), progreso: prog };
      let tipo = 'sigue';
      if (video.paused && !video.ended) tipo = 'pausa';
      else if (Math.abs(t - (sesion.lastT || 0)) > 1.6 && !video.paused) tipo = 'seek';
      else {
        const m = muestra(video);
        const dlt = diff(sesion.prev, m);
        sesion.prev = m;
        if (!sesion.habloAbre && t < 4) { tipo = 'abre'; sesion.habloAbre = true; }
        else if (dur && prog > 0.92 && !sesion.habloFinal) { tipo = 'final'; sesion.habloFinal = true; }
        else if (dur && prog > 0.45 && prog < 0.62 && !sesion.habloMedio) { tipo = 'medio'; sesion.habloMedio = true; }
        else if (dlt > 28) tipo = 'corte';
        else if (dlt > 14) tipo = 'accion';
        else if (m && m.lum < 48) tipo = 'oscuro';
        else if (m && m.lum > 170 && m.sat > 40) tipo = 'claro';
      }
      sesion.lastT = t;
      if (tipo === 'sigue' && ahora - (sesion.ultimo || 0) < 9000) return;
      const gente = elenco();
      const p = gente[sesion.turno % gente.length];
      sesion.turno++;
      sesion.ultimo = ahora;
      await di(p.n, p.r, frase(tipo, ctx), 3000);
    };

    sesion.timer = setInterval(() => { tick().catch(() => { }); }, 700);
    video.addEventListener('pause', onPausa);
    video.addEventListener('play', onPlay);
    video.addEventListener('seeked', onSeek);
    video.addEventListener('ended', onEnded);
    setTimeout(() => tick().catch(() => { }), 400);
  }

  function onPausa() {
    if (!sesion || !on()) return;
    const p = elenco()[0];
    di(p.n, p.r, frase('pausa', { titulo: sesion.titulo }), 2400);
  }
  function onPlay() { pintaToggle(); }
  function onSeek() {
    if (!sesion || !on()) return;
    const p = elenco()[1];
    di(p.n, p.r, frase('seek', { titulo: sesion.titulo }), 2400);
  }
  function onEnded() {
    if (!sesion || !on()) return;
    const p = elenco()[0];
    di(p.n, p.r, frase('final', { titulo: sesion.titulo, durTxt: fmtDur(sesion.video && sesion.video.duration) }), 2800);
  }

  function paraComentario() {
    if (sesion && sesion.timer) clearInterval(sesion.timer);
    if (sesion && sesion.video) {
      sesion.video.removeEventListener('pause', onPausa);
      sesion.video.removeEventListener('play', onPlay);
      sesion.video.removeEventListener('seeked', onSeek);
      sesion.video.removeEventListener('ended', onEnded);
    }
    hablaLock = false;
    ocultarBanner();
  }

  function cerrarTodo() {
    paraComentario();
    const pan = document.getElementById('pantalla162');
    if (pan) {
      const v = pan.querySelector('video');
      if (v) { try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) { } }
      pan.remove();
    }
    if (sesion && sesion.url && sesion.url.startsWith('blob:')) try { URL.revokeObjectURL(sesion.url); } catch (e) { }
    sesion = null;
    pintaToggle();
    const menu = document.getElementById('menu');
    if (menu) menu.classList.remove('hidden');
  }

  function muestraEnPlato(file) {
    css();
    cerrarTodo();
    const menu = document.getElementById('menu');
    if (menu) menu.classList.add('hidden');
    try {
      const e = eng();
      if (e && e.startOrbit) e.startOrbit({ x: 0, y: 0, z: 0 }, 11, 4.6, 0.2, 0.05, 1);
      if (e && e.studio && e.studio.screenFocus && e.cut) {
        const f = e.studio.screenFocus;
        e.cut({ x: f.x, y: f.y + 0.4, z: f.z + 6.5 }, { x: f.x, y: f.y, z: f.z });
      }
    } catch (x) { }
    const url = URL.createObjectURL(file);
    const pan = document.createElement('div');
    pan.id = 'pantalla162';
    const marco = document.createElement('div');
    marco.className = 'marco';
    pan.appendChild(marco);
    document.body.appendChild(pan);
    const esVideo = /^video\//.test(file.type) || /\.(mp4|webm|ogg|mov|mkv)$/i.test(file.name);
    if (esVideo) {
      const v = document.createElement('video');
      v.src = url; v.controls = false; v.playsInline = true; v.autoplay = true;
      v.style.cssText = 'width:100%;height:100%;object-fit:contain;background:#000';
      marco.appendChild(v);
      sesion = { video: v, titulo: file.name.replace(/\.[^.]+$/, ''), url, subido: true };
      v.play().catch(() => { v.muted = true; v.play().catch(() => { }); });
      const start = () => arrancaComentario(v, { titulo: sesion.titulo });
      if (v.readyState >= 1) start();
      else v.addEventListener('loadedmetadata', start, { once: true });
    } else {
      const img = document.createElement('img');
      img.src = url; img.alt = file.name;
      img.style.cssText = 'width:100%;height:100%;object-fit:contain;background:#000';
      marco.appendChild(img);
      sesion = { video: null, titulo: file.name, url, subido: true };
      pintaToggle();
      if (on()) {
        const p = elenco()[0];
        di(p.n, p.r, '¡Foto en la pantalla gigante! «' + file.name.replace(/\.[^.]+$/, '') + '». Qué bien queda en el plató.', 2800);
      }
    }
    asegurarBarra();
    pintaToggle();
  }

  function abrirChat() {
    css();
    document.getElementById('chat162')?.remove();
    chat = document.createElement('div');
    chat.id = 'chat162';
    chat.innerHTML = '<div class="caja"><h2>Chat · Foto / vídeo</h2><p>Elige una foto o un vídeo de tu dispositivo. Se verá en la pantalla gigante del plató. Si es un vídeo y Comentarios está en sí, el plató lo comenta en directo.</p><div class="fila"><button class="tbtn" data-k="file">Elegir foto o vídeo…</button><button class="tbtn" data-k="cerrar">Cerrar</button></div><input type="file" accept="image/*,video/*" hidden></div>';
    const inp = chat.querySelector('input');
    chat.querySelector('[data-k="file"]').onclick = (ev) => { ev.stopPropagation(); inp.click(); };
    chat.querySelector('[data-k="cerrar"]').onclick = (ev) => { ev.stopPropagation(); chat.remove(); };
    chat.onclick = (ev) => { if (ev.target === chat) chat.remove(); };
    inp.onchange = () => {
      const f = inp.files && inp.files[0];
      chat.remove();
      if (f) muestraEnPlato(f);
    };
    document.body.appendChild(chat);
  }

  function enganchaRecreaciones() {
    const modal = document.getElementById('m144');
    if (!modal) return;
    const v = modal.querySelector('video');
    if (!v || v.dataset.coment162) return;
    v.dataset.coment162 = '1';
    const tit = (modal.querySelector('.vt') && modal.querySelector('.vt').textContent) || 'Recreaciones e historias';
    sesion = { video: v, titulo: tit, recreacion: true };
    asegurarBarra();
    pintaToggle();
    try { v.play().catch(() => { }); } catch (e) { }
    const start = () => arrancaComentario(v, { titulo: (modal.querySelector('.vt') && modal.querySelector('.vt').textContent) || tit });
    start();
    v.addEventListener('loadedmetadata', start, { once: true });
    v.addEventListener('error', start, { once: true });
    const cerrar = modal.querySelector('.bt');
    if (cerrar && !cerrar.dataset.coment162) {
      cerrar.dataset.coment162 = '1';
      cerrar.addEventListener('click', () => { paraComentario(); sesion = null; pintaToggle(); });
    }
  }

  W.__comentarios162 = {
    on, setOn, abrirChat, muestraEnPlato, cerrarTodo,
    estado: () => ({ on: on(), sesion: sesion ? { titulo: sesion.titulo, t: sesion.video && sesion.video.currentTime, paused: sesion.video && sesion.video.paused } : null, banner: banner && !banner.classList.contains('hidden') ? banner.innerText : '' }),
    version: '1.62'
  };

  setInterval(() => {
    try {
      enganchaRecreaciones();
      document.querySelectorAll('#topPillComent162, .comentPillTop').forEach((n) => n.remove());
      if (sesion) pintaToggle();
    } catch (e) { }
  }, 400);
  css();
})();
