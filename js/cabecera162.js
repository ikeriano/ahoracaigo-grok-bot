/* v1.62 · Cuatro cabeceras 3D, elegibles en Opciones para cualquier programa.
   introStyle: trampilla_plato | clasica_plana | neon_cenital | acierta_abismo */
(function () {
  const W = window;
  const CLAVE = 'introStyle';
  const DEF = 'trampilla_plato';
  const ESTILOS = [
    ['trampilla_plato', 'Completa 3D: caída + barrido de plató'],
    ['clasica_plana', 'Clásica TV 2011–2018'],
    ['neon_cenital', 'Moderna 2019–2021: túnel rojo + caída'],
    ['acierta_abismo', 'Especial ¡Acierta o Abismo!']
  ];
  const DUR = {
    trampilla_plato: 12,
    clasica_plana: 7.2,
    neon_cenital: 7.5,
    acierta_abismo: 9.8
  };

  let corriendo = false;
  let ultimoFin = 0;
  let fase = '';
  let estiloActual = DEF;
  let tActual = 0;
  let congelado = null;
  let saltarAhora = null;

  function three() {
    try {
      const a = W.__ac159 && W.__ac159();
      if (a && a.T) return a.T;
    } catch (e) { }
    return W.THREE || null;
  }

  function eng() {
    try {
      const a = W.__ac159 && W.__ac159();
      return (a && a.Oe) || W.Xe || null;
    } catch (e) { return W.Xe || null; }
  }

  function estiloLeido() {
    try {
      const v = localStorage.getItem(CLAVE);
      if (ESTILOS.some(([id]) => id === v)) return v;
    } catch (e) { }
    try {
      if ((localStorage.getItem('ac_etapa') || '2021') === '2021') return 'acierta_abismo';
    } catch (e) { }
    return DEF;
  }

  function guardarEstilo(v) {
    const id = ESTILOS.some(([x]) => x === v) ? v : DEF;
    try { localStorage.setItem(CLAVE, id); } catch (e) { }
    return id;
  }

  const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const lerp = (a, b, k) => a + (b - a) * k;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  function tex(T, w, h, draw) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace || t.colorSpace;
    t.anisotropy = 4;
    return t;
  }

  function letra(T, ch, size, estira) {
    const g = new T.Group();
    const fuente = '900 200px Arial Black, Arial, sans-serif';
    const medida = document.createElement('canvas').getContext('2d');
    medida.font = fuente;
    const ancho = Math.max(28, medida.measureText(ch).width);
    const cw = Math.ceil(ancho + 40), chh = 260;
    const mapa = tex(T, cw, chh, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = fuente;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 12;
      const borde = ctx.createLinearGradient(0, 0, w, h);
      borde.addColorStop(0, '#ffffff');
      borde.addColorStop(0.5, '#9aa3b2');
      borde.addColorStop(1, '#e8eef6');
      ctx.strokeStyle = borde;
      ctx.strokeText(ch, w / 2, h / 2 + 8);
      const gr = ctx.createLinearGradient(0, 16, w * 0.15, h - 8);
      gr.addColorStop(0, '#ffffff');
      gr.addColorStop(0.22, '#f7f9fc');
      gr.addColorStop(0.48, '#c5ceda');
      gr.addColorStop(0.62, '#8e99a8');
      gr.addColorStop(0.78, '#eef2f7');
      gr.addColorStop(1, '#aeb8c6');
      ctx.fillStyle = gr;
      ctx.fillText(ch, w / 2, h / 2 + 8);
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(ch, w / 2 - 1, h / 2 + 2);
      ctx.globalAlpha = 1;
    });
    const lado = tex(T, cw, chh, (ctx, w, h) => {
      ctx.font = fuente;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#7d8796';
      ctx.fillText(ch, w / 2, h / 2 + 8);
    });
    const geo = new T.PlaneGeometry(size * cw / chh, size);
    for (let i = 12; i >= 1; i--) {
      const k = 0.28 + 0.045 * i;
      const m = new T.Mesh(geo, new T.MeshBasicMaterial({
        map: lado, transparent: true, alphaTest: 0.38, side: T.DoubleSide,
        color: new T.Color(k, k + 0.02, k + 0.05)
      }));
      m.position.z = -i * size * 0.026;
      g.add(m);
    }
    const cara = new T.Mesh(geo, new T.MeshBasicMaterial({
      map: mapa, transparent: false, alphaTest: 0.4, side: T.DoubleSide, depthWrite: true
    }));
    cara.renderOrder = 4;
    g.add(cara);
    g.userData.ancho = size * (ancho + 10) / chh;
    if (estira && estira !== 1) g.scale.y = estira;
    g.userData.alto = size * (estira || 1);
    return g;
  }

  function letraAlta(T, ch, alto) {
    const base = alto / 1.72;
    return letra(T, ch, base, 1.72);
  }

  function lockup2d(g, cx, cy, escala, linea1, linea2) {
    const alto = 168 * escala;
    const palabra = 62 * escala;
    g.save();
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineJoin = 'round';
    const metal = (txt, x, y, px, sx) => {
      g.save();
      g.translate(x, y);
      g.scale(sx || 1, sx ? 1.72 : 1);
      g.font = '900 ' + px + 'px Arial Black, Arial, sans-serif';
      g.lineWidth = Math.max(4, px * 0.08);
      g.strokeStyle = '#d5dbe6';
      g.strokeText(txt, 0, 0);
      const gr = g.createLinearGradient(0, -px * 0.5, 0, px * 0.5);
      gr.addColorStop(0, '#ffffff');
      gr.addColorStop(0.45, '#d5dde8');
      gr.addColorStop(1, '#9aa6b6');
      g.fillStyle = gr;
      g.fillText(txt, 0, 0);
      g.restore();
    };
    g.font = '900 ' + palabra + 'px Arial Black, Arial, sans-serif';
    const ancho = Math.max(g.measureText(linea1).width, g.measureText(linea2).width);
    metal('¡', cx - ancho / 2 - 28 * escala, cy, palabra * 0.92, 1);
    metal('!', cx + ancho / 2 + 28 * escala, cy, palabra * 0.92, 1);
    metal(linea1, cx, cy - alto * 0.22, palabra);
    metal(linea2, cx, cy + alto * 0.24, palabra);
    g.restore();
  }

  function lockupAbismo2d(g, cx, cy, escala) {
    const palabra = 48 * escala;
    g.save();
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '900 ' + palabra + 'px Arial Black, Arial, sans-serif';
    const ancho = Math.max(g.measureText('ACIERTA').width, g.measureText('ABISMO').width);
    const metal = (txt, x, y, px, alto) => {
      g.save();
      g.translate(x, y);
      if (alto) g.scale(1, 1.72);
      g.font = '900 ' + px + 'px Arial Black, Arial, sans-serif';
      g.lineWidth = 4;
      g.strokeStyle = '#d5dbe6';
      g.strokeText(txt, 0, 0);
      g.fillStyle = '#f4f7fb';
      g.fillText(txt, 0, 0);
      g.restore();
    };
    metal('¡', cx - ancho / 2 - 22 * escala, cy, palabra * 0.9, true);
    metal('!', cx + ancho / 2 + 22 * escala, cy, palabra * 0.9, true);
    metal('ACIERTA', cx, cy - 36 * escala, palabra);
    metal('ABISMO', cx, cy + 38 * escala, palabra);
    g.fillStyle = '#e8eef6';
    g.fillRect(cx - ancho * 0.42, cy - 2, ancho * 0.32, 3);
    g.fillRect(cx + ancho * 0.1, cy - 2, ancho * 0.32, 3);
    metal('o', cx, cy, palabra * 0.42);
    g.restore();
  }

  function fila(T, texto, size) {
    const g = new T.Group();
    const letras = [];
    let x = 0;
    for (const ch of texto) {
      if (ch === ' ') { x += size * 0.34; continue; }
      const L = letra(T, ch, size);
      x += L.userData.ancho / 2;
      L.position.x = x;
      x += L.userData.ancho / 2 + size * 0.025;
      letras.push(L);
      g.add(L);
    }
    letras.forEach((L) => { L.position.x -= x / 2; });
    g.userData.ancho = x;
    g.userData.letras = letras;
    return g;
  }

  function logoAhora(T, escala) {
    const s = escala || 1;
    const g = new T.Group();
    const arriba = fila(T, 'AHORA', 0.78 * s);
    const abajo = fila(T, 'CAIGO', 0.86 * s);
    arriba.position.set(0, 0.46 * s, 0);
    abajo.position.set(0, -0.48 * s, 0);
    const alto = 1.92 * s;
    const abre = letraAlta(T, '¡', alto);
    const cierra = letraAlta(T, '!', alto);
    const ancho = Math.max(arriba.userData.ancho, abajo.userData.ancho);
    abre.position.set(-ancho / 2 - 0.34 * s, -0.02 * s, 0);
    cierra.position.set(ancho / 2 + 0.34 * s, -0.02 * s, 0);
    g.add(abre, arriba, abajo, cierra);
    g.userData.piezas = [abre, ...arriba.userData.letras, ...abajo.userData.letras, cierra];
    g.userData.ancho = ancho + 1.2 * s;
    return g;
  }

  function logoAcierta(T) {
    const g = new T.Group();
    const arriba = fila(T, 'ACIERTA', 0.58);
    const abajo = fila(T, 'ABISMO', 0.62);
    const o = letra(T, 'o', 0.28);
    arriba.position.set(0, 0.46, 0);
    abajo.position.set(0, -0.5, 0);
    o.position.set(0, -0.02, 0.04);
    const barra = new T.Mesh(
      new T.BoxGeometry(Math.max(arriba.userData.ancho, abajo.userData.ancho) * 0.92, 0.045, 0.06),
      new T.MeshBasicMaterial({ color: 0xd5dde8 })
    );
    barra.position.set(0, -0.02, 0.02);
    const abre = letraAlta(T, '¡', 1.78);
    const cierra = letraAlta(T, '!', 1.78);
    const ancho = Math.max(arriba.userData.ancho, abajo.userData.ancho);
    abre.position.set(-ancho / 2 - 0.3, -0.02, 0);
    cierra.position.set(ancho / 2 + 0.3, -0.02, 0);
    g.add(abre, arriba, barra, o, abajo, cierra);
    g.userData.piezas = [abre, ...arriba.userData.letras, o, ...abajo.userData.letras, cierra];
    g.userData.ancho = ancho + 1.1;
    return g;
  }

  function piesDibujo(g, cx, cy, s, col) {
    g.fillStyle = col;
    const pie = (x, y, rot) => {
      g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
      g.beginPath(); g.ellipse(0, 10, 15, 24, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(-11, -18, 4.6, 5.6, -0.4, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(-3.5, -24, 4.8, 6.2, -0.12, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(4.5, -24, 4.8, 6.2, 0.12, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(12, -18, 4.2, 5.4, 0.4, 0, Math.PI * 2); g.fill();
      g.restore();
    };
    pie(cx - 34 * s, cy + 6 * s, -0.16);
    pie(cx + 36 * s, cy + 6 * s, 0.16);
  }

  function iconoHuellasTex(T, fondo) {
    return tex(T, 512, 512, (g, w) => {
      g.clearRect(0, 0, w, w);
      if (fondo) {
        g.fillStyle = fondo;
        g.beginPath(); g.arc(w / 2, w / 2, w * 0.48, 0, Math.PI * 2); g.fill();
      }
      const grd = g.createRadialGradient(w * 0.42, w * 0.38, 20, w / 2, w / 2, w * 0.46);
      grd.addColorStop(0, '#fff3a0');
      grd.addColorStop(0.55, '#ffd23a');
      grd.addColorStop(1, '#f0b400');
      g.fillStyle = grd;
      g.beginPath(); g.arc(w / 2, w / 2, w * 0.46, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#1a1408';
      g.lineWidth = 10;
      g.beginPath(); g.moveTo(w / 2, w * 0.08); g.lineTo(w / 2, w * 0.92); g.stroke();
      piesDibujo(g, w / 2, w / 2 + 8, 1.55, '#1a1408');
    });
  }

  function huellaSueloTex(T) {
    return tex(T, 256, 256, (g, w) => {
      g.fillStyle = '#12141c';
      g.beginPath(); g.arc(w / 2, w / 2, w / 2, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#f0c42a'; g.lineWidth = 7;
      g.beginPath(); g.moveTo(w / 2, 10); g.lineTo(w / 2, w - 10); g.stroke();
      piesDibujo(g, w / 2, w * 0.52, 0.72, '#ffd23a');
    });
  }

  function chevronTex(T) {
    const t = tex(T, 1024, 256, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, '#1d62f0');
      gr.addColorStop(1, '#0b2fbe');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      for (let x = -40; x < w + 40; x += 150) {
        g.fillStyle = '#ffd23a';
        g.beginPath();
        g.moveTo(x, 28);
        g.lineTo(x + 62, 28);
        g.lineTo(x + 118, h / 2);
        g.lineTo(x + 62, h - 28);
        g.lineTo(x, h - 28);
        g.lineTo(x + 56, h / 2);
        g.closePath();
        g.fill();
        g.fillStyle = '#1a4fd8';
        g.beginPath();
        g.moveTo(x + 78, 48);
        g.lineTo(x + 118, 48);
        g.lineTo(x + 158, h / 2);
        g.lineTo(x + 118, h - 48);
        g.lineTo(x + 78, h - 48);
        g.lineTo(x + 118, h / 2);
        g.closePath();
        g.fill();
      }
      g.fillStyle = '#8ad4ff';
      g.fillRect(0, 0, w, 10);
      g.fillStyle = '#07143a';
      g.fillRect(0, h - 12, w, 12);
    });
    t.wrapS = T.RepeatWrapping;
    t.repeat.set(7, 1);
    return t;
  }

  function tunelTex(T, modo) {
    return tex(T, 512, 512, (g, w) => {
      if (modo === 'rojo') {
        g.fillStyle = '#6a0810';
        g.fillRect(0, 0, w, w);
        for (let i = 0; i < 28; i++) {
          g.strokeStyle = i % 2 ? 'rgba(255,80,60,.55)' : 'rgba(255,180,80,.28)';
          g.lineWidth = 8 + (i % 4) * 5;
          g.beginPath();
          g.moveTo((i * 47) % w, 0);
          g.lineTo((i * 47 + 80) % w, w);
          g.stroke();
        }
      } else if (modo === 'azulblanco') {
        const grd = g.createLinearGradient(0, 0, w, w);
        grd.addColorStop(0, '#dce9ff');
        grd.addColorStop(0.5, '#3a78ff');
        grd.addColorStop(1, '#f4f8ff');
        g.fillStyle = grd;
        g.fillRect(0, 0, w, w);
        g.strokeStyle = 'rgba(255,255,255,.55)';
        for (let i = 0; i < 18; i++) {
          g.lineWidth = 3;
          g.beginPath(); g.arc(w / 2, w / 2, 20 + i * 14, 0, Math.PI * 2); g.stroke();
        }
      } else if (modo === 'celeste') {
        g.fillStyle = '#7ec8ff';
        g.fillRect(0, 0, w, w);
        g.fillStyle = 'rgba(255,255,255,.22)';
        for (let i = 0; i < 16; i++) g.fillRect((i * 37) % w, 0, 10, w);
      } else {
        const grd = g.createRadialGradient(w / 2, w / 2, 10, w / 2, w / 2, w * 0.7);
        grd.addColorStop(0, '#12306a');
        grd.addColorStop(0.45, '#071433');
        grd.addColorStop(1, '#02040c');
        g.fillStyle = grd;
        g.fillRect(0, 0, w, w);
        g.strokeStyle = 'rgba(80,140,255,.28)';
        for (let i = 1; i < 10; i++) {
          g.lineWidth = 2;
          g.beginPath(); g.arc(w / 2, w / 2, i * 24, 0, Math.PI * 2); g.stroke();
        }
      }
    });
  }

  function pantallaLogoTex(T, texto) {
    return tex(T, 1024, 512, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, '#1a5cff');
      gr.addColorStop(1, '#0a2a9a');
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#ffd23a';
      g.beginPath(); g.arc(w / 2, h * 0.2, 42, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#1a1408'; g.lineWidth = 5;
      g.beginPath(); g.moveTo(w / 2, h * 0.12); g.lineTo(w / 2, h * 0.28); g.stroke();
      const acierta = /ACIERTA/i.test(texto || '');
      if (acierta) lockupAbismo2d(g, w / 2, h * 0.66, 0.72);
      else lockup2d(g, w / 2, h * 0.64, 0.92, 'AHORA', 'CAIGO');
    });
  }

  function iconoGrupo(T) {
    const g = new T.Group();
    const disco = new T.Mesh(
      new T.CircleGeometry(1.15, 64),
      new T.MeshBasicMaterial({ map: iconoHuellasTex(T), transparent: true, side: T.DoubleSide })
    );
    const aro = new T.Mesh(
      new T.TorusGeometry(1.2, 0.045, 10, 64),
      new T.MeshBasicMaterial({ color: 0xffe27a })
    );
    g.add(disco, aro);
    return g;
  }

  function trampillaGrupo(T, radio) {
    const g = new T.Group();
    const mapa = huellaSueloTex(T);
    const mat = new T.MeshBasicMaterial({ map: mapa, side: T.DoubleSide });
    const izq = new T.Mesh(new T.CircleGeometry(radio, 40, Math.PI / 2, Math.PI), mat);
    const der = new T.Mesh(new T.CircleGeometry(radio, 40, -Math.PI / 2, Math.PI), mat);
    izq.rotation.x = -Math.PI / 2;
    der.rotation.x = -Math.PI / 2;
    izq.position.y = 0.02;
    der.position.y = 0.02;
    const borde = new T.Mesh(
      new T.TorusGeometry(radio + 0.04, 0.045, 10, 64),
      new T.MeshBasicMaterial({ color: 0xd8dee8 })
    );
    borde.rotation.x = Math.PI / 2;
    const abismo = new T.Mesh(
      new T.CircleGeometry(radio * 0.98, 40),
      new T.MeshBasicMaterial({ color: 0x000000 })
    );
    abismo.rotation.x = -Math.PI / 2;
    abismo.position.y = -0.02;
    const pozo = new T.Mesh(
      new T.CylinderGeometry(radio * 0.96, radio * 0.7, 2.4, 32, 1, true),
      new T.MeshBasicMaterial({ color: 0x050508, side: T.BackSide })
    );
    pozo.position.y = -1.2;
    const rim = new T.Mesh(
      new T.TorusGeometry(radio * 0.92, 0.055, 12, 64),
      new T.MeshBasicMaterial({ color: 0x3ad8ff })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.03;
    rim.visible = true;
    const luz = new T.PointLight(0xff2a22, 0, 6);
    luz.position.y = -0.3;
    g.add(abismo, pozo, rim, izq, der, borde, luz);
    g.userData.abrir = (k) => {
      const a = clamp(k, 0, 1);
      izq.rotation.z = a * 0.15;
      der.rotation.z = -a * 0.15;
      izq.position.x = -a * radio * 1.15;
      der.position.x = a * radio * 1.15;
      izq.position.y = 0.02 + a * 0.08;
      der.position.y = 0.02 + a * 0.08;
      rim.visible = true;
      rim.material.color.setHex(a > 0.12 ? 0xff2424 : 0x3ad8ff);
      luz.color.setHex(a > 0.12 ? 0xff2a22 : 0x3ad8ff);
      luz.intensity = a > 0.12 ? a * 8 : 1.4;
      borde.visible = a < 0.85;
    };
    g.userData.abrir(0);
    return g;
  }

  function platoClasico(T, opts) {
    const o = opts || {};
    const s = new T.Group();
    const suelo = new T.Mesh(
      new T.CircleGeometry(16, 72),
      new T.MeshPhongMaterial({ color: o.suelo || 0xb7c0cc, shininess: 50, specular: 0x8899aa })
    );
    suelo.rotation.x = -Math.PI / 2;
    s.add(suelo);

    if (o.chevrons !== false) {
      const muro = new T.Mesh(
        new T.CylinderGeometry(12.2, 12.2, 3.4, 80, 1, true, Math.PI * 0.15, Math.PI * 1.7),
        new T.MeshBasicMaterial({ map: chevronTex(T), side: T.BackSide })
      );
      muro.position.y = 1.7;
      s.add(muro);
    }

    const tarima = new T.Mesh(
      new T.CylinderGeometry(2.35, 2.55, 0.32, 48),
      new T.MeshPhongMaterial({ color: 0xe8edf4, shininess: 70 })
    );
    tarima.position.y = 0.16;
    s.add(tarima);

    const centro = trampillaGrupo(T, 1.22);
    centro.position.y = 0.33;
    s.add(centro);
    s.userData.centro = centro;

    const huella = huellaSueloTex(T);
    s.userData.pods = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI * 0.92 + (i / 9) * Math.PI * 1.84;
      const R = 6.4;
      const pod = new T.Group();
      const base = new T.Mesh(
        new T.CylinderGeometry(0.78, 0.86, 0.28, 28),
        new T.MeshPhongMaterial({ color: 0x2a2e38, shininess: 40 })
      );
      base.position.y = 0.14;
      const tapa = new T.Mesh(
        new T.CircleGeometry(0.62, 28),
        new T.MeshBasicMaterial({ map: huella })
      );
      tapa.rotation.x = -Math.PI / 2;
      tapa.position.y = 0.29;
      const aro = new T.Mesh(
        new T.TorusGeometry(0.7, 0.035, 8, 28),
        new T.MeshBasicMaterial({ color: 0xe01820 })
      );
      aro.rotation.x = Math.PI / 2;
      aro.position.y = 0.3;
      pod.add(base, tapa, aro);
      pod.position.set(Math.sin(a) * R, 0, Math.cos(a) * R);
      s.add(pod);
      s.userData.pods.push(pod);
    }

    for (let fila = 0; fila < 3; fila++) {
      const grada = new T.Mesh(
        new T.CylinderGeometry(13.4 + fila * 0.7, 13.6 + fila * 0.7, 0.55, 48, 1, true, Math.PI * 0.05, Math.PI * 0.9),
        new T.MeshPhongMaterial({ color: fila % 2 ? 0x1a2748 : 0x24325a, side: T.DoubleSide })
      );
      grada.position.set(0, 0.4 + fila * 0.55, 0);
      grada.rotation.y = Math.PI;
      grada.visible = false;
      s.add(grada);
      for (let k = 0; k < 14; k++) {
        const ang = Math.PI * 1.08 + (k / 13) * Math.PI * 0.84;
        const butaca = new T.Mesh(
          new T.BoxGeometry(0.38, 0.42, 0.38),
          new T.MeshPhongMaterial({ color: k % 3 ? 0xc42828 : 0x1d3f9a })
        );
        const rr = 13.1 + fila * 0.72;
        butaca.position.set(Math.sin(ang) * rr, 0.85 + fila * 0.55, Math.cos(ang) * rr);
        s.add(butaca);
      }
    }

    const pantalla = new T.Mesh(
      new T.PlaneGeometry(5.4, 2.7),
      new T.MeshBasicMaterial({ map: pantallaLogoTex(T, o.pantalla || '¡AHORA CAIGO!') })
    );
    pantalla.position.set(0, 3.3, -11.4);
    s.add(pantalla);
    const marco = new T.Mesh(
      new T.BoxGeometry(5.8, 3.05, 0.18),
      new T.MeshPhongMaterial({ color: 0x1a2a55 })
    );
    marco.position.set(0, 3.3, -11.55);
    s.add(marco);

    for (let i = 0; i < 6; i++) {
      const foco = new T.Mesh(
        new T.CylinderGeometry(0.08, 0.14, 0.28, 10),
        new T.MeshBasicMaterial({ color: 0xfff2c4 })
      );
      const a = (i / 6) * Math.PI * 2;
      foco.position.set(Math.sin(a) * 7.4, 4.6, Math.cos(a) * 7.4);
      s.add(foco);
    }
    return s;
  }

  function platoNeon(T) {
    const s = new T.Group();
    const suelo = new T.Mesh(
      new T.CircleGeometry(12, 64),
      new T.MeshPhongMaterial({ color: 0x1470ff, emissive: 0x0a3aaa, shininess: 80 })
    );
    suelo.rotation.x = -Math.PI / 2;
    s.add(suelo);
    const podio = new T.Mesh(
      new T.CylinderGeometry(1.5, 1.7, 0.38, 40),
      new T.MeshPhongMaterial({ color: 0x3aa0ff, emissive: 0x1450c8, shininess: 90 })
    );
    podio.position.y = 0.19;
    s.add(podio);
    const centro = trampillaGrupo(T, 0.95);
    centro.position.y = 0.4;
    s.add(centro);
    s.userData.centro = centro;
    const lineaMat = new T.MeshBasicMaterial({ color: 0xffe14a });
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const R = 5.4;
      const x = Math.sin(a) * R, z = Math.cos(a) * R;
      const largo = Math.hypot(x, z) - 1.6;
      const linea = new T.Mesh(new T.BoxGeometry(0.08, 0.04, largo), lineaMat);
      linea.position.set(x * 0.52, 0.05, z * 0.52);
      linea.lookAt(x, 0.05, z);
      s.add(linea);
      const glow = new T.Mesh(
        new T.BoxGeometry(0.16, 0.02, largo),
        new T.MeshBasicMaterial({ color: 0xfff1a0, transparent: true, opacity: 0.45 })
      );
      glow.position.copy(linea.position);
      glow.rotation.copy(linea.rotation);
      s.add(glow);
      const trap = new T.Mesh(
        new T.CylinderGeometry(0.72, 0.78, 0.16, 28),
        new T.MeshPhongMaterial({ color: 0x0b3fbe, emissive: 0x082868 })
      );
      trap.position.set(x, 0.1, z);
      s.add(trap);
      const aro = new T.Mesh(
        new T.TorusGeometry(0.62, 0.04, 8, 28),
        new T.MeshBasicMaterial({ color: 0xffe14a })
      );
      aro.rotation.x = Math.PI / 2;
      aro.position.set(x, 0.2, z);
      s.add(aro);
    }
    const anillo = new T.Mesh(
      new T.TorusGeometry(5.4, 0.05, 8, 80),
      new T.MeshBasicMaterial({ color: 0xffe14a })
    );
    anillo.rotation.x = Math.PI / 2;
    anillo.position.y = 0.06;
    s.add(anillo);
    return s;
  }

  function luces(T, scene) {
    scene.add(new T.AmbientLight(0xffffff, 0.72));
    const key = new T.DirectionalLight(0xffffff, 1.05);
    key.position.set(3, 6, 5);
    scene.add(key);
    const fill = new T.DirectionalLight(0x88bbff, 0.45);
    fill.position.set(-4, 2, 3);
    scene.add(fill);
  }

  function vueloLetras(T, scene, chars, opts) {
    const o = opts || {};
    const lista = [];
    chars.forEach((ch, i) => {
      const L = letra(T, ch, (o.size || 1.05) + (i % 3) * 0.12);
      const a = i * 0.85;
      const r = (o.radio || 1.2) + (i % 4) * 0.28;
      L.position.set(Math.cos(a) * r, Math.sin(a * 1.25) * (o.alto || 0.8), (o.z0 || -4) - (i % 5) * 0.35);
      L.rotation.set((i % 5) * 0.35, (i % 3) * 0.6, (i % 4) * 0.4);
      L.userData.spin = [(i % 2 ? 1 : -1) * (0.9 + (i % 3) * 0.2), 0.7 + (i % 4) * 0.18];
      L.userData.z0 = L.position.z;
      L.userData.x0 = L.position.x;
      L.userData.y0 = L.position.y;
      scene.add(L);
      lista.push(L);
    });
    return lista;
  }

  function css() {
    if (document.getElementById('intro162css')) return;
    const s = document.createElement('style');
    s.id = 'intro162css';
    s.textContent = '#introSel{flex-wrap:wrap;gap:8px}'
      + '#introSel select{flex:1;min-width:220px;max-width:100%;font:800 12px Arial,Roboto,sans-serif;color:#fff;background:#14328cd9;border:2px solid #5f8fdf;border-radius:12px;padding:7px 8px}'
      + '#introVer{font:800 12px Arial,sans-serif;border:0;border-radius:12px;padding:8px 12px;background:#ffd23a;color:#1a1400;cursor:pointer}';
    document.head.appendChild(s);
  }

  function ponerSelector() {
    const menu = document.getElementById('menu');
    if (!menu || menu.querySelector('#introSel')) return;
    if (!/Opciones|Calidad gráfica/.test(menu.textContent || '')) return;
    css();
    const labels = menu.querySelectorAll('label');
    let ancla = null;
    for (const lab of labels) {
      if (/Mosca de Antena 3/.test(lab.textContent || '')) { ancla = lab.parentElement; break; }
    }
    if (!ancla) {
      for (const lab of labels) {
        if (/Calidad gráfica/.test(lab.textContent || '')) { ancla = lab.parentElement; break; }
      }
    }
    if (!ancla || !ancla.parentElement) return;
    const row = document.createElement('div');
    row.className = 'orow';
    row.id = 'introSel';
    const lab = document.createElement('label');
    lab.textContent = 'Cabecera / Intro 3D';
    const sel = document.createElement('select');
    sel.id = 'introEstilo';
    sel.setAttribute('aria-label', 'Cabecera / Intro 3D');
    const actual = estiloLeido();
    ESTILOS.forEach(([v, txt]) => {
      const o = document.createElement('option');
      o.value = v;
      o.textContent = txt;
      if (v === actual) o.selected = true;
      sel.appendChild(o);
    });
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'introVer';
    btn.textContent = 'Ver intro ahora';
    const parar = (ev) => ev.stopPropagation();
    [sel, btn].forEach((el) => {
      el.addEventListener('pointerdown', parar);
      el.addEventListener('keydown', parar);
      el.addEventListener('click', parar);
    });
    sel.onchange = () => guardarEstilo(sel.value);
    btn.onclick = (ev) => {
      ev.stopPropagation();
      guardarEstilo(sel.value);
      const menuEl = document.getElementById('menu');
      if (menuEl) menuEl.style.visibility = 'hidden';
      Promise.resolve(play(null, null, { forzar: true, vista: true, estilo: sel.value })).finally(() => {
        if (menuEl) menuEl.style.visibility = '';
      });
    };
    row.append(lab, sel, btn);
    ancla.parentElement.insertBefore(row, ancla);
  }

  function engancharEspeciales() {
    const delante = (orig, selfObj) => async function () {
      const args = arguments;
      if (!W.__noCab3d && !corriendo) {
        const hud = args[1] || (args[0] && args[0].hud) || null;
        const e = args[0] && args[0].root ? args[0] : (args[0] && args[0].eng) || null;
        try { await play(hud, e); } catch (err) { }
      }
      return orig.apply(selfObj, args);
    };
    try {
      if (W.ESP147 && W.ESP147.cab && !W.ESP147.__intro162) {
        W.ESP147.cab = delante(W.ESP147.cab, W.ESP147);
        if (W.ESP147.cab2) W.ESP147.cab2 = delante(W.ESP147.cab2, W.ESP147);
        W.ESP147.__intro162 = true;
      }
    } catch (e) { }
    try {
      if (W.CI && W.CI.juega && !W.CI.__intro162) {
        W.CI.juega = delante(W.CI.juega, W.CI);
        W.CI.__intro162 = true;
      }
    } catch (e) { }
  }

  function limpiar(scene, ren, div, resize) {
    removeEventListener('resize', resize);
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      ms.forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); });
    });
    try { ren.dispose(); } catch (e) { }
    div.remove();
  }

  async function play(hud, _eng, opts) {
    const op = opts || {};
    if (!op.forzar && (W.__noCab3d || W.__noCab162)) return false;
    if (corriendo) return true;
    if (!op.forzar && !op.vista && performance.now() - ultimoFin < 1200) return true;
    const T = three();
    if (!T) return false;

    let estilo = op.estilo && ESTILOS.some(([id]) => id === op.estilo) ? op.estilo : estiloLeido();
    try {
      if (!op.estilo && !op.vista && (localStorage.getItem('ac_etapa') || '2021') === '2021') estilo = 'acierta_abismo';
    } catch (e) { }
    estiloActual = estilo;
    const dur = DUR[estilo] || 8;
    corriendo = true;
    fase = 'inicio';
    tActual = 0;

    const div = document.createElement('div');
    div.id = 'cabecera162';
    div.dataset.estilo = estilo;
    div.style.cssText = 'position:fixed;inset:0;z-index:62;background:#02040c;cursor:pointer';
    const cv = document.createElement('canvas');
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
    const salto = document.createElement('div');
    salto.textContent = 'Toca para saltar ⏭';
    salto.style.cssText = 'position:absolute;right:16px;bottom:14px;padding:6px 12px;border-radius:16px;background:#0008;color:#fff;font:700 14px Arial,sans-serif;pointer-events:none';
    div.append(cv, salto);
    document.body.appendChild(div);

    let ren;
    try { ren = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: false, preserveDrawingBuffer: true }); }
    catch (e) { div.remove(); corriendo = false; return false; }
    ren.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    ren.outputColorSpace = T.SRGBColorSpace;

    const scene = new T.Scene();
    luces(T, scene);
    const cam = new T.PerspectiveCamera(46, 16 / 9, 0.05, 120);
    const resize = () => {
      const w = innerWidth, h = innerHeight;
      ren.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    };
    resize();
    addEventListener('resize', resize);

    const piezas = construir(T, scene, estilo);
    let audio = null;
    try {
      let fuente = 'cabecera/cabecera3d.mp3';
      try { if (W.__sintonias && W.__sintonias.introUrl) fuente = W.__sintonias.introUrl(estilo); } catch (e) { }
      try { if (W.__sintonias && W.__sintonias.antesDeIntro) W.__sintonias.antesDeIntro(); } catch (e) { }
      audio = new Audio(fuente);
      let vol = 0.7;
      try { const o = JSON.parse(localStorage.getItem('ac3d_opts') || '{}'); vol = o.music === false ? 0 : 0.75 * (o.musicVol == null ? 0.8 : o.musicVol); } catch (e) { }
      audio.volume = Math.max(0, Math.min(1, vol));
      const playing = audio.play();
      if (playing && playing.catch) playing.catch(() => { audio = null; });
    } catch (e) { audio = null; }

    let t0 = performance.now();
    let saltado = false;
    let pausaDesde = 0;
    congelado = null;
    saltarAhora = () => { saltado = true; congelado = null; };
    const saltar = (ev) => { if (ev) { ev.preventDefault(); ev.stopPropagation(); } saltado = true; congelado = null; };
    div.addEventListener('pointerdown', saltar);
    if (hud && hud.skip) hud.skip(() => { saltado = true; });

    await new Promise((resolve) => {
      const frame = () => {
        if (congelado != null) {
          if (!pausaDesde) pausaDesde = performance.now();
        } else if (pausaDesde) {
          t0 += performance.now() - pausaDesde;
          pausaDesde = 0;
        }
        const t = congelado != null ? congelado : (performance.now() - t0) / 1000;
        tActual = t;
        if (saltado || (congelado == null && t >= dur)) { resolve(); return; }
        animar(T, scene, cam, ren, div, piezas, estilo, t);
        ren.render(scene, cam);
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });

    if (hud && hud.skip) hud.skip(null);
    if (audio) { try { audio.pause(); } catch (e) { } }
    try {
      const e = eng();
      if (e && e.cut) e.cut({ x: 0, y: 1.8, z: 5.4 }, { x: 0, y: 0.35, z: 0 });
    } catch (e) { }
    div.style.transition = 'opacity .18s';
    div.style.opacity = '0';
    await new Promise((r) => setTimeout(r, 180));
    limpiar(scene, ren, div, resize);
    corriendo = false;
    congelado = null;
    saltarAhora = null;
    ultimoFin = performance.now();
    fase = 'fin';
    return true;
  }

  function discoHuellas(T, opts) {
    const o = opts || {};
    const g = new T.Group();
    const mapa = tex(T, 512, 512, (ctx, w) => {
      const grd = ctx.createRadialGradient(w * 0.4, w * 0.32, 10, w / 2, w / 2, w * 0.5);
      grd.addColorStop(0, '#3a3a42');
      grd.addColorStop(0.45, '#121218');
      grd.addColorStop(1, '#050508');
      ctx.fillStyle = grd;
      ctx.beginPath(); ctx.arc(w / 2, w / 2, w * 0.48, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#050508';
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(w / 2, w * 0.08); ctx.lineTo(w / 2, w * 0.92); ctx.stroke();
      piesDibujo(ctx, w / 2, w * 0.52, 1.35, o.pies || '#ffe14a');
      ctx.save();
      ctx.beginPath(); ctx.arc(w / 2, w / 2, w * 0.46, Math.PI * 1.05, Math.PI * 1.85); ctx.clip();
      const brillo = ctx.createLinearGradient(0, w * 0.1, 0, w * 0.45);
      brillo.addColorStop(0, 'rgba(255,255,255,.55)');
      brillo.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = brillo;
      ctx.fillRect(0, 0, w, w * 0.5);
      ctx.restore();
    });
    const disco = new T.Mesh(new T.CircleGeometry(1.15, 64), new T.MeshBasicMaterial({ map: mapa }));
    const aro = new T.Mesh(
      new T.TorusGeometry(1.22, o.doble ? 0.035 : 0.055, 12, 72),
      new T.MeshBasicMaterial({ color: o.aro || 0xff9a1a })
    );
    g.add(disco, aro);
    if (o.doble) {
      const aro2 = new T.Mesh(new T.TorusGeometry(1.34, 0.03, 10, 72), new T.MeshBasicMaterial({ color: 0xffc14a }));
      g.add(aro2);
    }
    if (o.cian) {
      const cian = new T.Mesh(new T.TorusGeometry(1.05, 0.03, 10, 64), new T.MeshBasicMaterial({ color: 0x5ef0ff }));
      g.add(cian);
    }
    return g;
  }

  function fondoAnillos(T, color) {
    return new T.Mesh(
      new T.PlaneGeometry(28, 16),
      new T.MeshBasicMaterial({
        map: tex(T, 1024, 576, (g, w, h) => {
          g.fillStyle = color || '#06102a';
          g.fillRect(0, 0, w, h);
          g.strokeStyle = 'rgba(70,120,210,.35)';
          for (let i = 1; i < 14; i++) {
            g.lineWidth = 2;
            g.beginPath(); g.arc(w / 2, h / 2, i * 28, 0, Math.PI * 2); g.stroke();
          }
        })
      })
    );
  }

  function tunelCilindro(T, modo) {
    const mapa = tunelTex(T, modo);
    mapa.wrapS = mapa.wrapT = T.RepeatWrapping;
    mapa.repeat.set(2, 6);
    const m = new T.Mesh(
      new T.CylinderGeometry(3.4, 3.4, 26, 48, 1, true),
      new T.MeshBasicMaterial({ map: mapa, side: T.BackSide })
    );
    m.rotation.x = Math.PI / 2;
    m.position.z = -4;
    return m;
  }

  function esquirlas(T, n, cols) {
    const lista = [];
    for (let i = 0; i < n; i++) {
      const geo = i % 2 ? new T.BoxGeometry(0.28, 0.18, 0.04) : new T.PlaneGeometry(0.34, 0.22);
      const m = new T.Mesh(geo, new T.MeshBasicMaterial({
        color: cols[i % cols.length], transparent: true, opacity: 0.72, side: T.DoubleSide
      }));
      m.position.set(Math.sin(i * 1.7) * 2.1, Math.cos(i * 1.3) * 1.5, -1.5 - (i % 8) * 0.7);
      m.rotation.set(i * 0.4, i * 0.7, i * 0.2);
      m.userData.spin = 0.02 + (i % 5) * 0.01;
      lista.push(m);
    }
    return lista;
  }

  function arcoLogo(logo, k) {
    const piezas = logo.userData.piezas || [];
    piezas.forEach((p) => {
      const x = p.position.x;
      p.rotation.y = -x * 0.16 * k;
      p.position.z = (p.userData.zBase || 0) - Math.abs(x) * 0.05 * k;
    });
  }

  function construir(T, scene, estilo) {
    const p = { estilo };
    const charsAhora = ['¡', 'A', 'H', 'O', 'R', 'A', 'C', 'A', 'I', 'G', 'O', '!'];

    if (estilo === 'clasica_plana') {
      scene.background = new T.Color(0x040814);
      const fondo = fondoAnillos(T, '#071433');
      fondo.position.z = -3.2;
      const hueco = new T.Mesh(new T.CircleGeometry(1.55, 64), new T.MeshBasicMaterial({ color: 0x000000 }));
      const rimPlata = new T.Mesh(new T.TorusGeometry(1.62, 0.025, 10, 72), new T.MeshBasicMaterial({ color: 0xe8eef8 }));
      const rimOro = new T.Mesh(new T.TorusGeometry(1.7, 0.018, 10, 72), new T.MeshBasicMaterial({ color: 0xe0c36a }));
      const disco = discoHuellas(T, { aro: 0xff9a22 });
      disco.visible = false;
      const tunel = tunelCilindro(T, 'azul');
      tunel.visible = false;
      const rayos = new T.Mesh(
        new T.PlaneGeometry(22, 14),
        new T.MeshBasicMaterial({
          map: tex(T, 1024, 576, (g, w, h) => {
            const grd = g.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w * 0.55);
            grd.addColorStop(0, '#3d86ff');
            grd.addColorStop(0.45, '#1450d0');
            grd.addColorStop(1, '#0a2a8a');
            g.fillStyle = grd; g.fillRect(0, 0, w, h);
            g.strokeStyle = 'rgba(180,220,255,.28)';
            for (let i = 0; i < 28; i++) {
              const a = (i / 28) * Math.PI * 2;
              g.lineWidth = 10;
              g.beginPath(); g.moveTo(w / 2, h / 2);
              g.lineTo(w / 2 + Math.cos(a) * w, h / 2 + Math.sin(a) * h);
              g.stroke();
            }
          }),
          transparent: true
        })
      );
      rayos.position.z = -2.6;
      rayos.visible = false;
      const logo = logoAhora(T, 1.05);
      logo.visible = false;
      const vuelo = vueloLetras(T, scene, charsAhora, { z0: -7, radio: 1.3, size: 1.05, alto: 0.85 });
      vuelo.forEach((L) => { L.visible = false; });
      scene.add(fondo, hueco, rimPlata, rimOro, disco, tunel, rayos, logo);
      Object.assign(p, { fondo, hueco, rimPlata, rimOro, disco, tunel, rayos, logo, vuelo });
      return p;
    }

    if (estilo === 'neon_cenital') {
      scene.background = new T.Color(0x061028);
      const fondo = fondoAnillos(T, '#07122c');
      fondo.position.z = -2.4;
      const anillo = new T.Group();
      const plata = new T.Mesh(new T.TorusGeometry(1.7, 0.16, 16, 72), new T.MeshBasicMaterial({ color: 0xe8f4ff }));
      const cian = new T.Mesh(new T.TorusGeometry(1.15, 0.05, 12, 64), new T.MeshBasicMaterial({ color: 0x5ef6ff }));
      const centro = new T.Mesh(new T.CircleGeometry(1.05, 48), new T.MeshBasicMaterial({ color: 0x071018 }));
      const pies = discoHuellas(T, { aro: 0x5ef6ff, cian: true });
      pies.scale.setScalar(0.72);
      anillo.add(plata, cian, centro, pies);
      anillo.rotation.x = -Math.PI / 2;
      const tunel = tunelCilindro(T, 'rojo');
      tunel.visible = false;
      const shards = esquirlas(T, 22, [0xff3a3a, 0xffd24a, 0xfff1c0, 0xff6a4a]);
      shards.forEach((m) => { m.visible = false; scene.add(m); });
      const chars = ['H', 'R', 'G', 'A', 'O', 'C', 'I', '¡', '!', 'A', 'O'];
      const vuelo = vueloLetras(T, scene, chars, { z0: -6.5, radio: 1.4, size: 1.15, alto: 0.9 });
      vuelo.forEach((L) => { L.visible = false; });
      const flash = new T.Mesh(
        new T.PlaneGeometry(16, 10),
        new T.MeshBasicMaterial({
          map: tex(T, 512, 512, (g, w) => {
            const grd = g.createRadialGradient(w / 2, w / 2, 4, w / 2, w / 2, w * 0.48);
            grd.addColorStop(0, '#ffffff');
            grd.addColorStop(0.18, '#d8f4ff');
            grd.addColorStop(0.45, 'rgba(120,190,255,.55)');
            grd.addColorStop(1, 'rgba(20,60,140,0)');
            g.fillStyle = grd; g.fillRect(0, 0, w, w);
          }),
          transparent: true, depthWrite: false
        })
      );
      flash.visible = false;
      flash.position.z = 2;
      const plato = platoNeon(T);
      plato.visible = false;
      const muros = new T.Group();
      for (let i = 0; i < 8; i++) {
        const slat = new T.Mesh(
          new T.BoxGeometry(10, 0.08, 0.08),
          new T.MeshBasicMaterial({ color: i % 2 ? 0xffe14a : 0x5ef0ff })
        );
        slat.position.set(0, 1.2 + i * 0.22, -8.2);
        muros.add(slat);
      }
      muros.visible = false;
      const logo = logoAhora(T, 1.02);
      logo.visible = false;
      scene.add(fondo, anillo, tunel, flash, plato, muros, logo);
      Object.assign(p, { fondo, anillo, tunel, shards, vuelo, flash, plato, muros, logo });
      return p;
    }

    if (estilo === 'acierta_abismo') {
      scene.background = new T.Color(0x040814);
      const pasillo = new T.Group();
      const suelo = new T.Mesh(new T.PlaneGeometry(8, 16), new T.MeshPhongMaterial({ color: 0x1a2438 }));
      suelo.rotation.x = -Math.PI / 2;
      pasillo.add(suelo);
      [-3.2, 3.2].forEach((x) => {
        const muro = new T.Mesh(new T.BoxGeometry(0.2, 4.2, 14), new T.MeshPhongMaterial({ color: 0x121826 }));
        muro.position.set(x, 2.1, -2);
        pasillo.add(muro);
        for (let i = 0; i < 3; i++) {
          const barra = new T.Mesh(new T.BoxGeometry(0.08, 0.08, 8), new T.MeshBasicMaterial({ color: 0xff2a2a }));
          barra.position.set(x * 0.96, 1.1 + i * 0.7, -2);
          pasillo.add(barra);
        }
      });
      const luz = new T.PointLight(0x6aa8ff, 10, 18);
      luz.position.set(0, 3.4, 2);
      pasillo.add(luz);
      const disco = discoHuellas(T, { aro: 0xff9a22, doble: true });
      disco.visible = false;
      const tunel = tunelCilindro(T, 'azul');
      tunel.visible = false;
      const shards = esquirlas(T, 16, [0x7ad0ff, 0xb8f0ff, 0x3a88c8]);
      shards.forEach((m) => { m.visible = false; scene.add(m); });
      const chars = ['¡', 'A', 'C', 'I', 'E', 'R', 'T', 'A', 'o', 'A', 'B', 'I', 'S', 'M', 'O', '!'];
      const vuelo = vueloLetras(T, scene, chars, { z0: -6, radio: 1.2, size: 0.9, alto: 0.75 });
      vuelo.forEach((L) => { L.visible = false; });
      const plato = platoClasico(T, { pantalla: '¡ACIERTA o ABISMO!' });
      plato.visible = false;
      const logo = logoAcierta(T);
      logo.visible = false;
      logo.position.set(0, 2.15, 0.25);
      scene.add(pasillo, disco, tunel, plato, logo);
      Object.assign(p, { pasillo, disco, tunel, shards, vuelo, plato, logo });
      return p;
    }

    scene.background = new T.Color(0x03060e);
    const fondo = fondoAnillos(T, '#050b18');
    fondo.position.z = -3;
    const rim = new T.Mesh(new T.TorusGeometry(1.55, 0.03, 10, 64), new T.MeshBasicMaterial({ color: 0xdfe7f4 }));
    const tunel = tunelCilindro(T, 'azul');
    tunel.visible = false;
    const vuelo = vueloLetras(T, scene, ['O', 'A', 'H', 'R', '¡', '!', 'C', 'G', 'A', 'O'], { z0: -6.5, radio: 1.25, size: 1.1, alto: 0.85 });
    vuelo.forEach((L) => { L.visible = false; });
    const plato = platoClasico(T, { pantalla: '¡AHORA CAIGO!' });
    plato.visible = false;
    const pantallas = new T.Group();
    const textos = [['¡AHORA', -4.6], ['CAIGO!', 4.6]];
    textos.forEach(([txt, x]) => {
      const m = new T.Mesh(
        new T.PlaneGeometry(2.6, 1.3),
        new T.MeshBasicMaterial({
          map: tex(T, 512, 256, (g, w, h) => {
            g.fillStyle = '#1460e0'; g.fillRect(0, 0, w, h);
            g.fillStyle = '#fff'; g.font = '900 78px Arial Black, Arial';
            g.textAlign = 'center'; g.textBaseline = 'middle';
            g.fillText(txt, w / 2, h / 2);
          })
        })
      );
      m.position.set(x, 4.3, -10.6);
      pantallas.add(m);
    });
    pantallas.visible = false;
    const logo = logoAhora(T, 1.05);
    logo.visible = false;
    logo.position.set(0, 2.15, 0.2);
    scene.add(fondo, rim, tunel, plato, pantallas, logo);
    Object.assign(p, { fondo, rim, tunel, vuelo, plato, pantallas, logo });
    return p;
  }

  function animar(T, scene, cam, ren, div, p, estilo, t) {
    const fondo = (hex, css) => {
      scene.background = new T.Color(hex);
      ren.setClearColor(hex, 1);
      div.style.background = css;
    };
    const mirar = (dutch) => {
      cam.lookAt(cam.userData.lx || 0, cam.userData.ly || 0, cam.userData.lz || 0);
      cam.rotation.z = dutch || 0;
    };

    if (estilo === 'clasica_plana') {
      p.vuelo.forEach((L) => { L.visible = false; });
      if (p.flare) p.flare.visible = false;
      if (t < 1) {
        fase = 'aro';
        fondo(0x040814, '#040814');
        p.fondo.visible = true; p.hueco.visible = true; p.rimPlata.visible = p.rimOro.visible = true;
        p.disco.visible = false; p.tunel.visible = false; p.rayos.visible = false; p.logo.visible = false;
        cam.fov = 42; cam.updateProjectionMatrix();
        cam.position.set(0, 0, 7.2); cam.userData.lx = 0; cam.userData.ly = 0; cam.userData.lz = 0; mirar(0);
      } else if (t < 2) {
        fase = 'disco';
        fondo(0x050814, '#050814');
        p.hueco.visible = false; p.rimPlata.visible = p.rimOro.visible = false;
        p.disco.visible = true;
        const k = ease((t - 1) / 1);
        p.disco.scale.setScalar(0.86 + 0.14 * k);
        cam.position.set(0, 0.05, 6.4); mirar(0);
      } else if (t < 4.5) {
        fase = 'tunel';
        fondo(0x0a2a8a, '#0a2a8a');
        p.disco.visible = false; p.fondo.visible = false; p.tunel.visible = true;
        const k = (t - 2) / 2.5;
        if (p.tunel.material.map) p.tunel.material.map.offset.x = t * 0.08;
        p.vuelo.forEach((L) => {
          L.visible = true;
          L.position.z = L.userData.z0 + k * 7.4;
          L.rotation.x += L.userData.spin[0] * 0.035;
          L.rotation.y += L.userData.spin[1] * 0.04;
        });
        cam.fov = 62; cam.updateProjectionMatrix();
        cam.position.set(Math.sin(t * 1.6) * 0.12, 0.04, 3.4); cam.userData.lz = -6; mirar(0);
      } else {
        fase = 'logo';
        fondo(0x1450d0, '#1450d0');
        p.tunel.visible = false; p.rayos.visible = true; p.disco.visible = true; p.logo.visible = true;
        p.disco.position.set(0, 1.15, -0.35);
        p.disco.scale.setScalar(0.92);
        const k = ease(Math.min(1, (t - 4.5) / 1.3));
        p.logo.position.set(0, -0.15, 0.4);
        p.logo.scale.setScalar(0.72 + 0.28 * k);
        arcoLogo(p.logo, k);
        if (!p.flare) {
          p.flare = new T.Mesh(
            new T.PlaneGeometry(0.55, 0.55),
            new T.MeshBasicMaterial({
              map: tex(T, 128, 128, (g, w) => {
                g.clearRect(0, 0, w, w);
                g.strokeStyle = '#ffffff';
                g.lineWidth = 4;
                g.beginPath(); g.moveTo(w / 2, 8); g.lineTo(w / 2, w - 8); g.stroke();
                g.beginPath(); g.moveTo(8, w / 2); g.lineTo(w - 8, w / 2); g.stroke();
                g.fillStyle = '#ffffff';
                g.beginPath(); g.arc(w / 2, w / 2, 7, 0, Math.PI * 2); g.fill();
              }),
              transparent: true, depthWrite: false
            })
          );
          scene.add(p.flare);
        }
        p.flare.visible = true;
        p.flare.position.set(0.95, 1.85, 0.2);
        cam.fov = 40; cam.updateProjectionMatrix();
        cam.position.set(0, 0.1, 7.1); cam.userData.ly = 0.15; cam.userData.lz = 0; mirar(0);
      }
      return;
    }

    if (estilo === 'neon_cenital') {
      if (t < 1) {
        fase = 'cenital-aro';
        fondo(0x061028, '#061028');
        p.fondo.visible = true; p.anillo.visible = true; p.tunel.visible = false;
        p.shards.forEach((m) => { m.visible = false; });
        p.vuelo.forEach((L) => { L.visible = false; });
        p.flash.visible = false; p.plato.visible = false; p.muros.visible = false; p.logo.visible = false;
        cam.fov = 40; cam.updateProjectionMatrix();
        cam.position.set(0, 5.4, 0.2);
        cam.lookAt(0, 0, 0);
      } else if (t < 3.8) {
        fase = 'tunel-rojo';
        fondo(0x6a0810, '#6a0810');
        p.anillo.visible = false; p.fondo.visible = false; p.tunel.visible = true;
        p.plato.visible = false; p.muros.visible = false; p.logo.visible = false; p.flash.visible = false;
        const k = (t - 1) / 2.8;
        if (p.tunel.material.map) p.tunel.material.map.offset.x = t * 0.12;
        p.shards.forEach((m, i) => {
          m.visible = true;
          m.rotation.x += m.userData.spin;
          m.rotation.y += m.userData.spin * 1.3;
          m.position.z += 0.06;
          if (m.position.z > 3) m.position.z = -8;
        });
        p.vuelo.forEach((L) => {
          L.visible = true;
          L.position.z = L.userData.z0 + k * 7.2;
          L.rotation.x += L.userData.spin[0] * 0.05;
          L.rotation.y += L.userData.spin[1] * 0.055;
        });
        cam.fov = 64; cam.updateProjectionMatrix();
        cam.position.set(Math.sin(t * 2) * 0.12, Math.cos(t * 1.7) * 0.08, 3.2);
        cam.lookAt(0, 0, -6);
      } else if (t < 4.8) {
        fase = 'flash';
        fondo(0xd8f2ff, '#d8f2ff');
        p.tunel.visible = false; p.anillo.visible = false; p.fondo.visible = false;
        p.shards.forEach((m) => { m.visible = false; });
        p.vuelo.forEach((L) => { L.visible = false; });
        p.flash.visible = true;
        const k = (t - 3.8) / 1;
        p.flash.scale.setScalar(0.6 + k * 1.4);
        p.flash.material.opacity = 1 - k * 0.35;
        cam.position.set(0, lerp(8, 6.5, k), 0.2);
        cam.lookAt(0, 0, 0);
      } else if (t < 6.3) {
        fase = 'plato';
        fondo(0x102040, '#102040');
        p.flash.visible = false; p.tunel.visible = false; p.anillo.visible = false; p.fondo.visible = false;
        p.shards.forEach((m) => { m.visible = false; });
        p.vuelo.forEach((L) => { L.visible = false; });
        p.plato.visible = true; p.muros.visible = true; p.logo.visible = true;
        p.plato.userData.centro.userData.abrir(0);
        const k = ease((t - 4.8) / 1.1);
        p.logo.position.set(0, lerp(5.2, 1.85, k), 0.3);
        p.logo.rotation.set(lerp(-0.35, -0.08, k), lerp(0.25, 0.06, k), lerp(-0.12, -0.04, k));
        cam.fov = 48; cam.updateProjectionMatrix();
        cam.position.set(0.3, lerp(3.4, 2.3, k), lerp(9.2, 7.2, k));
        cam.lookAt(0, 1.3, 0);
      } else {
        fase = 'caida';
        fondo(0x0a1428, '#0a1428');
        p.tunel.visible = false; p.shards.forEach((m) => { m.visible = false; });
        p.vuelo.forEach((L) => { L.visible = false; });
        p.plato.visible = true; p.muros.visible = true; p.logo.visible = true;
        const abre = clamp((t - 6.3) / 0.28, 0, 1);
        p.plato.userData.centro.userData.abrir(abre);
        const cae = Math.pow(clamp((t - 6.5) / 0.95, 0, 1), 1.45);
        p.logo.rotation.x = -0.08 - cae * 1.15;
        p.logo.position.y = 1.85 - cae * 7.2;
        cam.position.set(0.2, 2.5, 7.4);
        cam.lookAt(0, 1.1 - cae, 0);
      }
      return;
    }

    if (estilo === 'acierta_abismo') {
      if (t < 2) {
        fase = 'pasillo';
        fondo(0x040814, '#040814');
        p.pasillo.visible = true; p.disco.visible = false; p.tunel.visible = false;
        p.plato.visible = false; p.logo.visible = false;
        p.shards.forEach((m) => { m.visible = false; });
        p.vuelo.forEach((L) => { L.visible = false; });
        cam.fov = 50; cam.updateProjectionMatrix();
        cam.position.set(0, 1.6, 6.5 - t * 0.4);
        cam.lookAt(0, 1.5, -2);
      } else if (t < 3.5) {
        fase = 'disco';
        fondo(0x050814, '#050814');
        p.pasillo.visible = false; p.disco.visible = true; p.tunel.visible = false; p.plato.visible = false; p.logo.visible = false;
        cam.position.set(0, 0.1, 6.2);
        cam.lookAt(0, 0, 0);
      } else if (t < 5.5) {
        fase = 'tunel';
        fondo(0x0a3048, '#0a3048');
        p.pasillo.visible = false; p.disco.visible = false; p.tunel.visible = true;
        p.plato.visible = false; p.logo.visible = false;
        const k = (t - 3.5) / 2;
        p.shards.forEach((m) => {
          m.visible = true;
          m.rotation.y += 0.03;
          m.position.z += 0.05;
          if (m.position.z > 3) m.position.z = -7;
        });
        p.vuelo.forEach((L) => {
          L.visible = true;
          L.position.z = L.userData.z0 + k * 6.8;
          L.rotation.y += L.userData.spin[1] * 0.04;
        });
        cam.fov = 62; cam.updateProjectionMatrix();
        cam.position.set(0, 0.15, 2.6);
        cam.lookAt(0, 0.1, -6);
      } else if (t < 6.5) {
        fase = 'alto';
        fondo(0x101828, '#101828');
        p.pasillo.visible = false; p.disco.visible = false;
        p.tunel.visible = false; p.shards.forEach((m) => { m.visible = false; });
        p.vuelo.forEach((L) => { L.visible = false; });
        p.plato.visible = true; p.logo.visible = false;
        p.plato.userData.centro.userData.abrir(0);
        cam.position.set(0, 7.2, 3.2);
        cam.lookAt(0, 0.2, 0);
      } else {
        fase = t < 8.3 ? 'logo' : 'caida';
        fondo(0x0c1424, '#0c1424');
        p.pasillo.visible = false; p.disco.visible = false; p.tunel.visible = false;
        p.shards.forEach((m) => { m.visible = false; });
        p.vuelo.forEach((L) => { L.visible = false; });
        p.plato.visible = true; p.logo.visible = true;
        if (t < 8.3) {
          p.plato.userData.centro.userData.abrir(0);
          p.logo.position.set(0, 2.15, 0.25);
          p.logo.rotation.set(0, 0, 0);
          cam.position.set(0, 2.15, 7.1);
          cam.lookAt(0, 1.45, 0);
        } else {
          const abre = clamp((t - 8.3) / 0.28, 0, 1);
          p.plato.userData.centro.userData.abrir(abre);
          const cae = Math.pow(clamp((t - 8.5) / 1.2, 0, 1), 1.5);
          p.logo.position.y = 2.15 - cae * 8;
          cam.position.set(0, 2.3, 7.2);
          cam.lookAt(0, 1.2 - cae, 0);
        }
      }
      return;
    }

    if (t < 3) {
      fase = t < 0.7 ? 'aro' : 'tunel';
      fondo(t < 0.7 ? 0x03060e : 0x0a2a78, t < 0.7 ? '#03060e' : '#0a2a78');
      p.fondo.visible = t < 0.7; p.rim.visible = t < 0.7;
      p.tunel.visible = t >= 0.7; p.plato.visible = false; p.logo.visible = false; p.pantallas.visible = false;
      const k = Math.max(0, (t - 0.7) / 2.3);
      p.vuelo.forEach((L) => {
        L.visible = t >= 0.7;
        L.position.z = L.userData.z0 + k * 7;
        L.rotation.x += L.userData.spin[0] * 0.03;
        L.rotation.y += L.userData.spin[1] * 0.035;
      });
      cam.fov = t < 0.7 ? 42 : 56; cam.updateProjectionMatrix();
      cam.position.set(0, 0.05, t < 0.7 ? 7 : 3.3);
      cam.lookAt(0, 0, t < 0.7 ? 0 : -6);
    } else if (t < 5) {
      fase = 'plato';
      fondo(0x0c1830, '#0c1830');
      p.tunel.visible = false; p.vuelo.forEach((L) => { L.visible = false; });
      p.plato.visible = true; p.logo.visible = true; p.pantallas.visible = false;
      p.plato.userData.centro.userData.abrir(0);
      p.logo.position.set(0, 1.72, 0.15);
      p.logo.rotation.set(0, 0, 0);
      cam.fov = 42; cam.updateProjectionMatrix();
      cam.position.set(0, 1.05, 5.5);
      cam.lookAt(0, 1.15, 0);
    } else if (t < 6.5) {
      fase = 'caida';
      fondo(0x080c16, '#080c16');
      p.plato.visible = true; p.logo.visible = true;
      const k = clamp((t - 5) / 1.5, 0, 1);
      p.logo.rotation.y = k * Math.PI;
      p.logo.visible = true;
      const abre = clamp((t - 5.15) / 0.35, 0, 1);
      p.plato.userData.centro.userData.abrir(abre);
      const cae = Math.pow(clamp((t - 5.45) / 1.0, 0, 1), 1.5);
      p.logo.position.y = 2.15 - cae * 8.2;
      cam.position.set(0, 1.7, 6.8);
      cam.lookAt(0, 1.1 - cae, 0);
    } else {
      fase = 'barrido';
      fondo(0x0a1428, '#0a1428');
      p.plato.visible = true; p.pantallas.visible = true; p.logo.visible = false;
      p.plato.userData.centro.userData.abrir(1);
      const k = ease((t - 6.5) / 5.5);
      cam.fov = 60; cam.updateProjectionMatrix();
      const ang = lerp(-1.05, 0.9, k);
      const radio = lerp(13.2, 8.6, k);
      cam.position.set(Math.sin(ang) * radio, lerp(5.4, 3.1, k), Math.cos(ang) * radio);
      cam.lookAt(0, 1.8, -1.5);
      cam.rotation.z = 0.16;
    }
  }


  function vigilar() {
    ponerSelector();
    engancharEspeciales();
  }

  W.__cabecera162 = {
    play,
    preview: (estilo) => play(null, null, { forzar: true, vista: true, estilo: estilo || estiloLeido() }),
    estilo: estiloLeido,
    setEstilo: guardarEstilo,
    estilos: ESTILOS.map(([id, nombre]) => ({ id, nombre })),
    estado: () => ({ corriendo, fase, estilo: estiloActual, t: tActual, dur: DUR[estiloActual], congelado }),
    congelar: (t) => { if (corriendo) congelado = Math.max(0, +t || 0); },
    seguir: () => { congelado = null; },
    saltar: () => { if (saltarAhora) saltarAhora(); },
    version: '1.62',
    dur: DUR[DEF]
  };

  setInterval(() => { try { vigilar(); } catch (e) { } }, 280);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', vigilar);
  else vigilar();
})();
