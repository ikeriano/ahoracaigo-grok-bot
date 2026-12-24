/* v1.88 · Reloj HD de ¡Ahora Caigo!
   Apertura: dos líneas finas y un círculo negro con borde dorado y dos huellas
   amarillas; el círculo se parte y las mitades se deslizan (~0,4 s).
   Normal: semicírculos más altos que la barra ámbar, dígitos SS:CC stencil negros.
   Últimos 5 s: parpadeo rítmico con flash rojo (semicírculos y halo de la barra).
   En 00:00 queda rojo un instante y desaparece. El audio sigue en ultimos_10s. */
(function () {
  const W = window;
  const OPEN_MS = 400;
  const HOLD_CERO_MS = 420;

  let root = null, canvas = null, ctx = null;
  let visible = false, opening = false, openT0 = 0;
  let lastTxt = '', lastSec = 99, ceroT = 0, hideT = 0;
  let demo = null;
  let lado = 'centro';
  let flashForzado = false;
  let raf = 0;
  let paso = null;
  let cierre = 1;
  let demoFijoLado = false;

  function css() {
    if (document.getElementById('reloj188css')) return;
    const s = document.createElement('style');
    s.id = 'reloj188css';
    s.textContent = `
#reloj188{position:fixed;z-index:16;pointer-events:none;width:min(42vw,340px);height:auto;
  filter:drop-shadow(0 6px 10px rgba(0,0,0,.45));opacity:0;transition:opacity .12s}
#reloj188.on{opacity:1}
#reloj188.lado-izq{left:max(10px,env(safe-area-inset-left));bottom:max(168px,30%);transform:none}
#reloj188.lado-der{right:max(10px,env(safe-area-inset-right));left:auto;bottom:max(168px,30%)}
#reloj188.lado-centro{left:50%;bottom:max(168px,30%);transform:translateX(-50%)}
body.duelo188on #reloj188{width:min(28vw,250px)}
body.duelo188on #reloj188.lado-izq{left:max(14px,1.6vw);bottom:max(128px,22%);right:auto}
body.duelo188on #reloj188.lado-der{right:max(14px,1.6vw);left:auto;bottom:max(128px,22%)}
#reloj188 canvas{display:block;width:100%;height:auto}
#duelBar .dc span{opacity:0}
#panelBox .spr.reloj188hide{opacity:0!important}
.ptime{opacity:0!important}
`;
    document.head.appendChild(s);
  }

  function asegurar() {
    css();
    if (root) return;
    root = document.createElement('div');
    root.id = 'reloj188';
    canvas = document.createElement('canvas');
    canvas.width = 680;
    canvas.height = 168;
    ctx = canvas.getContext('2d');
    root.appendChild(canvas);
    (document.getElementById('hud') || document.body).appendChild(root);
  }

  function huella(g, x, y, s, fill) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.fillStyle = fill || '#ffe14a';
    g.beginPath();
    g.ellipse(0, 10, 7.2, 11.5, 0, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.ellipse(-5.4, -8.2, 2.3, 3.1, -0.35, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.ellipse(-1.7, -10.4, 2.3, 3.2, -0.12, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.ellipse(2.3, -10.2, 2.3, 3.2, 0.12, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.ellipse(5.8, -7.6, 2.2, 3.0, 0.38, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function oroBorde(g, pathFn, grosor) {
    g.save();
    g.lineJoin = 'round';
    g.lineCap = 'round';
    const grd = g.createLinearGradient(0, 0, 0, 168);
    grd.addColorStop(0, '#fff3b0');
    grd.addColorStop(0.28, '#f0c43a');
    grd.addColorStop(0.55, '#b8860b');
    grd.addColorStop(0.78, '#ffe27a');
    grd.addColorStop(1, '#8a5a08');
    g.strokeStyle = grd;
    g.lineWidth = grosor;
    pathFn();
    g.stroke();
    g.strokeStyle = 'rgba(255,255,220,.55)';
    g.lineWidth = Math.max(1.2, grosor * 0.28);
    pathFn();
    g.stroke();
    g.restore();
  }

  function semi(g, cx, cy, r, ladoSemi, flash) {
    const a0 = ladoSemi === 'izq' ? Math.PI / 2 : -Math.PI / 2;
    const a1 = ladoSemi === 'izq' ? Math.PI * 1.5 : Math.PI / 2;
    g.save();
    g.beginPath();
    g.arc(cx, cy, r, a0, a1, false);
    g.closePath();
    const fill = g.createRadialGradient(cx - r * 0.25, cy - r * 0.35, r * 0.1, cx, cy, r);
    if (flash) {
      fill.addColorStop(0, '#ff5a4a');
      fill.addColorStop(0.45, '#e01218');
      fill.addColorStop(1, '#8a060c');
    } else {
      fill.addColorStop(0, '#3a3a42');
      fill.addColorStop(0.4, '#121216');
      fill.addColorStop(1, '#050507');
    }
    g.fillStyle = fill;
    g.fill();
    oroBorde(g, () => {
      g.beginPath();
      g.arc(cx, cy, r, a0, a1, false);
      g.closePath();
    }, 7);
    g.restore();
    const hx = ladoSemi === 'izq' ? cx - r * 0.28 : cx + r * 0.28;
    huella(g, hx, cy + 2, r / 28, '#ffe14a');
  }

  function barra(g, x, y, w, h, flash) {
    g.save();
    if (flash) {
      g.fillStyle = '#ff1a22';
      g.shadowColor = '#ff3040';
      g.shadowBlur = 16;
      g.fillRect(x - 4, y - 7, w + 8, 7);
      g.fillRect(x - 4, y + h, w + 8, 7);
      g.shadowBlur = 0;
    } else {
      g.fillStyle = 'rgba(20,12,0,.55)';
      g.fillRect(x, y - 3, w, 3);
      g.fillRect(x, y + h, w, 3);
    }
    const grd = g.createLinearGradient(0, y, 0, y + h);
    grd.addColorStop(0, '#ffe27a');
    grd.addColorStop(0.35, '#ffb428');
    grd.addColorStop(0.7, '#f08a10');
    grd.addColorStop(1, '#d46a08');
    g.fillStyle = grd;
    g.fillRect(x, y, w, h);
    g.fillStyle = 'rgba(255,255,255,.22)';
    g.fillRect(x, y, w, h * 0.28);
    g.restore();
  }

  // Dígitos stencil: trazos gruesos negros con cortes de plantilla.
  const STENCIL = {
    0: [[0.18, 0.08, 0.64, 0.16], [0.18, 0.76, 0.64, 0.16], [0.08, 0.18, 0.16, 0.64], [0.76, 0.18, 0.16, 0.64]],
    1: [[0.38, 0.08, 0.22, 0.84], [0.22, 0.18, 0.22, 0.12]],
    2: [[0.16, 0.08, 0.68, 0.16], [0.68, 0.18, 0.16, 0.28], [0.16, 0.42, 0.68, 0.16], [0.16, 0.52, 0.16, 0.28], [0.16, 0.76, 0.68, 0.16]],
    3: [[0.16, 0.08, 0.68, 0.16], [0.68, 0.18, 0.16, 0.64], [0.28, 0.42, 0.52, 0.14], [0.16, 0.76, 0.68, 0.16]],
    4: [[0.12, 0.08, 0.16, 0.48], [0.12, 0.42, 0.72, 0.16], [0.68, 0.08, 0.16, 0.84]],
    5: [[0.16, 0.08, 0.68, 0.16], [0.16, 0.18, 0.16, 0.28], [0.16, 0.42, 0.68, 0.16], [0.68, 0.52, 0.16, 0.28], [0.16, 0.76, 0.68, 0.16]],
    6: [[0.16, 0.08, 0.68, 0.16], [0.16, 0.18, 0.16, 0.64], [0.16, 0.42, 0.68, 0.16], [0.68, 0.52, 0.16, 0.28], [0.16, 0.76, 0.68, 0.16]],
    7: [[0.14, 0.08, 0.72, 0.16], [0.62, 0.18, 0.18, 0.74]],
    8: [[0.16, 0.08, 0.68, 0.16], [0.16, 0.76, 0.64, 0.16], [0.08, 0.18, 0.16, 0.64], [0.76, 0.18, 0.16, 0.64], [0.22, 0.42, 0.56, 0.14]],
    9: [[0.16, 0.08, 0.68, 0.16], [0.16, 0.18, 0.16, 0.28], [0.68, 0.18, 0.16, 0.64], [0.16, 0.42, 0.68, 0.16], [0.16, 0.76, 0.68, 0.16]]
  };

  function digito(g, ch, x, y, w, h) {
    if (ch === ':') {
      g.fillStyle = '#050505';
      const s = w * 0.28;
      g.fillRect(x + w * 0.36, y + h * 0.28, s, s);
      g.fillRect(x + w * 0.36, y + h * 0.58, s, s);
      return;
    }
    const piezas = STENCIL[ch];
    if (!piezas) return;
    g.fillStyle = '#050505';
    piezas.forEach(([px, py, pw, ph]) => {
      g.fillRect(x + px * w, y + py * h, pw * w, ph * h);
    });
  }

  function textoStencil(g, txt, cx, cy, h) {
    const chars = String(txt).split('');
    const dw = h * 0.62;
    const gap = h * 0.08;
    const total = chars.reduce((a, c) => a + (c === ':' ? dw * 0.42 : dw) + gap, -gap);
    let x = cx - total / 2;
    chars.forEach((c) => {
      const w = c === ':' ? dw * 0.42 : dw;
      digito(g, c, x, cy - h / 2, w, h);
      x += w + gap;
    });
  }

  function lineas(g, y1, y2) {
    g.save();
    g.strokeStyle = 'rgba(255,255,255,.85)';
    g.lineWidth = 2;
    g.beginPath(); g.moveTo(40, y1); g.lineTo(640, y1); g.stroke();
    g.strokeStyle = 'rgba(20,20,24,.75)';
    g.beginPath(); g.moveTo(40, y2); g.lineTo(640, y2); g.stroke();
    g.restore();
  }

  function circuloCerrado(g, cx, cy, r) {
    g.save();
    const fill = g.createRadialGradient(cx - 10, cy - 14, 6, cx, cy, r);
    fill.addColorStop(0, '#3a3a42');
    fill.addColorStop(0.45, '#121216');
    fill.addColorStop(1, '#050507');
    g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fillStyle = fill; g.fill();
    oroBorde(g, () => { g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); }, 8);
    huella(g, cx - 12, cy + 2, r / 30, '#ffe14a');
    huella(g, cx + 12, cy + 2, r / 30, '#ffe14a');
    g.restore();
  }

  function pinta(txt, flash, apertura) {
    asegurar();
    const g = ctx;
    g.clearRect(0, 0, 680, 168);
    const cy = 84;
    if (apertura < 1) {
      lineas(g, 28, 140);
      const split = Math.max(0, (apertura - 0.28) / 0.72);
      if (split <= 0) {
        circuloCerrado(g, 340, cy, 62);
      } else {
        const dx = split * 168;
        g.save();
        g.translate(-dx, 0);
        semi(g, 340, cy, 62, 'izq', false);
        g.restore();
        g.save();
        g.translate(dx, 0);
        semi(g, 340, cy, 62, 'der', false);
        g.restore();
        if (split > 0.35) {
          g.globalAlpha = Math.min(1, (split - 0.35) / 0.4);
          barra(g, 214, 52, 252, 64, false);
          textoStencil(g, txt, 340, 86, 46);
          g.globalAlpha = 1;
        }
      }
      return;
    }
    const r = 70;
    semi(g, 118, cy, r, 'izq', flash);
    semi(g, 562, cy, r, 'der', flash);
    barra(g, 168, 50, 344, 68, flash);
    textoStencil(g, txt, 340, 86, 50);
  }

  function parseTiempo(raw) {
    const orig = String(raw || '').trim();
    let m = /^(\d{1,2}),(\d{2})$/.exec(orig);
    if (m) return { txt: String(+m[1]).padStart(2, '0') + ':' + m[2], sec: +m[1] + (+m[2]) / 100 };
    m = /^(\d{1,2}):(\d{2})$/.exec(orig);
    if (m) {
      const a = +m[1], b = +m[2];
      // En el duelo el formato es SS:CC; en el final, MM:SS.
      const esFinal = a <= 2 && b <= 59 && !document.getElementById('duelBar') && !!window.__jfClock;
      return { txt: String(a).padStart(2, '0') + ':' + m[2], sec: esFinal ? a * 60 + b : a + b / 100 };
    }
    return null;
  }

  function leerReloj() {
    if (demo) return demo;
    const duel = document.getElementById('duelBar');
    if (duel) {
      const on = duel.querySelector('.dc.on span') || duel.querySelector('.dc span');
      if (on) {
        const p = parseTiempo(on.textContent);
        if (p) {
          const meOn = duel.querySelector('.dc[data-k=me].on');
          if (!paso) lado = meOn ? 'izq' : 'der';
          return p;
        }
      }
    }
    const ptime = document.querySelector('.ptime');
    if (ptime && ptime.offsetParent) {
      const p = parseTiempo(ptime.textContent);
      if (p) { lado = 'centro'; return p; }
    }
    const jf = W.__jfClock;
    if (jf && (jf.t != null || jf.queda != null)) {
      const s = Math.max(0, jf.t != null ? jf.t : jf.queda);
      const mm = Math.floor(s / 60), ss = Math.floor(s % 60);
      lado = 'centro';
      return { txt: String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0'), sec: s };
    }
    // Dígitos del panel (Reloj del duelo / final)
    const digits = [];
    document.querySelectorAll('#panelBox .spr').forEach((img) => {
      const r = img.getBoundingClientRect();
      if (r.width > 8 && r.height > 10 && r.top > innerHeight * 0.55) digits.push({ img, r });
    });
    return null;
  }

  function ocultarSpritesReloj() {
    document.querySelectorAll('#panelBox .spr').forEach((img) => {
      const r = img.getBoundingClientRect();
      if (r.width > 6 && r.top > innerHeight * 0.62 && r.height < innerHeight * 0.22) {
        img.classList.add('reloj188hide');
      }
    });
  }

  function flashAhora(sec) {
    if (sec > 5) return false;
    // Parpadeo rítmico ~2,4 Hz
    return Math.floor(performance.now() / 210) % 2 === 1;
  }

  function colocar() {
    if (!root) return;
    if (paso && paso.fase === 'desliza') return;
    root.style.left = '';
    root.style.right = '';
    root.style.transform = '';
    root.classList.remove('lado-izq', 'lado-der', 'lado-centro');
    root.classList.add(lado === 'der' ? 'lado-der' : lado === 'izq' ? 'lado-izq' : 'lado-centro');
  }

  function ease(u) {
    return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  }

  function xDeLado(v) {
    const w = root ? root.getBoundingClientRect().width : 240;
    if (v === 'der') return innerWidth - w - Math.max(8, innerWidth * 0.012);
    if (v === 'izq') return Math.max(8, innerWidth * 0.012);
    return (innerWidth - w) / 2;
  }

  // Cierra (~7 fotogramas), desliza el medallón al otro lado y vuelve a abrir.
  function avanzarPaso(ahora) {
    if (!paso) { cierre = 1; return 1; }
    const t = ahora - paso.t0;
    const CIERRA = 230, DESLIZA = 460, ABRE = 400;
    if (t < CIERRA) {
      paso.fase = 'cierra';
      cierre = 1 - ease(t / CIERRA);
      return cierre;
    }
    if (t < CIERRA + DESLIZA) {
      paso.fase = 'desliza';
      cierre = 0;
      const u = ease((t - CIERRA) / DESLIZA);
      const x0 = xDeLado(paso.desde);
      const x1 = xDeLado(paso.hacia);
      root.classList.remove('lado-izq', 'lado-der', 'lado-centro');
      root.style.right = 'auto';
      root.style.transform = 'none';
      root.style.left = (x0 + (x1 - x0) * u) + 'px';
      return 0;
    }
    if (t < CIERRA + DESLIZA + ABRE) {
      paso.fase = 'abre';
      lado = paso.hacia;
      cierre = ease((t - CIERRA - DESLIZA) / ABRE);
      colocar();
      return cierre;
    }
    lado = paso.hacia;
    paso = null;
    cierre = 1;
    colocar();
    return 1;
  }

  function pasar(hacia) {
    asegurar();
    const dest = hacia === 'der' ? 'der' : 'izq';
    if (dest === lado && !paso) return;
    paso = { t0: performance.now(), desde: lado === 'centro' ? 'izq' : lado, hacia: dest, fase: 'cierra' };
    visible = true;
    opening = false;
    arranca();
  }

  function tick() {
    raf = 0;
    asegurar();
    const menu = document.getElementById('menu');
    const enMenu = menu && !menu.classList.contains('hidden');
    const leido = enMenu ? null : leerReloj();
    const ahora = performance.now();

    if (!leido) {
      if (visible && lastTxt === '00:00' && ahora - ceroT < HOLD_CERO_MS) {
        pinta('00:00', true, 1);
        root.classList.add('on');
      } else if (visible && ahora - hideT < 180) {
        root.classList.add('on');
      } else {
        visible = false;
        opening = false;
        root.classList.remove('on');
        lastTxt = '';
      }
      raf = requestAnimationFrame(tick);
      return;
    }

    ocultarSpritesReloj();
    if (!visible) {
      visible = true;
      opening = true;
      openT0 = ahora;
    }
    lastTxt = leido.txt;
    lastSec = leido.sec;
    if (leido.txt === '00:00' || leido.sec <= 0.02) {
      if (!ceroT) ceroT = ahora;
    } else ceroT = 0;

    let ap = opening ? Math.min(1, (ahora - openT0) / OPEN_MS) : 1;
    if (ap >= 1) opening = false;
    if (paso) ap = avanzarPaso(ahora);
    else cierre = 1;
    const flash = !paso && (flashForzado || ((leido.sec <= 5 && leido.sec > 0.02) ? flashAhora(leido.sec) : (leido.sec <= 0.02)));
    pinta(leido.txt, flash, ap);
    if (!paso || paso.fase !== 'desliza') colocar();
    root.classList.add('on');
    hideT = ahora;
    raf = requestAnimationFrame(tick);
  }

  function arranca() {
    if (!raf) raf = requestAnimationFrame(tick);
  }

  W.__reloj188 = {
    version: '1.88',
    demo: (fase, txt) => {
      asegurar();
      if (fase === 'off') { demo = null; flashForzado = false; demoFijoLado = false; paso = null; return; }
      const t = txt || (fase === 'rojo' ? '04:58' : fase === 'cero' ? '00:00' : '29:28');
      const p = parseTiempo(t) || { txt: t, sec: fase === 'rojo' ? 4.58 : 29.28 };
      demo = p;
      flashForzado = fase === 'rojo' || fase === 'cero';
      if (!demoFijoLado) lado = 'centro';
      visible = false;
      opening = true;
      paso = null;
      openT0 = performance.now();
      arranca();
    },
    lado: (v) => { if (v === 'izq' || v === 'der' || v === 'centro') { lado = v; demoFijoLado = true; colocar(); } },
    pasar,
    segundos: () => lastSec,
    estado: () => ({ visible, txt: lastTxt, sec: lastSec, lado, opening, flash: flashForzado, paso: paso && paso.fase, cierre })
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arranca);
  else arranca();
})();
