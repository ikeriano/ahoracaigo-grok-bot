/* v1.62 · Promos 3D en tiempo real (sustituyen los vídeos crudos del menú Promos).
   duelo_split | ytu | duelo_palabras | primer_minuto */
(function () {
  const W = window;
  const LISTA = [
    ['duelo_split', '⚔️', 'Duelo con pantalla dividida (¡Acierta o Abismo!)', '18 s · recreación 3D'],
    ['ytu', '❓', 'Gran estreno · ¿Y tú? ¿Eres de los valientes?', '28 s · recreación 3D'],
    ['duelo_palabras', '📱', 'Duelo de palabras · descúbrelo el viernes 14', '22 s · recreación 3D vertical 9:16'],
    ['primer_minuto', '🎬', 'El primer minuto de ¡Acierta o Abismo!', '22 s · recreación 3D']
  ];
  const DUR = { duelo_split: 18, ytu: 28, duelo_palabras: 22, primer_minuto: 22 };

  let corriendo = false, tActual = 0, congelado = null, saltarAhora = null, idActual = '';

  const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const lerp = (a, b, k) => a + (b - a) * k;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  function three() {
    try { const a = W.__ac159 && W.__ac159(); if (a && a.T) return a.T; } catch (e) { }
    return W.THREE || null;
  }

  function nombreHost(forzarAdrian) {
    if (forzarAdrian) return 'Adrián Vega';
    try { if (W.__presentador162) return W.__presentador162.nombre(); } catch (e) { }
    try {
      const d = JSON.parse(localStorage.getItem('creditosDatos') || 'null');
      if (d && d.roles) {
        const L = String(d.roles).split('\n');
        const i = L.findIndex((l) => /PRESENTADOR/i.test(l));
        if (i >= 0 && L[i + 1] && L[i + 1].trim()) return L[i + 1].trim();
      }
    } catch (e) { }
    return 'Arturo Valls';
  }

  function tex(T, w, h, draw) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace || t.colorSpace;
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
      ctx.font = fuente; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round'; ctx.lineWidth = 12;
      const borde = ctx.createLinearGradient(0, 0, w, h);
      borde.addColorStop(0, '#ffffff'); borde.addColorStop(0.5, '#9aa3b2'); borde.addColorStop(1, '#e8eef6');
      ctx.strokeStyle = borde; ctx.strokeText(ch, w / 2, h / 2 + 8);
      const gr = ctx.createLinearGradient(0, 16, w * 0.15, h - 8);
      gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, '#d5dde8'); gr.addColorStop(0.7, '#8e99a8'); gr.addColorStop(1, '#eef2f7');
      ctx.fillStyle = gr; ctx.fillText(ch, w / 2, h / 2 + 8);
    });
    const lado = tex(T, cw, chh, (ctx, w, h) => {
      ctx.font = fuente; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#6d7786'; ctx.fillText(ch, w / 2, h / 2 + 8);
    });
    const geo = new T.PlaneGeometry(size * cw / chh, size);
    for (let i = 10; i >= 1; i--) {
      const k = 0.28 + 0.05 * i;
      const m = new T.Mesh(geo, new T.MeshBasicMaterial({
        map: lado, transparent: true, alphaTest: 0.38, side: T.DoubleSide,
        color: new T.Color(k, k + 0.02, k + 0.05)
      }));
      m.position.z = -i * size * 0.028;
      g.add(m);
    }
    const cara = new T.Mesh(geo, new T.MeshBasicMaterial({ map: mapa, alphaTest: 0.4, side: T.DoubleSide }));
    g.add(cara);
    g.userData.ancho = size * (ancho + 10) / chh;
    if (estira && estira !== 1) g.scale.y = estira;
    return g;
  }

  function fila(T, texto, size) {
    const g = new T.Group();
    let x = 0;
    const letras = [];
    for (const ch of texto) {
      if (ch === ' ') { x += size * 0.34; continue; }
      const L = letra(T, ch, size);
      x += L.userData.ancho / 2;
      L.position.x = x;
      x += L.userData.ancho / 2 + size * 0.025;
      letras.push(L); g.add(L);
    }
    letras.forEach((L) => { L.position.x -= x / 2; });
    g.userData.ancho = x;
    g.userData.letras = letras;
    return g;
  }

  function logoAhora(T) {
    const g = new T.Group();
    const arriba = fila(T, 'AHORA', 0.72);
    const abajo = fila(T, 'CAIGO', 0.8);
    arriba.position.set(0, 0.42, 0); abajo.position.set(0, -0.44, 0);
    const abre = letra(T, '¡', 0.95, 1.78);
    const cierra = letra(T, '!', 0.95, 1.78);
    const ancho = Math.max(arriba.userData.ancho, abajo.userData.ancho);
    abre.position.set(-ancho / 2 - 0.32, -0.02, 0);
    cierra.position.set(ancho / 2 + 0.32, -0.02, 0);
    g.add(abre, arriba, abajo, cierra);
    return g;
  }

  function logoAcierta(T) {
    const g = new T.Group();
    const arriba = fila(T, 'ACIERTA', 0.54);
    const abajo = fila(T, 'ABISMO', 0.58);
    const o = letra(T, 'o', 0.26);
    arriba.position.set(0, 0.42, 0); abajo.position.set(0, -0.46, 0); o.position.set(0, -0.02, 0.04);
    const barra = new T.Mesh(
      new T.BoxGeometry(Math.max(arriba.userData.ancho, abajo.userData.ancho) * 0.92, 0.04, 0.05),
      new T.MeshBasicMaterial({ color: 0xd5dde8 })
    );
    barra.position.set(0, -0.02, 0.02);
    const abre = letra(T, '¡', 0.92, 1.78);
    const cierra = letra(T, '!', 0.92, 1.78);
    const ancho = Math.max(arriba.userData.ancho, abajo.userData.ancho);
    abre.position.set(-ancho / 2 - 0.28, -0.02, 0);
    cierra.position.set(ancho / 2 + 0.28, -0.02, 0);
    g.add(abre, arriba, barra, o, abajo, cierra);
    return g;
  }

  function pies(g, cx, cy, s, col) {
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

  function chevronTex(T, inward) {
    const t = tex(T, 512, 128, (g, w, h) => {
      g.fillStyle = '#0b3cb8'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#ffd23a';
      for (let x = -40; x < w + 40; x += 70) {
        g.beginPath();
        if (inward) {
          const haciaCentro = x < w / 2;
          if (haciaCentro) {
            g.moveTo(x, 10); g.lineTo(x + 34, h / 2); g.lineTo(x, h - 10); g.lineTo(x + 16, h - 10); g.lineTo(x + 50, h / 2); g.lineTo(x + 16, 10);
          } else {
            g.moveTo(x + 50, 10); g.lineTo(x + 16, h / 2); g.lineTo(x + 50, h - 10); g.lineTo(x + 34, h - 10); g.lineTo(x, h / 2); g.lineTo(x + 34, 10);
          }
        } else {
          g.moveTo(x, 10); g.lineTo(x + 34, h / 2); g.lineTo(x, h - 10); g.lineTo(x + 16, h - 10); g.lineTo(x + 50, h / 2); g.lineTo(x + 16, 10);
        }
        g.closePath(); g.fill();
      }
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(inward ? -4 : 4, 1);
    return t;
  }

  function trampilla(T, radio, piesCol) {
    const g = new T.Group();
    const mapa = tex(T, 512, 512, (ctx, w) => {
      const grd = ctx.createRadialGradient(w * 0.4, w * 0.32, 8, w / 2, w / 2, w * 0.5);
      grd.addColorStop(0, '#3a3a42'); grd.addColorStop(0.5, '#121218'); grd.addColorStop(1, '#050508');
      ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(w / 2, w / 2, w * 0.48, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#050508'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(w / 2, w * 0.1); ctx.lineTo(w / 2, w * 0.9); ctx.stroke();
      pies(ctx, w / 2, w * 0.52, 1.25, piesCol || '#ffe14a');
    });
    const izq = new T.Mesh(new T.CircleGeometry(radio, 32, Math.PI / 2, Math.PI), new T.MeshBasicMaterial({ map: mapa, side: T.DoubleSide }));
    const der = new T.Mesh(new T.CircleGeometry(radio, 32, -Math.PI / 2, Math.PI), new T.MeshBasicMaterial({ map: mapa, side: T.DoubleSide }));
    izq.rotation.x = der.rotation.x = -Math.PI / 2;
    izq.position.y = der.position.y = 0.02;
    const rim = new T.Mesh(new T.TorusGeometry(radio * 0.94, 0.05, 10, 48), new T.MeshBasicMaterial({ color: 0x3ad8ff }));
    rim.rotation.x = Math.PI / 2; rim.position.y = 0.03;
    const borde = new T.Mesh(new T.TorusGeometry(radio + 0.05, 0.045, 8, 48), new T.MeshBasicMaterial({ color: 0xd8dee8 }));
    borde.rotation.x = Math.PI / 2;
    const abismo = new T.Mesh(new T.CircleGeometry(radio * 0.98, 32), new T.MeshBasicMaterial({ color: 0x000000 }));
    abismo.rotation.x = -Math.PI / 2;
    const pozo = new T.Mesh(new T.CylinderGeometry(radio * 0.96, radio * 0.72, 2.6, 28, 1, true), new T.MeshBasicMaterial({ color: 0x120204, side: T.BackSide }));
    pozo.position.y = -1.3;
    const luz = new T.PointLight(0xff2a22, 0, 6); luz.position.y = -0.3;
    g.add(abismo, pozo, rim, izq, der, borde, luz);
    g.userData.abrir = (k) => {
      const a = clamp(k, 0, 1);
      izq.position.x = -a * radio * 1.15; der.position.x = a * radio * 1.15;
      rim.material.color.setHex(a > 0.12 ? 0xff2424 : 0x3ad8ff);
      luz.intensity = a > 0.12 ? a * 8 : 1.2;
      borde.visible = a < 0.85;
    };
    g.userData.abrir(0);
    g.userData.rim = rim;
    return g;
  }

  function plato(T, op) {
    const o = op || {};
    const s = new T.Group();
    const suelo = new T.Mesh(new T.CircleGeometry(16, 64), new T.MeshPhongMaterial({ color: o.suelo || 0xb7c0cc, shininess: 60, specular: 0x8899aa }));
    suelo.rotation.x = -Math.PI / 2; s.add(suelo);
    const muro = new T.Mesh(
      new T.CylinderGeometry(12.2, 12.2, 3.4, 72, 1, true, Math.PI * 0.12, Math.PI * 1.76),
      new T.MeshBasicMaterial({ map: chevronTex(T, !!o.inward), side: T.BackSide })
    );
    muro.position.y = 1.7; s.add(muro);
    const tarima = new T.Mesh(new T.CylinderGeometry(2.35, 2.55, 0.32, 40), new T.MeshPhongMaterial({ color: 0xe8edf4, shininess: 70 }));
    tarima.position.y = 0.16; s.add(tarima);
    const centro = trampilla(T, 1.22, o.pies || '#ffe14a');
    centro.position.y = 0.33; s.add(centro); s.userData.centro = centro;
    s.userData.pods = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI * 0.92 + (i / 9) * Math.PI * 1.84;
      const pod = new T.Group();
      const base = new T.Mesh(new T.CylinderGeometry(0.78, 0.86, 0.28, 24), new T.MeshPhongMaterial({ color: 0x2a2e38 }));
      base.position.y = 0.14;
      const tapa = new T.Mesh(new T.CircleGeometry(0.62, 24), new T.MeshBasicMaterial({ color: 0x111318 }));
      tapa.rotation.x = -Math.PI / 2; tapa.position.y = 0.29;
      const aro = new T.Mesh(new T.TorusGeometry(0.7, 0.035, 8, 24), new T.MeshBasicMaterial({ color: o.podAro || 0xe01820 }));
      aro.rotation.x = Math.PI / 2; aro.position.y = 0.3;
      pod.add(base, tapa, aro);
      if (o.bombillas) {
        for (let k = 0; k < 10; k++) {
          const ang = (k / 10) * Math.PI * 2;
          const b = new T.Mesh(new T.SphereGeometry(0.045, 8, 6), new T.MeshBasicMaterial({ color: 0xfff2c4 }));
          b.position.set(Math.cos(ang) * 0.78, 0.34, Math.sin(ang) * 0.78);
          pod.add(b);
        }
        const pant = new T.Mesh(new T.PlaneGeometry(0.7, 0.42), new T.MeshBasicMaterial({ color: 0x1a4ad0 }));
        pant.position.set(0, 0.72, -0.15); pant.rotation.x = -0.35;
        pod.add(pant);
      }
      pod.position.set(Math.sin(a) * 6.4, 0, Math.cos(a) * 6.4);
      s.add(pod); s.userData.pods.push(pod);
    }
    const led = new T.Mesh(new T.PlaneGeometry(5.6, 2.6), new T.MeshBasicMaterial({
      map: tex(T, 1024, 480, (g, w, h) => {
        g.fillStyle = '#0a2aa0'; g.fillRect(0, 0, w, h);
        g.fillStyle = '#ffffff'; g.font = '900 92px Arial Black, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(o.led || '¡AHORA CAIGO!', w / 2, h / 2);
      })
    }));
    led.position.set(0, 3.35, -11.3); s.add(led);
    return s;
  }

  function figura(T, op) {
    const o = op || {};
    const piel = new T.MeshLambertMaterial({ color: o.piel || 0xf0c8a8 });
    const camisa = new T.MeshLambertMaterial({ color: o.camisa || 0xf6f6f8 });
    const pant = new T.MeshLambertMaterial({ color: o.pant || 0x1e2230 });
    const pelo = new T.MeshLambertMaterial({ color: o.pelo || 0x5a3a22 });
    const root = new T.Group(), cuerpo = new T.Group(); root.add(cuerpo);
    const cil = (r0, r1, h, m) => { const g = new T.CylinderGeometry(r0, r1, h, 12); g.translate(0, -h / 2, 0); return new T.Mesh(g, m); };
    const pierna = (sx) => {
      const cad = new T.Group(); cad.position.set(sx * 0.1, 0.94, 0); cuerpo.add(cad);
      cad.add(cil(0.085, 0.075, 0.46, pant));
      const rod = new T.Group(); rod.position.y = -0.46; cad.add(rod);
      rod.add(cil(0.072, 0.062, 0.44, pant));
      const z = new T.Mesh(new T.BoxGeometry(0.12, 0.08, 0.27), new T.MeshLambertMaterial({ color: 0xffffff }));
      z.position.set(0, -0.48, 0.05); rod.add(z);
      return { cad, rod };
    };
    const pL = pierna(-1), pR = pierna(1);
    const torso = new T.Mesh(new T.CapsuleGeometry(0.19, 0.36, 4, 12), camisa);
    torso.position.y = 1.2; torso.scale.set(1, 1, 0.68); cuerpo.add(torso);
    const cab = new T.Group(); cab.position.y = 1.6; cuerpo.add(cab);
    const cr = new T.Mesh(new T.SphereGeometry(0.135, 16, 12), piel); cr.scale.set(0.95, 1.1, 1); cab.add(cr);
    const pe = new T.Mesh(new T.SphereGeometry(0.142, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), pelo);
    pe.position.y = 0.025; pe.scale.set(0.98, 0.9, 1.02); pe.rotation.x = -0.25; cab.add(pe);
    const ojoM = new T.MeshLambertMaterial({ color: 0x101012 });
    for (const sx of [-1, 1]) {
      const ojo = new T.Mesh(new T.SphereGeometry(0.016, 8, 6), ojoM);
      ojo.position.set(sx * 0.045, 0.01, 0.125); cab.add(ojo);
    }
    const boca = new T.Mesh(new T.TorusGeometry(0.035, 0.006, 6, 14, Math.PI), new T.MeshLambertMaterial({ color: 0x8a2a2a }));
    boca.position.set(0, -0.05, 0.126); boca.rotation.z = Math.PI; cab.add(boca);
    if (o.gafas) {
      const negro = new T.MeshLambertMaterial({ color: 0x101012 });
      for (const sx of [-1, 1]) {
        const aro = new T.Mesh(new T.TorusGeometry(0.036, 0.007, 6, 16), negro);
        aro.position.set(sx * 0.047, 0.012, 0.136); cab.add(aro);
        const pat = new T.Mesh(new T.BoxGeometry(0.006, 0.006, 0.12), negro);
        pat.position.set(sx * 0.125, 0.016, 0.075); cab.add(pat);
      }
      const puente = new T.Mesh(new T.BoxGeometry(0.03, 0.006, 0.006), negro);
      puente.position.set(0, 0.016, 0.138); cab.add(puente);
    }
    if (o.tirantes) {
      const negro = new T.MeshLambertMaterial({ color: 0x101012 });
      for (const sx of [-1, 1]) {
        for (const sz of [1, -1]) {
          const tira = new T.Mesh(new T.BoxGeometry(0.035, 0.5, 0.012), negro);
          tira.position.set(sx * 0.085, 1.21, sz * 0.132);
          tira.rotation.z = sx * sz * 0.06;
          cuerpo.add(tira);
        }
      }
    }
    const brazo = (sx) => {
      const hom = new T.Group(); hom.position.set(sx * 0.25, 1.42, 0); cuerpo.add(hom);
      hom.add(cil(0.062, 0.056, 0.27, camisa));
      const co = new T.Group(); co.position.y = -0.28; hom.add(co);
      co.add(cil(0.045, 0.04, 0.25, piel));
      const mano = new T.Mesh(new T.SphereGeometry(0.052, 8, 6), piel);
      mano.position.y = -0.29; mano.scale.set(0.8, 1.1, 0.6); co.add(mano);
      return { hom, co };
    };
    const bL = brazo(-1), bR = brazo(1);
    const pose = (p) => {
      p = p || {};
      bL.hom.rotation.set(p.hlx || 0, 0, p.hlz ?? -0.12);
      bR.hom.rotation.set(p.hrx || 0, 0, p.hrz ?? 0.12);
      bL.co.rotation.set(p.clx || 0, 0, 0); bR.co.rotation.set(p.crx || 0, 0, 0);
      cab.rotation.set(p.cx || 0, p.cy || 0, p.cz || 0);
      cuerpo.position.y = p.by || 0;
      boca.scale.set(1, p.boca ?? 1, 1);
    };
    const A = {
      idle: (t) => pose({ hlx: -0.45, hrx: -0.45, hlz: 0.28, hrz: -0.28, clx: -0.8, crx: -0.8, by: Math.sin(t * 2) * 0.006, cy: Math.sin(t * 0.7) * 0.06 }),
      habla: (t) => { const a = Math.sin(t * 3.1), b = Math.sin(t * 2.3 + 1); pose({ hlx: -0.5 - a * 0.28, hrx: -0.55 - b * 0.3, hlz: -0.12, hrz: 0.18, clx: -0.9, crx: -1, cy: Math.sin(t * 1.3) * 0.12, boca: 0.6 + Math.abs(Math.sin(t * 11)) * 1.4 }); },
      arriba: () => pose({ hlx: -2.5, hrx: -2.5, hlz: -0.35, hrz: 0.35, clx: -0.2, crx: -0.2, boca: 1.6, cx: -0.15 }),
      senalaAbajo: () => pose({ hlx: -0.2, hrx: 0.9, hrz: 0.15, crx: -0.2, boca: 1.4, cx: 0.25 }),
      senalaArriba: () => pose({ hrx: -2.2, hrz: 0.2, crx: -0.15, boca: 1.5, cx: -0.2 }),
      panico: (t) => { const a = Math.sin(t * 16) * 0.35; pose({ hlx: -2.3 + a, hrx: -2.3 - a, hlz: -1.05, hrz: 1.05, clx: -1.3, crx: -1.3, boca: 2.2, cz: Math.sin(t * 9) * 0.12, cx: 0.15 }); },
      puno: () => pose({ hrx: -2.3, hrz: 0.15, crx: -1.4, hlx: -0.4, boca: 1.7 }),
      cruzado: () => pose({ hlx: -0.7, hrx: -0.7, hlz: 0.85, hrz: -0.85, clx: -1.5, crx: -1.5, boca: 1.8, cx: 0.35 }),
      cae: () => pose({ hlx: -2.6, hrx: -2.6, hlz: -0.5, hrz: 0.5, boca: 2 })
    };
    A.idle(0);
    return { root, A, pose, cab };
  }

  function luces(T, scene, modo) {
    scene.add(new T.HemisphereLight(modo === 'morado' ? 0xb8c8ff : 0xe8f0ff, 0x101018, modo === 'morado' ? 1.15 : 1.45));
    const d = new T.DirectionalLight(modo === 'morado' ? 0xc8d4ff : 0xffffff, 1.05);
    d.position.set(2, 6, 5); scene.add(d);
    if (modo === 'morado') {
      const p = new T.PointLight(0x7a3cff, 18, 22); p.position.set(-3, 4, 2); scene.add(p);
      const b = new T.PointLight(0x3a7cff, 16, 22); b.position.set(3, 3.5, 1); scene.add(b);
    }
  }

  function ronda(g, x, y, w, h, r) {
    g.beginPath();
    if (g.roundRect) g.roundRect(x, y, w, h, r);
    else g.rect(x, y, w, h);
  }

  function circulos(g, w, h, k, lineas) {
    const cx = w / 2, cy = h / 2, R = Math.hypot(w, h) / 2;
    const cols = ['#1a6ae0', '#4aa8ff', '#bfe6ff', '#4aa8ff'];
    const paso = h * 0.09, desp = (k * 26) % (paso * 4);
    g.save(); g.beginPath(); g.arc(cx, cy, R * Math.min(1, k * 2.4), 0, 7); g.clip();
    for (let r = R + paso * 4, i = 0; r > 0; r -= paso, i++) {
      g.fillStyle = cols[(i + Math.floor(desp / paso)) % 4];
      g.beginPath(); g.arc(cx, cy, Math.max(0, r - (desp % paso)), 0, 7); g.fill();
    }
    g.restore();
    if (k < 0.12) return;
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(cx, cy, h * 0.2, 0, 7); g.fill();
    g.lineWidth = h * 0.012; g.strokeStyle = '#ff5a1a'; g.beginPath(); g.arc(cx, cy, h * 0.185, 0, 7); g.stroke();
    g.fillStyle = '#0a2aa0'; g.beginPath(); g.arc(cx, cy, h * 0.17, 0, 7); g.fill();
    g.fillStyle = '#ffffff'; g.font = `italic 900 ${h * 0.055}px Arial Black, Arial`; g.textAlign = 'center'; g.textBaseline = 'middle';
    (lineas || ['SHOW TIME TV', '¡Ahora Caigo! 3D']).forEach((s, i, arr) => g.fillText(s, cx, cy + (i - (arr.length - 1) / 2) * h * 0.06));
  }

  function badgeTR(g, w, h, l1, l2, l3) {
    const u = h / 100;
    g.fillStyle = 'rgba(8,20,70,.82)'; ronda(g, w - u * 34, u * 3, u * 31, u * 12, u * 1.2); g.fill();
    g.fillStyle = '#ffffff'; g.font = `900 ${u * 2.4}px Arial`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(l1, w - u * 18.5, u * 6);
    g.fillStyle = '#ffd23a'; g.font = `900 ${u * 2.6}px Arial`; g.fillText(l2, w - u * 18.5, u * 9.2);
    g.fillStyle = '#ffffff'; g.font = `800 ${u * 2.2}px Arial`; g.fillText(l3, w - u * 18.5, u * 12.4);
  }

  async function play(id) {
    const T = three();
    if (!T || corriendo) return false;
    const def = LISTA.find((x) => x[0] === id) || LISTA[0];
    id = def[0];
    corriendo = true; idActual = id; congelado = null; tActual = 0;
    const dur = DUR[id];
    const div = document.createElement('div');
    div.id = 'promo162';
    div.style.cssText = 'position:fixed;inset:0;z-index:70;background:#02040c;cursor:pointer';
    const cv = document.createElement('canvas');
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
    const c2 = document.createElement('canvas');
    c2.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    const salta = document.createElement('div');
    salta.textContent = 'Toca para saltar ⏭';
    salta.style.cssText = 'position:absolute;left:18px;bottom:16px;padding:6px 14px;border-radius:18px;background:#0008;color:#fff;font:600 15px system-ui;opacity:.85;pointer-events:none';
    div.append(cv, c2, salta); document.body.appendChild(div);
    let ren;
    try { ren = new T.WebGLRenderer({ canvas: cv, antialias: true }); } catch (e) { div.remove(); corriendo = false; return false; }
    const pr = Math.min(2, devicePixelRatio || 1);
    ren.setPixelRatio(pr); ren.outputColorSpace = T.SRGBColorSpace;
    const cam = new T.PerspectiveCamera(46, 16 / 9, 0.05, 80);
    const camB = new T.PerspectiveCamera(40, 1, 0.05, 80);
    const g2 = c2.getContext('2d');
    const resize = () => {
      const w = innerWidth, h = innerHeight;
      ren.setSize(w, h, false);
      cam.aspect = w / h; cam.updateProjectionMatrix();
      c2.width = w * pr; c2.height = h * pr;
    };
    resize(); addEventListener('resize', resize);

    const scene = new T.Scene();
    scene.background = new T.Color(0x071022);
    luces(T, scene, id === 'primer_minuto' ? 'morado' : 'azul');
    const studio = plato(T, {
      inward: id === 'primer_minuto',
      pies: id === 'ytu' || id === 'primer_minuto' ? '#ff8a1a' : '#ffe14a',
      bombillas: id === 'primer_minuto',
      led: id.indexOf('duelo') === 0 || id === 'primer_minuto' ? '¡ACIERTA O ABISMO!' : '¡AHORA CAIGO!',
      podAro: id === 'primer_minuto' ? 0xffd23a : 0xe01820
    });
    scene.add(studio);
    const logo = (id === 'ytu') ? logoAhora(T) : logoAcierta(T);
    logo.position.set(0, 2.05, 0.2); scene.add(logo);
    const aciertaHost = id === 'duelo_split' || id === 'duelo_palabras' || id === 'primer_minuto';
    const host = figura(T, { camisa: 0xf6f6f8, pant: 0x141418, pelo: 0x5a3a22, gafas: aciertaHost, tirantes: aciertaHost });
    host.root.position.set(0, 0.45, 0.15); scene.add(host.root);
    const ana = figura(T, { camisa: 0xe85a8a, pant: 0x243050, pelo: 0x3a2418, piel: 0xf0c8a8 });
    ana.root.position.set(-2.4, 0, 2.2); scene.add(ana.root);
    const rival = figura(T, { camisa: 0x3a8cff, pant: 0x1a2030, pelo: 0x1a1a1a, piel: 0xc48a62 });
    rival.root.position.set(2.4, 0, 2.2); scene.add(rival.root);

    const fondoAzul = new T.Scene();
    fondoAzul.background = new T.Color(0x0a2a78);
    const rayos = new T.Mesh(new T.PlaneGeometry(30, 18), new T.MeshBasicMaterial({
      map: tex(T, 1024, 576, (g, w, h) => {
        const gr = g.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w * 0.6);
        gr.addColorStop(0, '#3a7cff'); gr.addColorStop(1, '#071a5a');
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
        g.strokeStyle = 'rgba(160,210,255,.28)';
        for (let i = 0; i < 28; i++) {
          const a = (i / 28) * Math.PI * 2;
          g.lineWidth = 10; g.beginPath(); g.moveTo(w / 2, h / 2);
          g.lineTo(w / 2 + Math.cos(a) * w, h / 2 + Math.sin(a) * h); g.stroke();
        }
      })
    }));
    rayos.position.z = -6; fondoAzul.add(rayos);
    const camF = new T.PerspectiveCamera(40, 16 / 9, 0.1, 40); camF.position.set(0, 0, 8);

    const hostName = nombreHost(aciertaHost);
    const preguntasSplit = [
      { mask: 'P _ _ _ _ A', ok: false },
      { mask: 'M _ _ E _ B _ E', ok: false },
      { mask: 'T _ B _ _ L _', ok: false },
      { mask: '_ A _ D _ _ A', ok: false, skip: true },
      { mask: 'B A N D E R A', ok: true }
    ];
    const preguntasVert = [
      { q: '¿Qué edulcorante se suele añadir al vinagre… sushi?', letras: 'Z A R' },
      { q: '¿Bajo el reinado de qué monarca… Lotería Nacional…?', letras: 'O S B N P A T' },
      { q: '¿Qué estandarte es la "senyera"?', letras: 'A D A' },
      { q: '¿De qué ser vivo se extrae la cicuta?', letras: 'L N T' },
      { q: '¿A qué famoso escudero literario dedicó un cuento Franz Kafka?', letras: 'C O A Z' }
    ];

    const t0 = performance.now();
    let hecho = false;
    const acaba = () => { hecho = true; };
    saltarAhora = acaba;
    div.addEventListener('pointerdown', (ev) => { ev.preventDefault(); ev.stopPropagation(); acaba(); });

    const frame = () => {
      if (hecho) return;
      const raw = congelado != null ? congelado : (performance.now() - t0) / 1000;
      const t = Math.min(dur, raw);
      tActual = t;
      if (congelado == null && t >= dur) { acaba(); return; }
      const w = c2.width, h = c2.height;
      g2.setTransform(1, 0, 0, 1, 0, 0); g2.clearRect(0, 0, w, h);
      ren.setScissorTest(false);
      ren.setViewport(0, 0, innerWidth, innerHeight);
      ren.setClearColor(0x02040c, 1); ren.clear();

      studio.visible = true; logo.visible = false; host.root.visible = false;
      ana.root.visible = false; rival.root.visible = false;
      studio.userData.centro.userData.abrir(0);

      if (id === 'duelo_split') beatSplit(t);
      else if (id === 'ytu') beatYtu(t);
      else if (id === 'duelo_palabras') beatPalabras(t);
      else beatMinuto(t);

      requestAnimationFrame(frame);
    };

    function renderStudio() { ren.render(scene, cam); }

    function beatSplit(t) {
      if (t < 3.2 || (t >= 13.2 && t < 15.4)) {
        logo.visible = true;
        const drop = t < 3.2 ? ease(Math.min(1, t / 0.9)) : 1;
        logo.position.set(0, lerp(5.2, 2.05, drop), 0.2);
        cam.fov = 48; cam.updateProjectionMatrix();
        cam.position.set(0, 4.6, 7.4); cam.lookAt(0, 1.1, -1.2);
        renderStudio();
        badgeTR(g2, c2.width, c2.height, 'ACIERTA O ABISMO', 'GRAN ESTRENO', 'MUY PRONTO');
      } else if (t < 13.2) {
        studio.visible = true; logo.visible = false;
        studio.traverse((o) => { if (o.isMesh && o.geometry && o.geometry.type === 'PlaneGeometry' && o.position.z < -10) o.visible = false; });
        ana.root.visible = true; rival.root.visible = true;
        ana.root.position.set(-2.6, 0.28, 2.4);
        rival.root.position.set(2.6, 0.28, 2.4);
        ana.A.habla(t); rival.A.idle(t);
        const Wd = innerWidth, Hd = innerHeight;
        cam.fov = 38; cam.updateProjectionMatrix();
        cam.position.set(-2.4, 1.7, 5.1); cam.lookAt(-2.4, 1.25, 2.2);
        camB.fov = 38; camB.aspect = (Wd / 2) / Hd; camB.updateProjectionMatrix();
        camB.position.set(2.4, 1.7, 5.1); camB.lookAt(2.4, 1.25, 2.2);
        ren.setScissorTest(true);
        ren.setViewport(0, 0, Wd / 2, Hd); ren.setScissor(0, 0, Wd / 2, Hd);
        cam.aspect = (Wd / 2) / Hd; cam.updateProjectionMatrix();
        ren.render(scene, cam);
        ren.setViewport(Wd / 2, 0, Wd / 2, Hd); ren.setScissor(Wd / 2, 0, Wd / 2, Hd);
        ren.render(scene, camB);
        ren.setScissorTest(false); ren.setViewport(0, 0, Wd, Hd);
        cam.aspect = Wd / Hd; cam.updateProjectionMatrix();
        const g = g2, W2 = c2.width, H2 = c2.height;
        g.fillStyle = '#3aa0ff'; g.fillRect(W2 / 2 - 4, 0, 8, H2);
        const qi = Math.min(preguntasSplit.length - 1, Math.floor((t - 3.2) / 1.9));
        const Q = preguntasSplit[qi];
        g.fillStyle = '#0a3cb8'; ronda(g, W2 * 0.08, H2 * 0.78, W2 * 0.62, H2 * 0.12, 10); g.fill();
        g.fillStyle = Q.ok ? '#3dff7a' : '#ffffff';
        g.font = `900 ${H2 * 0.055}px Arial Black, Arial`; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(Q.mask, W2 * 0.39, H2 * 0.84);
        if (Q.skip) {
          g.fillStyle = '#ff8a1a'; g.beginPath(); g.arc(W2 * 0.74, H2 * 0.84, H2 * 0.035, 0, 7); g.fill();
          g.fillStyle = '#fff'; g.font = `900 ${H2 * 0.03}px Arial`; g.fillText('PASO', W2 * 0.74, H2 * 0.84);
        }
        const left = Math.max(0, 30 - (t - 3.2) * 1.15);
        const mm = String(Math.floor(left)).padStart(2, '0');
        const ss = String(Math.floor((left % 1) * 30)).padStart(2, '0');
        g.fillStyle = '#ffd23a'; g.beginPath(); g.ellipse(W2 * 0.86, H2 * 0.84, H2 * 0.09, H2 * 0.055, 0, 0, 7); g.fill();
        g.fillStyle = '#1a1000'; g.font = `900 ${H2 * 0.04}px Arial`; g.fillText(mm + ':' + ss, W2 * 0.86, H2 * 0.84);
      } else {
        circulos(g2, c2.width, c2.height, (t - 15.4) / 2.6, ['SHOW TIME TV', '¡Ahora Caigo! 3D']);
      }
    }

    function beatYtu(t) {
      const g = g2, W2 = c2.width, H2 = c2.height;
      const card = (txt, y) => {
        g.fillStyle = '#ffffff'; g.font = `900 ${Math.min(H2 * 0.07, W2 * 0.045)}px Arial Black, Arial`;
        g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(txt, W2 / 2, y || H2 / 2, W2 * 0.9);
      };
      if (t < 18.6) {
        g.fillStyle = '#18c040'; ronda(g, W2 - H2 * 0.12, H2 * 0.04, H2 * 0.08, H2 * 0.048, 8); g.fill();
        g.fillStyle = '#fff'; g.font = `900 ${H2 * 0.028}px Arial`; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText('TP', W2 - H2 * 0.08, H2 * 0.064);
      }
      if (t < 1.6) {
        camF.aspect = innerWidth / innerHeight; camF.updateProjectionMatrix();
        ren.render(fondoAzul, camF); card('¿Y tú?');
      } else if (t < 3.0) {
        const k = ease((t - 1.6) / 1.4);
        cam.position.set(0, 5.8, 3.4); cam.lookAt(0, 0.3, 0); renderStudio();
        g.fillStyle = '#0a2a78';
        g.fillRect(0, 0, W2 * (0.5 - k * 0.5), H2);
        g.fillRect(W2 * (0.5 + k * 0.5), 0, W2 * 0.5, H2);
      } else if (t < 5.0) {
        camF.aspect = innerWidth / innerHeight; camF.updateProjectionMatrix();
        ren.render(fondoAzul, camF); card('¿Eres de los valientes que no temes la caída?');
      } else if (t < 7.2) {
        host.root.visible = true; host.A.arriba();
        cam.fov = 42; cam.updateProjectionMatrix();
        cam.position.set(0, 2.4, 7.2); cam.lookAt(0, 1.2, 0); renderStudio();
      } else if (t < 9.0) {
        camF.aspect = innerWidth / innerHeight; camF.updateProjectionMatrix();
        ren.render(fondoAzul, camF); card('¿O de los que le da pánico caer al vacío?');
      } else if (t < 11.2) {
        host.root.visible = true; host.A.panico(t);
        host.root.position.set(0, 0.45, 0.15);
        cam.position.set(0.4, 1.8, 5.4); cam.lookAt(0, 1.3, 0); renderStudio();
      } else if (t < 12.6) {
        camF.aspect = innerWidth / innerHeight; camF.updateProjectionMatrix();
        ren.render(fondoAzul, camF); card('¡No nos importa qué tipo de persona seas!');
      } else if (t < 13.8) {
        camF.aspect = innerWidth / innerHeight; camF.updateProjectionMatrix();
        ren.render(fondoAzul, camF); card('¡Aquí todo el mundo...!');
      } else if (t < 16.0) {
        host.root.visible = true; host.A.senalaArriba();
        cam.position.set(0, 1.55, 3.6); cam.lookAt(0, 1.35, 0); renderStudio();
      } else if (t < 18.0) {
        camF.aspect = innerWidth / innerHeight; camF.updateProjectionMatrix();
        ren.render(fondoAzul, camF);
        g.fillStyle = '#ffffff'; g.font = `900 ${H2 * 0.09}px Arial Black`; g.textAlign = 'center';
        g.fillText(hostName.toUpperCase(), W2 / 2, H2 / 2);
      } else if (t < 21.2) {
        host.root.visible = true;
        if (t < 19.0) host.A.puno();
        else if (t < 19.6) host.A.senalaAbajo();
        else {
          const abre = clamp((t - 19.6) / 0.28, 0, 1);
          studio.userData.centro.userData.abrir(abre);
          const cae = Math.pow(clamp((t - 19.85) / 1.1, 0, 1), 1.45);
          host.root.position.y = 0.45 - cae * 7;
          host.A.cae();
          host.root.visible = host.root.position.y > -5;
        }
        cam.position.set(0, 1.9, 6.2); cam.lookAt(0, 1.0, 0); renderStudio();
      } else if (t < 23.4) {
        g.fillStyle = '#0a3cb8'; g.fillRect(0, 0, W2, H2);
        for (let i = 0; i < 8; i++) {
          g.strokeStyle = `rgba(140,200,255,${0.15 + i * 0.04})`; g.lineWidth = H2 * 0.03;
          g.beginPath(); g.arc(-W2 * 0.05, H2 * 1.1, H2 * (0.4 + i * 0.16), -1.3, 0.1); g.stroke();
        }
        const caja = (x, y, bw, bh, col, tx, fs) => {
          g.fillStyle = col; ronda(g, x, y, bw, bh, bh * 0.25); g.fill();
          g.fillStyle = '#fff'; g.font = `900 ${fs}px Arial`; g.textAlign = 'left'; g.textBaseline = 'middle';
          g.fillText(tx, x + bh * 0.3, y + bh / 2, bw - bh * 0.5);
        };
        caja(W2 * 0.06, H2 * 0.32, W2 * 0.34, H2 * 0.08, '#0a1a7a', 'GRAN ESTRENO', H2 * 0.04);
        caja(W2 * 0.05, H2 * 0.43, W2 * 0.42, H2 * 0.12, '#ff7a10', '¡AHORA CAIGO!', H2 * 0.055);
        caja(W2 * 0.06, H2 * 0.58, W2 * 0.34, H2 * 0.08, '#0a1a7a', 'Próximamente', H2 * 0.04);
        g.fillStyle = '#fff'; g.font = `900 ${H2 * 0.05}px Arial Black`; g.textAlign = 'center';
        g.fillText('¡AHORA', W2 * 0.74, H2 * 0.44); g.fillText('CAIGO!', W2 * 0.74, H2 * 0.54);
      } else if (t < 26.0) {
        studio.userData.centro.userData.abrir(1);
        host.root.visible = true; host.root.position.set(0, 0.45, 0.15); host.A.cruzado();
        host.root.rotation.y = Math.sin(t * 3) * 0.05;
        studio.children.forEach((ch) => { if (ch !== studio.userData.centro) ch.visible = false; });
        studio.userData.centro.children.forEach((ch) => { if (ch.geometry && ch.geometry.type === 'CircleGeometry' && ch.material && ch.material.color && ch.material.color.getHex() === 0) ch.visible = false; });
        cam.fov = 58; cam.updateProjectionMatrix();
        cam.position.set(0.05, -1.15, 0.12); cam.lookAt(0, 1.55, 0.15);
        scene.background = new T.Color(0x1a0406);
        renderStudio();
        studio.children.forEach((ch) => { ch.visible = true; });
        studio.userData.centro.children.forEach((ch) => { ch.visible = true; });
        scene.background = new T.Color(0x071022);
        cam.fov = 46;
      } else {
        circulos(g, W2, H2, (t - 26) / 2, ['SHOW TIME TV', '¡Ahora Caigo! 3D']);
      }
    }

    function beatPalabras(t) {
      const g = g2, W2 = c2.width, H2 = c2.height;
      const vw = Math.min(W2, H2 * 9 / 16);
      const vx = (W2 - vw) / 2;
      g.fillStyle = '#061028'; g.fillRect(0, 0, W2, H2);
      if (t < 14.2) {
        ana.root.visible = true; ana.A.habla(t);
        logo.visible = true; logo.scale.setScalar(0.55); logo.position.set(0.2, 2.6, -2.4);
        cam.fov = 34; cam.aspect = 9 / 16; cam.updateProjectionMatrix();
        cam.position.set(-2.4, 1.85, 4.3); cam.lookAt(-2.4, 1.45, 2.2);
        const Wd = innerWidth, Hd = innerHeight;
        const dw = Math.min(Wd, Hd * 9 / 16), dx = (Wd - dw) / 2;
        const vh = Hd * 0.44;
        ren.setScissorTest(true);
        ren.setViewport(dx, Hd - vh - Hd * 0.04, dw, vh);
        ren.setScissor(dx, Hd - vh - Hd * 0.04, dw, vh);
        cam.aspect = dw / vh; cam.updateProjectionMatrix();
        ren.render(scene, cam);
        ren.setScissorTest(false); ren.setViewport(0, 0, Wd, Hd);
        cam.aspect = Wd / Hd;
        g.fillStyle = 'rgba(255,255,255,.85)'; g.font = `700 ${H2 * 0.018}px Arial`; g.textAlign = 'left';
        g.fillText('@aciertaoabismotv · showtimetvesp', vx + vw * 0.04, H2 * 0.06);
        g.fillStyle = '#ffd23a'; g.font = `900 ${H2 * 0.08}px Arial Black`; g.textAlign = 'right';
        g.fillText('10', vx + vw * 0.94, H2 * 0.18);
        const left = Math.max(0, 29.54 - t * 1.35);
        const mm = String(Math.floor(left)).padStart(2, '0');
        const ss = String(Math.floor((left % 1) * 100)).padStart(2, '0');
        const grd = g.createLinearGradient(vx, H2 * 0.46, vx + vw, H2 * 0.52);
        grd.addColorStop(0, '#8a6230'); grd.addColorStop(0.5, '#e6c27a'); grd.addColorStop(1, '#8a6230');
        g.fillStyle = grd; g.fillRect(vx, H2 * 0.455, vw, H2 * 0.07);
        g.fillStyle = '#1a1000'; g.font = `900 ${H2 * 0.04}px Arial`; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(mm + ':' + ss, W2 / 2, H2 * 0.49);
        g.fillStyle = '#0a2a78'; g.fillRect(vx, H2 * 0.53, vw, H2 * 0.47);
        const qi = Math.min(preguntasVert.length - 1, Math.floor(t / 2.6));
        const Q = preguntasVert[qi];
        g.fillStyle = '#ffffff'; g.font = `700 ${Math.min(H2 * 0.026, vw * 0.045)}px Arial`; g.textAlign = 'center';
        wrapText(g, Q.q, W2 / 2, H2 * 0.62, vw * 0.88, H2 * 0.032);
        const letras = Q.letras.split(' ');
        const bw = vw * 0.12, gap = vw * 0.02;
        const total = letras.length * bw + (letras.length - 1) * gap;
        let x0 = W2 / 2 - total / 2;
        letras.forEach((ch) => {
          g.fillStyle = '#123a9a'; ronda(g, x0, H2 * 0.74, bw, H2 * 0.07, 6); g.fill();
          g.strokeStyle = '#8ad0ff'; g.lineWidth = 2; g.stroke();
          g.fillStyle = '#fff'; g.font = `900 ${H2 * 0.035}px Arial`; g.fillText(ch, x0 + bw / 2, H2 * 0.775);
          x0 += bw + gap;
        });
        g.fillStyle = '#d6e6ff'; g.font = `800 ${H2 * 0.024}px Arial`; g.fillText('¡No os lo perdáis!', W2 / 2, H2 * 0.93);
      } else {
        g.fillStyle = '#071a4a'; g.fillRect(vx, 0, vw, H2);
        for (let i = 0; i < 6; i++) {
          const k = ease(clamp((t - 14.2 - i * 0.05) / 0.4, 0, 1));
          g.fillStyle = i % 2 ? '#0d3a8a' : '#1248a8';
          g.fillRect(vx + i * (vw / 6), H2 * (1 - k), vw / 6, H2 * k);
        }
        g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
        if (t < 16.4) {
          g.font = `900 ${Math.min(H2 * 0.032, vw * 0.055)}px Arial`;
          wrapText(g, '¿CONSEGUIRÁ ANA VALERIA MANTENERSE COMO CONCURSANTE CENTRAL?', W2 / 2, H2 * 0.48, vw * 0.86, H2 * 0.04);
        } else if (t < 18.2) {
          g.font = `900 ${Math.min(H2 * 0.036, vw * 0.06)}px Arial`;
          wrapText(g, 'DESCÚBRELO EL VIERNES 14 DE NOVIEMBRE', W2 / 2, H2 * 0.48, vw * 0.86, H2 * 0.045);
        } else if (t < 20.0) {
          g.font = `900 ${Math.min(H2 * 0.034, vw * 0.058)}px Arial`;
          wrapText(g, 'EN EL GRAN ESTRENO DE ¡ACIERTA O ABISMO!', W2 / 2, H2 * 0.48, vw * 0.86, H2 * 0.042);
        } else {
          g.font = `900 ${H2 * 0.04}px Arial Black`; g.fillText('SHOWTIMETV', W2 / 2, H2 * 0.46);
          g.font = `800 ${H2 * 0.028}px Arial`; g.fillText('¡No os lo perdáis!', W2 / 2, H2 * 0.54);
        }
      }
    }

    function beatMinuto(t) {
      const g = g2, W2 = c2.width, H2 = c2.height;
      if (t < 3.4) {
        logo.visible = true;
        logo.position.set(0, lerp(5.4, 2.1, ease(Math.min(1, t / 1.0))), 0.2);
        cam.fov = 50; cam.updateProjectionMatrix();
        cam.position.set(0, 4.4, 8.2); cam.lookAt(0, 1.0, -1.4);
        renderStudio();
      } else {
        host.root.visible = true;
        if (t < 8) host.A.habla(t);
        else if (t < 11) host.A.arriba();
        else if (t < 14) host.A.senalaAbajo();
        else host.A.habla(t);
        cam.fov = 40; cam.updateProjectionMatrix();
        cam.position.set(0.15, 1.55, 4.6); cam.lookAt(0, 1.25, 0);
        renderStudio();
      }
      g.fillStyle = '#0a3cb8'; g.fillRect(0, 0, W2, H2 * 0.07);
      g.fillStyle = '#fff'; g.font = `800 ${H2 * 0.028}px Arial`; g.textAlign = 'left'; g.textBaseline = 'middle';
      g.fillText('EL PRIMER MINUTO DE @aciertaoabismotv', W2 * 0.03, H2 * 0.035);
      g.fillStyle = 'rgba(8,16,50,.88)'; ronda(g, W2 * 0.68, H2 * 0.09, W2 * 0.29, H2 * 0.1, 6); g.fill();
      g.fillStyle = '#ffd23a'; g.font = `900 ${H2 * 0.022}px Arial`; g.textAlign = 'center';
      g.fillText('¡ACIERTA O ABISMO!', W2 * 0.825, H2 * 0.12);
      g.fillStyle = '#fff'; g.font = `800 ${H2 * 0.018}px Arial`;
      g.fillText('GRAN ESTRENO VIERNES 22:00', W2 * 0.825, H2 * 0.16);
      if (t > 4.2) {
        const k = ease(clamp((t - 4.2) / 0.45, 0, 1));
        const bw = W2 * 0.34 * k;
        g.fillStyle = '#0a2a78'; g.fillRect(W2 * 0.04, H2 * 0.86, bw, H2 * 0.08);
        if (k > 0.7) {
          g.fillStyle = '#fff'; g.font = `900 ${H2 * 0.03}px Arial`; g.textAlign = 'left';
          g.fillText(hostName, W2 * 0.06, H2 * 0.89);
          g.font = `700 ${H2 * 0.02}px Arial`; g.fillText('PRESENTADOR', W2 * 0.06, H2 * 0.925);
        }
      }
    }

    function wrapText(g, text, x, y, maxW, lh) {
      const words = text.split(' ');
      let line = '', yy = y;
      const lines = [];
      words.forEach((w) => {
        const test = line ? line + ' ' + w : w;
        if (g.measureText(test).width > maxW && line) { lines.push(line); line = w; }
        else line = test;
      });
      if (line) lines.push(line);
      yy = y - (lines.length - 1) * lh / 2;
      lines.forEach((ln) => { g.fillText(ln, x, yy); yy += lh; });
    }

    requestAnimationFrame(frame);
    await new Promise((r) => {
      const iv = setInterval(() => { if (hecho) { clearInterval(iv); r(); } }, 40);
    });
    removeEventListener('resize', resize);
    try { ren.dispose(); } catch (e) { }
    div.remove();
    corriendo = false; congelado = null; saltarAhora = null; idActual = '';
    return true;
  }

  function esMenuPromos(menu) {
    const t = (menu.textContent || '');
    return /Cabecera del programa/.test(t) && (/Gran estreno/.test(t) || /Esta noche/.test(t) || /Creador de promos/.test(t) || /Promo de Buzz/.test(t));
  }

  function ponerMenu() {
    const menu = document.getElementById('menu');
    if (!menu) return;
    if (!esMenuPromos(menu)) return;
    if (menu.querySelector('#promos162')) return;
    const box = document.createElement('div');
    box.id = 'promos162';
    box.style.cssText = 'display:flex;flex-direction:column;gap:8px;margin:8px 0';
    LISTA.forEach(([id, em, nom, sub]) => {
      const b = document.createElement('button');
      b.className = 'tbtn';
      b.innerHTML = `<b>${em} ${nom}</b><br><small>${sub}</small>`;
      b.onclick = (ev) => { ev.stopPropagation(); play(id); };
      box.appendChild(b);
    });
    const col = menu.querySelector('.col') || menu;
    const back = [...col.querySelectorAll('button')].find((b) => /Volver|Atrás/i.test(b.textContent || ''));
    if (back) col.insertBefore(box, back);
    else col.appendChild(box);
    [...menu.querySelectorAll('button, .tbtn')].forEach((b) => {
      const tx = b.textContent || '';
      if (/vídeo|video crudo|raw/i.test(tx) && /Duelo|Y tú|primer minuto|palabras/i.test(tx)) b.style.display = 'none';
    });
  }

  W.__promos162 = {
    play,
    lista: LISTA.map(([id, , nombre]) => ({ id, nombre })),
    estado: () => ({ corriendo, id: idActual, t: tActual, dur: DUR[idActual] || 0, congelado }),
    congelar: (t) => { if (corriendo) congelado = Math.max(0, +t || 0); },
    seguir: () => { congelado = null; },
    saltar: () => { if (saltarAhora) saltarAhora(); },
    version: '1.62'
  };

  setInterval(() => { try { ponerMenu(); } catch (e) { console.warn('promos162', e); } }, 280);
  const menuObs = new MutationObserver(() => { try { ponerMenu(); } catch (e) { } });
  const menuEl = document.getElementById('menu');
  if (menuEl) menuObs.observe(menuEl, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ponerMenu);
  else ponerMenu();
})();
