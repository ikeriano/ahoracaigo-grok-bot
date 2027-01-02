/* Platós 3D separados de ikeriano · 31-12-2026
   Corrección: nada de mezclar referencias en una vista CSS. Cada plató es una
   escena Three.js propia, con su forma y construcción, según sus capturas:
   1 Pirámide de premios (1000068525/23) · 2 Minijuego chevrones
   (1000029955 + 1000100682) · 3 Anillo de luces (1000018483/734/796/654,
   mismo plató con luces blancas/azules/magenta) · 4 Campeón Edition
   (1000013669). INVENTADO, apagado por defecto; lo abre trio_proto. */
(function () {
  'use strict';
  var D = document, W = window;
  var PLATOS = [
    { id: 'piramide', nombre: 'Plató Pirámide de Premios', voz: 'Plató Pirámide de Premios, igual que tu captura: plataforma de anillos, trampillas con borde dorado y la pantalla de premios.' },
    { id: 'minijuego', nombre: 'Plató Minijuego Chevrones', voz: 'Plató Minijuego, el de nuestros primeros vídeos: plataforma blanca, chevrones azules y amarillos y haces de focos.' },
    { id: 'anillo', nombre: 'Plató Anillo de Luces', voz: 'Plató Anillo de Luces, con su anillo superior, la pantalla azul y las tiras de colores.' },
    { id: 'campeon', nombre: 'Plató Campeón Edition', voz: 'Plató Campeón Edition, tu plató de Roblox, con su pantalla y sus trampillas de huellas amarillas.' }
  ];
  var css = D.createElement('style');
  css.textContent = [
    '#platos3d{position:fixed;inset:0;z-index:99993;display:none;background:#02040c;color:#fff;font-family:Arial;overflow:hidden}',
    '#platos3d.on{display:block}',
    '#platos3d canvas{position:absolute;inset:0;width:100%;height:100%;display:block}',
    '#platos3d .sel{position:absolute;left:8px;top:8px;z-index:5;display:flex;gap:5px;flex-wrap:wrap;max-width:78vw}',
    '#platos3d .sel button{background:linear-gradient(180deg,#5b8cff,#0b2a9a);color:#fff;border:2px solid #ffd23a;border-radius:14px;padding:4px 10px;font:900 12px Arial;cursor:pointer;box-shadow:0 4px 14px #000a}',
    '#platos3d .sel button.act{background:linear-gradient(#ffd84a,#f0a000);color:#3a2600}',
    '#platos3d .faldon{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);z-index:5;max-width:94vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:linear-gradient(90deg,#111 0 10px,#ffd23a 10px 16px,rgba(6,32,90,.94) 16px,rgba(0,90,160,.9) calc(100% - 16px),#ffd23a calc(100% - 16px) calc(100% - 10px),#111 calc(100% - 10px));border:2px solid #ff2fb3;border-radius:22px;padding:5px 26px;font:900 14px Arial;text-shadow:0 2px 4px #000}',
    '#platos3d .bandaViva{position:absolute;left:50%;bottom:46px;transform:translateX(-50%);z-index:6;width:min(620px,92vw);background:linear-gradient(180deg,rgba(0,60,120,.96),rgba(0,20,70,.96));border:3px solid #00d5ff;border-radius:18px;padding:10px 34px 12px;text-align:center;box-shadow:0 14px 34px #000c;animation:bandaEntraSale 12s ease-in-out infinite}',
    '#platos3d .bandaViva:before,#platos3d .bandaViva:after{content:"";position:absolute;top:8px;bottom:8px;width:14px;background:repeating-linear-gradient(180deg,#ffd23a 0 14px,#111 14px 22px);border-radius:4px}',
    '#platos3d .bandaViva:before{left:6px}#platos3d .bandaViva:after{right:6px}',
    '#platos3d .tiempoVivo{position:absolute;right:26px;top:-18px;background:#ffd23a;color:#111;border-radius:999px;padding:3px 16px;font:900 22px Arial;box-shadow:0 6px 16px #000a}',
    '#platos3d .pregViva{font:800 17px Arial;text-shadow:0 2px 5px #000}',
    '#platos3d .casillasVivas{display:flex;gap:5px;justify-content:center;margin-top:7px}',
    '#platos3d .casillasVivas span{width:30px;height:30px;background:#fff;border-radius:5px;box-shadow:inset 0 -4px 0 #c9d4ea}',
    '@keyframes bandaEntraSale{0%{transform:translate(-50%,130%);opacity:0}8%{transform:translate(-50%,0);opacity:1}82%{transform:translate(-50%,0);opacity:1}92%,100%{transform:translate(-50%,130%);opacity:0}}',
    '#platos3d .hash{position:absolute;left:12px;top:44px;z-index:5;font:900 15px Arial;text-shadow:0 2px 6px #000}'
  ].join('\n');
  D.head.appendChild(css);
  var root = D.createElement('div'); root.id = 'platos3d';
  root.innerHTML = '<div class="sel"></div><div class="hash">#AhoraCaigo · 🆕 INVENTADO · Pantallas vivas</div>' +
    '<div style="position:absolute;right:12px;top:92px;z-index:5;width:132px;background:linear-gradient(160deg,#123a8a,#07163d);border:3px solid #ffd23a;border-radius:12px;padding:6px 8px;box-shadow:0 10px 24px #000b"><b style="color:#ffd23a;font:900 13px Arial Black,Arial">¡AHORA CAIGO!</b><div style="font:800 11px Arial">El gran regreso<br>Muy pronto estreno<br>En Antena 3</div></div>' +
    '<div style="position:absolute;right:14px;bottom:44px;z-index:5;background:#ffd23a;color:#10204a;border-radius:50%;width:36px;height:36px;font:900 14px/36px Arial;text-align:center">HD</div>' +
    '<div class="bandaViva"><span class="tiempoVivo">29:84</span><div class="pregViva">¿Cómo se llama el presentador inventado de ikeriano?</div><div class="casillasVivas"></div></div>' +
    '<div class="faldon" id="platos3dFaldon"></div>';
  var banda = root.querySelector('.bandaViva');
  banda.querySelector('.casillasVivas').innerHTML = 'ADRIAN'.split('').map(function () { return '<span></span>'; }).join('');
  D.body.appendChild(root);
  var sel = root.querySelector('.sel'), faldon = root.querySelector('#platos3dFaldon');
  PLATOS.forEach(function (p, i) {
    var b = D.createElement('button'); b.type = 'button'; b.textContent = (i + 1) + ' ' + p.nombre.replace('Plató ', '');
    b.onclick = function (e) { e.stopPropagation(); abrir(i, true); };
    sel.appendChild(b);
  });

  var T = null, renderer = null, scene = null, camera = null, raf = 0, ixActual = 0, luzIx = 0;
  var anim = { beams: [], ledMats: [], ringMats: [], trio: [], pantallas: [], ultimaPantalla: 0, estadoVivo: null };
  function three() { try { return (W.__ac159 && W.__ac159().T) || W.THREE || null; } catch (e) { return null; } }
  function mat(c, o) { return new T.MeshBasicMaterial(Object.assign({ color: c }, o || {})); }
  function tex(w, h, draw) {
    var c = D.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
  }
  function box(g, m, x, y, z, sx, sy, sz, ry, rx, rz) {
    var q = new T.Mesh(new T.BoxGeometry(sx, sy, sz), m);
    q.position.set(x, y, z); q.rotation.set(rx || 0, ry || 0, rz || 0); g.add(q); return q;
  }
  function cyl(g, m, x, y, z, r, h, seg) {
    var q = new T.Mesh(new T.CylinderGeometry(r, r, h, seg || 40), m);
    q.position.set(x, y, z); g.add(q); return q;
  }
  function ring(g, m, x, y, z, r, tube, arc) {
    var q = new T.Mesh(new T.TorusGeometry(r, tube, 10, 64, arc || Math.PI * 2), m);
    q.position.set(x, y, z); q.rotation.x = Math.PI / 2; g.add(q); return q;
  }
  function plane(g, m, x, y, z, w, h, ry, rx) {
    var q = new T.Mesh(new T.PlaneGeometry(w, h), m);
    q.position.set(x, y, z); q.rotation.set(rx || 0, ry || 0, 0); g.add(q); return q;
  }
  function huellasTex(color, fondo) {
    return tex(256, 256, function (g, w, h) {
      g.fillStyle = fondo; g.fillRect(0, 0, w, h); g.fillStyle = color;
      [[88, 128, -0.25], [168, 128, 0.25]].forEach(function (p) {
        g.save(); g.translate(p[0], p[1]); g.rotate(p[2]);
        g.beginPath(); g.ellipse(0, 18, 24, 42, 0, 0, 7); g.fill();
        [-26, -9, 9, 26].forEach(function (dx, i) { g.beginPath(); g.ellipse(dx, -38 - (i === 1 || i === 2 ? 8 : 0), 9, 13, 0, 0, 7); g.fill(); });
        g.restore();
      });
    });
  }

  /* ===== Pantallas VIVAS (todos los platós) =====
     Grafismos planos y limpios, como en el programa, sin 3D raro:
     logo con brillo, banda de pregunta que entra/sale, casillas de
     respuesta, temporizador amarillo, premios metálicos, quedan
     oponentes, hashtag/autopromo/mosca. CanvasTexture actualizándose. */
  var PREGUNTAS = [
    ['¿Cómo se llama el presentador inventado de ikeriano?', 'ADRIAN'],
    ['¿Qué se abre bajo los oponentes?', 'TRAMPILLA'],
    ['¿Quiénes presentan las campanadas?', 'IKERIANO Y MUSE'],
    ['¿Cómo se llama la cadena de ikeriano?', 'ANTENAPLAYSTATION']
  ];
  function estadoVivo(t) {
    var ciclo = t % 24;
    var qi = Math.floor(t / 24) % PREGUNTAS.length;
    var quedan = 10 - Math.floor((t % 60) / 7);
    return {
      t: t, ciclo: ciclo, pregunta: PREGUNTAS[qi][0], respuesta: PREGUNTAS[qi][1],
      quedan: Math.max(1, quedan),
      premio: [0, 500, 2000, 5000, 10000, 20000, 40000, 60000][Math.floor(t / 4) % 8],
      tiempo: Math.max(0, 30 - (t % 30)),
      fase: ciclo < 3 ? 'logo' : ciclo < 15 ? 'pregunta' : ciclo < 19 ? 'respuesta' : 'premio',
      entrada: Math.min(1, Math.max(0, (ciclo - 3) / 0.7)),
      salida: ciclo > 18.3 ? Math.max(0, 1 - (ciclo - 18.3) / 0.7) : 1
    };
  }
  function fmt(n) { return n.toLocaleString('es-ES'); }
  function dibujaViva(g, w, h, tipo, e) {
    var gr = g.createLinearGradient(0, 0, w, h);
    gr.addColorStop(0, '#1a4fd0'); gr.addColorStop(0.55, '#0b2a9a'); gr.addColorStop(1, '#3a0a6a');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    /* anillos trampilla planos */
    g.strokeStyle = 'rgba(255,138,0,.85)'; g.lineWidth = Math.max(5, w * 0.012);
    [0.42, 0.34, 0.26].forEach(function (r) { g.beginPath(); g.arc(w / 2, h * 0.40, w * r, 0, 7); g.stroke(); });
    g.textAlign = 'center';
    if (tipo === 'premios') {
      g.fillStyle = '#fff'; g.font = '900 ' + Math.round(w * 0.085) + 'px Arial Black,Arial';
      g.fillText('PIRÁMIDE DE PREMIOS', w / 2, h * 0.13);
      var filas = [[100000], [30000, 30000], [20000, 20000, 20000], [10000, 10000, 10000, 10000], [5000, 5000, 5000, 5000]];
      filas.forEach(function (f, r) {
        f.forEach(function (v, i) {
          var cw = w * 0.20, x = w / 2 + (i - (f.length - 1) / 2) * (cw + 10), y = h * (0.20 + r * 0.115);
          var activa = e.premio >= v;
          var mg = g.createLinearGradient(x - cw / 2, y, x + cw / 2, y + h * 0.09);
          mg.addColorStop(0, activa ? '#fff6c8' : '#e8edf7'); mg.addColorStop(0.5, activa ? '#ffd23a' : '#aeb9cf'); mg.addColorStop(1, activa ? '#f0a000' : '#dbe3f2');
          g.fillStyle = mg; g.beginPath(); g.roundRect(x - cw / 2, y, cw, h * 0.09, 10); g.fill();
          g.fillStyle = '#10204a'; g.font = '900 ' + Math.round(w * 0.052) + 'px Arial';
          g.fillText(fmt(v), x, y + h * 0.065);
        });
      });
      g.fillStyle = '#07163d'; g.beginPath(); g.roundRect(w * 0.24, h * 0.84, w * 0.52, h * 0.12, h * 0.06); g.fill();
      g.strokeStyle = '#ffd23a'; g.lineWidth = 4; g.stroke();
      g.fillStyle = '#ffd23a'; g.font = '900 ' + Math.round(w * 0.085) + 'px Arial';
      g.fillText(fmt(e.premio) + ' €', w / 2, h * 0.925);
      return;
    }
    /* logo plano con brillo de tele que lo recorre */
    var pulso = 1 + Math.sin(e.t * 2.2) * 0.015;
    g.save(); g.translate(w / 2, h * 0.36); g.scale(pulso, pulso);
    g.font = '900 ' + Math.round(w * 0.17) + 'px Arial Black,Arial';
    g.fillStyle = 'rgba(0,0,0,.45)'; g.fillText('¡AHORA', 4, -h * 0.02 + 5); g.fillText('CAIGO!', 4, h * 0.20 + 5);
    g.fillStyle = '#ffffff'; g.fillText('¡AHORA', 0, -h * 0.02); g.fillText('CAIGO!', 0, h * 0.20);
    g.restore();
    var bx = ((e.t % 3) / 3) * (w * 1.5) - w * 0.25;
    var brillo = g.createLinearGradient(bx - 60, 0, bx + 60, 0);
    brillo.addColorStop(0, 'rgba(255,255,255,0)'); brillo.addColorStop(0.5, 'rgba(255,255,255,.28)'); brillo.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = brillo; g.fillRect(0, h * 0.08, w, h * 0.55);
    if (tipo === 'campeon') {
      g.fillStyle = '#ffd23a'; g.font = '900 ' + Math.round(w * 0.10) + 'px Arial Black,Arial';
      g.fillText('CAMPEÓN EDITION', w / 2, h * 0.70);
    }
    /* quedan oponentes + autopromo */
    g.fillStyle = 'rgba(3,8,28,.88)'; g.beginPath(); g.roundRect(w * 0.05, h * 0.045, w * 0.46, h * 0.11, 14); g.fill();
    g.strokeStyle = '#ffd23a'; g.lineWidth = 3; g.stroke();
    g.fillStyle = '#fff'; g.font = '900 ' + Math.round(w * 0.052) + 'px Arial';
    g.fillText('QUEDAN ' + e.quedan + ' OPONENTES', w * 0.28, h * 0.12);
    g.fillStyle = '#e63a3a'; g.beginPath(); g.roundRect(w * 0.72, h * 0.045, w * 0.23, h * 0.11, 14); g.fill();
    g.fillStyle = '#fff'; g.font = '900 ' + Math.round(w * 0.055) + 'px Arial';
    g.fillText('EN DIRECTO', w * 0.835, h * 0.12);
    /* banda de pregunta: entra deslizando, sale igual (animación tal cual) */
    var vis = Math.min(e.entrada, e.salida);
    if (e.fase === 'pregunta' || e.fase === 'respuesta') {
      var bw = w * 0.94, bh = h * 0.30, bx2 = w * 0.03, by = h * 0.68 + (1 - vis) * h * 0.34;
      g.save(); g.globalAlpha = vis;
      var bg = g.createLinearGradient(bx2, by, bx2, by + bh);
      bg.addColorStop(0, 'rgba(0,60,120,.96)'); bg.addColorStop(1, 'rgba(0,20,70,.96)');
      g.fillStyle = bg; g.beginPath();
      g.moveTo(bx2, by + 14);
      g.quadraticCurveTo(w / 2, by - 12, bx2 + bw, by + 14);
      g.lineTo(bx2 + bw, by + bh - 14);
      g.quadraticCurveTo(w / 2, by + bh + 12, bx2, by + bh - 14);
      g.closePath(); g.fill();
      g.strokeStyle = '#00d5ff'; g.lineWidth = 4; g.stroke();
      /* extremos negro-amarillo */
      g.fillStyle = '#ffd23a'; g.fillRect(bx2, by + 10, 16, bh - 20); g.fillRect(bx2 + bw - 16, by + 10, 16, bh - 20);
      g.fillStyle = '#111'; for (var k = 0; k < 4; k++) { g.fillRect(bx2, by + 18 + k * bh / 4, 16, 8); g.fillRect(bx2 + bw - 16, by + 18 + k * bh / 4, 16, 8); }
      /* temporizador pastilla amarilla */
      var seg = Math.floor(e.tiempo), cen = Math.floor((e.tiempo - seg) * 100);
      g.fillStyle = '#ffd23a'; g.beginPath(); g.roundRect(bx2 + bw - w * 0.30, by - h * 0.075, w * 0.26, h * 0.13, h * 0.065); g.fill();
      g.fillStyle = '#111'; g.font = '900 ' + Math.round(w * 0.075) + 'px Arial';
      g.fillText((seg < 10 ? '0' : '') + seg + ':' + (cen < 10 ? '0' : '') + cen, bx2 + bw - w * 0.17, by + h * 0.028);
      g.fillStyle = '#fff'; g.font = '800 ' + Math.round(w * 0.050) + 'px Arial';
      var preg = e.pregunta;
      if (preg.length > 42) { g.fillText(preg.slice(0, 42), w / 2, by + bh * 0.34); g.fillText(preg.slice(42), w / 2, by + bh * 0.34 + w * 0.058); }
      else g.fillText(preg, w / 2, by + bh * 0.40);
      /* casillas de respuesta */
      var letras = e.respuesta.replace(/ /g, '·').split('');
      var cw2 = Math.min(w * 0.062, (bw * 0.8) / letras.length);
      letras.forEach(function (L, i) {
        var x = w / 2 + (i - (letras.length - 1) / 2) * (cw2 + 5), y = by + bh * 0.62;
        g.fillStyle = '#fff'; g.beginPath(); g.roundRect(x - cw2 / 2, y, cw2, bh * 0.30, 5); g.fill();
        if (e.fase === 'respuesta') { g.fillStyle = '#0a2a8a'; g.font = '900 ' + Math.round(cw2 * 0.72) + 'px Arial'; g.fillText(L === '·' ? '' : L, x, y + bh * 0.235); }
      });
      g.restore();
    } else if (e.fase === 'premio') {
      var mg2 = g.createLinearGradient(0, h * 0.68, 0, h * 0.94);
      mg2.addColorStop(0, '#f4f7ff'); mg2.addColorStop(0.5, '#9fb2d8'); mg2.addColorStop(1, '#eef3ff');
      g.fillStyle = mg2; g.font = '900 ' + Math.round(w * 0.16) + 'px Arial Black,Arial';
      g.fillText(fmt(Math.max(e.premio, 10000)) + '€', w / 2, h * 0.90);
    }
  }
  function vivaTex(tipo, w, h) {
    var c = D.createElement('canvas'); c.width = w || 640; c.height = h || 448;
    var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace;
    var entrada = { canvas: c, tex: t, tipo: tipo };
    dibujaViva(c.getContext('2d'), c.width, c.height, tipo, estadoVivo(6));
    anim.pantallas.push(entrada);
    return t;
  }
  function actualizarPantallas(t) {
    if (!anim.pantallas.length) return;
    if (t - (anim.ultimaPantalla || 0) < 0.12) return; /* ~8 fps: ligero para Redmi A2 */
    anim.ultimaPantalla = t;
    var e = estadoVivo(t);
    anim.pantallas.forEach(function (p) {
      dibujaViva(p.canvas.getContext('2d'), p.canvas.width, p.canvas.height, p.tipo, e);
      p.tex.needsUpdate = true;
    });
    anim.estadoVivo = e;
    var tv = root.querySelector('.tiempoVivo');
    if (tv) { var seg = Math.floor(e.tiempo), cen = Math.floor((e.tiempo - seg) * 100); tv.textContent = (seg < 10 ? '0' : '') + seg + ':' + (cen < 10 ? '0' : '') + cen; }
  }


  function logoTex(sub) {
    return tex(512, 384, function (g, w, h) {
      var gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#2f6bff'); gr.addColorStop(1, '#07163d');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ff8a00'; g.lineWidth = 12; g.beginPath(); g.arc(w / 2, 118, 74, 0, 7); g.stroke();
      g.fillStyle = '#ffd23a'; [[-34,0],[34,0]].forEach(function(p){g.save();g.translate(w/2+p[0],118);g.rotate(p[0]<0?-0.25:0.25);g.beginPath();g.ellipse(0,16,17,30,0,0,7);g.fill();[-18,-6,6,18].forEach(function(dx){g.beginPath();g.ellipse(dx,-28,6,9,0,0,7);g.fill();});g.restore();}); g.textAlign='center';
      g.fillStyle = '#fff'; g.font = '900 74px Arial Black,Arial';
      g.fillText('¡AHORA', w / 2, 258); g.fillText('CAIGO!', w / 2, 332);
      if (sub) { g.fillStyle = '#ffd23a'; g.font = '900 34px Arial'; g.fillText(sub, w / 2, 372); }
    });
  }
  function premiosTex() {
    return tex(512, 512, function (g, w, h) {
      var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8a2a00'); gr.addColorStop(0.55, '#3a1a7a'); gr.addColorStop(1, '#0b2a9a');
      g.fillStyle = gr; g.fillRect(0, 0, w, h); g.textAlign = 'center';
      var filas = [['100.000'], ['30.000', '30.000'], ['20.000', '20.000', '20.000'], ['10.000', '10.000', '10.000', '10.000'], ['5.000', '5.000', '5.000', '5.000']];
      filas.forEach(function (f, r) {
        f.forEach(function (v, i) {
          var x = w / 2 + (i - (f.length - 1) / 2) * 118, y = 52 + r * 66;
          g.fillStyle = r === 0 ? '#ffd23a' : '#eef3ff'; g.beginPath(); g.roundRect(x - 54, y - 24, 108, 46, 8); g.fill();
          g.fillStyle = '#10204a'; g.font = '900 ' + (r === 0 ? 34 : 27) + 'px Arial'; g.fillText(v, x, y + 10);
        });
      });
      [['DIMEZZA', '#e02020', 92], ['RADDOPPIA', '#0e9b4a', 256], ['PERDE TUTTO', '#ff5a8a', 420]].forEach(function (e) {
        g.fillStyle = e[1]; g.beginPath(); g.roundRect(e[2] - 78, 392, 156, 40, 8); g.fill();
        g.fillStyle = '#fff'; g.font = '900 24px Arial'; g.fillText(e[0], e[2], 420);
      });
      g.fillStyle = '#07163d'; g.beginPath(); g.roundRect(106, 446, 300, 50, 25); g.fill();
      g.fillStyle = '#ffd23a'; g.font = '900 38px Arial'; g.fillText('0 €', w / 2, 484);
    });
  }
  function chevronTex() {
    return tex(512, 256, function (g, w, h) {
      g.fillStyle = '#0b2a9a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd23a';
      for (var i = -1; i < 5; i++) {
        var x = i * 128;
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 74, h / 2); g.lineTo(x, h); g.lineTo(x + 52, h);
        g.lineTo(x + 126, h / 2); g.lineTo(x + 52, 0); g.closePath(); g.fill();
      }
    });
  }
  function anillosTex() {
    return tex(512, 512, function (g, w, h) {
      g.fillStyle = '#39415a'; g.fillRect(0, 0, w, h);
      for (var r = 240; r > 40; r -= 34) {
        g.strokeStyle = '#ffffff'; g.lineWidth = 9; g.beginPath(); g.arc(256, 256, r, 0, 7); g.stroke();
      }
      g.fillStyle = '#141824'; g.beginPath(); g.arc(256, 256, 62, 0, 7); g.fill();
      g.strokeStyle = '#e02020'; g.lineWidth = 14; g.beginPath(); g.arc(256, 256, 66, 0, 7); g.stroke();
      g.fillStyle='#fff'; [[-22,0],[22,0]].forEach(function(p){g.save();g.translate(256+p[0],256);g.rotate(p[0]<0?-0.25:0.25);g.beginPath();g.ellipse(0,12,13,23,0,0,7);g.fill();[-14,-5,5,14].forEach(function(dx){g.beginPath();g.ellipse(dx,-21,5,7,0,0,7);g.fill();});g.restore();});
    });
  }
  /* piezas comunes, parámetros por plató (no se mezclan elementos) */
  function trampillas(g, cfg) {
    var ht = huellasTex(cfg.huella, cfg.fondoTrampa);
    for (var i = 0; i < 10; i++) {
      var a = (i / 10) * Math.PI * 2 + (cfg.giro || 0);
      var x = Math.sin(a) * cfg.radio, z = Math.cos(a) * cfg.radio;
      cyl(g, mat(cfg.borde), x, 0.10, z, cfg.rTrampa + 0.09, 0.20, 36);
      var top = new T.Mesh(new T.CircleGeometry(cfg.rTrampa, 36), new T.MeshBasicMaterial({ map: ht }));
      top.rotation.x = -Math.PI / 2; top.rotation.z = -a; top.position.set(x, 0.215, z); g.add(top);
      if (cfg.indicador) {
        var ind = new T.Mesh(new T.CircleGeometry(0.30, 24), mat(0xffffff));
        var xi = Math.sin(a) * (cfg.radio - 1.25), zi = Math.cos(a) * (cfg.radio - 1.25);
        ind.position.set(xi, 0.55, zi); ind.lookAt(0, 0.55, 0); g.add(ind);
        cyl(g, mat(0x222a44), xi, 0.25, zi, 0.05, 0.5, 8);
      }
    }
  }
  function gradas(g, cfg) {
    for (var s = 0; s < cfg.filas; s++) {
      var r = cfg.r0 + s * cfg.paso, y = 0.35 + s * cfg.alto;
      for (var i = 0; i < cfg.sectores; i++) {
        var a = cfg.a0 + (i / (cfg.sectores - 1)) * cfg.amp;
        var x = Math.sin(a) * r, z = -Math.cos(a) * r;
        box(g, mat(s % 2 ? cfg.c1 : cfg.c2), x, y, z, cfg.ancho, 0.34, cfg.fondo, -a);
        if (cfg.asientos) for (var k = -1; k <= 1; k++)
          box(g, mat(cfg.asientos), x + Math.cos(a) * k * 0.85, y + 0.30, z + Math.sin(a) * k * 0.85, 0.55, 0.42, 0.16, -a);
      }
    }
  }
  function focos(g, cfg) {
    anim.beams = [];
    for (var i = 0; i < cfg.n; i++) {
      var a = cfg.a0 + (i / Math.max(1, cfg.n - 1)) * cfg.amp;
      var x = Math.sin(a) * cfg.r, z = -Math.cos(a) * cfg.r + (cfg.zoff || 0);
      var foco = new T.Mesh(new T.SphereGeometry(0.17, 14, 10), mat(cfg.color));
      foco.position.set(x, cfg.y, z); g.add(foco);
      var haz = new T.Mesh(new T.ConeGeometry(cfg.hazR, cfg.hazH, 20, 1, true),
        new T.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.16, side: T.DoubleSide, depthWrite: false }));
      haz.position.set(x * 0.72, cfg.y - cfg.hazH / 2, z * 0.72 + 1.2);
      haz.rotation.z = x * 0.035; g.add(haz); anim.beams.push(haz);
    }
  }
  function trio(g, y) {
    anim.trio = [];
    var sp = W.__trioSprites || {};
    function sprite(src, x, z, w, h, nombre) {
      if (!src) return;
      var t = new T.TextureLoader().load(src); t.colorSpace = T.SRGBColorSpace;
      var q = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, transparent: true, side: T.DoubleSide }));
      q.position.set(x, y + h / 2, z); g.add(q); anim.trio.push(q);
      var placa = plane(g, new T.MeshBasicMaterial({ map: tex(256, 72, function (c2, w2, h2) {
        c2.fillStyle = '#fff'; c2.beginPath(); c2.ellipse(128, 36, 124, 33, 0, 0, 7); c2.fill();
        c2.strokeStyle = '#ff8a00'; c2.lineWidth = 6; c2.stroke();
        c2.fillStyle = '#10204a'; c2.font = '900 34px Arial'; c2.textAlign = 'center'; c2.fillText(nombre, 128, 48);
      }), transparent: true }), x, y + 0.22, z + 0.06, 1.35, 0.38);
      anim.trio.push(placa);
    }
    sprite(sp.ikeriano, -2.5, 3.4, 1.15, 2.15, 'ikeriano');
    sprite(sp.musePresentador || sp.muse, 0, 3.9, 1.35, 1.75, 'Muse');
    var grok = new T.Mesh(new T.SphereGeometry(0.62, 28, 22), mat(0x7a2fd0));
    grok.scale.set(1, 1.18, 0.92); grok.position.set(2.5, y + 0.95, 3.4); g.add(grok); anim.trio.push(grok);
    [-0.22, 0.22].forEach(function (dx) {
      var ojo = new T.Mesh(new T.SphereGeometry(0.09, 12, 10), mat(0x14142a));
      ojo.position.set(2.5 + dx, y + 1.12, 3.4 + 0.55); g.add(ojo);
    });
    plane(g, new T.MeshBasicMaterial({ map: tex(256, 72, function (c2) {
      c2.fillStyle = '#fff'; c2.beginPath(); c2.ellipse(128, 36, 124, 33, 0, 0, 7); c2.fill();
      c2.strokeStyle = '#ff8a00'; c2.lineWidth = 6; c2.stroke();
      c2.fillStyle = '#10204a'; c2.font = '900 34px Arial'; c2.textAlign = 'center'; c2.fillText('Grok Bot', 128, 48);
    }), transparent: true }), 2.5, y + 0.22, 3.46, 1.35, 0.38);
  }

  /* ===== 1 · PIRÁMIDE DE PREMIOS (capturas 16/17) ===== */
  function buildPiramide() {
    var g = new T.Group(); scene.background = new T.Color(0x0a0e18);
    cyl(g, mat(0x59637e), 0, -0.12, 0, 11.5, 0.24, 56);
    var plat = cyl(g, mat(0x39415a), 0, 0.35, 0, 4.35, 0.7, 56);
    var top = new T.Mesh(new T.CircleGeometry(4.35, 56), new T.MeshBasicMaterial({ map: anillosTex() }));
    top.rotation.x = -Math.PI / 2; top.position.y = 0.71; g.add(top);
    trampillas(g, { radio: 6.9, rTrampa: 1.02, borde: 0xd8a400, huella: '#ffffff', fondoTrampa: '#151a2a', giro: 0.31 });
    /* escaleras con panel en V detrás de cada trampilla trasera */
    for (var i = 0; i < 5; i++) {
      var a = -1.15 + i * 0.575, x = Math.sin(a) * 9.3, z = -Math.cos(a) * 9.3;
      for (var s = 0; s < 4; s++)
        box(g, mat(s % 2 ? 0x9aa6bd : 0xc7d0e2), Math.sin(a) * (8.4 + s * 0.55), 0.3 + s * 0.42, -Math.cos(a) * (8.4 + s * 0.55), 2.0, 0.34, 0.62, -a);
      var panel = box(g, mat(0xb9c3d6), x, 2.15, z, 2.1, 2.3, 0.18, -a);
      box(g, mat(0x141824), x - Math.cos(a) * 0.42, 2.35, z - Math.sin(a) * 0.42 + 0.12, 0.16, 1.25, 0.06, -a, 0, 0.62);
      box(g, mat(0x141824), x + Math.cos(a) * 0.42, 2.35, z + Math.sin(a) * 0.42 + 0.12, 0.16, 1.25, 0.06, -a, 0, -0.62);
    }
    gradas(g, { filas: 4, r0: 11.6, paso: 0.85, alto: 0.55, sectores: 9, a0: -1.25, amp: 2.5, ancho: 2.6, fondo: 0.9, c1: 0x232a3e, c2: 0x2e3850, asientos: 0x11172a });
    /* pantalla pirámide de premios al fondo, como en la captura 17 */
    box(g, mat(0x0a0e18), 0, 5.0, -11.6, 7.6, 7.6, 0.3);
    plane(g, new T.MeshBasicMaterial({ map: vivaTex('premios', 640, 640) }), 0, 5.0, -11.42, 7.2, 7.2);
    /* columnas con tiras amarillas */
    [-7.6, -3.8, 3.8, 7.6].forEach(function (x) {
      box(g, mat(0x141824), x, 4.4, -10.6, 0.55, 6.4, 0.55);
      for (var k = 0; k < 6; k++) box(g, mat(0xffd23a), x, 2.2 + k * 0.85, -10.28, 0.58, 0.13, 0.06);
    });
    focos(g, { n: 7, a0: -1.1, amp: 2.2, r: 9.5, y: 7.6, color: 0xfff2b0, hazR: 1.5, hazH: 6.4 });
    trio(g, 0.72);
    camera.position.set(0, 7.6, 15.8); camera.lookAt(0, 1.0, -1.8);
    return g;
  }
  /* ===== 2 · MINIJUEGO CHEVRONES (capturas 18 + 24) ===== */
  function buildMinijuego() {
    var g = new T.Group(); scene.background = new T.Color(0x020b2e);
    cyl(g, mat(0x061a52), 0, -0.12, 0, 12, 0.24, 56);
    for (var i = 0; i < 12; i++) {
      var a = (i / 12) * Math.PI * 2;
      box(g, mat(0x00aaff), Math.sin(a) * 8.6, 0.02, Math.cos(a) * 8.6, 0.09, 0.04, 4.6, -a);
    }
    cyl(g, mat(0xf4f7ff), 0, 0.42, 0, 4.5, 0.84, 56);
    ring(g, mat(0x9fd8ff), 0, 0.86, 0, 4.5, 0.07);
    var ct = new T.Mesh(new T.CircleGeometry(1.35, 40), new T.MeshBasicMaterial({ map: huellasTex('#ffd23a', '#0a0f22') }));
    ct.rotation.x = -Math.PI / 2; ct.position.y = 0.86; g.add(ct);
    ring(g, mat(0xffd23a), 0, 0.87, 0, 1.38, 0.05);
    box(g, mat(0xdfe9ff), 0, 0.18, 4.85, 1.5, 0.36, 0.8);
    trampillas(g, { radio: 7.1, rTrampa: 1.05, borde: 0xbfe6ff, huella: '#ffd23a', fondoTrampa: '#0a0f22', giro: 0.31, indicador: true });
    var ch = new T.MeshBasicMaterial({ map: chevronTex() });
    plane(g, ch, -7.4, 3.6, -8.6, 7.6, 3.4, 0.38);
    plane(g, ch, 7.4, 3.6, -8.6, 7.6, 3.4, -0.38);
    plane(g, ch, -5.6, 1.15, -6.4, 5.4, 1.5, 0.30);
    plane(g, ch, 5.6, 1.15, -6.4, 5.4, 1.5, -0.30);
    box(g, mat(0x061a52), 0, 3.9, -9.4, 6.2, 4.9, 0.35);
    plane(g, new T.MeshBasicMaterial({ map: vivaTex('logo', 640, 480) }), 0, 3.9, -9.2, 5.7, 4.3);
    var techo = cyl(g, mat(0x0b2a9a), 0, 8.3, -2, 8.6, 0.35, 48);
    ring(g, mat(0x35c4ff), 0, 8.05, -2, 8.6, 0.10);
    focos(g, { n: 9, a0: -1.25, amp: 2.5, r: 8.2, y: 7.9, zoff: -1.5, color: 0xdff4ff, hazR: 1.15, hazH: 7.0 });
    trio(g, 0.86);
    camera.position.set(0, 4.6, 16.2); camera.lookAt(0, 1.9, -2.5);
    return g;
  }
  /* ===== 3 · ANILLO DE LUCES (capturas 19/20/22/23) ===== */
  function buildAnillo() {
    var g = new T.Group(); scene.background = new T.Color(0x05070f);
    anim.ledMats = []; anim.ringMats = [];
    cyl(g, mat(0x11141f), 0, -0.12, 0, 12.5, 0.24, 56);
    cyl(g, mat(0xf2f4f8), 0, 0.34, 0, 4.15, 0.68, 56);
    var ct = new T.Mesh(new T.CircleGeometry(1.25, 40), new T.MeshBasicMaterial({ map: huellasTex('#ffd23a', '#151515') }));
    ct.rotation.x = -Math.PI / 2; ct.position.y = 0.70; g.add(ct);
    ring(g, mat(0xe02020), 0, 0.71, 0, 1.28, 0.06);
    /* anillo de suelo blanco con barandilla */
    var suelo = new T.Mesh(new T.RingGeometry(4.2, 8.3, 56), mat(0xe8ebf2, { side: T.DoubleSide }));
    suelo.rotation.x = -Math.PI / 2; suelo.position.y = 0.06; g.add(suelo);
    ring(g, mat(0x9aa6bd), 0, 0.85, 0, 8.15, 0.045);
    for (var i = 0; i < 20; i++) {
      var a = (i / 20) * Math.PI * 2;
      cyl(g, mat(0x9aa6bd), Math.sin(a) * 8.15, 0.45, Math.cos(a) * 8.15, 0.04, 0.85, 6);
    }
    trampillas(g, { radio: 6.35, rTrampa: 0.98, borde: 0xe02020, huella: '#ffd23a', fondoTrampa: '#151515', giro: 0.31 });
    gradas(g, { filas: 5, r0: 10.2, paso: 0.95, alto: 0.52, sectores: 11, a0: -1.45, amp: 2.9, ancho: 2.7, fondo: 1.0, c1: 0xdfe4ee, c2: 0xc3cbdd, asientos: 0xffffff });
    /* pantalla central azul con pastillas doradas 0 / 30 */
    box(g, mat(0x0b2a9a), 0, 4.3, -10.2, 4.6, 6.2, 0.4);
    plane(g, new T.MeshBasicMaterial({ map: vivaTex('logo', 512, 640) }), 0, 4.3, -9.97, 4.2, 5.7);
    /* anillo superior segmentado + tiras LED perimetrales (cambian de color) */
    var ringMat = mat(0xf2f4f8); anim.ringMats.push(ringMat);
    for (var s = 0; s < 8; s++) {
      var seg = new T.Mesh(new T.TorusGeometry(7.4, 0.85, 4, 18, 0.62), ringMat);
      seg.rotation.x = Math.PI / 2; seg.rotation.z = s * (Math.PI * 2 / 8);
      seg.position.set(0, 7.15, -1.6); seg.scale.z = 0.55; g.add(seg);
    }
    [5.6, 6.7].forEach(function (y, k) {
      var m = mat(k ? 0x35c4ff : 0xff2fb3); anim.ledMats.push(m);
      ring(g, m, 0, y, -1.6, 10.9, 0.10);
    });
    /* truss de techo con focos de colores */
    for (var t = -3; t <= 3; t++) {
      box(g, mat(0x3a4358), t * 2.6, 8.9, -4.5, 0.28, 0.28, 7.5);
      box(g, mat(0x3a4358), 0, 8.9, -4.5 + t * 1.7, 17, 0.24, 0.24);
    }
    focos(g, { n: 8, a0: -1.2, amp: 2.4, r: 8.6, y: 8.4, zoff: -1.2, color: 0xffe9a8, hazR: 1.35, hazH: 7.4 });
    trio(g, 0.70);
    camera.position.set(0, 6.4, 16.8); camera.lookAt(0, 1.7, -2.2);
    return g;
  }
  /* ===== 4 · CAMPEÓN EDITION (captura 21) ===== */
  function buildCampeon() {
    var g = new T.Group(); scene.background = new T.Color(0x03050c);
    cyl(g, mat(0x0d1220), 0, -0.12, 0, 12.5, 0.24, 56);
    cyl(g, mat(0xf6f9ff), 0, 0.36, 0, 4.3, 0.72, 56);
    var ct = new T.Mesh(new T.CircleGeometry(1.3, 40), new T.MeshBasicMaterial({ map: huellasTex('#ffd23a', '#10182e') }));
    ct.rotation.x = -Math.PI / 2; ct.position.y = 0.74; g.add(ct);
    ring(g, mat(0xe02020), 0, 0.75, 0, 1.33, 0.06);
    var suelo = new T.Mesh(new T.RingGeometry(4.35, 8.6, 56), mat(0xeef4ff, { side: T.DoubleSide }));
    suelo.rotation.x = -Math.PI / 2; suelo.position.y = 0.05; g.add(suelo);
    trampillas(g, { radio: 6.7, rTrampa: 1.08, borde: 0xe02020, huella: '#ffd23a', fondoTrampa: '#10182e', giro: 0.31, indicador: true });
    gradas(g, { filas: 5, r0: 10.4, paso: 0.95, alto: 0.55, sectores: 11, a0: -1.5, amp: 3.0, ancho: 2.8, fondo: 1.0, c1: 0xbfe3ff, c2: 0x8fc9f2, asientos: 0xeaf6ff });
    /* pantalla Campeón Edition + pantallas logo laterales */
    box(g, mat(0x0a0e18), -1.6, 4.5, -10.6, 6.6, 4.6, 0.35);
    plane(g, new T.MeshBasicMaterial({ map: vivaTex('campeon', 640, 448) }), -1.6, 4.5, -10.4, 6.2, 4.3);
    plane(g, new T.MeshBasicMaterial({ map: vivaTex('logo', 512, 384) }), -8.3, 4.7, -8.2, 4.6, 3.3, 0.55);
    plane(g, new T.MeshBasicMaterial({ map: vivaTex('logo', 512, 384) }), 7.9, 5.2, -9.0, 3.4, 2.5, -0.45);
    plane(g, new T.MeshBasicMaterial({ map: vivaTex('premios', 512, 512) }), 5.4, 5.6, -10.8, 2.5, 2.5, -0.2);
    /* truss superior con focos */
    for (var t = -3; t <= 3; t++) {
      box(g, mat(0x8fb2d8), t * 2.7, 9.0, -3.6, 0.16, 0.16, 8.5);
      box(g, mat(0x8fb2d8), 0, 9.0, -3.6 + t * 1.8, 18, 0.14, 0.14);
    }
    focos(g, { n: 9, a0: -1.3, amp: 2.6, r: 9.0, y: 8.6, zoff: -1.0, color: 0xfff6d8, hazR: 1.25, hazH: 7.8 });
    /* cañones de luz en el suelo, como en la captura */
    [[-6.4, 5.6], [6.4, 5.6]].forEach(function (p) {
      var can = cyl(g, mat(0x141824), p[0], 0.75, p[1], 0.34, 1.15, 18);
      can.rotation.z = p[0] < 0 ? -0.7 : 0.7;
    });
    trio(g, 0.74);
    camera.position.set(0, 7.4, 16.6); camera.lookAt(0, 1.2, -2.0);
    return g;
  }
  var BUILDERS = [buildPiramide, buildMinijuego, buildAnillo, buildCampeon];
  var LUCES = [0x35c4ff, 0xff2fb3, 0x22e07a];
  function luz(ix) {
    luzIx = ((ix % 3) + 3) % 3;
    anim.ledMats.forEach(function (m, k) { m.color.setHex(LUCES[(luzIx + k) % 3]); });
    anim.ringMats.forEach(function (m) { m.color.setHex(luzIx === 0 ? 0xf2f4f8 : LUCES[luzIx]); });
    return ['azul', 'magenta', 'verde'][luzIx];
  }
  function abrir(ix, conVoz) {
    T = three(); if (!T) return false;
    ixActual = ((ix % PLATOS.length) + PLATOS.length) % PLATOS.length;
    if (!renderer) {
      renderer = new T.WebGLRenderer({ antialias: true });
      renderer.setPixelRatio(Math.min(2, W.devicePixelRatio || 1));
      root.insertBefore(renderer.domElement, root.firstChild);
    }
    var w = root.clientWidth || 800, h = root.clientHeight || 360;
    renderer.setSize(w, h, false);
    scene = new T.Scene();
    camera = new T.PerspectiveCamera(52, w / h, 0.1, 120);
    anim.pantallas = []; anim.ultimaPantalla = 0;
    scene.add(BUILDERS[ixActual]());
    root.classList.add('on'); D.body.classList.add('platoOn');
    sel.querySelectorAll('button').forEach(function (b, i) { b.classList.toggle('act', i === ixActual); });
    faldon.textContent = '🏟️ ' + PLATOS[ixActual].nombre + ' · ikeriano · Muse · Grok Bot';
    luz(0);
    if (raf) cancelAnimationFrame(raf);
    var t0 = performance.now();
    (function loop() {
      raf = requestAnimationFrame(loop);
      var t = (performance.now() - t0) / 1000;
      anim.beams.forEach(function (b, i) { b.rotation.z = Math.sin(t * 0.7 + i) * 0.10; b.material.opacity = 0.12 + Math.abs(Math.sin(t + i)) * 0.10; });
      anim.trio.forEach(function (q, i) { if (q.geometry && q.geometry.type === 'PlaneGeometry' && q.material.transparent) q.position.y += Math.sin(t * 2.4 + i * 1.4) * 0.0016; });
      actualizarPantallas(t);
      renderer.render(scene, camera);
    })();
    if (conVoz && W.__trioHablar) W.__trioHablar(PLATOS[ixActual].voz);
    return PLATOS[ixActual].nombre;
  }
  function cerrar() {
    root.classList.remove('on'); D.body.classList.remove('platoOn');
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }
  W.__platos3d = { abrir: abrir, cerrar: cerrar, luz: luz, lista: PLATOS.map(function (p) { return p.nombre; }),
    actual: function () { return { ix: ixActual, nombre: PLATOS[ixActual].nombre, abierto: root.classList.contains('on'), pantallasVivas: anim.pantallas.length, estadoVivo: anim.estadoVivo }; } };
})();
