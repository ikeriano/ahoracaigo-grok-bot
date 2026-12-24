/* ¡Ahora Caigo! 1.67 · 🆕 INVENTADO
   1) Making of, Entresijos, Entrenamientos, Tomas falsas y Fuera de cámaras nuevos que se ruedan EN EL PLATÓ DEL JUEGO
      (el motor de escenas y el plató originales, sin tocar: solo se añaden datos a sus listas).
   2) Skin opcional «Plató real» (APAGADA por defecto): recolorea y añade piezas encima del plató; al apagarla todo vuelve a su estado original.
   3) Focos móviles (conos aditivos, sin sombras) durante «Escoge tu primer oponente». */
(function () {
  'use strict';
  if (typeof window.__ac159 !== 'function') return;
  const I = () => window.__ac159();
  const LS = 'ac167_platoReal';
  /* ---------- 1. escenas en el plató del juego ---------- */
  const S = window.__AC167_ESCENAS || {};
  const ZX = {
    making: ['🎬', 'Making of', 'Así se hace ¡Ahora Caigo!, rodado en su propio plató. Todo INVENTADO'],
    entresijos: ['🔍', 'Entresijos', 'Los secretos del plató: trampillas, huellas, pantallas y luces. Todo INVENTADO'],
    entrenos: ['🏋️', 'Entrenamientos en el plató', 'El equipo practica antes de grabar. Todo INVENTADO']
  };
  function datos() {
    const X = I(), so = X.so;
    /* 1.69: todas las frases con voz grabada Piper es_ES y cada personaje con una sola voz:
       Lola (dir), Rober (tec), Nuria (maq) y «El jefe» usan las mismas voces que sus versiones de la 1.59; el público tiene voz propia. */
    try { const P = so.personajes, R = { dir: 'v59_lola', tec: 'v59_rober', maq: 'v59_nuria', jefe: 'v59_jefe', pub: 'v69_pub' };
      if (P) for (const k in R) if (P[k]) P[k] = [P[k][0], R[k]];
      const G = { daniela: 'v59_carmen', ald: 'v69_luis' }; if (so.copres && so.copres.invitados) for (const g of so.copres.invitados) { if (G[g.voz]) g.voz = G[g.voz]; if (g.id === 'manolo') g.voz = 'v69_pub'; }
    } catch (e) { }
    for (const k in S) {
      so[k] = so[k] || [];
      if (ZX[k]) X.zx[k] = ZX[k];
      for (const s of S[k]) { if (so[k].some(o => o.id === s.id)) continue; s.inv159 = true; if (!/^🆕/.test(s.titulo)) s.titulo = '🆕 ' + s.titulo; so[k].push(s); }
    }
  }
  /* ---------- 2. skin «Plató real» ---------- */
  let skin = null, saved = null;
  function tex(draw, w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const T = I().T, t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = T.RepeatWrapping; return t; }
  function chevrons(g, w, h, n, bg, fg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); const s = w / n; for (let i = 0; i < n; i++) { const x = i * s; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, fg[0]); gr.addColorStop(1, fg[1]); g.fillStyle = gr; g.beginPath(); g.moveTo(x + s * .18, 0); g.lineTo(x + s * .5, 0); g.lineTo(x + s * .86, h / 2); g.lineTo(x + s * .5, h); g.lineTo(x + s * .18, h); g.lineTo(x + s * .54, h / 2); g.closePath(); g.fill(); } }
  function blueBg(g, w, h) { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#0c2fa8'); gr.addColorStop(.5, '#1f4fe0'); gr.addColorStop(1, '#0c2fa8'); return gr; }
  const logoImg = new Image(); logoImg.src = 'logo.png';
  function pantalla(g, w, h) { g.fillStyle = blueBg(g, w, h); g.fillRect(0, 0, w, h); g.strokeStyle = '#1a2a6a'; for (let x = 0; x < w; x += 24) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x - 40, h); g.stroke(); } if (logoImg.complete && logoImg.naturalWidth) { const r = Math.min(w * .8 / logoImg.naturalWidth, h * .7 / logoImg.naturalHeight); g.drawImage(logoImg, (w - logoImg.naturalWidth * r) / 2, (h - logoImg.naturalHeight * r) / 2, logoImg.naturalWidth * r, logoImg.naturalHeight * r); } else { g.fillStyle = '#fff'; g.font = '900 64px Arial'; g.textAlign = 'center'; g.fillText('¡AHORA', w / 2, h / 2 - 10); g.fillText('CAIGO!', w / 2, h / 2 + 60); } }
  function buildSkin(steps) {
    const X = I(), T = X.T, O = X.Oe, st = O.studio; if (!st) return null;
    const G = new T.Group(); G.name = 'platoReal167';
    const mb = o => new T.MeshBasicMaterial(Object.assign({ side: T.DoubleSide }, o));
    const part = (k, m) => { m.userData.paso = k; G.add(m); return m; };
    // a) pared baja de galones alrededor de las trampillas (banco curvo azul con galones naranjas)
    const t1 = tex((g, w, h) => chevrons(g, w, h, 8, blueBg(g, w, h), ['#ffc24a', '#e98a12']), 512, 64); t1.repeat.set(6, 1);
    const banco = new T.Mesh(new T.CylinderGeometry(8.35, 8.35, 1.05, 72, 1, true, Math.PI * .62, Math.PI * 1.76), mb({ map: t1 })); banco.position.y = 1.62; part(1, banco);
    // b) mesa central gris con anillo de luz
    const mesa = new T.Mesh(new T.CylinderGeometry(3.35, 3.35, .08, 64), new T.MeshLambertMaterial({ color: 0xc9ced8 })); mesa.position.y = 1.16; part(2, mesa);
    const anilloC = new T.Mesh(new T.TorusGeometry(1.05, .07, 6, 48), mb({ color: 0x7fe3ff, blending: T.AdditiveBlending, transparent: true })); anilloC.rotation.x = Math.PI / 2; anilloC.position.y = 1.22; part(2, anilloC);
    // c) aros de luz de las trampillas (cian por fuera, naranja por dentro, como en las fotos)
    (st.holes || []).forEach(hh => { const p = new T.Vector3(); (hh.doorA || hh.halo).getWorldPosition(p); G.worldToLocal && 0;
      const a = new T.Mesh(new T.TorusGeometry(.95, .07, 6, 40), mb({ color: 0x6fdcff, blending: T.AdditiveBlending, transparent: true })); a.rotation.x = Math.PI / 2; a.position.set(p.x, 1.2, p.z); part(3, a);
      const b = new T.Mesh(new T.TorusGeometry(.55, .04, 6, 32), mb({ color: 0xff9a2a, blending: T.AdditiveBlending, transparent: true })); b.rotation.x = Math.PI / 2; b.position.set(p.x, 1.19, p.z); part(3, b); });
    // d) barandilla de cristal
    const cristal = new T.Mesh(new T.CylinderGeometry(9.0, 9.0, .9, 72, 1, true, Math.PI * .62, Math.PI * 1.76), mb({ color: 0x9fd6ff, transparent: true, opacity: .16, depthWrite: false })); cristal.position.y = 2.55; part(4, cristal);
    const pasam = new T.Mesh(new T.TorusGeometry(9.0, .035, 4, 96, Math.PI * 1.76), new T.MeshLambertMaterial({ color: 0xdfe6ee })); pasam.rotation.x = -Math.PI / 2; pasam.rotation.z = Math.PI * .62 - Math.PI / 2; pasam.position.y = 3.0; part(4, pasam);
    // e) pared alta de galones con pantallas ¡AHORA CAIGO! y focos redondos
    const t2 = tex((g, w, h) => chevrons(g, w, h, 3, blueBg(g, w, h), ['#ffc65a', '#e2820e']), 512, 256); t2.repeat.set(7, 1);
    const pared = new T.Mesh(new T.CylinderGeometry(15.5, 15.5, 3.6, 96, 1, true, Math.PI * .55, Math.PI * 1.9), mb({ map: t2 })); pared.position.y = 4.4; part(5, pared);
    const tl = tex(pantalla, 512, 512);
    [0, -0.62, 0.62].forEach((a, i) => { const s = new T.Mesh(new T.PlaneGeometry(i ? 4.2 : 5.2, i ? 5.6 : 4.6), mb({ map: tl })); const r = 15.2; s.position.set(Math.sin(a) * -r, i ? 4.6 : 4.5, Math.cos(a) * -r); s.lookAt(0, s.position.y, 0); part(5, s); });
    const discos = new T.InstancedMesh(new T.CircleGeometry(.32, 20), mb({ color: 0xcfeaff, blending: T.AdditiveBlending, transparent: true, opacity: .8 }), 30); const d = new T.Object3D();
    for (let i = 0; i < 30; i++) { const a = Math.PI * .62 + (i + .5) / 30 * Math.PI * 1.76, r = 11.2; d.position.set(Math.cos(a) * r, 2.5 + (i % 2) * .45, -Math.sin(a) * r); d.lookAt(0, d.position.y, 0); d.updateMatrix(); discos.setMatrixAt(i, d.matrix); }
    part(5, discos);
    // f) rig de luces circular en el techo con disco central colgado
    const rig = new T.Mesh(new T.TorusGeometry(12.5, .35, 6, 96), new T.MeshLambertMaterial({ color: 0x3a3f4a })); rig.rotation.x = Math.PI / 2; rig.position.y = 9.6; part(6, rig);
    const halo = new T.Mesh(new T.RingGeometry(9.5, 12.2, 96), mb({ color: 0x2a7bff, blending: T.AdditiveBlending, transparent: true, opacity: .55 })); halo.rotation.x = Math.PI / 2; halo.position.y = 9.7; part(6, halo);
    const cielo = new T.Mesh(new T.CircleGeometry(9.5, 64), mb({ color: 0x2f6df0 })); cielo.rotation.x = Math.PI / 2; cielo.position.y = 10.2; part(6, cielo);
    const plato = new T.Mesh(new T.CylinderGeometry(4.2, 3.6, .35, 48), mb({ color: 0x1c2c66 })); plato.position.y = 8.4; part(6, plato);
    const tc = tex((g, w, h) => chevrons(g, w, h, 6, '#13235e', ['#d48a2a', '#a8620e']), 512, 64); tc.repeat.set(4, 1);
    const canto = new T.Mesh(new T.CylinderGeometry(4.2, 4.2, .35, 48, 1, true), mb({ map: tc })); canto.position.y = 8.4; part(6, canto);
    // g) suelo negro brillante con rayas de luz hacia la mesa
    for (let i = -3; i <= 3; i++) { const l = new T.Mesh(new T.PlaneGeometry(.06, 7), mb({ color: 0x7ab8ff, blending: T.AdditiveBlending, transparent: true })); l.rotation.x = -Math.PI / 2; l.rotation.z = i * .16; l.position.set(i * .9, .03, 9.5); part(7, l); }
    st.root.parent.add(G); return G;
  }
  const PINK = c => { const h = {}; c.getHSL(h); return h.s > .35 && (h.h > .75 || h.h < .03); };
  function recolor(on) {
    const X = I(), T = X.T, st = X.Oe.studio; if (!st) return;
    if (on && !saved) { saved = new Map(); st.root.traverse(m => { const ms = m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : []; ms.forEach(mt => { if (mt.color && !saved.has(mt)) { saved.set(mt, mt.color.getHex()); const h = {}; mt.color.getHSL(h);
      if (PINK(mt.color)) mt.color.setHex(h.l > .45 ? 0x2a55e0 : 0x10308f); else if (h.s > .3 && h.h > .55 && h.h < .75) mt.color.setHex(0x1c3fb8); else if (h.l > .85) mt.color.setHex(0xc9ced8); else if (h.l < .12) mt.color.setHex(0x05070f); } }); }); }
    if (!on && saved) { saved.forEach((v, mt) => mt.color.setHex(v)); saved = null; }
  }
  function platoReal(on, hasta) {
    try {
      if (on) { if (!skin) skin = buildSkin(); if (!skin) return; skin.visible = true; skin.children.forEach(m => m.visible = !hasta || m.userData.paso <= hasta); recolor(!hasta || hasta >= 7); }
      else { if (skin) { skin.parent && skin.parent.remove(skin); skin.traverse(m => { m.geometry && m.geometry.dispose(); m.material && (m.material.map && m.material.map.dispose(), m.material.dispose()); }); skin = null; } recolor(false); }
    } catch (e) { console.warn('platoReal167', e); }
  }
  const pref = () => localStorage.getItem(LS) === '1';
  /* efecto de escena «platoReal:n»: el Making of enseña cómo se monta, pieza a pieza (y luego se respeta la opción del jugador) */
  function fxs() {
    const FX = window.__x159 && window.__x159.FX; if (!FX) return;
    FX.platoReal = (M) => { const n = +M || 7; platoReal(true, n); clearTimeout(fxs.t); fxs.t = setTimeout(() => platoReal(pref()), n >= 7 ? 9000 : 60000); };
    FX.platoRosa = () => { clearTimeout(fxs.t); platoReal(pref()); };
  }
  /* ---------- 3. focos móviles en la elección de oponente ---------- */
  const F = { on: 0, cones: [], t0: 0, target: -1, lock: 0 };
  function conos() {
    const X = I(), T = X.T, O = X.Oe;
    if (!F.cones.length) {
      const g = new T.CylinderGeometry(.06, 1.0, 1, 18, 1, true); g.translate(0, -.5, 0);
      const cols = [0xfff2c0, 0x8fd8ff, 0xffd080, 0xc8a8ff];
      [[-9, 9.5, 6], [9, 9.5, 6], [-7, 9.5, -8], [7, 9.5, -8]].forEach((p, i) => {
        const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: cols[i], transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
        m.position.set(p[0], p[1], p[2]); m.userData.base = new T.Vector3(p[0], p[1], p[2]); m.frustumCulled = false; m.renderOrder = 5; O.scene.add(m); F.cones.push(m);
      });
    }
    return F.cones;
  }
  const tmp = { v: null };
  function oppPos(i, out) { const O = I().Oe, o = O.opps && O.opps[i]; const ob = o && (o.root || o.group || o.mesh || o); if (ob && ob.getWorldPosition) { ob.getWorldPosition(out); out.y = Math.max(out.y, 1.1) + .2; return true; } const h = O.studio && O.studio.holes && O.studio.holes[i]; if (h) { (h.doorA || h.halo).getWorldPosition(out); out.y = 1.3; return true; } return false; }
  function tick() {
    try {
      const X = I(), T = X.T; if (!T || !X.Oe || !X.Oe.scene) return;
      const hu = document.querySelectorAll('img.huella'); let vis = false; hu.forEach(e => { if (e.style.display !== 'none' && e.style.opacity !== '0' && e.isConnected) vis = true; });
      const now = performance.now();
      if (vis && !F.on) { F.on = 1; F.t0 = now; F.target = -1; }
      if (!vis && F.on && !F.lock) F.lock = now; // ya ha elegido: fijar en el elegido un momento
      if (F.on && F.lock && now - F.lock > 3200) { F.on = 0; F.lock = 0; }
      const cs = F.on || F.cones.length ? conos() : []; if (!tmp.v) tmp.v = new T.Vector3();
      cs.forEach((c, k) => {
        const tgOp = c.material.opacity, want = F.on ? .34 : 0; c.material.opacity += (want - tgOp) * .12; c.visible = c.material.opacity > .005; if (!c.visible) return;
        let tgt = tmp.v; const t = (now - F.t0) / 1000;
        if (F.target >= 0 && oppPos(F.target, tgt)) { } else { const a = t * .9 + k * 1.6; tgt.set(Math.sin(a) * 6.5, 1.2, Math.cos(a * .8) * 6.5); }
        if (!c.userData.aim) c.userData.aim = tgt.clone(); c.userData.aim.lerp(tgt, F.target >= 0 ? .18 : .06);
        const dir = c.userData.aim.clone().sub(c.position); const L = dir.length(); c.scale.set(1, L, 1);
        c.quaternion.setFromUnitVectors(new T.Vector3(0, -1, 0), dir.normalize());
      });
    } catch (e) { }
  }
  function huellaIdx(el) { const L = [...document.querySelectorAll('img.huella')]; const i = L.indexOf(el); return i; }
  ['pointerover', 'pointerdown', 'click'].forEach(ev => document.addEventListener(ev, e => { const el = e.target && e.target.closest && e.target.closest('img.huella'); if (el && F.on) { const i = huellaIdx(el); if (i >= 0) F.target = i; } }, true));
  addEventListener('keydown', e => { const f = '1234567890'.indexOf(e.key); if (f >= 0 && F.on) F.target = f; });
  /* ---------- 4. edición navideña: árbol con luces y regalos (módulo EstudioNavidad) ---------- */
  let xmas = null;
  let lastSt = null;
  function navidad() {
    try { const X = I(), st = X.Oe.studio;
      if (st !== lastSt) { const had = lastSt && (skin || saved); lastSt = st; if (had) { if (skin) { skin.parent && skin.parent.remove(skin); skin = null; } saved = null; platoReal(true); } if (xmas) { EstudioNavidad.free(xmas); xmas = null; } }
      const th = st && st.theme; const on = !!th && /noche|navid/i.test((th.id || '') + ' ' + (th.name || ''));
      if (on && !xmas && window.EstudioNavidad) { xmas = new X.T.Group(); xmas.name = 'navidad167'; const hy = (x, z) => { try { return st.heightAt ? st.heightAt(x, z) || 0 : 0; } catch (e) { return 0; } }; EstudioNavidad.add(X.T, xmas, { x: -3.4, y: hy(-3.4, 6.9), z: 6.9, escala: 1.0, regalos: 6 }); EstudioNavidad.add(X.T, xmas, { x: -7.2, y: hy(-7.2, 2.6), z: 2.6, escala: 0.7, regalos: 4 }); X.Oe.scene.add(xmas); }
      else if (!on && xmas) { EstudioNavidad.free(xmas); xmas = null; }
      if (xmas) EstudioNavidad.tickAll(xmas);
    } catch (e) { }
  }
  /* ---------- menú «Plató real» y arranque ---------- */
  function boot() {
    /* 1.69: el botón de AntenaPlayStation no debe tapar el sello «1.59 · INVENTADO» ni los rótulos durante una escena */
    try { setInterval(() => { const b = document.getElementById('apsMenuBtn'); if (!b) return; const esc = document.getElementById('exLook') || document.getElementById('inv159'); b.style.display = esc ? 'none' : ''; }, 400); } catch (e) { }
    /* 1.69: el audio del WebView arranca suspendido hasta el primer toque; se reanuda en cada toque para que las voces suenen */
    try { const res = () => { try { const c = I().K.ctx; if (c && c.state !== 'running') c.resume().catch(() => { }); } catch (e) { } }; addEventListener('pointerdown', res, true); addEventListener('touchend', res, true); addEventListener('click', res, true); } catch (e) { }
    datos(); fxs(); if (pref()) platoReal(true);
    /* 1.68: listas propias para los modos nuevos (el Je original no los conoce y dejaba el menú vacío) */
    try { const X = I(), J0 = X.Je, NUEVOS = { making: 1, entresijos: 1, entrenos: 1 };
      X.setJe(function (a) { if (!NUEVOS[a]) return J0.apply(this, arguments); J0('tomas'); const col = document.querySelector('#menu .col'); if (!col) return; const atras = col.lastElementChild; col.innerHTML = ''; const [e, t, n] = X.zx[a] || ['🎬', a, '']; col.appendChild(X.Wa(e + ' ' + t)); const i = document.createElement('div'); i.style.cssText = 'background:#0a1a5acc;border:2px solid #3a6aff;border-radius:16px;padding:10px 12px;margin:4px 0;color:#fff;font:14px system-ui'; i.textContent = n + '. Personajes virtuales inventados (🆕 INVENTADO).'; col.appendChild(i); col.appendChild(X._t('▶ Ver todas seguidas', X.so[a].length + ' escenas', 'gold', () => X.Rt(a, 'todas'))); for (const r of X.so[a]) col.appendChild(X._t(r.titulo, r.pasos.length + ' frases', '', () => X.Rt(a, r.id))); if (atras) col.appendChild(atras); setTimeout(() => [...col.children].forEach(c => { if (/10 trampillas/.test(c.textContent) && c !== atras) c.remove(); }), 60); });
    } catch (e) { }
    let nf = 0; const loop = () => { tick(); if (++nf % 20 === 0) navidad(); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
    const h = (location.hash.match(/je=([a-z]+)/) || [])[1]; if (h) setTimeout(() => { try { I().Je(h); } catch (e) { } }, 600);
    window.__ac167 = { platoReal, pref, set: v => { localStorage.setItem(LS, v ? '1' : '0'); platoReal(!!v); }, Je: m => I().Je(m), focos: F };
  }
  const iv = setInterval(() => { try { const X = I(); if (X && X.so && X.so.oculta && X.zx && X.Oe && X.Oe.studio && window.__x159) { clearInterval(iv); setTimeout(boot, 300); } } catch (e) { } }, 250);
})();
;(function(){function f(){document.querySelectorAll('.mver').forEach(function(e){if(e.textContent!=='v1.89')e.textContent='v1.89';});}
try{new MutationObserver(f).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}f();})();
