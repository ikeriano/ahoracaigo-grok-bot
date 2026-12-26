/* v1.88 · Pantalla LED moderna y dinámica del plató.
   Cambia con el momento: bote máximo, pirámide viva, ronda,
   monedas especiales y Duelo Final. Iluminación de ronda
   rojo/naranja y rótulo metálico sobre anillos. */
(function () {
  const W = window;
  // v1.90: la pantalla del plató vuelve a ser la de antes (logo oficial ¡AHORA CAIGO! como en la v1.87).
  const RESTAURA_PANTALLAS_190 = true;
  const api = () => { try { return W.__ac159 ? W.__ac159() : null; } catch (e) { return null; } };
  const eng = () => { const a = api(); return (a && a.Oe) || W.Xe || null; };
  const etapaId = () => { try { return localStorage.getItem('ac_etapa') || '2021'; } catch (e) { return '2021'; } };
  const es2021 = () => etapaId() === '2021';

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const g = canvas.getContext('2d');
  let tex = null, mats = [], hooked = false;
  let modo = 'bote';
  let demoHold = 0;
  let flash = null;
  let animT = 0;
  let lucesCalidas = false;
  const origColor = new WeakMap();

  function mec() { return W.__mec188; }
  function premioMax() {
    if (es2021()) {
      try { if (localStorage.getItem('ac_piramide') === 'nueva') return 300000; } catch (e) { }
      return 300000;
    }
    return (mec() && mec().premioClasico()) || 100000;
  }
  function eur(n) {
    return String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €';
  }

  function fondo(azul) {
    const grd = g.createLinearGradient(0, 0, 0, 640);
    if (azul) {
      grd.addColorStop(0, '#1a6dff');
      grd.addColorStop(0.55, '#0a3ad0');
      grd.addColorStop(1, '#06208a');
    } else {
      grd.addColorStop(0, '#1238c8');
      grd.addColorStop(1, '#071a78');
    }
    g.fillStyle = grd;
    g.fillRect(0, 0, 1024, 640);
    g.save();
    g.translate(512, 700);
    for (let i = 0; i < 16; i++) {
      g.rotate(Math.PI / 16);
      g.fillStyle = i % 2 ? 'rgba(90,190,255,.13)' : 'rgba(0,20,90,.16)';
      g.beginPath(); g.moveTo(0, 0); g.lineTo(-80, -980); g.lineTo(80, -980); g.fill();
    }
    g.restore();
  }

  function anillos(cx, cy, calido) {
    const cols = calido
      ? ['#2a6dff', '#ffd23a', '#ff8a1a', '#ffb02a', '#3a7cff']
      : ['#ff8a1a', '#ffd23a', '#ff9a22', '#ffe27a'];
    cols.forEach((col, i) => {
      g.save();
      g.lineWidth = 18 - i;
      g.strokeStyle = col;
      g.shadowColor = col;
      g.shadowBlur = 18;
      g.beginPath();
      g.ellipse(cx, cy, 250 - i * 28, 92 - i * 10, 0, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    });
  }

  function metal(txt, x, y, size) {
    g.save();
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 ' + size + 'px "Arial Black", Arial, sans-serif';
    for (let d = 12; d > 0; d -= 2) {
      g.fillStyle = 'rgb(' + (48 + d * 3) + ',' + (52 + d * 3) + ',' + (64 + d * 3) + ')';
      g.fillText(txt, x + d * 0.45, y + d);
    }
    const sg = g.createLinearGradient(0, y - size * 0.55, 0, y + size * 0.45);
    sg.addColorStop(0, '#ffffff');
    sg.addColorStop(0.42, '#d5dae4');
    sg.addColorStop(0.58, '#8d95a6');
    sg.addColorStop(1, '#eef2f8');
    g.fillStyle = sg;
    g.fillText(txt, x, y);
    g.lineWidth = 3;
    g.strokeStyle = '#3a4150';
    g.strokeText(txt, x, y);
    g.restore();
  }

  function esDivision2(txt) {
    return /^÷\s*2$/.test(String(txt || '').trim());
  }

  // Signo de división dibujado: barra y un punto arriba y otro abajo. El glifo ÷ de la fuente se lee como +.
  function pintaDivision2(ctx, cx, cy, size, fill, stroke) {
    const barW = size * 0.78;
    const barH = Math.max(3.2, size * 0.13);
    const dotR = Math.max(2.4, size * 0.12);
    const sep = size * 0.30;
    const hueco = size * 0.20;
    ctx.font = '900 ' + Math.round(size) + 'px Arial Black, Arial, sans-serif';
    const dosW = ctx.measureText('2').width;
    const total = barW + hueco + dosW;
    const sx = cx - total / 2 + barW / 2;
    const tx = cx + total / 2 - dosW / 2;
    const marca = (color, crece) => {
      ctx.fillStyle = color;
      ctx.fillRect(sx - barW / 2 - crece, cy - barH / 2 - crece * 0.4, barW + crece * 2, barH + crece * 0.8);
      ctx.beginPath(); ctx.arc(sx, cy - sep, dotR + crece * 0.45, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(sx, cy + sep, dotR + crece * 0.45, 0, Math.PI * 2); ctx.fill();
    };
    if (stroke) marca(stroke, 1.6);
    marca(fill, 0);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (stroke) {
      ctx.lineWidth = Math.max(3, size * 0.14);
      ctx.strokeStyle = stroke;
      ctx.lineJoin = 'round';
      ctx.strokeText('2', tx, cy + 1);
    }
    ctx.fillStyle = fill;
    ctx.fillText('2', tx, cy + 1);
  }

  function pastilla(x, y, w, h, txt, fill, apagada) {
    g.save();
    const r = h / 2;
    g.beginPath();
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
    const gr = g.createLinearGradient(0, y, 0, y + h);
    if (apagada) { gr.addColorStop(0, '#6a6a72'); gr.addColorStop(1, '#2a2a30'); }
    else if (fill === 'verde') { gr.addColorStop(0, '#8dff9a'); gr.addColorStop(1, '#0f9a32'); }
    else if (fill === 'rojo') { gr.addColorStop(0, '#ff6d62'); gr.addColorStop(1, '#c4161c'); }
    else { gr.addColorStop(0, '#fff4b4'); gr.addColorStop(0.48, '#ffc21a'); gr.addColorStop(1, '#d49200'); }
    g.fillStyle = gr; g.fill();
    g.lineWidth = 3;
    g.strokeStyle = apagada ? '#444' : (fill === 'verde' ? '#075816' : (fill === 'rojo' ? '#6e0c10' : '#6a3a00'));
    g.stroke();
    const claro = fill === 'rojo' || fill === 'verde';
    g.fillStyle = apagada ? '#d0d4dc' : (claro ? '#ffffff' : '#1a0e00');
    let size = Math.round(h * (String(txt).length > 10 ? 0.30 : (String(txt).length > 8 ? 0.36 : 0.50)));
    g.font = '900 ' + size + 'px Arial Black, Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    while (size > 12 && g.measureText(txt).width > w - 14) {
      size -= 1;
      g.font = '900 ' + size + 'px Arial Black, Arial, sans-serif';
    }
    if (esDivision2(txt)) {
      const tinta = apagada ? '#d0d4dc' : (claro ? '#ffffff' : '#1a0e00');
      const borde = (claro && !apagada) ? (fill === 'rojo' ? '#5a080c' : '#064010') : null;
      pintaDivision2(g, x + w / 2, y + h / 2, Math.min(size, h * 0.62), tinta, borde);
      g.restore();
      return;
    }
    if (claro && !apagada) {
      g.lineWidth = 4;
      g.strokeStyle = fill === 'rojo' ? '#5a080c' : '#064010';
      g.lineJoin = 'round';
      g.strokeText(txt, x + w / 2, y + h / 2 + 1);
    }
    g.fillText(txt, x + w / 2, y + h / 2 + 1);
    g.restore();
  }

  function usadasCuenta() {
    const p = mec() && mec().programa();
    const c = {};
    if (!p) return c;
    (p.salidas || []).forEach((x) => { c[x.val] = (c[x.val] || 0) + 1; });
    return c;
  }

  function dibujaBote() {
    fondo(true);
    anillos(512, 430, !es2021());
    metal(eur(premioMax()).replace(' €', ' €'), 512, 198, es2021() ? 118 : 108);
    const p = mec() && mec().programa();
    const q = p ? p.quedan : (es2021() ? 8 : 10);
    g.fillStyle = '#101218';
    g.beginPath(); g.arc(512, 400, 54, 0, Math.PI * 2); g.fill();
    g.lineWidth = 6; g.strokeStyle = '#ff8a1a'; g.stroke();
    g.fillStyle = '#fff';
    g.font = '900 64px Arial Black, Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(String(q), 512, 404);
    g.font = '900 36px Arial Black, Arial, sans-serif';
    g.lineJoin = 'round';
    g.lineWidth = 12; g.strokeStyle = '#000';
    const lab = q === 1 ? 'OPONENTE' : 'OPONENTES';
    g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 8;
    g.strokeText(lab, 512, 490); g.shadowBlur = 0;
    g.fillStyle = '#fff'; g.fillText(lab, 512, 490);
  }

  function dibujaPiramide() {
    fondo(true);
    const usadas = usadasCuenta();
    const vistas = {};
    const filas = [
      [['50.000 €', '+50000']],
      [['25.000 €', '+25000'], ['25.000 €', '+25000']],
      [['15.000 €', '+15000'], ['15.000 €', '+15000'], ['15.000 €', '+15000']],
      [['5.000 €', '+5000'], ['5.000 €', '+5000'], ['5.000 €', '+5000'], ['5.000 €', '+5000']],
      [['1.000 €', '+1000'], ['1.000 €', '+1000'], ['1.000 €', '+1000'], ['1.000 €', '+1000'], ['1.000 €', '+1000']]
    ];
    const cuenta = {};
    filas.forEach((f, r) => {
      const w = 148, h = 40, gap = 8;
      const total = f.length * w + (f.length - 1) * gap;
      let x = (1024 - total) / 2;
      const y = 18 + r * 46;
      f.forEach(([txt, val]) => {
        vistas[val] = (vistas[val] || 0) + 1;
        const apagada = vistas[val] <= (usadas[val] || 0);
        pastilla(x, y, w, h, txt, 'oro', apagada);
        x += w + gap;
      });
    });
    const base = [
      ['COMODÍN EXTRA', 'vida', 'verde', 188],
      ['÷ 2', 'mitad', 'rojo', 92],
      ['LO PIERDES TODO', 'cero', 'rojo', 248],
      ['× 2', 'doble', 'verde', 92],
      ['1 €', '+1', 'oro', 92]
    ];
    const gapB = 10;
    const totalB = base.reduce((s, b) => s + b[3], 0) + gapB * (base.length - 1);
    let x = (1024 - totalB) / 2;
    const y = 256;
    base.forEach(([txt, val, fill, w]) => {
      const salio = (usadas[val] || 0) > 0;
      pastilla(x, y, w, 46, txt, fill, salio);
      x += w + gapB;
    });
    const p = mec() && mec().programa();
    g.fillStyle = '#101000';
    g.fillRect(312, 312, 400, 52);
    g.fillStyle = '#ffc21a';
    g.fillRect(318, 316, 388, 44);
    g.fillStyle = '#1a0e00';
    g.font = '900 32px Arial Black, Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(eur(p ? p.placar : 0), 512, 339);
  }
  dibujaPiramide._seen = {};

  let logoImg = null;
  let logoSrc = '';
  // v1.89: «¡Acierta o Abismo!» solo en la era 2025 (Adrián Vega / Showtime TV España).
  const esAdrian = () => { try { const v = localStorage.getItem('ac_host162'); return v === 'adrian' || v === 'adrianvega'; } catch (e) { return false; } };
  const temaEspecial = () => { try { const e = eng(); const t = e && e.theme; return !!(t && t.id && t.id !== 'normal'); } catch (x) { return false; } };
  const abismo = () => false; // v1.90
  function logoArchivo() {
    return abismo() ? 'logo_acierta_o_abismo.png' : 'logo.png';
  }
  function logoListo() {
    const src = logoArchivo();
    if (logoImg && logoSrc === src) return logoImg;
    logoSrc = src;
    logoImg = new Image();
    logoImg.src = src;
    logoImg.addEventListener('load', () => { texLateral = null; });
    return logoImg;
  }

  function fondoAzulLogo() {
    const grd = g.createLinearGradient(0, 0, 1024, 640);
    grd.addColorStop(0, '#1a62f0');
    grd.addColorStop(0.5, '#0c3ec8');
    grd.addColorStop(1, '#082888');
    g.fillStyle = grd;
    g.fillRect(0, 0, 1024, 640);
  }

  function logoAhora(escala) {
    const img = logoListo();
    g.save();
    g.translate(512, 320);
    g.scale(escala, escala);
    if (img && img.complete && img.naturalWidth) {
      const w = 520, h = 520 * (img.naturalHeight / img.naturalWidth);
      g.drawImage(img, -w / 2, -h / 2, w, h);
    } else {
      metal(abismo() ? '¡ACIERTA O ABISMO!' : '¡AHORA CAIGO!', 0, 0, abismo() ? 56 : 78);
    }
    g.restore();
  }

  function aroMini() {
    g.save();
    g.strokeStyle = '#ffd23a';
    g.lineWidth = 10;
    g.shadowColor = '#ffb020';
    g.shadowBlur = 16;
    g.beginPath();
    g.ellipse(512, 330, 46, 22, 0, 0, Math.PI * 2);
    g.stroke();
    g.restore();
  }

  function anillosPerspectiva(progreso, fase, colores) {
    const n = Math.max(1, Math.round(1 + progreso * 3));
    for (let i = 0; i < n; i++) {
      const k = (i + 1) / n;
      const rx = 40 + progreso * (90 + i * 78) + Math.sin(fase + i) * 4;
      const ry = 16 + progreso * (28 + i * 26);
      g.save();
      g.strokeStyle = colores[i % colores.length];
      g.lineWidth = 14 - i;
      g.shadowColor = colores[i % colores.length];
      g.shadowBlur = 14;
      g.beginPath();
      g.ellipse(512, 360, rx, ry, 0, 0, Math.PI * 2);
      g.stroke();
      g.restore();
    }
  }

  function tituloJuego(escala) {
    g.save();
    g.translate(512, 168);
    g.scale(escala, escala);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 92px "Arial Black", Arial, sans-serif';
    g.lineJoin = 'round';
    g.lineWidth = 16;
    g.strokeStyle = '#050505';
    g.strokeText('JUEGO FINAL', 0, 6);
    for (let d = 10; d > 0; d--) {
      g.fillStyle = '#1a1a1e';
      g.fillText('JUEGO FINAL', d * 0.35, 6 + d * 0.7);
    }
    const sg = g.createLinearGradient(0, -50, 0, 40);
    sg.addColorStop(0, '#ffffff');
    sg.addColorStop(0.45, '#d8dee8');
    sg.addColorStop(0.6, '#8e97a8');
    sg.addColorStop(1, '#f4f7fb');
    g.fillStyle = sg;
    g.fillText('JUEGO FINAL', 0, 0);
    g.restore();
  }

  function dibujaTransicion(ms, quedan) {
    const t = ms / 1000;
    if (t < 1.0) {
      fondoAzulLogo();
      logoAhora(1);
      return;
    }
    if (t < 1.25) {
      fondoAzulLogo();
      const u = (t - 1.0) / 0.25;
      logoAhora(1 - u * 0.86);
      return;
    }
    if (t < 1.5) {
      fondoAzulLogo();
      aroMini();
      return;
    }
    if (t < 2.0) {
      fondoAzulLogo();
      const u = Math.min(1, (t - 1.5) / 0.5);
      anillosPerspectiva(u, t * 6, ['#ffd23a', '#ff9a1a', '#ffe27a']);
      if (u < 0.25) aroMini();
      return;
    }
    if (t < 2.25) {
      g.fillStyle = '#ffffff';
      g.fillRect(0, 0, 1024, 640);
      return;
    }
    // 6.25 s+: fondo azul, anillos de color, título que entra gigante y se asienta
    fondo(false);
    const fase = t * 2.2;
    anillosPerspectiva(1, fase, ['#2a6dff', '#ffd23a', '#ff8a1a', '#3a7cff']);
    const entra = Math.min(1, Math.max(0, (t - 2.25) / 0.25));
    const escala = 2.35 - entra * 1.35;
    tituloJuego(escala);
    if (t >= 2.75) {
      g.save();
      g.beginPath();
      g.arc(512, 338, 58, 0, Math.PI * 2);
      g.fillStyle = '#0a0a0c';
      g.fill();
      g.lineWidth = 3;
      g.strokeStyle = '#e8eef6';
      g.stroke();
      g.restore();
    }
    if (t >= 3.0) {
      g.fillStyle = '#fff';
      g.font = '900 68px Arial Black, Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(String(quedan), 512, 342);
      const wipe = Math.min(1, (t - 3.0) / 0.25);
      g.save();
      g.beginPath();
      g.rect(250, 430, 524 * wipe, 80);
      g.clip();
      const labF = quedan === 1 ? 'OPONENTE' : 'OPONENTES';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 48px "Arial Black", Arial, sans-serif';
      g.lineJoin = 'round';
      g.lineWidth = 14;
      g.strokeStyle = '#000';
      g.shadowColor = 'rgba(0,0,0,.6)';
      g.shadowBlur = 10;
      g.strokeText(labF, 512, 468);
      g.shadowBlur = 0;
      g.fillStyle = '#fff';
      g.fillText(labF, 512, 468);
      g.restore();
    }
  }

  function dibujaRonda(quedan) {
    // composición final fija, con anillos en bucle suave
    dibujaTransicion(3250 + (performance.now() % 4000), quedan);
  }

  function dibujaEspecial(txt) {
    fondo(false);
    anillos(512, 340, true);
    metal(txt, 512, 300, txt.length > 10 ? 64 : 92);
  }

  function taparPanelesAzules(ocultar) {
    const e = eng();
    if (!e || !e.scene) return;
    e.scene.traverse((o) => {
      if (!o.isMesh || !o.material || !o.geometry || o.geometry.type !== 'PlaneGeometry') return;
      const matsL = Array.isArray(o.material) ? o.material : [o.material];
      const azul = matsL.some((m) => m && m.color && !m.map && m.color.getHex() === 0x2a6aff);
      if (!azul) return;
      if (ocultar) {
        if (o.userData.visAntes188 == null) o.userData.visAntes188 = o.visible;
        o.visible = false;
      } else if (o.userData.visAntes188 != null) {
        o.visible = o.userData.visAntes188;
        o.userData.visAntes188 = null;
      }
    });
  }

  function dibujaLogoCierre() {
    fondoAzulLogo();
    anillos(512, 340, true);
    logoAhora(1);
  }

  function dibujaLogoFinal() {
    const grd = g.createLinearGradient(0, 0, 0, 640);
    grd.addColorStop(0, '#b4141c');
    grd.addColorStop(0.55, '#7a0a12');
    grd.addColorStop(1, '#3a0408');
    g.fillStyle = grd;
    g.fillRect(0, 0, 1024, 640);
    anillos(512, 340, true);
    logoAhora(1);
  }

  function dibujaDuelo(aciertos, reloj) {
    fondo(false);
    anillos(512, 400, true);
    metal('DUELO FINAL', 512, 120, 70);
    g.fillStyle = '#0b0b0d';
    g.beginPath(); g.arc(360, 340, 78, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff';
    g.font = '900 64px Arial Black, Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(String(aciertos) + '/10', 360, 344);
    g.font = '800 26px Arial, sans-serif';
    g.fillStyle = '#ffe27a';
    g.fillText('PREGUNTAS', 360, 430);
    g.fillStyle = '#101218';
    g.fillRect(560, 270, 280, 140);
    g.strokeStyle = '#ffd23a'; g.lineWidth = 6; g.strokeRect(560, 270, 280, 140);
    g.fillStyle = '#fff';
    g.font = '900 72px Courier New, monospace';
    g.fillText(reloj || '2:00', 700, 345);
  }

  function pinta() {
    const plano = modo === 'bote' || modo === 'piramide' || modo === 'ronda' || modo === 'transicion';
    try {
      document.body.classList.toggle('plano-central188', plano);
    } catch (e) { }
    // Los planos azules de la coreografía quedan delante del videowall y tapan el logo.
    taparPanelesAzules(plano || rojoFinal || modo === 'logoCierre' || modo === 'duelo');
    if (rojoFinal) dibujaLogoFinal();
    else if (modo === 'logoCierre') dibujaLogoCierre();
    else if (modo === 'piramide') dibujaPiramide();
    else if (modo === 'ronda') dibujaRonda(pinta.quedan || 8);
    else if (modo === 'transicion') dibujaTransicion(pinta.transMs || 0, pinta.quedan || 8);
    else if (modo === 'especial') dibujaEspecial(pinta.especial || '');
    else if (modo === 'duelo') dibujaDuelo(pinta.aciertos || 0, pinta.reloj || '2:00');
    else dibujaBote();
    if (tex) tex.needsUpdate = true;
    vuelca();
  }
  pinta.quedan = 8; pinta.titulo = false; pinta.numero = false;

  // El plató reescribe el mapa del videowall en cada fotograma: fijamos el nuestro.
  // v1.89: en el menú y la portada se respeta el logo original del plató (¡AHORA CAIGO! plateado
  // sobre azul, como en la v1.87). El grafismo 1.88 solo manda durante la partida.
  const matsFijos = new Set();
  let enMenuAhora = true;
  function enMenuOPortada() {
    try {
      const menu = document.getElementById('menu');
      if (menu && !menu.classList.contains('hidden')) return true;
      const t = document.querySelector('.title');
      if (t && t.isConnected && getComputedStyle(t).display !== 'none') return true;
    } catch (e) { }
    return false;
  }
  function liberaMapas() {
    matsFijos.forEach((mat) => {
      try {
        if (!mat.userData || mat.userData.mapaOrig188 === undefined) return;
        const orig = mat.userData.mapaOrig188;
        delete mat.userData.mapaFijo188;
        delete mat.userData.mapaOrig188;
        delete mat.map;
        mat.map = orig;
        mat.needsUpdate = true;
      } catch (e) { }
    });
    matsFijos.clear();
    try {
      const e = eng();
      const root = e && e.studio && e.studio.root;
      if (root) ['logoLateral188L', 'logoLateral188R'].forEach((nm) => { const m = root.getObjectByName(nm); if (m) m.visible = false; });
    } catch (e) { }
  }

  function fijaMapa(mat, destino) {
    if (RESTAURA_PANTALLAS_190) return;
    if (!mat || !destino) return;
    if (enMenuAhora) return;
    mat.userData = mat.userData || {};
    if (mat.userData.mapaOrig188 === undefined) mat.userData.mapaOrig188 = mat.map;
    matsFijos.add(mat);
    if (mat.userData.mapaFijo188 === destino) {
      if (mat.map !== destino) {
        try { mat.map = destino; } catch (e) { }
      }
      mat.needsUpdate = true;
      return;
    }
    mat.userData.mapaFijo188 = destino;
    try {
      Object.defineProperty(mat, 'map', {
        configurable: true,
        enumerable: true,
        get() { return mat.userData.mapaFijo188; },
        set(v) {
          if (v === mat.userData.mapaFijo188) return;
          // Se ignora el logo que el plató intenta reponer.
        }
      });
    } catch (e) {
      mat.map = destino;
    }
    mat.needsUpdate = true;
  }

  function asegurarTex() {
    const a = api();
    const T = (a && a.T) || W.THREE;
    if (!T) return null;
    if (!tex) {
      tex = new T.CanvasTexture(canvas);
      tex.colorSpace = T.SRGBColorSpace || tex.colorSpace;
      tex.needsUpdate = true;
    }
    return tex;
  }

  let texLateral = null;
  let logoAhoraFijo = null;
  function logoAhoraImg() {
    if (!logoAhoraFijo) {
      logoAhoraFijo = new Image();
      logoAhoraFijo.src = 'logo.png';
      logoAhoraFijo.addEventListener('load', () => { texLateral = null; });
    }
    return logoAhoraFijo;
  }

  function canvasLogoLateral() {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 640;
    const x = c.getContext('2d');
    const bg = x.createRadialGradient(512, 300, 40, 512, 320, 520);
    if (rojoFinal) {
      bg.addColorStop(0, '#c41822');
      bg.addColorStop(0.45, '#7a0c14');
      bg.addColorStop(1, '#2a0408');
    } else {
      bg.addColorStop(0, '#3d86ff');
      bg.addColorStop(0.45, '#1450d8');
      bg.addColorStop(1, '#071a6e');
    }
    x.fillStyle = bg;
    x.fillRect(0, 0, 1024, 640);
    const img = logoAhoraImg();
    if (img && img.complete && img.naturalWidth) {
      const w = 760;
      const h = w * (img.naturalHeight / img.naturalWidth);
      x.drawImage(img, (1024 - w) / 2, (640 - h) / 2 - 8, w, h);
      return c;
    }
    // respaldo mientras carga el logo oficial
    x.beginPath(); x.arc(512, 250, 118, 0, Math.PI * 2);
    x.fillStyle = '#0a1020'; x.fill();
    x.lineWidth = 10; x.strokeStyle = '#f0c43a'; x.stroke();
    x.fillStyle = '#fff';
    x.font = '900 72px "Arial Black", Arial, sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText('¡AHORA CAIGO!', 512, 470);
    img.addEventListener('load', () => {
      texLateral = null;
      asegurarLateral();
      const e = eng();
      if (e) ponerLaterales(e);
      if (texLateral) {
        const root = e && e.studio && e.studio.root;
        if (root) {
          ['logoLateral188L', 'logoLateral188R'].forEach((nm) => {
            const m = root.getObjectByName(nm);
            if (m && m.material) fijaMapa(m.material, texLateral);
          });
        }
      }
    }, { once: true });
    return c;
  }

  function asegurarLateral() {
    const a = api();
    const T = (a && a.T) || W.THREE;
    if (!T) return null;
    if (!texLateral) {
      texLateral = new T.CanvasTexture(canvasLogoLateral());
      texLateral.colorSpace = T.SRGBColorSpace || texLateral.colorSpace;
      texLateral.needsUpdate = true;
    }
    return texLateral;
  }

  function mallasPantalla(studio) {
    const lista = [];
    const matsSet = new Set(studio.screenMats || []);
    if (!studio.root) return lista;
    studio.root.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      if (ms.some((m) => matsSet.has(m))) lista.push(o);
    });
    return lista;
  }

  function engancha() {
    const e = eng();
    if (!e || !e.studio) return false;
    enganchaOroFinal();
    const t = asegurarTex();
    const lat = asegurarLateral();
    if (!t || !lat) return false;
    const foco = e.studio.screenFocus;
    const mallas = mallasPantalla(e.studio);
    if (!mallas.length) {
      // respaldo: solo el primer material es el videowall central
      const lista = e.studio.screenMats || [];
      if (!lista.length) return false;
      if (lista[0]) fijaMapa(lista[0], t);
      for (let i = 1; i < lista.length; i++) {
        if (lista[i]) fijaMapa(lista[i], lat);
      }
      hooked = true;
      return true;
    }
    let central = mallas[0], mejor = Infinity;
    mallas.forEach((m) => {
      const p = m.getWorldPosition(new (api().T.Vector3)());
      const d = foco ? p.distanceTo(foco) : Math.abs(p.x);
      if (d < mejor) { mejor = d; central = m; }
    });
    mallas.forEach((m) => {
      const destino = m === central ? t : lat;
      const ms = Array.isArray(m.material) ? m.material : [m.material];
      ms.forEach((mat) => { if (mat) fijaMapa(mat, destino); });
    });
    mats = [central];
    ponerLaterales(e);
    hooked = true;
    return true;
  }

  function ponerLaterales(e) {
    const a = api();
    const T = a && a.T;
    const lat = asegurarLateral();
    if (!T || !lat || !e.studio || !e.studio.root) return;
    const root = e.studio.root;
    // El rótulo antiguo encima del videowall no debe tapar la animación central.
    root.traverse((o) => {
      if (!o.isMesh || !o.material || o.userData.logoLateral188) return;
      const map = o.material.map;
      const img = map && map.image;
      if (img && img.width === 256 && img.height === 384 && o.position && Math.abs(o.position.x) < 0.2) o.visible = false;
    });
    if (root.getObjectByName('logoLateral188L')) return;
    [-1, 1].forEach((sx) => {
      const mat = new T.MeshBasicMaterial({ map: lat });
      mat.userData = mat.userData || {};
      const m = new T.Mesh(new T.PlaneGeometry(4.6, 2.7), mat);
      m.name = sx < 0 ? 'logoLateral188L' : 'logoLateral188R';
      m.userData.logoLateral188 = true;
      // v1.90: recolocadas arriba, por encima de las pantallas y de la pirámide de premios, sin tapar nada.
      m.position.set(sx * 7.15, 7.55, -9.25);
      m.scale.set(0.62, 0.62, 0.62);
      m.lookAt(sx * 2.2, 3.4, 2.5);
      root.add(m);
    });
  }

  function guardaColor(mat) {
    if (!mat || origColor.has(mat)) return;
    origColor.set(mat, {
      color: mat.color ? mat.color.getHex() : null,
      emissive: mat.emissive ? mat.emissive.getHex() : null
    });
  }

  function tinte(mat, fase) {
    if (!mat || !mat.color) return;
    guardaColor(mat);
    const o = origColor.get(mat);
    if (!fase || fase === 'azul') {
      if (o.color != null) mat.color.setHex(o.color);
      if (mat.emissive && o.emissive != null) mat.emissive.setHex(o.emissive);
      return;
    }
    const c = o.color || 0;
    const r = (c >> 16) & 255, gv = (c >> 8) & 255, b = c & 255;
    const azul = b > r + 12 || (b > 70 && r < 160);
    if (fase === 'lila') {
      if (azul || b > 60) {
        mat.color.setRGB(0.62, 0.42, 0.86);
        if (mat.emissive) mat.emissive.setRGB(0.28, 0.12, 0.42);
      }
      return;
    }
    if (fase === 'magenta') {
      if (azul || r > 60) {
        mat.color.setRGB(0.86, 0.22, 0.48);
        if (mat.emissive) mat.emissive.setRGB(0.42, 0.06, 0.18);
      }
      return;
    }
    // rojo / naranja / amarillo en arcos y chevrones
    if (azul || b > r) {
      mat.color.setRGB(0.92, 0.28, 0.06);
      if (mat.emissive) mat.emissive.setRGB(0.55, 0.16, 0.02);
    } else if (r > 80 && gv > 40) {
      mat.color.setRGB(Math.min(1, r / 255 + 0.12), Math.min(1, (gv + 30) / 255), b / 255 * 0.45);
    }
  }

  function luces(calido) {
    if (calido && modo === 'duelo') lucesDueloFinal(true);
    else lucesFase(calido ? 'rojo' : 'azul');
  }

  let rojoFinal = false;
  const luzGuardada = [];
  const escenaGuardada = { bg: null, fog: null, fogDensity: null };

  function guardaLuz(o) {
    if (!o || luzGuardada.some((x) => x.o === o)) return;
    luzGuardada.push({
      o,
      color: o.color ? o.color.getHex() : null,
      intensity: o.intensity,
      ground: o.groundColor ? o.groundColor.getHex() : null
    });
  }

  function esChevron(mat) {
    if (!mat || !mat.color) return false;
    const c = mat.color.getHex();
    const r = (c >> 16) & 255, gv = (c >> 8) & 255, b = c & 255;
    return r > 150 && gv > 40 && gv < 210 && b < 90;
  }

  function tinteRojoFinal(mesh) {
    const matsL = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    const p = mesh.getWorldPosition(new ((api() && api().T && api().T.Vector3) || function () { this.set = function () {}; })());
    const y = p.y || 0;
    const rad = Math.hypot(p.x || 0, p.z || 0);
    const tipo = mesh.geometry && mesh.geometry.type || '';
    matsL.forEach((mat) => {
      if (!mat || !mat.color) return;
      if (esChevron(mat)) return;
      guardaColor(mat);
      const img = mat.map && mat.map.image;
      const pantalla = !!(mesh.userData && mesh.userData.logoLateral188) || (img && img.width === 1024 && img.height === 640);
      if (pantalla) {
        mat.color.setRGB(1, 0.38, 0.34);
        if (mat.emissive) mat.emissive.setRGB(0.42, 0.03, 0.03);
        return;
      }
      if (img && y < 2.3 && (img.height === 64 || img.height === 256) && img.width >= 512) {
        // Valla de flechas: se conserva el dibujo rojo y ámbar.
        mat.color.setRGB(1, 0.78, 0.62);
        return;
      }
      if (y > 6.4 && /Torus|Ring/.test(tipo)) {
        mat.color.setRGB(1, 0.14, 0.08);
        if (mat.emissive) mat.emissive.setRGB(1, 0.18, 0.08);
        if (mat.emissiveIntensity != null) mat.emissiveIntensity = 1.6;
        return;
      }
      if (y > 5.6) {
        mat.color.setRGB(0.18, 0.12, 0.12);
        if (mat.emissive) mat.emissive.setRGB(0.1, 0.02, 0.02);
        return;
      }
      if (y < 0.2 && (tipo === 'PlaneGeometry' || tipo === 'RingGeometry')) {
        mat.color.setRGB(0.78, 0.1, 0.08);
        if (mat.emissive) mat.emissive.setRGB(0.5, 0.04, 0.03);
        return;
      }
      if (rad < 1.2 && y > 0.8 && y < 1.4 && /Torus|Ring/.test(tipo) && !mat.map) {
        mat.color.setRGB(0.86, 0.94, 1);
        if (mat.emissive) mat.emissive.setRGB(0.62, 0.78, 0.95);
        return;
      }
      if (rad > 7.2) {
        mat.color.setRGB(0.42, 0.05, 0.06);
        if (mat.emissive) mat.emissive.setRGB(0.28, 0.02, 0.03);
        return;
      }
      const c = mat.color.getHex();
      const r = (c >> 16) & 255, b = c & 255;
      if (b > r + 8) {
        mat.color.setRGB(0.55, 0.08, 0.08);
        if (mat.emissive) mat.emissive.setRGB(0.22, 0.02, 0.02);
      }
    });
  }

  function lucesDueloFinal(on) {
    const e = eng();
    if (!e) return;
    if (!on) {
      if (!rojoFinal) return;
      rojoFinal = false;
      lucesFase('azul');
      luzGuardada.forEach((g) => {
        try {
          if (g.color != null && g.o.color) g.o.color.setHex(g.color);
          if (g.ground != null && g.o.groundColor) g.o.groundColor.setHex(g.ground);
          if (g.intensity != null) g.o.intensity = g.intensity;
        } catch (x) { }
      });
      luzGuardada.length = 0;
      try {
        if (escenaGuardada.bg != null && e.scene && e.scene.background) e.scene.background.setHex(escenaGuardada.bg);
        if (e.scene && e.scene.fog && escenaGuardada.fog != null) {
          e.scene.fog.color.setHex(escenaGuardada.fog);
          if (escenaGuardada.fogDensity != null) e.scene.fog.density = escenaGuardada.fogDensity;
        }
      } catch (x) { }
      texLateral = null;
      return;
    }
    if (e.gold && typeof e.setGoldSet === 'function') {
      try { e.__sinOro188 = true; e.setGoldSet(false); } catch (x) { }
      e.__sinOro188 = false;
    }
    const repetir = rojoFinal;
    rojoFinal = true;
    lucesCalidas = true;
    if (e.studio && e.studio.root) {
      e.studio.root.traverse((o) => {
        if (o.isMesh && o.material) tinteRojoFinal(o);
      });
    }
    const publico = e.audience && (e.audience.root || e.audience);
    if (!repetir && publico && publico.traverse) {
      publico.traverse((o) => {
        if (!o.isMesh || !o.material || !o.material.color) return;
        const matsL = Array.isArray(o.material) ? o.material : [o.material];
        matsL.forEach((mat) => {
          if (!mat || !mat.color) return;
          guardaColor(mat);
          mat.color.multiplyScalar(0.62);
          if (mat.emissive) mat.emissive.setRGB(0.12, 0.16, 0.22);
        });
      });
    }
    if (e.scene) {
      e.scene.traverse((o) => {
        if (!o.isLight) return;
        guardaLuz(o);
        if (o.isAmbientLight || o.isHemisphereLight) {
          o.intensity = Math.min(o.intensity || 0.4, 0.28);
          if (o.color) o.color.setRGB(0.55, 0.62, 0.78);
          if (o.groundColor) o.groundColor.setRGB(0.18, 0.04, 0.04);
        } else {
          if (o.color) o.color.setRGB(1, 0.16, 0.1);
          o.intensity = Math.min(Math.max(o.intensity || 1, 0.6), 1.6);
        }
      });
      try {
        if (e.scene.background && e.scene.background.getHex) {
          if (escenaGuardada.bg == null) escenaGuardada.bg = e.scene.background.getHex();
          e.scene.background.setHex(0x1a0406);
        }
        if (e.scene.fog) {
          if (escenaGuardada.fog == null) escenaGuardada.fog = e.scene.fog.color.getHex();
          if (escenaGuardada.fogDensity == null) escenaGuardada.fogDensity = e.scene.fog.density;
          e.scene.fog.color.setHex(0x2a0608);
        }
      } catch (x) { }
    }
    try {
      if (e.lights && e.lights.groups) {
        Object.keys(e.lights.groups).forEach((k) => {
          const g = e.lights.groups[k];
          [g.A, g.B].forEach((cue) => {
            if (!cue) return;
            cue.colors = [0xff2418, 0xff6a3a];
            cue.rainbow = false;
            cue.bright = k === 'leds' ? 0.55 : 0.85;
          });
        });
      }
    } catch (x) { }
    texLateral = null;
    asegurarLateral();
  }

  function enganchaOroFinal() {
    const e = eng();
    if (!e || e.__oro188 || typeof e.setGoldSet !== 'function') return;
    const orig = e.setGoldSet.bind(e);
    e.setGoldSet = function (on) {
      if (on && !e.__sinOro188) {
        orig(false);
        modo = 'duelo';
        lucesDueloFinal(true);
        return;
      }
      if (!on && (huboDueloFinal || modo === 'duelo' || rojoFinal)) cerrarDueloFinal();
      else if (!on) lucesDueloFinal(false);
      return orig(false);
    };
    e.__oro188 = true;
  }

  function lucesFase(fase) {
    const e = eng();
    if (!e || !e.studio || !e.studio.root) return;
    lucesCalidas = fase === 'rojo' || fase === 'magenta';
    e.studio.root.traverse((o) => {
      if (!o.isMesh || !o.material || (o.userData && o.userData.logoLateral188)) return;
      const matsL = Array.isArray(o.material) ? o.material : [o.material];
      matsL.forEach((m) => tinte(m, fase));
    });
    try { if (e.lights && e.lights.event) e.lights.event(fase === 'azul' ? 'intro' : 'final'); } catch (x) { }
  }

  function V3(x, y, z) {
    const a = api();
    const C = a && a.T && a.T.Vector3;
    return C ? new C(x, y, z) : { x, y, z, clone() { return this; } };
  }

  function camaraPantalla() {
    const e = eng();
    if (!e || !e.studio || !e.cut) return;
    const u = e.studio.screenFocus;
    if (!u) return;
    try { e.cut(V3(0, u.y - 0.25, u.z + 7.4), V3(0, u.y, u.z)); } catch (x) { }
  }

  function camaraTrampilla() {
    const e = eng();
    if (!e || !e.cut) return;
    try { e.cut(V3(0.2, 2.4, 6.2), V3(0, 0.7, 0.2)); } catch (x) { }
  }

  function hudMarcador(quedan) {
    let el = document.getElementById('marcador188');
    if (!el) {
      el = document.createElement('div');
      el.id = 'marcador188';
      el.style.cssText = 'position:absolute;left:50%;top:8px;transform:translateX(-50%);z-index:12;pointer-events:none;background:#050f32d9;border:2px solid #ffd23a;border-radius:18px;padding:4px 16px;font:900 16px Arial,sans-serif;color:#fff;display:none';
      document.getElementById('hud').appendChild(el);
    }
    const menu = document.getElementById('menu');
    const jugando = menu && menu.classList.contains('hidden');
    el.style.display = jugando ? 'block' : 'none';
    const p = mec() && mec().programa();
    const dfOn = !!(typeof dueloFinalOn !== 'undefined' && dueloFinalOn) || modo === 'duelo';
    if (es2021()) {
      el.textContent = (quedan === 0 || dfOn)
        ? 'Duelo Final' + (p ? ' · ' + eur(p.placar || 0) : '')
        : (quedan == null ? '' : (quedan === 1 ? 'Falta 1 oponente · ' : 'Faltan ' + quedan + ' oponentes · ')) + eur(p ? p.placar || 0 : 0);
    } else {
      el.textContent = 'Bote · ' + (quedan == null ? '' : (quedan + (quedan === 1 ? ' oponente' : ' oponentes'))) + (p ? ' · ' + eur(p.placar || 0) : '');
    }
  }

  let alegre = null, grave = null;
  function ctxAudio() {
    try {
      const a = api();
      const k = (a && a.K) || W.__sintK;
      if (k && k.ctx) return k.ctx;
    } catch (e) { }
    return null;
  }
  function pararNodo(n) {
    if (!n) return;
    try { n.gain.gain.setTargetAtTime(0.0001, n.ctx.currentTime, 0.03); } catch (e) { }
    try { n.nodes.forEach((x) => { try { x.stop(); } catch (y) { } }); } catch (e) { }
  }
  function sintoníaAlegre() {
    pararNodo(alegre); alegre = null;
    try { W.__sintonias && W.__sintonias.sonar && W.__sintonias.sonar('eleccion'); } catch (e) { }
    const ctx = ctxAudio();
    if (!ctx) return;
    const gain = ctx.createGain();
    gain.gain.value = 0.045;
    gain.connect(ctx.destination);
    const nodes = [];
    const t0 = ctx.currentTime;
    for (let i = 0; i < 8; i++) {
      const o = ctx.createOscillator();
      o.type = 'square';
      o.frequency.value = i % 2 ? 392 : 523;
      const gg = ctx.createGain();
      gg.gain.setValueAtTime(0.0001, t0 + i * 0.18);
      gg.gain.exponentialRampToValueAtTime(0.05, t0 + i * 0.18 + 0.02);
      gg.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.18 + 0.12);
      o.connect(gg); gg.connect(gain);
      o.start(t0 + i * 0.18); o.stop(t0 + i * 0.18 + 0.14);
      nodes.push(o);
      // palma
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.05), ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let k = 0; k < d.length; k++) d[k] = (Math.random() * 2 - 1) * (1 - k / d.length);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const cg = ctx.createGain(); cg.gain.value = 0.08;
      src.connect(cg); cg.connect(gain);
      src.start(t0 + i * 0.18);
      nodes.push(src);
    }
    alegre = { ctx, gain, nodes };
  }
  function whoosh() {
    const ctx = ctxAudio();
    if (!ctx) return;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.28), ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass'; f.frequency.value = 900;
    const gg = ctx.createGain(); gg.gain.value = 0.18;
    src.connect(f); f.connect(gg); gg.connect(ctx.destination);
    src.start();
    const o = ctx.createOscillator();
    o.type = 'sine'; o.frequency.setValueAtTime(180, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 0.16);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.12, ctx.currentTime);
    og.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
    o.connect(og); og.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.2);
  }
  function acordeGrave() {
    try { W.__sintonias && W.__sintonias.parar && W.__sintonias.parar(0.02); } catch (e) { }
    pararNodo(alegre); alegre = null;
    pararNodo(grave); grave = null;
    const ctx = ctxAudio();
    if (!ctx) return;
    const gain = ctx.createGain();
    gain.gain.value = 0.0001;
    gain.gain.exponentialRampToValueAtTime(0.07, ctx.currentTime + 0.08);
    gain.connect(ctx.destination);
    const nodes = [];
    [55, 82.4, 110, 130.8].forEach((f) => {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = f;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 420;
      o.connect(lp); lp.connect(gain);
      o.start();
      nodes.push(o);
    });
    grave = { ctx, gain, nodes };
  }

  function camaraSuaveTrampilla() {
    const e = eng();
    if (!e) return;
    try {
      if (e.glide) e.glide(V3(0.15, 2.15, 6.6), V3(0, 0.55, 0.15), 1.15);
      else camaraTrampilla();
    } catch (x) { camaraTrampilla(); }
  }

  async function ronda(quedan) {
    const q = Math.max(0, +quedan || 0);
    if (mec()) { const p = mec().programa(); p.quedan = q; }
    hudMarcador(q);
    engancha();
    lucesFase('azul');
    camaraPantalla();
    modo = 'transicion';
    pinta.quedan = q;
    pinta.transMs = 0;
    sintoníaAlegre();
    const t0 = performance.now();
    let whooshHecho = false, graveHecho = false, fase = 'azul';
    await new Promise((resolve) => {
      const paso = () => {
        const ms = performance.now() - t0;
        pinta.transMs = ms;
        const t = ms / 1000;
        if (t >= 1.0 && !whooshHecho) { whooshHecho = true; whoosh(); }
        if (t >= 2.0 && t < 2.25 && fase !== 'lila') { fase = 'lila'; lucesFase('lila'); }
        if (t >= 2.25 && t < 2.5 && fase !== 'magenta') { fase = 'magenta'; lucesFase('magenta'); }
        if (t >= 2.5 && fase !== 'rojo') { fase = 'rojo'; lucesFase('rojo'); }
        if (t >= 2.5 && !graveHecho) { graveHecho = true; acordeGrave(); }
        pinta();
        if (ms < 3600) requestAnimationFrame(paso);
        else resolve();
      };
      requestAnimationFrame(paso);
    });
    modo = 'ronda';
    pinta();
    camaraSuaveTrampilla();
    await espera(900);
  }

  function espera(ms) { return new Promise((r) => setTimeout(r, ms)); }

  function especial(val) {
    const map = {
      vida: 'COMODÍN EXTRA', mitad: '÷ 2', cero: 'LO PIERDES TODO', doble: '× 2', '+1': '1 €',
      x5: '× 5', oro: 'HUELLA DE ORO', vida2: 'DOBLE COMODÍN', final15: '+15 s'
    };
    if (!map[val]) return;
    modo = 'especial';
    pinta.especial = map[val];
    luces(true);
    pinta();
    setTimeout(() => { modo = es2021() ? 'piramide' : 'bote'; luces(false); pinta(); }, 2200);
  }

  // v1.89: copia de los lienzos originales del plató (logo ¡AHORA CAIGO!) para devolverlos en el menú.
  const lienzosOrig = new Map();
  function lienzosPlato() {
    const e = eng();
    const out = [];
    if (!e || !e.studio) return out;
    (e.studio.screenMats || []).forEach((m) => {
      const img = m && (m.userData && m.userData.mapaOrig188 !== undefined ? m.userData.mapaOrig188 : m.map) && ((m.userData && m.userData.mapaOrig188 !== undefined ? m.userData.mapaOrig188 : m.map).image);
      if (img && typeof img.getContext === 'function' && !out.includes(img)) out.push(img);
    });
    return out;
  }
  function guardaLienzos() {
    lienzosPlato().forEach((img) => {
      if (lienzosOrig.has(img)) return;
      try { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; c.getContext('2d').drawImage(img, 0, 0); lienzosOrig.set(img, c); } catch (e) { }
    });
  }
  function restauraLienzos() {
    lienzosPlato().forEach((img) => {
      const c = lienzosOrig.get(img);
      if (!c) return;
      try { const g2 = img.getContext('2d'); g2.setTransform(1, 0, 0, 1, 0, 0); g2.globalAlpha = 1; g2.globalCompositeOperation = 'copy'; g2.drawImage(c, 0, 0, img.width, img.height); g2.globalCompositeOperation = 'source-over'; } catch (e) { }
    });
    try { const e = eng(); (e.studio.screenMats || []).forEach((m) => { if (m && m.map) m.map.needsUpdate = true; }); } catch (e) { }
  }
  let lienzosPisados = false;

  // El plató conserva su propio lienzo: copiamos el grafismo encima en cada frame.
  function vuelca() {
    if (RESTAURA_PANTALLAS_190) return;
    const e = eng();
    if (!e || !e.studio) return;
    if (enMenuAhora) return;
    const lista = e.studio.screenMats || [];
    const mat = lista[0];
    const img = mat && mat.map && mat.map.image;
    if (!img || typeof img.getContext !== 'function') return;
    guardaLienzos();
    lienzosPisados = true;
    try {
      const g2 = img.getContext('2d');
      if (!g2) return;
      if (img.width !== canvas.width || img.height !== canvas.height) {
        g2.drawImage(canvas, 0, 0, img.width, img.height);
      } else {
        g2.drawImage(canvas, 0, 0);
      }
      mat.map.needsUpdate = true;
    } catch (err) { }
  }

  function sync() {
    engancha();
    if (performance.now() < demoHold) { pinta(); return; }
    if (modo === 'ronda' || modo === 'especial' || modo === 'duelo' || modo === 'logoCierre') return;
    modo = es2021() && (mec() && mec().programa() && mec().programa().salidas.length) ? 'piramide' : 'bote';
    if (es2021() && modo === 'bote' && mec() && mec().programa() && mec().programa().fase !== 'inicio') modo = 'piramide';
    pinta();
    const p = mec() && mec().programa();
    hudMarcador(p ? p.quedan : null);
  }

  let huboDueloFinal = false;

  function duelo(aciertos, reloj) {
    huboDueloFinal = true;
    modo = 'duelo';
    pinta.aciertos = aciertos || 0;
    pinta.reloj = reloj || '2:00';
    lucesDueloFinal(true);
    pinta();
  }

  function cerrarDueloFinal() {
    if (!huboDueloFinal && modo !== 'duelo' && !rojoFinal) return;
    huboDueloFinal = true;
    lucesDueloFinal(false);
    modo = 'logoCierre';
    texLateral = null;
    pinta();
  }

  // El plató vuelve a pintar el logo en el videowall; hay que reenganchar cada frame.
  function reenganche() {
    try {
      const menuAhora = enMenuOPortada();
      if (!menuAhora) guardaLienzos();
      else guardaLienzos();
      if (menuAhora) {
        if (!enMenuAhora || matsFijos.size) { enMenuAhora = true; liberaMapas(); }
        if (lienzosPisados) { restauraLienzos(); lienzosPisados = false; }
        enMenuAhora = true;
        try {
          const e = eng();
          const root = e && e.studio && e.studio.root;
          if (root) ['logoLateral188L', 'logoLateral188R'].forEach((nm) => { const m = root.getObjectByName(nm); if (m && m.visible) m.visible = false; });
        } catch (e) { }
        requestAnimationFrame(reenganche);
        return;
      }
      guardaLienzos();
      if (enMenuAhora) {
        enMenuAhora = false;
        try {
          const e = eng();
          const root = e && e.studio && e.studio.root;
          if (root) ['logoLateral188L', 'logoLateral188R'].forEach((nm) => { const m = root.getObjectByName(nm); if (m) m.visible = true; });
        } catch (e) { }
        hooked = false;
      }
      engancha();
      vuelca();
      if (rojoFinal || modo === 'logoCierre' || modo === 'duelo' || modo === 'bote' || modo === 'piramide' || modo === 'ronda' || modo === 'transicion') {
        taparPanelesAzules(true);
      }
    } catch (e) { }
    requestAnimationFrame(reenganche);
  }
  requestAnimationFrame(reenganche);

  // Observa el Duelo Final por el marcador del juego.
  setInterval(() => {
    try {
      engancha();
      if (performance.now() < demoHold) { pinta(); return; }
      const clock = document.querySelector('#panel .ptime, .ptime');
      const fin = document.body.innerText || '';
      const relojOn = !!(clock && clock.offsetParent);
      const cierre = document.body.classList.contains('outro') || document.body.classList.contains('creditos188-on');
      if (huboDueloFinal && (cierre || modo === 'logoCierre' || (modo === 'duelo' && !relojOn))) {
        if (modo !== 'logoCierre' || rojoFinal) cerrarDueloFinal();
        else pinta();
      } else if (!cierre && (/Duelo Final|Dos minutos, diez preguntas/i.test((document.getElementById('bubble') || {}).innerText || '') || relojOn)) {
        const t = clock ? clock.textContent.trim() : '2:00';
        const m = /(\d+)\s*\/\s*10/.exec(fin);
        duelo(m ? +m[1] : (pinta.aciertos || 0), /^\d/.test(t) ? t : '2:00');
        if (rojoFinal) lucesDueloFinal(true);
      } else if (modo === 'ronda') {
        pinta();
      } else if (modo !== 'especial' && modo !== 'transicion') {
        sync();
      }
      // tope 300.000
      const a = api();
    } catch (e) { }
  }, 350);

  W.__pantalla188 = {
    version: '1.88',
    ronda, sync, especial, duelo, luces, pinta,
    modo: () => modo,
    canvas,
    cerrarDueloFinal,
    demo: async (k) => {
      demoHold = performance.now() + 15000;
      engancha();
      if (k === 'finDuelo') { duelo(7, '0:12'); cerrarDueloFinal(); return; }
      if (k === 'ronda') await ronda(es2021() ? 8 : 9);
      else if (k === 'piramide') { modo = 'piramide'; pinta(); camaraPantalla(); }
      else if (k === 'duelo' || k === 'dueloAmbiente') {
        duelo(3, '1:42');
        const e = eng();
        if (k === 'dueloAmbiente' && e && e.cut) {
          try { e.cut(V3(0.1, 4.6, 13.2), V3(0, 2.4, -1.6)); } catch (x) { camaraTrampilla(); }
        } else camaraPantalla();
      }
      else if (k === 'especial') { especial('cero'); camaraPantalla(); }
      else { modo = 'bote'; luces(false); pinta(); camaraPantalla(); }
    }
  };

  pinta();
})();
