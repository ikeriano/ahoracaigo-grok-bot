/* v1.88 · Grafismo y coreografía del duelo.
   Franja azul eléctrica, definición gris, casillas 2:3 y letras reveladas
   en azul oscuro. Al pasar: disco verde con giro 3D, flechas naranja y
   reloj que se cierra, se desliza y se vuelve a abrir. Todo con dibujo propio. */
(function () {
  const W = window;
  let capa = null, raf = 0, demoFijo = null;
  let vidasYo = 3, vidasRival = 3;
  let turnoPrev = '';
  let pasoHasta = 0;
  let pasoLado = 'izq';
  let vidaCanvas = [];

  function css() {
    if (document.getElementById('duelo188css')) return;
    const s = document.createElement('style');
    s.id = 'duelo188css';
    s.textContent = `
#duelo188{position:fixed;left:0;right:0;bottom:0;z-index:8;pointer-events:none;display:none}
#duelo188.on{display:block}
#duelo188 .franja{position:relative;width:100%;min-height:min(26vh,156px);
  background:linear-gradient(90deg,#02008c 0%,#0400e8 16%,#0400e8 84%,#02008c 100%);
  border-top:1px solid #fff;padding:12px 12px 16px;box-sizing:border-box;overflow:hidden}
#duelo188 .brillo{position:absolute;top:0;left:-20%;width:22%;height:1px;
  background:linear-gradient(90deg,transparent,#fff,transparent);
  animation:dueloBrillo 2.6s linear infinite;pointer-events:none}
#duelo188 .pulso{position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,40,40,.0),rgba(180,0,20,.55));
  opacity:0;pointer-events:none}
#duelo188.poco .pulso{animation:dueloPulso .7s ease-in-out infinite}
#duelo188.poco .franja{box-shadow:inset 0 0 0 2px rgba(255,70,70,.85)}
#duelo188 .preg{position:relative;margin:0 auto 8px;max-width:92vw;text-align:center;
  color:#dcdcdc;font:700 clamp(15px,2.4vw,24px)/1.25 Arial,Roboto,sans-serif;
  text-shadow:2px 2px 0 #06105a}
#duelo188 .cajas{position:relative;display:flex;justify-content:center;align-items:flex-end;gap:5px;flex-wrap:wrap;min-height:62px}
#duelo188 .caja{width:clamp(26px,3.6vw,40px);height:clamp(39px,5.4vw,60px);
  background:#e0e3e4;color:#0d1d9d;
  font:800 clamp(18px,2.8vw,32px)/clamp(39px,5.4vw,60px) Arial,sans-serif;text-align:center;
  border-radius:1px}
#duelo188 .caja.h{color:transparent}
#duelo188 .caja.sp{background:none;width:clamp(12px,1.8vw,20px)}
#vidas188{position:fixed;inset:0;z-index:15;pointer-events:none;display:none}
#vidas188.on{display:block}
#vidas188 .col{position:absolute;top:max(54px,8vh);display:flex;gap:10px}
#vidas188 .col.izq{left:max(12px,2vw)}
#vidas188 .col.der{right:max(12px,2vw)}
#vidas188 .pila{display:flex;flex-direction:column;gap:8px}
#vidas188 canvas{width:clamp(36px,5.2vw,54px);height:clamp(36px,5.2vw,54px);display:block}
#vidas188 .fuera{opacity:.22}
#lifeline188{position:fixed;left:50%;top:38%;width:clamp(84px,12vw,120px);height:clamp(84px,12vw,120px);
  margin-left:calc(clamp(84px,12vw,120px)/-2);z-index:18;pointer-events:none;display:none;
  filter:drop-shadow(0 8px 16px rgba(0,0,0,.45))}
#lifeline188.on{display:block}
#lifeline188 canvas{width:100%;height:100%;display:block}
@keyframes dueloBrillo{0%{left:-22%}100%{left:100%}}
@keyframes dueloPulso{0%,100%{opacity:.15}50%{opacity:.72}}
body.duelo188on #panel .pq, body.duelo188on #panel .pboxes{opacity:0!important}
body.duelo188on #panel{background:transparent}
body.duelo188on #vidas{opacity:0!important}
`;
    document.head.appendChild(s);
  }

  function asegurar() {
    css();
    if (!capa) {
      capa = document.createElement('div');
      capa.id = 'duelo188';
      capa.innerHTML = '<div class="franja"><i class="brillo"></i><i class="pulso"></i><p class="preg"></p><div class="cajas"></div></div>';
      document.body.appendChild(capa);
    }
    if (!document.getElementById('vidas188')) {
      const v = document.createElement('div');
      v.id = 'vidas188';
      v.innerHTML = '<div class="col izq"></div><div class="col der"></div>';
      document.body.appendChild(v);
      ['izq', 'der'].forEach((lado) => {
        const col = v.querySelector('.col.' + lado);
        for (let c = 0; c < 2; c++) {
          const pila = document.createElement('div');
          pila.className = 'pila';
          for (let i = 0; i < 3; i++) {
            const cv = document.createElement('canvas');
            cv.width = 93; cv.height = 93;
            cv.dataset.lado = lado;
            cv.dataset.i = String(i);
            cv.dataset.col = String(c);
            pila.appendChild(cv);
            vidaCanvas.push(cv);
          }
          col.appendChild(pila);
        }
      });
    }
    if (!document.getElementById('lifeline188')) {
      const d = document.createElement('div');
      d.id = 'lifeline188';
      const cv = document.createElement('canvas');
      cv.width = 186; cv.height = 186;
      d.appendChild(cv);
      document.body.appendChild(d);
      dibujaLifeline(cv, 0);
    }
  }

  function huellaPar(g, cx, cy, s, fill) {
    g.save();
    g.translate(cx, cy);
    g.scale(s, s);
    g.fillStyle = fill;
    [[-10, 6], [10, 6]].forEach(([x, y]) => {
      g.beginPath(); g.ellipse(x, y, 6.2, 9.4, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(x - 4.2, y - 12, 2, 2.7, -0.3, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(x - 1.2, y - 14.2, 2, 2.8, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(x + 1.8, y - 14, 2, 2.8, 0.1, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(x + 4.4, y - 11.6, 1.8, 2.5, 0.35, 0, Math.PI * 2); g.fill();
    });
    g.restore();
  }

  function dibujaLifeline(cv, giro) {
    const g = cv.getContext('2d');
    const w = cv.width, h = cv.height;
    g.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    const squash = Math.max(0.08, Math.abs(Math.cos(giro)));
    g.save();
    g.translate(cx, cy);
    g.scale(squash, 1);
    const grd = g.createRadialGradient(-10, -14, 6, 0, 0, 78);
    grd.addColorStop(0, '#b6ff6a');
    grd.addColorStop(0.45, '#3dcc28');
    grd.addColorStop(1, '#14640c');
    g.beginPath(); g.arc(0, 0, 78, 0, Math.PI * 2);
    g.fillStyle = grd; g.fill();
    g.lineWidth = 8; g.strokeStyle = '#0d3a08'; g.stroke();
    g.beginPath(); g.arc(0, 0, 70, 0, Math.PI * 2);
    g.lineWidth = 3; g.strokeStyle = 'rgba(230,255,180,.7)'; g.stroke();
    if (squash > 0.28) huellaPar(g, 0, 8, 1.15, '#10240c');
    g.restore();
  }

  function dibujaVida(cv, flecha) {
    const g = cv.getContext('2d');
    g.clearRect(0, 0, 93, 93);
    g.beginPath(); g.arc(46.5, 46.5, 42, 0, Math.PI * 2);
    g.fillStyle = '#070707'; g.fill();
    g.lineWidth = 5; g.strokeStyle = '#f08a12'; g.stroke();
    if (flecha == null) return;
    // Barrido de derecha a izquierda, ~30 fps, como la coreografía de paso.
    g.save();
    g.beginPath(); g.arc(46.5, 46.5, 38, 0, Math.PI * 2); g.clip();
    g.fillStyle = '#ff9a1a';
    const x = 78 - flecha * 92;
    for (let k = 0; k < 2; k++) {
      const ox = x + k * 22;
      g.beginPath();
      g.moveTo(ox, 22);
      g.lineTo(ox - 16, 46.5);
      g.lineTo(ox, 71);
      g.lineTo(ox - 8, 71);
      g.lineTo(ox - 24, 46.5);
      g.lineTo(ox - 8, 22);
      g.closePath();
      g.fill();
    }
    g.restore();
  }

  function comodinesRestantes() {
    const vidasTxt = (document.getElementById('vidas') || {}).innerHTML || '';
    if (!vidasTxt) return vidasYo;
    if (/vidas[^"']*3/i.test(vidasTxt) || /Vidas3/i.test(vidasTxt)) return 3;
    if (/vidas[^"']*2/i.test(vidasTxt) || /Vidas2/i.test(vidasTxt)) return 2;
    if (/vidas[^"']*1/i.test(vidasTxt) || /Vidas1/i.test(vidasTxt)) return 1;
    if (/vidas[^"']*0/i.test(vidasTxt)) return 0;
    return vidasYo;
  }

  function preguntaVisible() {
    const pq = document.querySelector('#panel .pq, #stageBox .pq, .pq');
    const boxes = document.querySelector('#panel .pboxes, .pboxes');
    if (pq && pq.textContent && pq.textContent.trim()) {
      return { texto: pq.textContent.trim(), boxes };
    }
    return null;
  }

  function enDuelo() {
    if (document.getElementById('duelBar')) return true;
    const hint = (document.getElementById('hint') || {}).textContent || '';
    if (/duelo|letras que faltan|escribe/i.test(hint)) return true;
    return !!preguntaVisible() && !!(document.getElementById('panel') && document.getElementById('panel').style.display !== 'none');
  }

  function turnoActual() {
    const duel = document.getElementById('duelBar');
    if (demoFijo) return demoFijo.lado;
    if (!duel) return 'izq';
    return duel.querySelector('.dc[data-k=me].on') ? 'izq' : 'der';
  }

  function letrasDemo(palabra) {
    const letras = [...palabra.toUpperCase()];
    const idx = letras.map((ch, i) => ch === ' ' ? -1 : i).filter((i) => i >= 0);
    const objetivo = Math.max(1, Math.round(idx.length / 3));
    const reveladas = new Set();
    let salto = 0;
    while (reveladas.size < objetivo && salto < idx.length * 3) {
      const i = idx[(salto * 2) % idx.length];
      const cerca = [...reveladas].some((j) => Math.abs(j - i) === 1);
      if (!cerca) reveladas.add(i);
      salto++;
    }
    return letras.map((ch, i) => ({ ch, hueco: ch === ' ', oculta: ch !== ' ' && !reveladas.has(i) }));
  }

  function pintaCajas(boxes) {
    const dest = capa.querySelector('.cajas');
    dest.innerHTML = '';
    if (!boxes) return;
    [...boxes.querySelectorAll('.b')].forEach((b) => {
      const d = document.createElement('div');
      const sp = b.classList.contains('sp') || !(b.textContent || '').trim() && b.classList.contains('sp');
      d.className = 'caja' + (b.classList.contains('h') ? ' h' : '') + (b.classList.contains('sp') ? ' sp' : '');
      d.textContent = b.classList.contains('h') || b.classList.contains('sp') ? '' : (b.textContent || '');
      dest.appendChild(d);
    });
  }

  function pintaDemo(palabra) {
    const dest = capa.querySelector('.cajas');
    dest.innerHTML = '';
    letrasDemo(palabra).forEach((L) => {
      const d = document.createElement('div');
      d.className = 'caja' + (L.oculta ? ' h' : '') + (L.hueco ? ' sp' : '');
      d.textContent = L.oculta || L.hueco ? '' : L.ch;
      dest.appendChild(d);
    });
  }

  function ease(u) {
    return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  }

  function animaPaso(ahora) {
    const life = document.getElementById('lifeline188');
    const activo = ahora < pasoHasta;
    if (!activo) {
      if (life) life.classList.remove('on');
      vidaCanvas.forEach((cv) => dibujaVida(cv, null));
      return;
    }
    const u = 1 - (pasoHasta - ahora) / 1000;
    const e = ease(Math.max(0, Math.min(1, u)));
    if (life) {
      life.classList.add('on');
      // Baja al centro, gira y vuelve a subir. El sentido se espeja según el lado.
      const y = e < 0.5 ? (-120 + 120 * (e / 0.5)) : (0 - 120 * ((e - 0.5) / 0.5));
      const giro = e * Math.PI * 2 * (pasoLado === 'der' ? -1 : 1);
      life.style.transform = 'translateY(' + y.toFixed(1) + 'px)';
      dibujaLifeline(life.querySelector('canvas'), giro);
    }
    const frame = Math.min(1, u);
    vidaCanvas.forEach((cv) => {
      const lado = cv.dataset.lado;
      dibujaVida(cv, lado === pasoLado ? frame : null);
    });
  }

  function lanzarPaso(hacia) {
    pasoLado = turnoActual();
    pasoHasta = performance.now() + 1000;
    if (hacia === 'izq' || hacia === 'der') {
      if (W.__reloj188 && W.__reloj188.pasar) W.__reloj188.pasar(hacia);
      if (demoFijo) demoFijo.lado = hacia;
    }
  }

  function pintaVidas() {
    const quedanYo = Math.max(0, Math.min(3, demoFijo ? vidasYo : comodinesRestantes()));
    const quedanRival = Math.max(0, Math.min(3, vidasRival));
    vidaCanvas.forEach((cv) => {
      const lado = cv.dataset.lado;
      const i = +cv.dataset.i;
      const quedan = lado === 'izq' ? quedanYo : quedanRival;
      cv.classList.toggle('fuera', i >= quedan);
      if (performance.now() >= pasoHasta) dibujaVida(cv, null);
    });
  }

  function tick() {
    raf = 0;
    try { tickDuelo(); } catch (err) { W.__duelo188Error = String(err && err.stack || err); }
    raf = requestAnimationFrame(tick);
  }

  function tickDuelo() {
    asegurar();
    const menu = document.getElementById('menu');
    const enMenu = menu && !menu.classList.contains('hidden');
    const q = demoFijo
      ? { texto: demoFijo.texto, boxes: null, demo: true }
      : (!enMenu && enDuelo() ? preguntaVisible() : null);
    const vidas = document.getElementById('vidas188');
    const ahora = performance.now();
    if (q) {
      document.body.classList.add('duelo188on');
      capa.classList.add('on');
      vidas.classList.add('on');
      capa.querySelector('.preg').textContent = q.texto;
      if (q.demo) {
        if (!capa.querySelector('.cajas').children.length) pintaDemo(demoFijo.palabra || 'PALEONTOLOGÍA');
      } else pintaCajas(q.boxes);
      const turno = turnoActual();
      if (turnoPrev && turno !== turnoPrev && ahora >= pasoHasta) lanzarPaso(turno);
      turnoPrev = turno;
      const quedan = comodinesRestantes();
      if (!demoFijo && quedan < vidasYo) lanzarPaso(turno);
      if (!demoFijo) vidasYo = quedan;
      pintaVidas();
      const sec = W.__reloj188 && W.__reloj188.segundos ? W.__reloj188.segundos() : 99;
      capa.classList.toggle('poco', sec <= 10);
      if (W.__reloj188 && W.__reloj188.lado && !(W.__reloj188.estado && W.__reloj188.estado().paso)) {
        W.__reloj188.lado(turno);
      }
    } else {
      document.body.classList.remove('duelo188on');
      capa.classList.remove('on', 'poco');
      vidas.classList.remove('on');
      turnoPrev = '';
    }
    animaPaso(ahora);
  }

  function demo(lado) {
    asegurar();
    demoFijo = {
      texto: 'Lugar donde se estudian los fósiles.',
      palabra: 'PALEONTOLOGÍA',
      lado: lado === 'der' ? 'der' : 'izq'
    };
    vidasYo = 3;
    vidasRival = 3;
    turnoPrev = demoFijo.lado;
    const dest = capa && capa.querySelector('.cajas');
    if (dest) dest.innerHTML = '';
    if (W.__reloj188) {
      W.__reloj188.demo('normal', lado === 'der' ? '15:28' : '29:70');
      W.__reloj188.lado && W.__reloj188.lado(demoFijo.lado);
    }
  }

  function pasar(hacia) {
    asegurar();
    const dest = hacia === 'izq' ? 'izq' : 'der';
    if (demoFijo) {
      vidasYo = Math.max(0, vidasYo - (demoFijo.lado === 'izq' ? 1 : 0));
      vidasRival = Math.max(0, vidasRival - (demoFijo.lado === 'der' ? 1 : 0));
    }
    lanzarPaso(dest);
    turnoPrev = dest;
  }

  document.addEventListener('pointerdown', (ev) => {
    const t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('.slot.pasar, #dlPaso, button.pasar')) {
      const turno = turnoActual();
      lanzarPaso(turno === 'izq' ? 'der' : 'izq');
    }
  }, true);

  W.__duelo188 = {
    version: '1.88',
    demo,
    pasar,
    estado: () => ({
      on: !!(capa && capa.classList.contains('on')),
      paso: performance.now() < pasoHasta,
      lado: demoFijo ? demoFijo.lado : turnoActual()
    })
  };

  const arranca = () => { if (!raf) raf = requestAnimationFrame(tick); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arranca);
  else arranca();
})();
