/* v1.62 · Cabecera de 6 s, fiel a la de Antena 3.
   0–3 s letras blancas 3D sobre rojo · 3–4,5 s el logo ¡AHORA / CAIGO! sobre el disco
   y los aros de neón, con el plató detrás · 4,5–6 s todo cae por la trampilla. */
(function () {
  const W = window;
  const DUR = 6;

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

  function tex(T, w, h, draw) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace || t.colorSpace;
    t.anisotropy = 4;
    return t;
  }

  function letra(T, ch, size) {
    const g = new T.Group();
    const fuente = '900 180px Arial Black, Arial, sans-serif';
    const medida = document.createElement('canvas').getContext('2d');
    medida.font = fuente;
    const ancho = Math.max(28, medida.measureText(ch).width);
    const cw = Math.ceil(ancho + 36), chh = 240;
    const mapa = tex(T, cw, chh, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = fuente;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#d5dbe6';
      ctx.strokeText(ch, w / 2, h / 2 + 6);
      const gr = ctx.createLinearGradient(0, 20, 0, h - 10);
      gr.addColorStop(0, '#ffffff');
      gr.addColorStop(0.45, '#f4f7fb');
      gr.addColorStop(1, '#c5ced8');
      ctx.fillStyle = gr;
      ctx.fillText(ch, w / 2, h / 2 + 6);
    });
    const lado = tex(T, cw, chh, (ctx, w, h) => {
      ctx.font = fuente;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#8e99a8';
      ctx.fillText(ch, w / 2, h / 2 + 6);
    });
    const geo = new T.PlaneGeometry(size * cw / chh, size);
    for (let i = 10; i >= 1; i--) {
      const m = new T.Mesh(geo, new T.MeshBasicMaterial({
        map: lado, transparent: true, alphaTest: 0.4, side: T.DoubleSide,
        color: new T.Color(0.35 + 0.04 * i, 0.38 + 0.04 * i, 0.44 + 0.03 * i)
      }));
      m.position.z = -i * size * 0.028;
      g.add(m);
    }
    const cara = new T.Mesh(geo, new T.MeshBasicMaterial({ map: mapa, transparent: false, alphaTest: 0.42, side: T.FrontSide, depthWrite: true }));
    cara.renderOrder = 4;
    g.add(cara);
    const sombra = new T.Mesh(geo, new T.MeshBasicMaterial({ map: lado, transparent: true, opacity: 0.45, alphaTest: 0.35, side: T.DoubleSide, color: 0x1a1e28 }));
    sombra.position.set(size * 0.06, -size * 0.08, -size * 0.34);
    g.add(sombra);
    g.userData.ancho = size * (ancho + 8) / chh;
    return g;
  }

  function fila(T, texto, size) {
    const g = new T.Group();
    const letras = [];
    let x = 0;
    for (const ch of texto) {
      const L = letra(T, ch, size);
      x += L.userData.ancho / 2;
      L.position.x = x;
      x += L.userData.ancho / 2 + size * 0.02;
      letras.push(L);
      g.add(L);
    }
    letras.forEach((L) => { L.position.x -= x / 2; });
    g.userData.ancho = x;
    g.userData.letras = letras;
    return g;
  }

  function discoTex(T) {
    return tex(T, 512, 512, (g, w) => {
      const cx = w / 2, cy = w / 2;
      const grd = g.createRadialGradient(cx, cy * 0.85, 20, cx, cy, w * 0.48);
      grd.addColorStop(0, '#f4fdff');
      grd.addColorStop(0.35, '#9aeeff');
      grd.addColorStop(0.72, '#3ec4f0');
      grd.addColorStop(1, '#1a7eb8');
      g.fillStyle = grd;
      g.beginPath(); g.arc(cx, cy, w * 0.48, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ffe14a';
      const pie = (x, y, s, rot) => {
        g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
        g.beginPath(); g.ellipse(0, 8, 16, 26, 0, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.ellipse(-12, -22, 5, 6, -0.4, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.ellipse(-4, -28, 5, 6.5, -0.15, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.ellipse(5, -28, 5, 6.5, 0.15, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.ellipse(13, -22, 4.5, 6, 0.4, 0, Math.PI * 2); g.fill();
        g.restore();
      };
      pie(cx - 38, cy - 78, 1.15, -0.18);
      pie(cx + 40, cy - 78, 1.15, 0.18);
    });
  }

  function rayasTex(T) {
    return tex(T, 256, 64, (g, w, h) => {
      for (let x = 0; x < w; x += 32) {
        g.fillStyle = (x / 32) % 2 ? '#f0c42a' : '#1a4fd0';
        g.fillRect(x, 0, 32, h);
      }
    });
  }

  function huellaSuelo(T) {
    return tex(T, 256, 256, (g, w) => {
      g.fillStyle = '#101018';
      g.beginPath(); g.arc(w / 2, w / 2, w / 2, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#f0c42a'; g.lineWidth = 8;
      g.beginPath(); g.moveTo(w / 2, 8); g.lineTo(w / 2, w - 8); g.stroke();
      g.fillStyle = '#ffd23a';
      g.beginPath(); g.ellipse(w * 0.38, w * 0.55, 18, 28, -0.2, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(w * 0.62, w * 0.55, 18, 28, 0.2, 0, Math.PI * 2); g.fill();
    });
  }

  function estudio(T) {
    const s = new T.Group();
    const rayas = rayasTex(T);
    rayas.wrapS = T.RepeatWrapping;
    rayas.repeat.set(8, 1);
    const muro = new T.Mesh(
      new T.CylinderGeometry(11, 11, 4.2, 64, 1, true),
      new T.MeshBasicMaterial({ map: rayas, side: T.BackSide })
    );
    muro.position.y = 2.1;
    s.add(muro);
    const suelo = new T.Mesh(
      new T.CircleGeometry(11, 48),
      new T.MeshPhongMaterial({ color: 0xd5dbe6, shininess: 40 })
    );
    suelo.rotation.x = -Math.PI / 2;
    s.add(suelo);
    const tarima = new T.Mesh(
      new T.CylinderGeometry(2.3, 2.5, 0.28, 48),
      new T.MeshPhongMaterial({ color: 0xf2f4f8, shininess: 60 })
    );
    tarima.position.y = 0.14;
    s.add(tarima);
    const tapa = new T.Mesh(
      new T.CircleGeometry(1.15, 40),
      new T.MeshBasicMaterial({ map: huellaSuelo(T) })
    );
    tapa.rotation.x = -Math.PI / 2;
    tapa.position.y = 0.3;
    s.add(tapa);
    for (let i = 0; i < 6; i++) {
      const rig = new T.Group();
      const barra = new T.Mesh(new T.BoxGeometry(1.6, 0.08, 0.08), new T.MeshBasicMaterial({ color: 0x22262e }));
      rig.add(barra);
      for (let k = -1; k <= 1; k++) {
        const foco = new T.Mesh(new T.CylinderGeometry(0.08, 0.12, 0.22, 10), new T.MeshBasicMaterial({ color: 0xfff4c8 }));
        foco.position.set(k * 0.45, -0.16, 0);
        rig.add(foco);
      }
      const a = (i / 6) * Math.PI * 2;
      rig.position.set(Math.sin(a) * 6.2, 4.4, Math.cos(a) * 6.2);
      rig.lookAt(0, 1.2, 0);
      s.add(rig);
    }
    s.visible = false;
    return s;
  }

  function logoGrupo(T) {
    const g = new T.Group();
    const abre = letra(T, '¡', 1.55);
    const arriba = fila(T, 'AHORA', 0.92);
    const abajo = fila(T, 'CAIGO', 0.98);
    const cierra = letra(T, '!', 1.55);
    const ancho = Math.max(arriba.userData.ancho, abajo.userData.ancho);
    abre.position.set(-ancho / 2 - 0.42, 0.02, 0);
    arriba.position.set(0.02, 0.42, 0);
    abajo.position.set(0.02, -0.48, 0);
    cierra.position.set(ancho / 2 + 0.38, -0.02, 0);
    g.add(abre, arriba, abajo, cierra);
    g.renderOrder = 4;
    g.userData.piezas = [abre, ...arriba.userData.letras, ...abajo.userData.letras, cierra];
    return g;
  }

  async function play(hud) {
    if (W.__noCab3d || W.__noCab162) return false;
    const T = three();
    if (!T) return false;
    const div = document.createElement('div');
    div.id = 'cabecera162';
    div.style.cssText = 'position:fixed;inset:0;z-index:62;background:#6a0008;cursor:pointer';
    const cv = document.createElement('canvas');
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
    const salto = document.createElement('div');
    salto.textContent = 'Toca para saltar ⏭';
    salto.style.cssText = 'position:absolute;right:16px;bottom:14px;padding:6px 12px;border-radius:16px;background:#0008;color:#fff;font:700 14px Arial,sans-serif;pointer-events:none';
    div.append(cv, salto);
    document.body.appendChild(div);

    let ren;
    try { ren = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true }); }
    catch (e) { div.remove(); return false; }
    ren.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    ren.outputColorSpace = T.SRGBColorSpace;
    ren.setClearColor(0x6a0008, 1);

    const scene = new T.Scene();
    scene.background = new T.Color(0x7a0610);
    scene.add(new T.AmbientLight(0xffffff, 0.85));
    const key = new T.DirectionalLight(0xffffff, 1.1);
    key.position.set(2, 4, 6);
    scene.add(key);

    const rojo = new T.Mesh(
      new T.PlaneGeometry(40, 24),
      new T.MeshBasicMaterial({
        map: tex(T, 512, 512, (g, w, h) => {
          const grd = g.createRadialGradient(w * 0.5, h * 0.42, 20, w * 0.5, h * 0.5, w * 0.7);
          grd.addColorStop(0, '#ff3a32');
          grd.addColorStop(0.45, '#c41018');
          grd.addColorStop(1, '#5a0008');
          g.fillStyle = grd;
          g.fillRect(0, 0, w, h);
          g.fillStyle = 'rgba(255,255,255,.08)';
          g.beginPath(); g.ellipse(w * 0.5, h * 0.18, w * 0.4, h * 0.12, 0, 0, Math.PI * 2); g.fill();
        })
      })
    );
    rojo.position.z = -8;
    scene.add(rojo);

    const plato = estudio(T);
    scene.add(plato);

    const disco = new T.Mesh(new T.CircleGeometry(2.15, 64), new T.MeshBasicMaterial({ map: discoTex(T), transparent: true, depthWrite: false }));
    disco.position.z = -0.15;
    disco.renderOrder = 1;
    const glow = new T.Mesh(
      new T.CircleGeometry(2.55, 48),
      new T.MeshBasicMaterial({ color: 0x9af0ff, transparent: true, opacity: 0.35, depthWrite: false })
    );
    glow.position.z = -0.22;
    glow.renderOrder = 0;
    const aros = [
      [2.28, 0xffe14a],
      [2.46, 0xff2a2a],
      [2.66, 0x2a6cff]
    ].map(([r, col]) => {
      const m = new T.Mesh(new T.TorusGeometry(r, 0.035, 10, 80), new T.MeshBasicMaterial({ color: col }));
      m.position.z = -0.05;
      m.renderOrder = 2;
      return m;
    });
    const emblema = new T.Group();
    emblema.add(glow, disco, ...aros);
    emblema.visible = false;
    scene.add(emblema);

    const logo = logoGrupo(T);
    logo.visible = false;
    scene.add(logo);

    const vuelo = [];
    const chars = ['¡', 'A', 'H', 'O', 'R', 'A', 'C', 'A', 'I', 'G', 'O', '!'];
    chars.forEach((ch, i) => {
      const L = letra(T, ch, 1.15 + (i % 3) * 0.18);
      const a = i * 0.9;
      L.position.set(Math.cos(a) * (1.15 + (i % 4) * 0.28), Math.sin(a * 1.3) * 0.85, -3.4 - (i % 5) * 0.32);
      L.rotation.set((i % 5) * 0.4, (i % 3) * 0.7, (i % 4) * 0.5);
      L.userData.spin = [(i % 2 ? 1 : -1) * (0.8 + (i % 3) * 0.25), 0.6 + (i % 4) * 0.2];
      L.userData.z0 = L.position.z;
      scene.add(L);
      vuelo.push(L);
    });

    const cam = new T.PerspectiveCamera(42, 16 / 9, 0.05, 80);
    const resize = () => {
      const w = innerWidth, h = innerHeight;
      ren.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    };
    resize();
    addEventListener('resize', resize);

    let audio = null;
    try {
      audio = new Audio('cabecera/cabecera3d.mp3');
      audio.volume = 0.7;
      const playing = audio.play();
      if (playing && playing.catch) playing.catch(() => { audio = null; });
    } catch (e) { audio = null; }

    const t0 = performance.now();
    let saltado = false;
    const saltar = (ev) => { if (ev) { ev.preventDefault(); ev.stopPropagation(); } saltado = true; };
    div.addEventListener('pointerdown', saltar);
    if (hud && hud.skip) hud.skip(() => { saltado = true; });

    const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
    const ALTO = 2.2;
    const destinos = logo.userData.piezas.map((p) => p.position.clone());
    const asentarLogo = () => {
      logo.userData.piezas.forEach((p, i) => {
        p.position.copy(destinos[i]);
        p.rotation.set(0, 0, 0);
      });
      logo.rotation.set(-0.08, 0.04, -0.10);
      emblema.rotation.set(-0.08, 0.04, -0.10);
    };
    const desdeLocal = (p, src, i) => {
      if (!src) return destinos[i].clone();
      const v = src.position.clone();
      p.parent.updateWorldMatrix(true, false);
      p.parent.worldToLocal(v);
      return v;
    };

    await new Promise((resolve) => {
      const frame = () => {
        const t = (performance.now() - t0) / 1000;
        if (saltado || t >= DUR) { resolve(); return; }

        if (t < 3) {
          logo.userData.snap = false;
          const k = t / 3;
          scene.background = new T.Color(0x7a0610);
          ren.setClearColor(0x7a0610, 1);
          div.style.background = '#6a0008';
          rojo.visible = true;
          plato.visible = false;
          emblema.visible = false;
          logo.visible = false;
          vuelo.forEach((L, i) => {
            L.visible = true;
            L.position.z = L.userData.z0 + k * 4.6;
            L.rotation.x += L.userData.spin[0] * 0.025;
            L.rotation.y += L.userData.spin[1] * 0.03;
            L.rotation.z = Math.sin(t * 2 + i) * 0.4;
          });
          cam.position.set(Math.sin(t * 1.4) * 0.25, Math.cos(t * 1.1) * 0.15, 6.2 - k * 1.4);
          cam.lookAt(0, 0, 0);
        } else if (t < 4.5) {
          const k = ease((t - 3) / 1.5);
          vuelo.forEach((L) => { L.visible = false; });
          rojo.material.transparent = true;
          rojo.material.opacity = 1 - k;
          rojo.material.needsUpdate = true;
          rojo.visible = k < 0.98;
          plato.visible = k > 0.35;
          emblema.visible = true;
          logo.visible = true;
          emblema.position.y = ALTO;
          logo.position.y = ALTO;
          scene.background = k > 0.55 ? new T.Color(0x10182c) : new T.Color(0x7a0610);
          ren.setClearColor(k > 0.55 ? 0x10182c : 0x7a0610, 1);
          div.style.background = k > 0.55 ? '#10182c' : '#6a0008';
          if (!logo.userData.snap) {
            logo.userData.snap = true;
            logo.updateWorldMatrix(true, true);
            logo.userData.piezas.forEach((p, i) => {
              p.userData.desde = desdeLocal(p, vuelo[i], i);
            });
          }
          const llega = ease(Math.min(1, k / 0.62));
          logo.userData.piezas.forEach((p, i) => {
            const d = destinos[i];
            const desde = p.userData.desde || d;
            p.position.set(
              desde.x + (d.x - desde.x) * llega,
              desde.y + (d.y - desde.y) * llega,
              desde.z + (d.z - desde.z) * llega
            );
            p.rotation.set(0, 0, 0);
          });
          if (llega > 0.98) asentarLogo();
          else {
            logo.rotation.set(-0.08, 0.04, -0.10);
            emblema.rotation.set(-0.08, 0.04, -0.10);
          }
          emblema.scale.setScalar(0.78 + 0.22 * k);
          cam.position.set(0, ALTO + 0.35, 9.2 + k * 1.1);
          cam.lookAt(0, ALTO - 0.15, 0);
        } else {
          const k = Math.pow(Math.min(1, (t - 4.5) / 1.5), 1.65);
          asentarLogo();
          logo.visible = true;
          emblema.visible = true;
          emblema.scale.setScalar(1);
          logo.position.y = ALTO - k * 10.4;
          emblema.position.y = ALTO - k * 10.4;
          plato.visible = false;
          rojo.visible = false;
          scene.background = null;
          ren.setClearColor(0x000000, 0);
          div.style.background = 'transparent';
          cam.position.set(0, 1.15, 10.5);
          cam.lookAt(0, 0.2 - k * 1.8, 0);
        }
        ren.render(scene, cam);
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });

    if (hud && hud.skip) hud.skip(null);
    removeEventListener('resize', resize);
    if (audio) { try { audio.pause(); } catch (e) { } }
    try {
      const e = eng();
      if (e && e.cut) e.cut({ x: 0, y: 1.8, z: 5.4 }, { x: 0, y: 0.35, z: 0 });
    } catch (e) { }
    div.style.transition = 'opacity .18s';
    div.style.opacity = '0';
    setTimeout(() => {
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
        ms.forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); });
      });
      try { ren.dispose(); } catch (e) { }
      div.remove();
    }, 200);
    return true;
  }

  W.__cabecera162 = { play, version: '1.62', dur: DUR };
})();
