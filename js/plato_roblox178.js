/* !Ahora Caigo! 1.78 PRUEBA1
   Two OPTIONAL platos (OFF by default; clasico stays the default; existing platos kept):
     - "Plato Roblox (Itsfox)" — set by the Roblox user Itsfox (tour in youtu.be/ogaN0zMEUY0).
     - "Plato Ikeriano" — Iker's own plato (cabecera + his 15 reference photos) and
       his SONIDOS AHORA CAIGO room. Credited to Iker (Ikeriano).
   When one is selected, REPLACE the classic 1.77 ring rather than layering on it.
   The white QWERTY keyboard in the video is Iker's tablet / Roblox chat UI — NOT part of the set.
   Ignore Roblox UI (top-left buttons, jump, Tool). Freeze fixes from 1.77-prueba2 kept.
   A2 budget: <=150 draws / <=120k tris. */
(function () {
  'use strict';
  const I = () => window.__ac159 && window.__ac159();
  const NAME_ITSFOX = 'platoRoblox178';
  const NAME_IKER = 'platoIkeriano178';
  const NAMES = [NAME_ITSFOX, NAME_IKER, 'ac178presenterDoor'];
  const LS = 'ac178_plato';
  const NAME = NAME_ITSFOX; /* back-compat for Itsfox builder */
  const Y = 1.12;           /* classic Be ≈ 1.1 play-surface height */
  const DAIS_R = 5.15;
  const HOLE_R = 0.82;
  const PAD_R = 6.75;

  function tex(T, w, h, draw) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true;
    return t;
  }
  function basic(T, o) { return new T.MeshBasicMaterial(Object.assign({ side: T.DoubleSide }, o)); }
  function lamb(T, o) { return new T.MeshBasicMaterial(o); } /* unlit: rooms must read even if the classic light rig is hidden */

  function addInstanced(G, T, geo, mat, poses) {
    if (!poses.length) return null;
    const m = new T.InstancedMesh(geo, mat, poses.length);
    const o = new T.Object3D();
    poses.forEach((p, i) => {
      o.position.set(p[0], p[1], p[2]);
      o.rotation.set(p[3] || 0, p[4] || 0, p[5] || 0);
      o.scale.set(p[6] == null ? 1 : p[6], p[7] == null ? 1 : p[7], p[8] == null ? 1 : p[8]);
      o.updateMatrix(); m.setMatrixAt(i, o.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
    m.castShadow = false; m.receiveShadow = false;
    G.add(m); return m;
  }
  /* boxes: [x, y, z, sx, sy, sz, ry] */
  function addBoxes(G, T, mat, specs) {
    return addInstanced(G, T, new T.BoxGeometry(1, 1, 1), mat,
      specs.map(s => [s[0], s[1], s[2], 0, s[6] || 0, 0, s[3], s[4], s[5]]));
  }

  function makeTex(T) {
    const PBN = (bg) => tex(T, 256, 384, (g, w, h) => {
      g.fillStyle = bg; g.fillRect(0, 0, w, h);
      g.fillStyle = '#fff'; g.textAlign = 'center';
      g.font = '900 46px Arial,sans-serif';
      g.fillText('¡AHORA', w / 2, h * .42);
      g.fillText('CAIGO!', w / 2, h * .54);
      g.font = '900 56px Arial,sans-serif';
      g.fillText('PBN', w / 2, h * .88);
    });
    return {
      pbnBlue: PBN('#1a4bff'), pbnGreen: PBN('#3dff3d'), pbnPink: PBN('#ff2fa8'),
      pbnWall: tex(T, 256, 256, (g, w, h) => {
        g.fillStyle = '#1236d0'; g.fillRect(0, 0, w, h);
        g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 16px Arial';
        for (let y = 16; y < h; y += 36) for (let x = 32; x < w; x += 64)
          { g.fillText('¡AHORA', x, y); g.fillText('CAIGO! PBN', x + 32, y + 16); }
      }),
      sign100: tex(T, 1024, 256, (g, w, h) => {
        g.fillStyle = '#e8b000';
        g.beginPath(); g.roundRect(20, 16, w - 40, h - 32, h / 2); g.fill();
        g.strokeStyle = '#8a5a00'; g.lineWidth = 10; g.stroke();
        g.fillStyle = '#5a2a00'; g.font = '900 160px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText('100000', w / 2, h / 2 + 6);
      }),
      sign30: tex(T, 512, 160, (g, w, h) => {
        g.fillStyle = '#e8b000';
        g.beginPath(); g.roundRect(16, 12, w - 32, h - 24, h / 2); g.fill();
        g.strokeStyle = '#8a5a00'; g.lineWidth = 8; g.stroke();
        g.fillStyle = '#5a2a00'; g.font = '900 110px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText('30', w / 2, h / 2 + 4);
      }),
      dots: tex(T, 128, 128, (g, w, h) => {
        g.fillStyle = '#1a001a'; g.fillRect(0, 0, w, h);
        for (let y = 8; y < h; y += 16) for (let x = 8; x < w; x += 16) {
          g.fillStyle = (x + y) % 32 ? '#ff2fa8' : '#3a003a';
          g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill();
        }
      }),
      feet: tex(T, 128, 128, (g, w, h) => {
        g.clearRect(0, 0, w, h);
        g.fillStyle = '#ffe14a';
        const foot = (x) => { g.beginPath(); g.ellipse(x, 72, 14, 34, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, 28, 11, 14, 0, 0, 7); g.fill(); };
        foot(44); foot(84);
      }),
      plate: tex(T, 128, 128, (g, w, h) => {
        g.fillStyle = '#6a6e74'; g.fillRect(0, 0, w, h);
        g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 1;
        for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 16) g.strokeRect(x, y, 16, 16);
      }),
      hostEnt: tex(T, 256, 96, (g, w, h) => {
        g.fillStyle = '#e12323'; g.fillRect(0, 0, w, h);
        g.fillStyle = '#fff'; g.font = '900 32px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText('Host Entrance', w / 2, h / 2);
      }),
      hostFig: tex(T, 128, 256, (g, w, h) => {
        g.clearRect(0, 0, w, h);
        g.fillStyle = '#c4c8ce'; g.fillRect(36, 80, 56, 110);
        g.fillStyle = '#f0f0f0'; g.fillRect(54, 86, 20, 44);
        g.fillStyle = '#3a3a3a'; g.fillRect(36, 186, 24, 64); g.fillRect(68, 186, 24, 64);
        g.fillStyle = '#e8c9a0'; g.beginPath(); g.arc(64, 54, 24, 0, 7); g.fill();
        g.fillStyle = '#3a2a1a'; g.fillRect(40, 32, 48, 14);
        g.fillStyle = '#c4c8ce'; g.fillRect(18, 90, 18, 64); g.fillRect(90, 70, 18, 40);
        g.fillStyle = '#e8c9a0'; g.beginPath(); g.arc(108, 66, 8, 0, 7); g.fill();
      }),
      synth: tex(T, 512, 128, (g, w, h) => {
        g.fillStyle = '#e8c200'; g.fillRect(0, 0, 350, h);
        g.fillStyle = '#e08a10'; g.fillRect(350, 0, 162, h);
        g.fillStyle = '#111'; g.font = '700 14px Arial'; g.textAlign = 'center';
        ['Sintonía', 'Sint. Lenta', 'Atrapa V1', 'Atrapa V2', 'Random', 'Ganador', 'Intro', 'Duelos', 'Tensión', 'Moneda'].forEach((s, i) => {
          g.fillText(s, 40 + (i % 5) * 64, i < 5 ? 100 : 36);
        });
      }),
      desk: tex(T, 256, 128, (g, w, h) => {
        g.fillStyle = '#141820'; g.fillRect(0, 0, w, h);
        const cols = ['#3af', '#f3c', '#4f4', '#fd0', '#f40', '#fff'];
        for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) {
          g.fillStyle = cols[(r + c) % cols.length];
          g.fillRect(6 + c * 20, 6 + r * 30, 16, 22);
        }
      }),
      nums: tex(T, 1024, 256, (g, w, h) => {
        g.clearRect(0, 0, w, h);
        g.fillStyle = '#fff'; g.font = '900 72px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
        for (let n = 0; n <= 10; n++) g.fillText(String(n), 46 + n * 90, 128);
      }),
      reloj: tex(T, 256, 128, (g, w, h) => {
        g.fillStyle = '#e8c200'; g.fillRect(0, 0, w, h);
        g.fillStyle = '#111'; g.font = '900 32px Arial'; g.textAlign = 'center';
        g.fillText('RELOJ 10', w / 2, 52); g.fillText('SEGUNDOS', w / 2, 96);
      }),
      blueCirc: tex(T, 256, 256, (g, w, h) => {
        const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128);
        gr.addColorStop(0, '#2a6bff'); gr.addColorStop(1, '#06144a');
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
        g.strokeStyle = 'rgba(0,40,120,.5)';
        for (let r = 20; r < 128; r += 18) { g.beginPath(); g.arc(128, 128, r, 0, 7); g.stroke(); }
      }),
      tape: tex(T, 128, 16, (g, w, h) => {
        for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#111' : '#ffd400'; g.fillRect(i * 16, 0, 16, h); }
      }),
      grid: tex(T, 256, 128, (g, w, h) => {
        g.fillStyle = '#c9a036'; g.fillRect(0, 0, w, h);
        g.fillStyle = '#e8eaee';
        for (let y = 8; y < h - 8; y += 16) for (let x = 10; x < w - 10; x += 18) g.fillRect(x, y, 14, 12);
      }),
      score: tex(T, 512, 512, (g, w, h) => {
        if (!g.roundRect) g.roundRect = (x, y, w2, h2) => g.rect(x, y, w2, h2);
        g.fillStyle = '#0a2ab0'; g.fillRect(0, 0, w, h);
        g.strokeStyle = 'rgba(90,150,255,.55)'; g.lineWidth = 4;
        for (let r = 30; r < 360; r += 34) { g.beginPath(); g.arc(w / 2, h * 0.62, r, 0, 7); g.stroke(); }
        const lab = ['5.000 €', '2.000 €', '1.000 €', '500 €', '1 €'];
        lab.forEach((s, r) => [0, 1].forEach(c => {
          const x = 40 + c * 236, y = 30 + r * 92, cw = 196, ch = 70;
          g.fillStyle = '#6a4a00'; g.beginPath(); g.roundRect(x - 4, y - 4, cw + 8, ch + 8, 36); g.fill();
          g.fillStyle = '#f0c018'; g.beginPath(); g.roundRect(x, y, cw, ch, 32); g.fill();
          g.strokeStyle = '#a87400'; g.lineWidth = 5; g.beginPath(); g.roundRect(x + 10, y + 8, cw - 20, ch - 16, 26); g.stroke();
          g.fillStyle = '#6a2a00'; g.font = '900 30px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
          g.fillText(s, x + cw / 2, y + ch / 2 + 2);
        }));
      })
    };
  }

  function padPositions(st) {
    const out = [];
    (st.holes || []).forEach((hh, i) => {
      const p = hh.pos || (hh.doorA && hh.doorA.parent && hh.doorA.parent.position) || null;
      if (p) out.push({ i, x: p.x, z: p.z, r: Math.hypot(p.x, p.z) });
      else if (i === 0) out.push({ i, x: 0, z: 0, r: 0 });
    });
    return out;
  }

  function build(st, T, a2) {
    const G = new T.Group(); G.name = NAME;
    const amb = new T.AmbientLight(0xffffff, 1.05); G.add(amb);
    const dir = new T.DirectionalLight(0xfff3e0, 0.55); dir.position.set(6, 14, 8); G.add(dir);
    const tx = makeTex(T);
    tx.pbnWall.wrapS = tx.pbnWall.wrapT = T.RepeatWrapping; tx.pbnWall.repeat.set(3, 2);
    tx.plate.wrapS = tx.plate.wrapT = T.RepeatWrapping; tx.plate.repeat.set(6, 6);
    tx.dots.wrapS = tx.dots.wrapT = T.RepeatWrapping; tx.dots.repeat.set(3, 3);
    tx.tape.wrapS = T.RepeatWrapping; tx.tape.repeat.set(3, 1);

    const mat = {
      grey: lamb(T, { color: 0x8a8e94 }),
      greyB: basic(T, { color: 0x6c6e72 }),
      dark: lamb(T, { color: 0x1a1c20 }),
      black: lamb(T, { color: 0x0b0c10 }),
      voidM: basic(T, { color: 0x07080c }),
      white: lamb(T, { color: 0xe8eaee }),
      whiteB: basic(T, { color: 0xf2f4f8 }),
      blue: lamb(T, { color: 0x1230a8 }),
      blueDoor: lamb(T, { color: 0x152a8a }),
      red: lamb(T, { color: 0xd21b1b }),
      yellow: lamb(T, { color: 0xe8c200 }),
      green: lamb(T, { color: 0x2ecc40 }),
      teal: lamb(T, { color: 0x1aa3a8 }),
      metal: lamb(T, { color: 0xc5c9d0 }),
      truss: lamb(T, { color: 0xd8dce4 }),
      soft: lamb(T, { color: 0x111214 }),
      chair: lamb(T, { color: 0x9bb4d8 }),
      wood: lamb(T, { color: 0xc9a36a }),
      plant: lamb(T, { color: 0x2d6a28 }),
      plate: lamb(T, { map: tx.plate, color: 0xffffff }),
      feet: basic(T, { map: tx.feet, transparent: true, depthWrite: false }),
      sign100: basic(T, { map: tx.sign100 }),
      sign30: basic(T, { map: tx.sign30 }),
      dots: basic(T, { map: tx.dots }),
      hostEnt: basic(T, { map: tx.hostEnt }),
      hostFig: basic(T, { map: tx.hostFig, transparent: true, depthWrite: false }),
      pbnB: basic(T, { map: tx.pbnBlue }),
      pbnG: basic(T, { map: tx.pbnGreen }),
      pbnP: basic(T, { map: tx.pbnPink }),
      pbnW: lamb(T, { map: tx.pbnWall }),
      synth: basic(T, { map: tx.synth }),
      desk: basic(T, { map: tx.desk }),
      nums: basic(T, { map: tx.nums, transparent: true, depthWrite: false }),
      reloj: basic(T, { map: tx.reloj }),
      blueCirc: basic(T, { map: tx.blueCirc }),
      tape: basic(T, { map: tx.tape }),
      grid: basic(T, { map: tx.grid }),
      score: basic(T, { map: tx.score }),
      beam: basic(T, { color: 0x88ccff, transparent: true, opacity: .15, depthWrite: false, blending: T.AdditiveBlending }),
      padIn: basic(T, { color: 0x14304a }),
      wallBlue: lamb(T, { color: 0x0c1a48 }),
      mrFloor: basic(T, { color: 0x0a1535 })
    };

    const darkBoxes = [], whiteBoxes = [], blackBoxes = [], greyBoxes = [], metalBoxes = [];
    const yellowBoxes = [], redCyl = [], softBoxes = [], trussPos = [];
    const chairBoxes = [], woodBoxes = [], plantPos = [];

    /* ---------- 1. Replace the ring: void, grey dais with centre hole, 10 white-rim pads ---------- */
    /* Itsfox studio floor is near-black (01:10); the dais and pads sit on a raised deck over the foso. */
    const deckOuter = new T.Mesh(new T.RingGeometry(13.4, 18, 48), basic(T, { color: 0x141518 }));
    deckOuter.rotation.x = -Math.PI / 2; deckOuter.position.y = Y + 0.01; G.add(deckOuter);
    /* Wider centre well so the pit, orange fins and lattice can be seen from above (11:18). */
    const PIT_R = 2.15;
    const dais = new T.Mesh(new T.RingGeometry(PIT_R, DAIS_R, 48), mat.greyB);
    dais.rotation.x = -Math.PI / 2; dais.position.y = Y + 0.04; G.add(dais);
    const pitBlue = new T.Mesh(new T.RingGeometry(PIT_R - 0.08, PIT_R + 0.18, 32), basic(T, { color: 0x163890 }));
    pitBlue.rotation.x = -Math.PI / 2; pitBlue.position.y = Y + 0.05; G.add(pitBlue);
    const pitBrown = new T.Mesh(new T.RingGeometry(PIT_R + 0.18, PIT_R + 1.1, 32), basic(T, { color: 0xb56a28 }));
    pitBrown.rotation.x = -Math.PI / 2; pitBrown.position.y = Y + 0.03; G.add(pitBrown);
    /* thin dais rim */
    G.add(new T.Mesh(new T.RingGeometry(DAIS_R - 0.06, DAIS_R + 0.04, 48), mat.dark));
    G.children[G.children.length - 1].rotation.x = -Math.PI / 2;
    G.children[G.children.length - 1].position.y = Y + 0.05;
    /* outer grey band beyond the pads */
    const band = new T.Mesh(new T.RingGeometry(PAD_R + 1.15, 13.4, 64), basic(T, { color: 0x3c3e42 }));
    band.rotation.x = -Math.PI / 2; band.position.y = Y + 0.03; G.add(band);
    const daisEdge = new T.Mesh(new T.RingGeometry(DAIS_R - 0.02, DAIS_R + 0.1, 64), basic(T, { color: 0xf08a10 }));
    daisEdge.rotation.x = -Math.PI / 2; daisEdge.position.y = Y + 0.06; G.add(daisEdge);

    const pads = padPositions(st);
    const rimPos = [], innPos = [], footPos = [];
    pads.forEach(p => {
      if (p.r < 1.2) return; /* centre hole: leave open, no white rim of a play pad */
      rimPos.push([p.x, Y + 0.08, p.z, Math.PI / 2, 0, 0, 1, 1, 1]);
      innPos.push([p.x, Y + 0.07, p.z, -Math.PI / 2, 0, 0, 1, 1, 1]);
      footPos.push([p.x, Y + 0.09, p.z, -Math.PI / 2, 0, 0, 1, 1, 1]);
    });
    /* thick white rim (flat ring) + coloured inner ring + dark teal well, on a plinth (12:14) */
    addInstanced(G, T, new T.RingGeometry(0.98, 1.38, 28), mat.whiteB, rimPos.map(r => [r[0], Y + 0.085, r[2], -Math.PI / 2, 0, 0, 1, 1, 1]));
    const ringCols = [0xe02020, 0xf0c800, 0x20d040, 0x30c8e0];
    const colRing = [[], [], [], []];
    rimPos.forEach((r, i) => colRing[i % 4].push([r[0], Y + 0.088, r[2], -Math.PI / 2, 0, 0, 1, 1, 1]));
    colRing.forEach((arr, k) => addInstanced(G, T, new T.RingGeometry(0.84, 0.98, 24), basic(T, { color: ringCols[k] }), arr));
    addInstanced(G, T, new T.CircleGeometry(0.85, 20), basic(T, { color: 0x1d5a6e }), innPos);
    /* plinths: the pads stand proud of the lowered deck, so the dais reads as a drum without moving any play height */
    addInstanced(G, T, new T.CylinderGeometry(1.38, 1.38, 0.5, 20, 1, true), basic(T, { color: 0x2a2c30 }), rimPos.map(r => [r[0], Y - 0.17, r[2], 0, 0, 0, 1, 1, 1]));
    addInstanced(G, T, new T.CircleGeometry(0.5, 12), mat.feet, footPos);

    /* short 3-step + green chevron between pads (06:22) */
    blackBoxes.push([1.55, Y + 0.08, 4.55, 1.05, 0.14, 0.3], [1.55, Y + 0.22, 4.85, 1.05, 0.14, 0.3], [1.55, Y + 0.36, 5.15, 1.05, 0.14, 0.3]);
    whiteBoxes.push([1.55, Y + 0.15, 4.7, 1.05, 0.02, 0.3], [1.55, Y + 0.29, 5.0, 1.05, 0.02, 0.3]);
    /* (no green chevron: not in the Itsfox video) */

    /* ---------- 2. Side bleachers only (no 360° crowd). Gap on +X at the control window. ---------- */
    const seat = [];
    for (let row = 0; row < 7; row++) {
      const x = -10.4 - row * 0.62, y = Y + 0.25 + row * 0.42;
      for (let k = -5; k <= 6; k++) seat.push([x, y, k * 0.95, 1.2, 0.34, 0.85]);
    }
    /* +X bleachers only toward +Z (front), leaving z < 2 clear for the control window */
    for (let row = 0; row < 7; row++) {
      const x = 10.4 + row * 0.62, y = Y + 0.25 + row * 0.42;
      for (let k = -5; k <= 7; k++) { if (k >= -1 && k <= 2) continue; seat.push([x, y, k * 0.95, 1.2, 0.34, 0.85]); }
    }
    addBoxes(G, T, basic(T, { color: 0xf2f4f8 }), seat);
    /* simple seated figures, instanced, two colours via one material (grey-blue) — keep count low on A2 */
    const figN = a2 ? 28 : 44;
    const figPos = [];
    seat.forEach((s, i) => { if (i % Math.ceil(seat.length / figN) === 0) figPos.push([s[0], s[1] + 0.45, s[2], 0, 0, 0, 0.28, 0.7, 0.28]); });
    addInstanced(G, T, new T.BoxGeometry(1, 1, 1), mat.chair, figPos);

    /* ---------- 3. White box truss + focos + softbox ---------- */
    const yT = 6.55;
    const span = a2 ? 2 : 3;
    /* sparse box truss replaced by the lattice roof grid below */
    addInstanced(G, T, new T.BoxGeometry(1, 1, 1), mat.truss, trussPos);
    const focoPos = [];
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
      if (!i && !j) continue;
      if (a2 && ((i + j) & 1)) continue;
      focoPos.push([i * 3.4, yT - 0.32, j * 3.4, 0.35, 0, 0, 0.28, 0.2, 0.4]);
    }
    addInstanced(G, T, new T.BoxGeometry(1, 1, 1), mat.soft, focoPos);
    /* hanging lamp cans under the roof (01:10) */
    const cansH = [];
    for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) if ((i + j) % 2 === 0) cansH.push([i * 2.8, 6.25, j * 2.8 + 1.4, 0, 0, 0, 1, 1, 1]);
    addInstanced(G, T, new T.CylinderGeometry(0.28, 0.34, 0.7, 10), basic(T, { color: 0x0a0a0c }), cansH);
    /* console button row across the back of the dais (01:10): Team / Random / Talk In/Out / Smoke / ON/OFF */
    const consoleTx = tex(T, 1024, 64, (g, w, h) => {
      g.fillStyle = '#0c0c0e'; g.fillRect(0, 0, w, h);
      ['Team', 'Random', 'Talk In / Out', 'Smoke', 'ON / OFF'].forEach((s, k) => {
        const x = 12 + k * 202;
        g.fillStyle = '#2a2c30'; g.fillRect(x, 10, 190, 44);
        g.strokeStyle = '#8a8e94'; g.lineWidth = 2; g.strokeRect(x, 10, 190, 44);
        g.fillStyle = '#e8eaee'; g.font = '700 22px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(s, x + 95, 33);
      });
    });
    const consoleRow = new T.Mesh(new T.PlaneGeometry(6.4, 0.42), basic(T, { map: consoleTx }));
    consoleRow.position.set(0, Y + 1.05, -6.4); G.add(consoleRow);
    if (!a2) {
      [[-3.4, -3.4], [3.4, -3.4], [0, -6.8]].forEach(p => {
        const c = new T.Mesh(new T.ConeGeometry(0.5, 4.0, 6, 1, true), mat.beam);
        c.position.set(p[0], yT - 2.3, p[1]); G.add(c);
      });
    }
    softBoxes.push([0, 7.6, 0, 2.4, 0.7, 1.4], [0, 8.55, 0, 0.05, 1.5, 0.05]);
    const orbPos = [[0.4, 6.8, 2.2], [0.9, 7.1, 1.7], [0.1, 7.3, 1.5], [0.6, 6.6, 1.3], [-0.1, 6.9, 2.0], [1.1, 6.7, 2.0]];
    const orbs = new T.InstancedMesh(new T.SphereGeometry(0.2, 8, 6), basic(T, { color: 0xffffff }), orbPos.length);
    const dummy = new T.Object3D();
    const orbCol = [0x2ecc40, 0x1a4bff, 0xe23b3b, 0xffe14a, 0x9b30ff, 0xff4fb6];
    orbPos.forEach((p, i) => {
      dummy.position.set(p[0], p[1], p[2]); dummy.updateMatrix();
      orbs.setMatrixAt(i, dummy.matrix);
      if (orbs.setColorAt) orbs.setColorAt(i, new T.Color(orbCol[i]));
    });
    /* colored orbs are not in the Itsfox video: not added */
    /* heavy low lattice beams crossing the stage (01:10, 11:02): chords + diagonals, one instanced draw */
    const beamPos = [];
    const beam = (z, y, len, ry) => {
      const c = Math.cos(ry), s = Math.sin(ry);
      const at = (u, dy, dz) => [u * c + dz * s, y + dy, z - u * s + dz * c];
      [[0.45, 0.35], [0.45, -0.35], [-0.45, 0.35], [-0.45, -0.35]].forEach(([dy, dz]) => {
        const q = at(0, dy, dz); beamPos.push([q[0], q[1], q[2], 0, ry, 0, len, 0.11, 0.11]);
      });
      for (let u = -len / 2; u < len / 2; u += 0.9) {
        const q = at(u + 0.45, 0, 0.35), q2 = at(u + 0.45, 0, -0.35);
        beamPos.push([q[0], q[1], q[2], 0, ry, 0.9, 1.25, 0.05, 0.05]);
        beamPos.push([q2[0], q2[1], q2[2], 0, ry, -0.9, 1.25, 0.05, 0.05]);
      }
    };
    for (let k = -4; k <= 4; k++) { beam(k * 2.8, 7.0, 26, 0); if (k % 2 === 0) beam(k * 2.8, 7.9, 26, Math.PI / 2); }
    /* side light rows along both walls */
    addBoxes(G, T, basic(T, { color: 0xf4f6ff }), [
      [-12.2, 4.7, 0, 0.12, 0.14, 22], [12.2, 4.7, 0, 0.12, 0.14, 22],
      [-12.2, 3.9, 0, 0.12, 0.1, 22], [12.2, 3.9, 0, 0.12, 0.1, 22],
      [0, 4.7, -12.2, 22, 0.14, 0.12]
    ]);
    addInstanced(G, T, new T.BoxGeometry(1, 1, 1), basic(T, { color: 0xc8ccd2 }), beamPos);

    /* ---------- 4. 100000 + 30 prize stairs, replacing the old logo wall at −Z ---------- */
    const pZ = -9.6;
    G.userData.ac178led = { pos: [0, 4.6, pZ - 1.3], w: 4.6, h: 3.09, ry: 0 }; /* prueba-selection LED on the prize board */
    const steps = [];
    for (let i = 0; i < 8; i++) {
      const even = i % 2 === 0;
      (even ? blackBoxes : whiteBoxes).push([0, 0.14 + i * 0.22, pZ + 2.0 - i * 0.32, 2.2, 0.22, 0.36]);
    }
    metalBoxes.push([-1.2, 1.2, pZ + 0.5, 0.06, 2.2, 0.06], [1.2, 1.2, pZ + 0.5, 0.06, 2.2, 0.06]);
    /* rectangular blue board with concentric rings behind the pills, 100000 and 30 (12:14, 14:38) */
    const backdrop = new T.Mesh(new T.PlaneGeometry(5.0, 5.4), mat.blueCirc);
    backdrop.position.set(0, 4.5, pZ - 1.35); G.add(backdrop);
    const s100 = new T.Mesh(new T.PlaneGeometry(3.5, 0.9), mat.sign100);
    s100.position.set(0, 4.3, pZ - 1.2); G.add(s100);
    const s30 = new T.Mesh(new T.PlaneGeometry(1.45, 0.46), mat.sign30);
    s30.position.set(0, 3.5, pZ - 1.2); G.add(s30);
    const led = new T.Mesh(new T.PlaneGeometry(1.35, 1.55), mat.dots);
    led.position.set(0, 2.45, pZ - 1.28); G.add(led);
    metalBoxes.push([2.9, 3.2, pZ - 0.6, 0.22, 6.4, 0.22], [2.9, 6.3, pZ - 0.6, 1.4, 0.18, 0.22]);
    const score = new T.Mesh(new T.PlaneGeometry(2.4, 2.4), mat.score);
    score.position.set(0, 6.0, pZ - 1.3); G.add(score);

    /* ---------- 5. Sala de control at +X, window onto the stage (z≈0, bleachers don't block) ---------- */
    const CX = 19.4, CZ = -0.6, crW = 8.2, crD = 10.2, wallH = 4.0;
    /* floor */
    const crFloor = new T.Mesh(new T.PlaneGeometry(crW, crD), mat.plate);
    crFloor.rotation.x = -Math.PI / 2; crFloor.position.set(CX, 0.03, CZ); G.add(crFloor);
    /* walls as dark boxes, window opening on −X */
    const winW = 5.4;
    darkBoxes.push(
      [CX + crW / 2, wallH / 2, CZ, 0.16, wallH, crD],
      [CX, wallH / 2, CZ - crD / 2, crW, wallH, 0.16],
      [CX, wallH / 2, CZ + crD / 2, crW, wallH, 0.16],
      [CX, wallH, CZ, crW, 0.1, crD],
      /* window wall: two sides + lintel + sill */
      [CX - crW / 2, wallH / 2, CZ - (crD + winW) / 4, 0.16, wallH, (crD - winW) / 2],
      [CX - crW / 2, wallH / 2, CZ + (crD + winW) / 4, 0.16, wallH, (crD - winW) / 2],
      [CX - crW / 2, wallH - 0.45, CZ, 0.16, 0.9, winW],
      [CX - crW / 2, 0.2, CZ, 0.16, 0.4, winW]
    );
    /* 0–10 buttons on −Z interior wall */
    for (let n = 0; n <= 10; n++) {
      const row = n <= 5 ? 0 : 1, col = n <= 5 ? n : n - 6;
      const x = CX - 2.5 + col * 0.98 + (row ? 0.45 : 0) + (n === 10 ? 0.2 : 0);
      const y = 2.5 - row * 1.0;
      const z = CZ - crD / 2 + 0.18;
      redCyl.push([x, y, z, Math.PI / 2, 0, 0, n === 10 ? 1.3 : 1, 1, 1]);
    }
    /* big red buttons with darker rim and white number (10:38), atlas 4x3, one merged draw */
    const btnTx = tex(T, 512, 384, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      for (let n = 0; n <= 10; n++) {
        const cx = (n % 4) * 128 + 64, cy = Math.floor(n / 4) * 128 + 64;
        g.fillStyle = '#7a0c0c'; g.beginPath(); g.arc(cx, cy, 60, 0, 7); g.fill();
        g.fillStyle = '#e01c1c'; g.beginPath(); g.arc(cx, cy, 50, 0, 7); g.fill();
        g.fillStyle = '#fff'; g.font = '900 54px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(String(n), cx, cy + 3);
      }
    });
    const btnGeos = [];
    redCyl.forEach((r, n) => {
      const col = n % 4, row = Math.floor(n / 4);
      const s = n === 10 ? 1.25 : 1;
      btnGeos.push(planeAt(T, 0.8 * s, 0.8 * s, r[0], r[1], r[2] + 0.02, 0, 0, 0, col / 4, 1 - (row + 1) / 3, (col + 1) / 4, 1 - row / 3));
    });
    G.add(new T.Mesh(mergeGeos(T, btnGeos), basic(T, { map: btnTx, transparent: true })));
    const btnWall = new T.Mesh(new T.PlaneGeometry(6.6, 2.6), basic(T, { color: 0x3a3c40 }));
    btnWall.position.set(CX - 0.2, 1.9, CZ - crD / 2 + 0.1); G.add(btnWall);
    /* green pad, sintonía bank, reloj, desks — collect boxes */
    greyBoxes.push(); /* placeholder, use green as its own 1-draw box */
    const greenPad = new T.Mesh(new T.BoxGeometry(2.2, 0.14, 1.8), mat.green);
    greenPad.position.set(CX - 1.6, 0.08, CZ - 2.5); G.add(greenPad);
    yellowBoxes.push([CX + 1.1, 0.45, CZ - 3.4, 3.5, 0.7, 1.1]);
    const bankFace = new T.Mesh(new T.PlaneGeometry(3.4, 0.6), mat.synth);
    bankFace.position.set(CX + 1.1, 0.55, CZ - 2.84); G.add(bankFace);
    addInstanced(G, T, new T.CylinderGeometry(0.12, 0.12, 0.1, 8), mat.red, [
      [CX + 0.0, 0.85, CZ - 3.35], [CX + 0.5, 0.85, CZ - 3.35], [CX + 1.0, 0.85, CZ - 3.35],
      [CX + 1.5, 0.85, CZ - 3.35], [CX + 2.0, 0.85, CZ - 3.35], [CX + 0.4, 0.85, CZ - 3.0]
    ].map(p => [p[0], p[1], p[2], 0, 0, 0, 1, 1, 1]));
    yellowBoxes.push([CX - 0.5, 0.4, CZ + 1.2, 0.7, 0.7, 0.7]);
    addInstanced(G, T, new T.CylinderGeometry(0.2, 0.2, 0.12, 12), mat.red, [[CX - 0.5, 0.8, CZ + 1.2, 0, 0, 0, 1, 1, 1]]);
    const relojF = new T.Mesh(new T.PlaneGeometry(0.68, 0.34), mat.reloj);
    relojF.position.set(CX - 0.5, 0.4, CZ + 1.56); G.add(relojF);
    /* two arcade buttons */
    addInstanced(G, T, new T.CylinderGeometry(0.17, 0.19, 0.2, 10), mat.metal, [
      [CX - 1.35, 0.2, CZ + 0.85], [CX - 0.85, 0.2, CZ + 0.5]
    ].map(p => [p[0], p[1], p[2], 0, 0, 0, 1, 1, 1]));
    addInstanced(G, T, new T.CylinderGeometry(0.15, 0.15, 0.08, 10), mat.red, [
      [CX - 1.35, 0.34, CZ + 0.85], [CX - 0.85, 0.34, CZ + 0.5]
    ].map(p => [p[0], p[1], p[2], 0, 0, 0, 1, 1, 1]));
    const deskPos = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++)
      deskPos.push([CX - 1.1 + c * 1.5, 0.92, CZ + 0.5 + r * 1.3, -Math.PI / 2 + 0.32, Math.PI / 2, 0, 1, 1, 1]);
    addInstanced(G, T, new T.PlaneGeometry(1.35, 1.15), mat.desk, deskPos);
    darkBoxes.push(...deskPos.map(p => [p[0], 0.42, p[2], 1.3, 0.84, 1.0]));

    /* ---------- 6. Corridor + Host Entrance + PBN room (+X, +Z) ---------- */
    const CORX = CX, CORZ = 11.8, corW = 6.4, corL = 14, corH = 3.6;
    greyBoxes.push(); /* floor as plane, 1 draw */
    const corFloor = new T.Mesh(new T.PlaneGeometry(corW, corL), basic(T, { color: 0x3c3e42 }));
    corFloor.rotation.x = -Math.PI / 2; corFloor.position.set(CORX, 0.03, CORZ); G.add(corFloor);
    darkBoxes.push(
      [CORX - corW / 2, corH / 2, CORZ, 0.12, corH, corL],
      [CORX + corW / 2, corH / 2, CORZ, 0.12, corH, corL],
      [CORX, corH, CORZ, corW, 0.1, corL]
    );
    addInstanced(G, T, new T.BoxGeometry(0.35, 0.08, 0.35), mat.white, [
      [CORX, corH - 0.12, CORZ - 4.8], [CORX, corH - 0.12, CORZ - 2.4],
      [CORX, corH - 0.12, CORZ], [CORX, corH - 0.12, CORZ + 2.4], [CORX, corH - 0.12, CORZ + 4.8]
    ].map(p => [p[0], p[1], p[2], 0, 0, 0, 1, 1, 1]));
    /* PBN posters on −X wall, facing into the corridor (+X) */
    const posters = [
      { z: CORZ - 3.2, m: mat.pbnB }, { z: CORZ - 1.5, m: mat.pbnG }, { z: CORZ + 0.2, m: mat.pbnP }
    ];
    posters.forEach(p => {
      metalBoxes.push([CORX - corW / 2 + 0.08, 1.8, p.z, 0.06, 2.5, 1.5]);
      const pl = new T.Mesh(new T.PlaneGeometry(1.4, 2.3), p.m);
      pl.position.set(CORX - corW / 2 + 0.14, 1.8, p.z);
      pl.rotation.y = Math.PI / 2; G.add(pl);
    });
    whiteBoxes.push([CORX - corW / 2 + 0.7, 0.35, CORZ + 2.2, 1.4, 0.7, 0.7]); /* planter */
    plantPos.push([CORX - corW / 2 + 0.7, 0.9, CORZ + 2.2]);
    woodBoxes.push([CORX - corW / 2 + 0.4, 1.2, CORZ - 5.0, 0.4, 2.2, 1.6]);
    /* blue door */
    darkBoxes.push(); /* frame is white */
    whiteBoxes.push([CORX - corW / 2 + 0.04, 1.6, CORZ + 3.8, 0.08, 3.1, 1.45]);
    const door = new T.Mesh(new T.BoxGeometry(0.1, 2.8, 1.2), mat.blueDoor);
    door.position.set(CORX - corW / 2 + 0.08, 1.5, CORZ + 3.8); G.add(door);
    metalBoxes.push([CORX - corW / 2 + 0.18, 1.45, CORZ + 4.2, 0.06, 0.4, 0.08]);

    /* Host Entrance on +X wall: sign, white booth, cutout, hazard tape, gold grid */
    const heZ = CORZ + 0.8;
    const heSign = new T.Mesh(new T.PlaneGeometry(1.9, 0.7), mat.hostEnt);
    heSign.position.set(CORX + corW / 2 - 0.1, 1.85, heZ - 1.8);
    heSign.rotation.y = -Math.PI / 2; G.add(heSign);
    whiteBoxes.push(
      [CORX + corW / 2 - 0.85, 1.1, heZ - 0.7, 1.5, 2.2, 0.12],
      [CORX + corW / 2 - 0.85, 1.1, heZ + 0.9, 1.5, 2.2, 0.12],
      [CORX + corW / 2 - 0.2, 2.25, heZ + 0.1, 0.12, 0.12, 1.7]
    );
    const hostFig = new T.Mesh(new T.PlaneGeometry(1.0, 2.05), mat.hostFig);
    hostFig.position.set(CORX + corW / 2 - 0.75, 3.25, heZ + 0.1);
    hostFig.rotation.y = -Math.PI / 2; G.add(hostFig);
    const tape = new T.Mesh(new T.PlaneGeometry(1.6, 0.08), mat.tape);
    tape.rotation.x = -Math.PI / 2;
    tape.position.set(CORX + corW / 2 - 1.5, 0.04, heZ + 0.1); G.add(tape);
    const grid = new T.Mesh(new T.PlaneGeometry(3.2, 1.6), mat.grid);
    grid.position.set(CORX + corW / 2 - 0.12, 1.6, CORZ - 4.4);
    grid.rotation.y = -Math.PI / 2; G.add(grid);
    const teal = new T.Mesh(new T.CircleGeometry(0.5, 16), mat.teal);
    teal.rotation.x = -Math.PI / 2; teal.position.set(CORX + 0.8, 0.04, CORZ - 5.2); G.add(teal);

    /* PBN-pattern room behind the blue door */
    const PX = CORX + 6.0, PZ = CORZ + 3.8, prW = 5.6, prD = 5.6, prH = 3.6;
    const pbnFloor = new T.Mesh(new T.PlaneGeometry(prW, prD), basic(T, { color: 0x3c3e42 }));
    pbnFloor.rotation.x = -Math.PI / 2; pbnFloor.position.set(PX, 0.03, PZ); G.add(pbnFloor);
    addBoxes(G, T, mat.pbnW, [
      [PX, prH / 2, PZ - prD / 2, prW, prH, 0.1],
      [PX, prH / 2, PZ + prD / 2, prW, prH, 0.1],
      [PX + prW / 2, prH / 2, PZ, 0.1, prH, prD],
      [PX - prW / 2, prH / 2, PZ, 0.1, prH, prD],
      [PX, prH, PZ, prW, 0.08, prD]
    ]);

    /* ---------- 7. Meeting room at far +Z end of the corridor (does not hide the prize wall) ---------- */
    const MX = CORX, MZ = CORZ + 12.2, mrW = 7.2, mrD = 8.4, mrH = 3.4;
    const mrFloor = new T.Mesh(new T.PlaneGeometry(mrW, mrD), mat.mrFloor);
    mrFloor.rotation.x = -Math.PI / 2; mrFloor.position.set(MX, 0.03, MZ); G.add(mrFloor);
    addBoxes(G, T, mat.wallBlue, [
      [MX - mrW / 2, mrH / 2, MZ, 0.12, mrH, mrD],
      [MX + mrW / 2, mrH / 2, MZ, 0.12, mrH, mrD],
      [MX, mrH / 2, MZ + mrD / 2, mrW, mrH, 0.12],
      [MX, mrH, MZ, mrW, 0.08, mrD]
    ]);
    /* open −Z side toward the corridor */
    blackBoxes.push([MX, 0.75, MZ, 1.4, 0.08, 5.8], [MX, 0.37, MZ, 0.16, 0.74, 5.2]);
    const chPos = [];
    for (let i = -2; i <= 2; i++) {
      chPos.push([MX - 1.15, 0.5, MZ + i * 1.1, 0, Math.PI / 2, 0, 0.48, 0.9, 0.48]);
      chPos.push([MX + 1.15, 0.5, MZ + i * 1.1, 0, -Math.PI / 2, 0, 0.48, 0.9, 0.48]);
    }
    addInstanced(G, T, new T.BoxGeometry(1, 1, 1), mat.chair, chPos);
    whiteBoxes.push(
      [MX - 0.55, 1.3, MZ + mrD / 2 - 0.08, 0.95, 2.4, 0.08],
      [MX + 0.55, 1.3, MZ + mrD / 2 - 0.08, 0.95, 2.4, 0.08]
    );
    /* tiny red exit mark — one more red box folded into yellow? use a small mesh with mat.red already used as instanced cyl. Add to dark? Better a 1-tri plane. */
    const exit = new T.Mesh(new T.BoxGeometry(0.25, 0.12, 0.06), mat.red);
    exit.position.set(MX, 2.65, MZ + mrD / 2 - 0.1); G.add(exit);

    /* flush instanced box batches */
    addBoxes(G, T, mat.dark, darkBoxes.filter(Boolean));
    addBoxes(G, T, mat.white, whiteBoxes);
    addBoxes(G, T, mat.black, blackBoxes);
    addBoxes(G, T, mat.metal, metalBoxes);
    addBoxes(G, T, mat.yellow, yellowBoxes);
    addBoxes(G, T, mat.soft, softBoxes);
    addBoxes(G, T, mat.wood, woodBoxes);
    addInstanced(G, T, new T.SphereGeometry(0.45, 8, 6), mat.plant, plantPos.map(p => [p[0], p[1], p[2], 0, 0, 0, 1, 1, 1]));

    
    /* ---- Itsfox extras from the tour: pit under traps, orange fins, white lattice, director monitors.
       No QWERTY keyboard: that is Iker's tablet / Roblox chat UI, not part of the set. ---- */
    /* ---- Foso under the deck (11:18, 11:26): brown underside with blue ring, dark floor,
       octagonal landing pads outlined red/green, tall white lattice towers, blue wall panels with orange edges. ---- */
    const FY = -4.2;
    /* top of the deck between dais and outer band is black (12:14); the brown is only its underside */
    const deckTop = new T.Mesh(new T.RingGeometry(DAIS_R + 0.1, PAD_R + 1.15, 48), basic(T, { color: 0x101114, side: T.FrontSide }));
    deckTop.rotation.x = -Math.PI / 2; deckTop.position.y = Y - 0.42; G.add(deckTop);
    const drumSide = new T.Mesh(new T.CylinderGeometry(DAIS_R + 0.1, DAIS_R + 0.1, 0.48, 48, 1, true), basic(T, { color: 0x060608 }));
    drumSide.position.y = Y - 0.18; G.add(drumSide);
    const bandLip = new T.Mesh(new T.CylinderGeometry(PAD_R + 1.15, PAD_R + 1.15, 0.48, 48, 1, true), basic(T, { color: 0x1a1b1f }));
    bandLip.position.y = Y - 0.18; G.add(bandLip);
    const under = new T.Mesh(new T.RingGeometry(PAD_R + 1.45, 13.4, 48), basic(T, { color: 0xb8662a, side: T.FrontSide }));
    under.rotation.x = Math.PI / 2; under.position.y = Y - 0.06; G.add(under);
    const underBlue = new T.Mesh(new T.RingGeometry(HOLE_R + 0.05, PAD_R + 1.45, 48), basic(T, { color: 0x1c3e7a, side: T.FrontSide }));
    underBlue.rotation.x = Math.PI / 2; underBlue.position.y = Y - 0.08; G.add(underBlue);
    const fosoFloor = new T.Mesh(new T.CircleGeometry(13.4, 40), basic(T, { color: 0x15161c }));
    fosoFloor.rotation.x = -Math.PI / 2; fosoFloor.position.y = FY; G.add(fosoFloor);
    const fosoWall = new T.Mesh(new T.CylinderGeometry(13.3, 13.3, Y - FY, 32, 1, true), basic(T, { color: 0x0c0d12 }));
    fosoWall.position.y = (Y + FY) / 2; G.add(fosoWall);
    const holeDark = [], holeRim = [];
    pads.forEach(p => {
      if (p.r < 1.2) return;
      holeDark.push([p.x, Y - 0.1, p.z, Math.PI / 2, 0, 0, 1, 1, 1]);
      holeRim.push([p.x, Y - 0.11, p.z, Math.PI / 2, 0, 0, 1, 1, 1]);
    });
    addInstanced(G, T, new T.CircleGeometry(0.95, 20), basic(T, { color: 0x05060a, side: T.FrontSide }), holeDark);
    addInstanced(G, T, new T.RingGeometry(0.95, 1.15, 20), basic(T, { color: 0xe8eaee, side: T.FrontSide }), holeRim);
    const landFill = [], landRed = [], landGreen = [];
    pads.forEach((p, i) => {
      if (p.r < 1.2) return;
      landFill.push([p.x, FY + 0.12, p.z, -Math.PI / 2, 0, 0, 1, 1, 1]);
      (i % 2 ? landGreen : landRed).push([p.x, FY + 0.14, p.z, -Math.PI / 2, 0, 0, 1, 1, 1]);
    });
    addInstanced(G, T, new T.CircleGeometry(1.45, 8), basic(T, { color: 0x14284e }), landFill);
    addInstanced(G, T, new T.RingGeometry(1.45, 1.62, 8), basic(T, { color: 0xe01818 }), landRed);
    addInstanced(G, T, new T.RingGeometry(1.45, 1.62, 8), basic(T, { color: 0x18e030 }), landGreen);
    const panelPos = [], edgePos = [];
    for (let k = 0; k < 14; k++) {
      const a = k * Math.PI * 2 / 14;
      const r = 12.9;
      panelPos.push([Math.sin(a) * r, FY + 3.0, Math.cos(a) * r, 0, a, 0, 1.6, 2.2, 0.08]);
      edgePos.push([Math.sin(a + 0.07) * r, FY + 3.0, Math.cos(a + 0.07) * r, 0, a, 0, 0.1, 2.2, 0.12]);
    }
    addInstanced(G, T, new T.BoxGeometry(1, 1, 1), basic(T, { color: 0x1c3060 }), panelPos);
    addInstanced(G, T, new T.BoxGeometry(1, 1, 1), basic(T, { color: 0xf08a10 }), edgePos);
    const pitFins = [];
    const nFins = a2 ? 6 : 8;
    for (let i = 0; i < nFins; i++) {
      const a = i * Math.PI * 2 / nFins;
      pitFins.push([Math.cos(a) * 4.2, Y - 1.5, Math.sin(a) * 4.2, 0, a, 0.3, 0.05, 2.6, 0.32]);
    }
    addInstanced(G, T, new T.BoxGeometry(1, 1, 1), basic(T, { color: 0xf0a020 }), pitFins);
    const towerPos = [];
    const towers = [[-1.9, 1.6], [-4.2, -1.2], [1.8, -2.6], [3.6, 2.4], [-3.0, 4.6], [0.4, -5.0]];
    const lvN = Math.ceil((Y - FY) / 0.62);
    towers.forEach(([tx, tz]) => {
      for (let lv = 0; lv < lvN; lv++) {
        const y = FY + 0.31 + lv * 0.62;
        towerPos.push([tx - 0.5, y, tz, 0, 0, 0, 0.08, 0.62, 0.08]);
        towerPos.push([tx + 0.5, y, tz, 0, 0, 0, 0.08, 0.62, 0.08]);
        towerPos.push([tx, y - 0.31, tz, 0, 0, Math.PI / 2, 0.06, 1.0, 0.06]);
        towerPos.push([tx, y, tz, 0, 0, 0.98, 0.06, 1.1, 0.06]);
      }
    });
    addInstanced(G, T, new T.BoxGeometry(1, 1, 1), mat.whiteB, towerPos);
    /* Director monitors showing 100000 / scoreboard (no keyboard). */
    const monTx = tex(T, 512, 512, (g, w, h) => {
      g.fillStyle = '#0828a0'; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(40,80,200,0.7)'; g.lineWidth = 3;
      for (let r = 20; r < 260; r += 28) { g.beginPath(); g.arc(w/2, 210, r, 0, 7); g.stroke(); }
      const pills = [['5.000', 70], ['2.000', 115], ['1.000', 160], ['500', 205], ['1', 250]];
      pills.forEach((p, i) => {
        g.fillStyle = '#e8b000';
        g.beginPath(); g.roundRect(70, p[1], 160, 36, 16); g.fill();
        g.beginPath(); g.roundRect(282, p[1], 160, 36, 16); g.fill();
        g.fillStyle = '#5a2a00'; g.font = '900 22px Arial'; g.textAlign = 'center';
        g.fillText(p[0] + ' €', 150, p[1] + 26); g.fillText(p[0] + ' €', 362, p[1] + 26);
      });
      g.fillStyle = '#e8b000';
      g.beginPath(); g.roundRect(90, 310, 332, 70, 32); g.fill();
      g.fillStyle = '#5a2a00'; g.font = '900 52px Arial'; g.textAlign = 'center';
      g.fillText('100000', 256, 360);
      g.fillStyle = '#22dd33';
      g.beginPath(); g.ellipse(50, 100, 14, 28, 0, 0, 7); g.fill();
      g.beginPath(); g.ellipse(462, 100, 14, 28, 0, 0, 7); g.fill();
    });
    const deskZ = 16.2;
    /* director desks removed: the 12:30-14:46 frames show the prize board itself, not separate desks */
    /* monitors stand on the desk, facing -Z (toward a camera at smaller z) */
    void monTx;

        G.userData.ac178areas = ['plato', 'gradas', 'truss', 'salaControl', 'pasillo', 'hostEntrance', 'salaPBN', 'salaReunion', 'premio100000', 'foso', 'mesasDireccion'];
    G.userData.ac178cam = {
      controlInside: { pos: [CX + 2.9, 2.25, CZ + 2.2], look: [CX - 6, 0.9, CZ - 1.2], fov: 70 },
      hostent: { pos: [CORX - 2.0, 2.2, heZ + 2.8], look: [CORX + 2.2, 1.6, heZ - 1.4], fov: 70 },
      pasillo: { pos: [CORX + 1.8, 1.75, CORZ + 1.6], look: [CORX - 3.2, 1.75, CORZ - 1.6], fov: 70 },
      reunion: { pos: [MX, 2.8, MZ - 3.2], look: [MX, 1.2, MZ + 3.6] },
      premio: { pos: [0, 2.35, pZ + 4.4], look: [0, 3.5, pZ - 1.3], fov: 70 },
      overhead: { pos: [0.4, 4.6, 7.4], look: [0, 0.9, -3.4], fov: 70 },
      botones: { pos: [CX - 2.6, 2.0, CZ - 2.4], look: [CX + 0.6, 1.8, CZ - 4.9], fov: 70 },
      foso: { pos: [-0.6, FY + 1.5, 3.4], look: [-3.4, -0.1, -1.6], fov: 60 },
      mesas: { pos: [-2.5, 2.35, -7.7], look: [-0.5, 3.3, -11.0], fov: 62 }
    };
    /* pad / foot: from the pad nearest +Z (06:06, 05:02) */
    const fp = pads.filter(p => p.r > 1.2).sort((a, b) => b.z - a.z)[0] || { x: 0, z: PAD_R };
    const fa = Math.atan2(fp.x, fp.z), out = (d) => [fp.x + Math.sin(fa) * d, fp.z + Math.cos(fa) * d];
    const pc = out(2.9), fc = out(0.95), tgt = out(-6.5), tgt2 = out(-2.4);
    G.userData.ac178cam.pad = { pos: [pc[0], Y + 2.3, pc[1]], look: [tgt[0], Y + 0.9, tgt[1]], fov: 70 };
    G.userData.ac178cam.foot = { pos: [fc[0], Y + 1.75, fc[1]], look: [tgt2[0], Y + 0.25, tgt2[1]], fov: 70 };
    G.userData.ac178cam.wide = { pos: [0.2, 3.4, 15.5], look: [0, 2.6, -4.0], fov: 70 };
    return G;
  }

  function countBudget(root) {
    let draws = 0, tris = 0;
    if (!root) return { draws: 0, tris: 0 };
    root.traverse(m => {
      if (!m.geometry) return;
      let shown = true, o = m;
      while (o) { if (o.visible === false) { shown = false; break; } o = o.parent; }
      if (!shown) return;
      const g = m.geometry;
      const idx = g.index ? g.index.count : (g.attributes.position ? g.attributes.position.count : 0);
      const faces = idx / 3;
      const n = m.isInstancedMesh ? m.count : 1;
      if (m.isMesh || m.isInstancedMesh || m.isSprite) { draws++; tris += faces * n; }
    });
    return { draws: Math.round(draws), tris: Math.round(tris) };
  }

  function holeKeep(st, mode) {
    const keep = new Set();
    /* Ikeriano (and Itsfox): hide classic trap-door tops and name badges. The hole.open / door
       rotation logic in studio.update is untouched, so gameplay still works. */
    if (mode === 'ikeriano' || mode === 'itsfox') return keep;
    (st.holes || []).forEach(h => {
      [h.doorA, h.doorB, h.label].forEach(o => {
        if (!o) return;
        o.traverse(m => keep.add(m));
      });
    });
    return keep;
  }

  function underOurs(m) {
    let o = m;
    while (o) { if (NAMES.indexOf(o.name) >= 0) return true; o = o.parent; }
    return false;
  }
  function cloakClassic(st, Oe) {
    if (Oe.audience && Oe.audience.root) Oe.audience.root.visible = false;
    if (Oe.lights && Oe.lights.root) Oe.lights.root.visible = false;
    try {
      if (Oe.scene) Oe.scene.traverse(m => {
        if (m.name === 'CoreografiaLuces' || (m.parent && m.parent.name === 'CoreografiaLuces')) m.visible = false;
      });
    } catch (e) { }
    const keep = holeKeep(st, getSel());
    st.__ac178hidden = st.__ac178hidden || [];
    const roots = [st.root];
    if (Oe.scene) roots.push(Oe.scene);
    roots.forEach(root => {
      if (!root) return;
      root.traverse(m => {
        if (m === st.root || m === Oe.scene) return;
        if (underOurs(m)) return;
        if (keep.has(m)) return;
        /* keep contestant / host character groups (gameplay) */
        if (m.isSkinnedMesh) return;
        if (m.isMesh || m.isInstancedMesh || m.isSprite || m.isLight) {
          /* do not hide characters: skip meshes under a named person group if any; hide classic set pieces in studio and light beams */
          const inStudio = (function () { let o = m; while (o) { if (o === st.root) return true; o = o.parent; } return false; })();
          const isLuz = (function () { let o = m; while (o) { if (o.name === 'CoreografiaLuces' || (o.name && String(o.name).indexOf('uz') >= 0 && String(o.name).indexOf('Coreo') >= 0)) return true; o = o.parent; } return false; })();
          if (!inStudio && !isLuz && m.parent !== st.root) return;
          if (m.visible) {
            st.__ac178hidden.push([m, true]);
            m.visible = false;
          }
        }
      });
    });
    /* Re-hide classic door tops and badges every cloak: setQuality may rebuild them. */
    if (getSel() === 'ikeriano' || getSel() === 'itsfox') hideClassicPads(st);
    st.__ac178cloaked = true;
  }
  function hideClassicPads(st) {
    (st.holes || []).forEach(h => {
      [h.doorA, h.doorB, h.label].forEach(o => {
        if (!o) return;
        o.traverse(m => { m.visible = false; });
      });
    });
  }
  function hookPadOpen(st, T) {
    if (st.__ac178padHook) return;
    const orig = st.update.bind(st);
    const dummy = new T.Object3D();
    st.update = function () {
      const r = orig.apply(this, arguments);
      try {
        if (getSel() === 'ikeriano' || getSel() === 'itsfox') hideClassicPads(st);
        const G = st.__ac178;
        const pack = G && G.userData && G.userData.ac178padMeshes;
        if (pack && pack.data && pack.orig) {
          pack.data.forEach(d => {
            const open = d.hole ? d.hole.open : 0;
            const vis = open < 0.28;
            ['plat', 'face', 'arc'].forEach(k => {
              const mesh = pack[k];
              if (!mesh || !pack.orig[k] || !pack.orig[k][d.i]) return;
              dummy.matrix.copy(pack.orig[k][d.i]);
              if (!vis) {
                dummy.matrix.decompose(dummy.position, dummy.quaternion, dummy.scale);
                dummy.scale.set(0.001, 0.001, 0.001);
                dummy.updateMatrix();
              }
              mesh.setMatrixAt(d.i, dummy.matrix);
            });
          });
          ['plat', 'face', 'arc'].forEach(k => { if (pack[k]) pack[k].instanceMatrix.needsUpdate = true; });
        }
      } catch (e) { }
      return r;
    };
    st.__ac178padHook = true;
  }
  function lodFigures(Oe, a2) {
    if (!Oe || !Oe.scene) return;
    Oe.scene.children.forEach(ch => {
      if (ch === (Oe.studio && Oe.studio.root) || underOurs(ch)) return;
      if (ch.name === 'CoreografiaLuces' || ch.name === 'publico') return;
      const meshes = [];
      ch.traverse(m => { if ((m.isMesh || m.isSkinnedMesh) && m !== ch) meshes.push(m); });
      if (meshes.length < 4 || meshes.length > 48) return;
      meshes.sort((a, b) => {
        const va = a.geometry && a.geometry.attributes.position ? a.geometry.attributes.position.count : 0;
        const vb = b.geometry && b.geometry.attributes.position ? b.geometry.attributes.position.count : 0;
        return vb - va;
      });
      meshes.forEach((m, i) => {
        if (m.userData._ac178vis == null) m.userData._ac178vis = (m.visible !== false);
        m.visible = a2 ? (i < 3) : !!m.userData._ac178vis;
      });
    });
  }

  function restoreClassic(st, Oe) {
    if (st && st.__ac178hidden) {
      st.__ac178hidden.forEach(([m, v]) => { try { m.visible = v; } catch (e) { } });
      st.__ac178hidden = null;
      st.__ac178cloaked = false;
    }
    if (Oe && Oe.audience && Oe.audience.root) Oe.audience.root.visible = true;
    if (Oe && Oe.lights && Oe.lights.root) Oe.lights.root.visible = true;
    try { lodFigures(Oe, false); } catch (e) { }
  }

  function removeOur(scene, root) {
    [scene, root].forEach(r => {
      if (!r) return;
      const drop = [];
      r.traverse(o => { if (NAMES.indexOf(o.name) >= 0) drop.push(o); });
      drop.forEach(o => { if (o.parent) o.parent.remove(o); });
    });
  }

  /* ---- Classic plató: Redmi A2 draw-call budget (1.78) ----
     Merges static studio meshes that share one material into one mesh per material (same look, far fewer draws).
     Animated, toggled, hole/door, screen and transparent-normal meshes are left alone. Runs only on the classic plató. */
  function budgetMergeGeos(T, list, inv) {
    const attrs = ['position', 'normal', 'uv', 'color'];
    const first = list[0].geometry; const have = attrs.filter(a => first.attributes[a]);
    const out = {}; have.forEach(a => out[a] = []);
    const idx = []; let base = 0;
    const m4 = new T.Matrix4(), n3 = new T.Matrix3(), v = new T.Vector3();
    list.forEach(o => {
      const g = o.geometry; m4.multiplyMatrices(inv, o.matrixWorld); n3.getNormalMatrix(m4);
      const flip = m4.determinant() < 0;
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i).applyMatrix4(m4); out.position.push(v.x, v.y, v.z);
        if (out.normal) { v.fromBufferAttribute(g.attributes.normal, i).applyMatrix3(n3).normalize(); out.normal.push(v.x, v.y, v.z); }
        if (out.uv) { const u = g.attributes.uv; out.uv.push(u.getX(i), u.getY(i)); }
        if (out.color) { const c = g.attributes.color; out.color.push(c.getX(i), c.getY(i), c.getZ(i)); if (c.itemSize === 4) out.color.push(c.getW(i)); }
      }
      const ix = g.index; const tri = ix ? ix.count : p.count;
      for (let i = 0; i < tri; i += 3) {
        const a = ix ? ix.getX(i) : i, b = ix ? ix.getX(i + 1) : i + 1, c = ix ? ix.getX(i + 2) : i + 2;
        if (flip) idx.push(base + a, base + c, base + b); else idx.push(base + a, base + b, base + c);
      }
      base += p.count;
    });
    const G = new T.BufferGeometry();
    G.setAttribute('position', new T.Float32BufferAttribute(out.position, 3));
    if (out.normal) G.setAttribute('normal', new T.Float32BufferAttribute(out.normal, 3));
    if (out.uv) G.setAttribute('uv', new T.Float32BufferAttribute(out.uv, 2));
    if (out.color) G.setAttribute('color', new T.Float32BufferAttribute(out.color, first.attributes.color.itemSize));
    G.setIndex(base > 65535 ? new T.Uint32BufferAttribute(idx, 1) : new T.Uint16BufferAttribute(idx, 1));
    G.computeBoundingSphere(); G.computeBoundingBox();
    return G;
  }
  function budgetSig(o) {
    const g = o.geometry, m = o.material;
    const at = Object.keys(g.attributes).sort().map(k => k + g.attributes[k].itemSize).join(',');
    return [m.uuid, at, o.renderOrder, o.castShadow ? 1 : 0, o.receiveShadow ? 1 : 0, o.layers.mask, o.frustumCulled ? 1 : 0].join('|');
  }
  /* During the LED selection close-up, show the original pieces so occluder hiding stays per object. */
  function budgetSplit(st, split) {
    if (!st || !st.root) return;
    st.root.children.forEach(M => {
      if (M.name !== 'ac178merge' || !M.userData.ac178merged) return;
      M.visible = !split;
      M.userData.ac178merged.forEach(o => { o.visible = split; });
    });
  }
  function budgetClassic(force) {
    const X = I(); if (!X || !X.Oe || !X.Oe.studio || !X.T) return;
    const Oe = X.Oe, st = Oe.studio, T = X.T;
    if (getSel() || window.__ac178noMerge || !window.__ac178mergeOn) return; /* A2 merge: off in prueba1 until measured */
    if (!force && Oe.quality !== 'baja' && !window.__ac178forceA2) return;
    if (st.__ac178merge) return;
    st.__ac178merge = 'pending';
    const meshes = []; st.root.updateMatrixWorld(true);
    st.root.traverse(o => { if (o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && !underOurs(o)) meshes.push(o); });
    const skip = new Set();
    /* holes, doors, labels, halos: they open, recolour and get hidden by gameplay */
    (st.holes || []).forEach(h => Object.values(h).forEach(v => { if (v && v.isObject3D) v.traverse(m => skip.add(m)); }));
    const scr = new Set(st.screenMats || []);
    const snap = () => meshes.map(o => { const w = o.matrixWorld.elements; let s = 0; for (let i = 0; i < 16; i++) s += w[i] * (i + 1); return [s, o.visible, o.material && o.material.uuid, worldVis(o)]; });
    function worldVis(o) { while (o) { if (!o.visible) return false; o = o.parent; } return true; }
    const s0 = snap();
    const looks = ['cian', 'morado', 'blanco'];
    const lookSnaps = [];
    if (st.setLook) { looks.forEach(l => { try { st.setLook(l); st.root.updateMatrixWorld(true); lookSnaps.push(snap()); } catch (e) { } }); try { Oe.applyLook(); } catch (e) { } }
    setTimeout(() => {
      if (Oe.studio !== st) return;
      st.root.updateMatrixWorld(true);
      const s1 = snap();
      setTimeout(() => {
        if (Oe.studio !== st || getSel()) { st.__ac178merge = null; return; }
        st.root.updateMatrixWorld(true);
        const s2 = snap();
        const groups = new Map();
        meshes.forEach((o, i) => {
          if (skip.has(o)) return;
          const m = o.material; if (!m || Array.isArray(m) || scr.has(m)) return;
          if (o.morphTargetInfluences || o.onBeforeRender !== T.Object3D.prototype.onBeforeRender) return;
          if (m.transparent && m.blending === T.NormalBlending) return;
          if (o.geometry.groups && o.geometry.groups.length > 1) return;
          if (o.geometry.morphAttributes && Object.keys(o.geometry.morphAttributes).length) return;
          const same = (a, b) => Math.abs(a[0] - b[0]) < 1e-5 && a[1] === b[1] && a[2] === b[2] && a[3] === b[3];
          if (!same(s0[i], s1[i]) || !same(s1[i], s2[i])) return;
          if (lookSnaps.some(ls => !same(ls[i], s0[i]))) return;
          if (!s0[i][3]) return; /* invisible now: may be shown later by gameplay */
          if (o.userData && Object.keys(o.userData).length) return;
          const k = budgetSig(o); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(o);
        });
        const inv = new T.Matrix4().copy(st.root.matrixWorld).invert();
        let before = 0, after = 0; const made = [];
        groups.forEach(list => {
          if (list.length < 2) return;
          const G = budgetMergeGeos(T, list, inv);
          const M = new T.Mesh(G, list[0].material);
          M.name = 'ac178merge'; M.renderOrder = list[0].renderOrder; M.castShadow = list[0].castShadow; M.receiveShadow = list[0].receiveShadow;
          M.layers.mask = list[0].layers.mask; M.matrixAutoUpdate = false; M.userData.ac178merged = list;
          list.forEach(o => { o.visible = false; o.userData.ac178mergedAway = true; });
          st.root.add(M); M.updateMatrixWorld(true); made.push(M);
          before += list.length; after += 1;
        });
        st.__ac178merge = { before, after, groups: made.length };
        window.__ac178merge = st.__ac178merge;
      }, 700);
    }, 900);
  }

  function mergeGeos(T, geos) {
    const pos = [], nor = [], uv = [], idx = [];
    let base = 0;
    geos.forEach(g => {
      const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, ix = g.index;
      for (let i = 0; i < p.count; i++) {
        pos.push(p.getX(i), p.getY(i), p.getZ(i));
        if (n) nor.push(n.getX(i), n.getY(i), n.getZ(i));
        if (u) uv.push(u.getX(i), u.getY(i));
      }
      if (ix) { for (let i = 0; i < ix.count; i++) idx.push(ix.getX(i) + base); }
      else { for (let i = 0; i < p.count; i++) idx.push(base + i); }
      base += p.count;
    });
    const m = new T.BufferGeometry();
    m.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    if (nor.length) m.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
    if (uv.length) m.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    m.setIndex(idx);
    return m;
  }
  function planeAt(T, w, h, x, y, z, rx, ry, rz, u0, v0, u1, v1) {
    const g = new T.PlaneGeometry(w, h);
    const uv = g.attributes.uv;
    /* default uv is 0..1; remap to atlas cell */
    for (let i = 0; i < uv.count; i++) {
      const uu = uv.getX(i), vv = uv.getY(i);
      uv.setXY(i, u0 + uu * (u1 - u0), v0 + vv * (v1 - v0));
    }
    if (rx) g.rotateX(rx);
    if (ry) g.rotateY(ry);
    if (rz) g.rotateZ(rz);
    g.translate(x, y, z);
    return g;
  }

  function getSel() {
    try { if (window.__ac178sel) return window.__ac178sel; } catch (e) { }
    try { return localStorage.getItem(LS) || ''; } catch (e) { return ''; }
  }
  function setSel(id) {
    try { localStorage.setItem(LS, id || ''); } catch (e) { }
    try { window.__ac178sel = id || ''; } catch (e) { }
  }

  const OPTS = [
    { id: 'itsfox', short: 'Plato Roblox (Itsfox)', title: 'Plato de Roblox creado por Itsfox',
      note: 'Plato extra de Itsfox (el de su experiencia en Roblox). El plato clasico no se modifica. Opcion apagada por defecto.' },
    { id: 'ikeriano', short: 'Plato Ikeriano', title: 'Plato de Iker (Ikeriano): cabecera, fotos de referencia y sala de sonidos',
      note: 'Plato extra de Iker (Ikeriano): el plato de la cabecera y de sus fotos (aro, trampas, 30, cronometro, pantallas, gradas, sala SONIDOS AHORA CAIGO). El plato clasico no se modifica. Opcion apagada por defecto.' }
  ];
  function injectRow() {
    const row = document.getElementById('rowPlato');
    if (!row) return;
    const sel = getSel();
    if (!row.dataset.ac178) {
      row.dataset.ac178 = '1';
      OPTS.forEach(info => {
        const b = document.createElement('button');
        b.className = 'tbtn' + (sel === info.id ? ' sel' : '');
        b.textContent = info.short;
        b.title = info.title;
        b.dataset.v = 'ac178-' + info.id;
        b.onclick = ev => {
          ev.stopPropagation();
          try { I().K.play('Tecla'); } catch (e) { }
          try { if (window.AC177Platos && AC177Platos.setSaved) AC177Platos.setSaved(''); } catch (e) { }
          const on = getSel() !== info.id;
          setSel(on ? info.id : '');
          row.querySelectorAll('button.tbtn').forEach(x => x.classList.toggle('sel', x === b && on));
          apply();
          try {
            const X = I();
            if (X && X.Oe) {
              if (X.Oe.resetPositions) X.Oe.resetPositions();
              if (X.Oe.startOrbit) X.Oe.startOrbit(new X.V(0, 0, 0), 10.8, 4.8, .5, .06, 1.2);
            }
          } catch (e) { }
          const note = row.parentElement && row.parentElement.querySelector('.onote');
          if (note) note.textContent = on ? info.note : '';
        };
        row.appendChild(b);
      });
    }
    row.querySelectorAll('button.tbtn').forEach(b => {
      const v = b.dataset.v || '';
      if (v.startsWith('ac178-')) {
        b.classList.toggle('sel', sel && v === 'ac178-' + sel);
        return;
      }
      if (sel) b.classList.remove('sel');
      if (b.dataset.ac178clr) return;
      b.dataset.ac178clr = '1';
      b.addEventListener('click', () => { setSel(''); }, true);
    });
    const note = row.parentElement && row.parentElement.querySelector('.onote');
    const info = OPTS.find(x => x.id === sel);
    if (note && info) note.textContent = info.note;
  }

  /* Iker's own plato, from his 15 reference photos. Not Itsfox's. */
  function buildIkeriano(st, T, a2) {
    const G = new T.Group(); G.name = NAME_IKER;
    G.add(new T.AmbientLight(0xffffff, 1.12));
    const dir = new T.DirectionalLight(0xfff4e8, 0.45); dir.position.set(6, 14, 6); G.add(dir);

    const M = {
      white: basic(T, { color: 0xf0f2f6 }),
      whiteDais: basic(T, { color: 0xf4f6fa }),
      black: basic(T, { color: 0x0a0a0e }),
      dark: basic(T, { color: 0x14151a }),
      grey: basic(T, { color: 0x6a6e76 }),
      bluePad: basic(T, { color: 0x0a1638 }),
      redLed: basic(T, { color: 0xff2448 }),
      yellow: basic(T, { color: 0xf0c800 }),
      ice: basic(T, { color: 0x6eb4f0 }),
      ice2: basic(T, { color: 0xc5e4fa }),
      truss: basic(T, { color: 0xc5d4ea }),
      blueBlk: basic(T, { color: 0x1a3ad8 }),
      rail: basic(T, { color: 0xc8d0dc }),
      navyStep: basic(T, { color: 0x1a2a58 }),
      green: basic(T, { color: 0x22dd33 }),
      head: basic(T, { color: 0x1a1c20 })
    };

    /* ---- shared textures ---- */
    const padTx = tex(T, 256, 256, (g, w, h) => {
      g.fillStyle = '#0a1638'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill();
      g.strokeStyle = '#f0c800'; g.lineWidth = 14; g.beginPath(); g.arc(128, 128, 86, 0, 7); g.stroke();
      g.fillStyle = '#f0c800';
      const foot = (x) => { g.beginPath(); g.ellipse(x, 150, 16, 36, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, 104, 12, 16, 0, 0, 7); g.fill(); };
      foot(108); foot(148);
    });
    const chevTx = tex(T, 256, 256, (g, w, h) => {
      g.fillStyle = '#0a0a0e'; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#9aa4b0'; g.lineWidth = 18; g.lineJoin = 'miter';
      const V = (y) => { g.beginPath(); g.moveTo(40, y); g.lineTo(128, y + 70); g.lineTo(216, y); g.stroke(); };
      V(40); V(110);
    });
    const cap30 = tex(T, 512, 160, (g, w, h) => {
      g.fillStyle = '#e8b000';
      g.beginPath(); g.roundRect(16, 12, w - 32, h - 24, h / 2); g.fill();
      g.strokeStyle = '#8a5a00'; g.lineWidth = 8; g.stroke();
      g.fillStyle = '#5a2a00'; g.font = '900 110px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('30', w / 2, h / 2 + 4);
    });
    const clockTx = tex(T, 512, 160, (g, w, h) => {
      g.fillStyle = '#0a1020'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#d8e8ff'; g.font = '900 72px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('00   :   00', w / 2, h / 2);
    });
    /* atlas 4x2: edition screens */
    const scrTx = tex(T, 1024, 512, (g, w, h) => {
      const cell = (cx, cy, cw, ch, fn) => { g.save(); g.beginPath(); g.rect(cx, cy, cw, ch); g.clip(); g.translate(cx, cy); fn(cw, ch); g.restore(); };
      /* 0 Campeon Edition */
      cell(0, 0, 512, 256, (cw, ch) => {
        g.fillStyle = '#07103a'; g.fillRect(0, 0, cw, ch);
        g.fillStyle = '#f4c400'; g.fillRect(0, 0, 16, ch); g.fillRect(cw - 16, 0, 16, ch);
        g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 72px Arial';
        g.fillText('AHORA', cw / 2, 90); g.fillText('CAIGO!', cw / 2, 155);
        g.font = '900 36px Arial'; g.fillStyle = '#f4c400'; g.fillText('CAMPEON EDITION', cw / 2, 215);
      });
      /* 1 Campionissimi */
      cell(512, 0, 512, 256, (cw, ch) => {
        g.fillStyle = '#1630a0'; g.fillRect(0, 0, cw, ch);
        g.fillStyle = '#f4c400'; g.fillRect(0, 0, cw, 28);
        g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 58px Arial';
        g.fillText('AHORA', cw / 2, 110); g.fillText('CAIGO!', cw / 2, 165);
        g.font = '900 32px Arial'; g.fillStyle = '#f4c400'; g.fillText('Campionissimi', cw / 2, 220);
      });
      /* 2 JUGAR / OS1320 */
      cell(0, 256, 512, 256, (cw, ch) => {
        const gr = g.createLinearGradient(0, 0, cw, ch); gr.addColorStop(0, '#061060'); gr.addColorStop(1, '#1a40c0');
        g.fillStyle = gr; g.fillRect(0, 0, cw, ch);
        g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 64px Arial';
        g.fillText('AHORA', cw / 2, 100); g.fillText('CAIGO!', cw / 2, 160);
        g.font = '900 28px Arial'; g.fillStyle = '#8cf'; g.fillText('JUGAR', cw / 2, 215);
      });
      /* 3 2000 El Musical + 10 anos */
      cell(512, 256, 512, 256, (cw, ch) => {
        g.fillStyle = '#12040a'; g.fillRect(0, 0, cw, ch);
        g.fillStyle = '#ffb000'; g.textAlign = 'center'; g.font = '900 48px Arial';
        g.fillText('AHORA CAIGO!', cw / 2, 90);
        g.font = '900 28px Arial'; g.fillText('2.000 El Musical', cw / 2, 150);
        g.fillStyle = '#fff'; g.font = '700 22px Arial'; g.fillText('10 ANOS', cw / 2, 210);
      });
    });
    const signTx = tex(T, 512, 384, (g, w, h) => {
      /* 4x3 cells of 128, numbers 1-10 in cells 0-9 */
      for (let n = 0; n < 10; n++) {
        const cx = (n % 4) * 128, cy = Math.floor(n / 4) * 128;
        g.save(); g.translate(cx, cy);
        g.fillStyle = '#7ec4ff'; g.beginPath(); g.arc(64, 72, 52, 0, 7); g.fill();
        g.fillStyle = '#4aa0ee'; g.fillRect(48, 4, 32, 22);
        g.fillStyle = '#fff'; g.font = '900 18px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(String(n + 1), 64, 16);
        g.fillStyle = '#102030';
        const foot = (x) => { g.beginPath(); g.ellipse(x, 88, 10, 22, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, 60, 8, 10, 0, 0, 7); g.fill(); };
        foot(52); foot(76);
        g.restore();
      }
    });
    const sndTitle = tex(T, 512, 160, (g, w, h) => {
      g.fillStyle = '#101218'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#e8e8ee'; g.textAlign = 'center';
      g.font = '700 36px Arial'; g.fillText('SONIDOS', w / 2, 60);
      g.font = '700 32px Arial'; g.fillText('"AHORA CAIGO"', w / 2, 120);
    });
    const btnTx = tex(T, 64, 64, (g, w, h) => {
      g.fillStyle = '#f2f2f2'; g.beginPath(); g.arc(32, 32, 28, 0, 7); g.fill();
      g.fillStyle = '#e12323'; g.beginPath(); g.arc(32, 32, 22, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(26, 20); g.lineTo(46, 32); g.lineTo(26, 44); g.fill();
    });
    const panelTx = tex(T, 256, 384, (g, w, h) => {
      g.fillStyle = '#1a1a1e'; g.fillRect(0, 0, w, h);
      const cells = [['1', '#2a6bff'], ['10', '#1a1a1e'], ['11', '#1a1a1e'], ['12', '#1a1a1e'], ['13', '#1a1a1e'], ['2', '#1a1a1e']];
      cells.forEach((c, i) => {
        const x = (i % 3) * 85, y = Math.floor(i / 3) * 192;
        g.fillStyle = c[1]; g.fillRect(x + 4, y + 4, 77, 184);
        g.strokeStyle = '#444'; g.strokeRect(x + 4, y + 4, 77, 184);
        g.fillStyle = '#d0d4dc'; g.font = '900 36px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(c[0], x + 42, y + 96);
      });
    });
    const meterTx = tex(T, 64, 256, (g, w, h) => {
      g.fillStyle = '#14151a'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#e8c200'; g.beginPath(); g.arc(32, 22, 14, 0, 7); g.fill();
      g.fillStyle = '#111'; g.font = '700 9px Arial'; g.textAlign = 'center'; g.fillText('500', 32, 25);
      for (let i = 0; i < 9; i++) {
        const y = 48 + i * 22;
        g.fillStyle = '#2ad'; g.beginPath(); g.arc(32, y, 8, 0, 7); g.fill();
        g.fillStyle = '#c8d0dc'; g.font = '700 9px Arial'; g.fillText(String(i + 1), 32, y + 3);
      }
    });
    const colorTx = tex(T, 256, 160, (g, w, h) => {
      g.fillStyle = '#111'; g.fillRect(0, 0, w, h);
      const cols = ['#1a4bff', '#e12323', '#22dd33', '#f0c800', '#ff2fa8', '#fff', '#00e5ff', '#ff7a00'];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
        g.fillStyle = cols[c]; g.fillRect(4 + c * 31, 6 + r * 38, 28, 32);
      }
    });
    const deskTx = tex(T, 256, 256, (g, w, h) => {
      g.fillStyle = '#0c0c10'; g.fillRect(0, 0, w, h);
      for (let r = 0; r < 10; r++) for (let c = 0; c < 12; c++) {
        g.fillStyle = (r + c) % 5 === 0 ? '#3af' : '#2a2c32';
        g.fillRect(6 + c * 20, 6 + r * 24, 16, 18);
      }
      g.fillStyle = '#889'; g.font = '10px Arial'; g.fillText('Custom Positions', 12, 248);
    });
    const addSubTx = tex(T, 256, 256, (g, w, h) => {
      g.fillStyle = '#1530a0'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#fff'; g.font = '700 22px Arial'; g.textAlign = 'left';
      g.fillText('red=subtract', 16, 40); g.fillText('green=add', 16, 68);
      const row = (y, label, c1, c2) => {
        g.fillStyle = c1; g.beginPath(); g.arc(50, y, 22, 0, 7); g.fill();
        g.fillStyle = c2; g.beginPath(); g.arc(110, y, 22, 0, 7); g.fill();
        g.fillStyle = '#fff'; g.font = '900 28px Arial'; g.textAlign = 'left'; g.fillText(label, 150, y + 10);
      };
      row(120, '1', '#e12323', '#22dd33');
      row(175, '100', '#e12323', '#22dd33');
      row(230, '1000', '#e12323', '#22dd33');
    });
    const flagTx = tex(T, 96, 64, (g, w, h) => {
      g.fillStyle = '#006600'; g.fillRect(0, 0, 40, h);
      g.fillStyle = '#cc2020'; g.fillRect(40, 0, 56, h);
    });
    const groundTx = tex(T, 64, 64, (g, w, h) => {
      g.fillStyle = '#8a8e94'; g.fillRect(0, 0, 32, 32); g.fillRect(32, 32, 32, 32);
      g.fillStyle = '#9aa0a6'; g.fillRect(32, 0, 32, 32); g.fillRect(0, 32, 32, 32);
    });
    groundTx.wrapS = groundTx.wrapT = T.RepeatWrapping; groundTx.repeat.set(40, 40);

    /* ============================================================
       1. Exterior: grey ground, sky shell, black building, two wings
       ============================================================ */
    const ground = new T.Mesh(new T.PlaneGeometry(120, 120), basic(T, { map: groundTx, color: 0xffffff }));
    ground.rotation.x = -Math.PI / 2; ground.position.y = -0.02; G.add(ground);
    const sky = new T.Mesh(new T.SphereGeometry(90, 16, 10), basic(T, { color: 0x9ec8e8, side: T.BackSide }));
    sky.position.y = 10; G.add(sky);

    const WALL_R = 16.5;
    /* Continuous drum, opening at -Z for the gallery / stairs. Stepped solid roof (photo 01). */
    const gap = 1.6, wall = new T.Mesh(new T.CylinderGeometry(WALL_R, WALL_R, 7.0, 32, 1, true, Math.PI + gap / 2, Math.PI * 2 - gap), M.black);
    wall.position.y = 3.5; G.add(wall);
    /* lower wide roof ring */
    const roof = new T.Mesh(new T.RingGeometry(11.0, 16.8, 32), M.black);
    roof.rotation.x = -Math.PI / 2; roof.position.y = 7.05; G.add(roof);
    /* upper narrower drum + solid cap (the stepped roof of photo 01) */
    const upper = new T.Mesh(new T.CylinderGeometry(11.0, 11.0, 2.0, 24, 1, true), M.black);
    upper.position.y = 8.1; G.add(upper);
    const cap = new T.Mesh(new T.CircleGeometry(11.05, 24), M.black);
    cap.rotation.x = -Math.PI / 2; cap.position.y = 9.15; G.add(cap);
    /* interior floor under the drum so the exterior checker does not show through */
    const innerGnd = new T.Mesh(new T.CircleGeometry(WALL_R - 0.2, 24), M.dark);
    innerGnd.rotation.x = -Math.PI / 2; innerGnd.position.y = 0.0; G.add(innerGnd);
    /* small upper windows on the top drum */
    const win = [];
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      win.push([Math.sin(a) * 10.6, 8.8, Math.cos(a) * 10.6, 0.5, 0.4, 0.08, a]);
    }
    addBoxes(G, T, M.ice2, win);

    /* Long facade wings attached to the +Z side of the drum, screens facing the camera (photo 01).
       Necks join the drum; an L-wing on the right carries the second angled screen. Stairs stay at -Z. */
    addBoxes(G, T, M.black, [
      [-14.0, 2.6, 17.2, 8.0, 5.2, 6.0, 0],
      [-28.5, 2.6, 24.0, 24.0, 5.2, 10.0, 0],
      [14.0, 2.6, 17.2, 8.0, 5.2, 6.0, 0],
      [28.5, 2.6, 24.0, 24.0, 5.2, 10.0, 0],
      [36.5, 2.6, 12.0, 8.0, 5.2, 20.0, 0]
    ]);
    const scrMat = basic(T, { map: scrTx });
    /* Campionissimi cell is (0.5..1, 0.5..1) in atlas? cells: (0,0)-(512,256) = uv (0,0.5)-(0.5,1) in standard uv (v flipped)?
       Canvas y=0 is top; Three uv v=0 is bottom. Cell 0 (0,0,512,256) in canvas -> uv u 0-0.5, v 0.5-1.
       Cell 1 (512,0,512,256) -> u 0.5-1, v 0.5-1
       Cell 2 (0,256,512,256) -> u 0-0.5, v 0-0.5
       Cell 3 (512,256,512,256) -> u 0.5-1, v 0-0.5
    */
    /* Large Campionissimi screens on the +Z facades (ry=0) and on the inner face of the right L-wing. */
    G.add(new T.Mesh(planeAt(T, 22.8, 4.9, -28.5, 2.7, 29.05, 0, 0, 0, 0.5, 0.5, 1.0, 1.0), scrMat));
    G.add(new T.Mesh(planeAt(T, 22.8, 4.9, 28.5, 2.7, 29.05, 0, 0, 0, 0.5, 0.5, 1.0, 1.0), scrMat));
    G.add(new T.Mesh(planeAt(T, 18.5, 4.9, 32.45, 2.7, 12.0, 0, Math.PI / 2, 0, 0.5, 0.5, 1.0, 1.0), scrMat));

    /* ============================================================
       2. Stage: white dais, black ring, white floor, central trap
       ============================================================ */
    const dais = new T.Mesh(new T.CircleGeometry(DAIS_R, 40), M.whiteDais);
    dais.rotation.x = -Math.PI / 2; dais.position.y = Y + 0.04; G.add(dais);
    const ring = new T.Mesh(new T.RingGeometry(DAIS_R, DAIS_R + 0.95, 40), M.black);
    ring.rotation.x = -Math.PI / 2; ring.position.y = Y + 0.03; G.add(ring);
    const floor = new T.Mesh(new T.RingGeometry(DAIS_R + 0.95, 11.4, 48), M.white);
    floor.rotation.x = -Math.PI / 2; floor.position.y = Y + 0.02; G.add(floor);

    const padMat = basic(T, { map: padTx });
    const pads = padPositions(st);
    let ringPads = pads.filter(p => p.r > 1.5);
    const hasCenter = pads.some(p => p.r <= 1.5);
    if (ringPads.length < 8) {
      ringPads = [];
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI * 2 / 10;
        ringPads.push({ i, x: Math.sin(a) * PAD_R, z: Math.cos(a) * PAD_R, r: PAD_R });
      }
    }
    /* platforms + dark-blue faces + red LED arcs, ABOVE classic door tops */
    const platPos = [], facePos = [], arcPos = [], padBind = [];
    const holes = st.holes || [];
    const yPlat = Y + 0.14, yFace = Y + 0.38, yArc = Y + 0.43;
    function holeAt(x, z) {
      let best = null, bd = 1e9;
      holes.forEach(h => {
        const p = h.pos; if (!p) return;
        const d = (p.x - x) * (p.x - x) + (p.z - z) * (p.z - z);
        if (d < bd) { bd = d; best = h; }
      });
      return bd < 4 ? best : null;
    }
    platPos.push([0, yPlat, 0, 0, 0, 0, 2.35, 0.18, 2.35]);
    facePos.push([0, yFace, 0, 0, 0, 0, 1, 1, 1]);
    arcPos.push([0, yArc, 0, Math.PI / 2, 0, Math.PI, 1.15, 1.15, 1]);
    padBind.push({ i: 0, hole: holeAt(0, 0), sx: 2.35, sy: 0.18, sz: 2.35 });
    ringPads.forEach(p => {
      const ang = Math.atan2(p.x, p.z);
      platPos.push([p.x, yPlat, p.z, 0, 0, 0, 2.5, 0.18, 2.5]);
      facePos.push([p.x, yFace, p.z, 0, 0, 0, 1, 1, 1]);
      arcPos.push([p.x, yArc, p.z, Math.PI / 2, 0, ang + Math.PI, 1.2, 1.2, 1]);
      padBind.push({ i: padBind.length, hole: holeAt(p.x, p.z), sx: 2.5, sy: 0.18, sz: 2.5 });
    });
    const platMesh = addInstanced(G, T, new T.CylinderGeometry(1, 1, 1, 14), M.grey, platPos);
    const faceMesh = addInstanced(G, T, new T.CylinderGeometry(1.08, 1.08, 0.1, 24), padMat, facePos);
    const arcMesh = addInstanced(G, T, new T.TorusGeometry(0.95, 0.09, 6, 20, Math.PI * 1.05), M.redLed, arcPos);
    const orig = { plat: [], face: [], arc: [] };
    const mx = new T.Matrix4();
    padBind.forEach((d, i) => {
      platMesh.getMatrixAt(i, mx); orig.plat[i] = mx.clone();
      faceMesh.getMatrixAt(i, mx); orig.face[i] = mx.clone();
      arcMesh.getMatrixAt(i, mx); orig.arc[i] = mx.clone();
    });
    G.userData.ac178padMeshes = { plat: platMesh, face: faceMesh, arc: arcMesh, data: padBind, orig };

    /* numbered footprint signs on poles (photos 03, 06, 14) — larger, double-sided, 1 draw */
    const signGeos = [];
    const polePos = [];
    let pad3cam = null;
    ringPads.forEach((p, i) => {
      const ang = Math.atan2(p.x, p.z);
      const inward = 1.45;
      const sx = p.x - Math.sin(ang) * inward;
      const sz = p.z - Math.cos(ang) * inward;
      const n = (typeof p.i === 'number' && p.i > 0 ? ((p.i - 1) % 10) : i);
      const col = n % 4, row = Math.floor(n / 4);
      const u0 = col / 4, u1 = (col + 1) / 4;
      const v0 = 1 - (row + 1) / 3, v1 = 1 - row / 3;
      /* front and back so the number is readable from the dais and from the aisle */
      signGeos.push(planeAt(T, 1.15, 1.15, sx, Y + 1.22, sz, 0, ang + Math.PI, 0, u0, v0, u1, v1));
      signGeos.push(planeAt(T, 1.15, 1.15, sx, Y + 1.22, sz, 0, ang, 0, u0, v0, u1, v1));
      /* pole ends under the disc so it does not cover the footprints */
      polePos.push([sx, Y + 0.42, sz, 0, 0, 0, 0.11, 0.72, 0.11]);
      polePos.push([sx, Y + 0.07, sz, 0, 0, 0, 0.4, 0.08, 0.4]);
      if (n === 2 && !pad3cam) {
        /* photo 03: tight close-up on pole #3, slightly beside it so the disc is clear, pad behind */
        const camA = ang - 0.16;
        const camR = Math.hypot(sx, sz) - 1.95;
        pad3cam = {
          pos: [Math.sin(camA) * camR, Y + 0.78, Math.cos(camA) * camR],
          look: [sx + Math.sin(ang) * 0.25, Y + 1.18, sz + Math.cos(ang) * 0.25],
          fov: 58
        };
      }
    });
    if (signGeos.length) G.add(new T.Mesh(mergeGeos(T, signGeos), basic(T, { map: signTx, transparent: true })));
    addInstanced(G, T, new T.CylinderGeometry(1, 1, 1, 10), basic(T, { color: 0x7ec4ff }), polePos);

    /* moving-head and PAR lights on the floor (photos 03, 14, 15) */
    const headPos = [], parPos = [];
    ringPads.forEach((p, i) => {
      const ang = Math.atan2(p.x, p.z);
      const a1 = ang + 0.22, a2 = ang - 0.22;
      const r1 = Math.hypot(p.x, p.z) - 0.2;
      headPos.push([Math.sin(a1) * r1 * 0.92, Y + 0.22, Math.cos(a1) * r1 * 0.92, 0, ang, 0.4, 0.28, 0.22, 0.4]);
      parPos.push([Math.sin(a2) * (r1 + 0.15), Y + 0.22, Math.cos(a2) * (r1 + 0.15), 0.5, ang, 0, 1, 1, 1]);
    });
    addInstanced(G, T, new T.BoxGeometry(1, 1, 1), M.head, headPos);
    addInstanced(G, T, new T.CylinderGeometry(0.22, 0.26, 0.28, 10), M.head, parPos);

    /* ============================================================
       3. Black triangular dividers with double chevrons + bleachers
       ============================================================ */
    const triPos = [], chevGeos = [];
    const seatIce = [], seatW = [];
    const nSec = ringPads.length || 10;
    ringPads.forEach((p, i) => {
      const ang = Math.atan2(p.x, p.z);
      /* skip a divider at the exact 30 (-Z) and the big screen (+Z) */
      const az = ((ang % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const nearClock = Math.abs(ang - 0) < 0.28 || Math.abs(ang) < 0.28; /* z-forward is 0 atan2(0,+) */
      const nearScreen = Math.abs(Math.abs(ang) - Math.PI) < 0.28;
      /* atan2(x,z): -Z is ang=PI, +Z is 0. Clock is -Z so ang=PI. Screen is +Z so ang=0. */
      if (Math.abs(Math.abs(ang) - Math.PI) < 0.32) return; /* skip clock end */
      if (Math.abs(ang) < 0.32) return; /* skip screen end */
      const rT = 10.4;
      const tx = Math.sin(ang) * rT, tz = Math.cos(ang) * rT;
      triPos.push([tx, Y + 1.7, tz, 2.2, 2.6, 0.16, ang]);
      chevGeos.push(planeAt(T, 1.7, 2.0, Math.sin(ang) * (rT - 0.12), Y + 1.7, Math.cos(ang) * (rT - 0.12), 0, ang + Math.PI, 0, 0, 0, 1, 1));
      /* light-blue stepped bleachers between this divider and the next, plus upper blocks */
      const ang2 = Math.atan2(ringPads[(i + 1) % nSec].x, ringPads[(i + 1) % nSec].z);
      let span = ang2 - ang;
      if (span < 0) span += Math.PI * 2;
      const mid = ang + span * 0.5;
      const midN = ((mid % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const nearStairs = Math.abs(midN - Math.PI) < 0.72;
      const midNearScreen = midN < 0.55 || midN > Math.PI * 2 - 0.55;
      if (!nearStairs && !midNearScreen) {
        /* Thinner, almost-continuous ice-blue banks (photos 03-05). */
        const steps = 18;
        for (let s = 0; s < steps; s++) {
          const rr = 9.45 + s * 0.20;
          const y = Y + 0.08 + s * 0.125;
          const chord = Math.max(1.5, 2 * rr * Math.sin(Math.max(0.1, (span - 0.06) / 2)));
          const spec = [Math.sin(mid) * rr, y, Math.cos(mid) * rr, chord, 0.11, 0.20, mid];
          /* mostly ice; a thin lighter riser every other step */
          if ((s % 3) === 1) seatW.push(spec); else seatIce.push(spec);
        }
        /* tight high checker fascia */
        const colsU = 14;
        for (let row = 0; row < 6; row++) {
          for (let c = 1; c < colsU; c++) {
            const a = ang + span * (c / colsU);
            const rr = 13.05 + row * 0.22;
            const y = Y + 2.35 + row * 0.20;
            const spec = [Math.sin(a) * rr, y, Math.cos(a) * rr, 0.40, 0.18, 0.22, a];
            if (((row + c) & 1) === 0) seatIce.push(spec); else seatW.push(spec);
          }
        }
      }
    });
    addBoxes(G, T, M.black, triPos);
    if (chevGeos.length) G.add(new T.Mesh(mergeGeos(T, chevGeos), basic(T, { map: chevTx })));
    addBoxes(G, T, M.ice, seatIce);
    addBoxes(G, T, M.ice2, seatW);

    /* side screens between some sections (photos 03, 05, 06) */
    const sideGeos = [];
    ringPads.forEach((p, i) => {
      if (i % 3 !== 0) return;
      const ang = Math.atan2(p.x, p.z);
      if (Math.abs(Math.abs(ang) - Math.PI) < 0.4 || Math.abs(ang) < 0.4) return;
      const rS = 10.0;
      /* use JUGAR cell (u 0-0.5, v 0-0.5) */
      sideGeos.push(planeAt(T, 2.6, 1.7, Math.sin(ang + 0.18) * rS, Y + 2.0, Math.cos(ang + 0.18) * rS, 0, ang + Math.PI, 0, 0, 0, 0.5, 0.5));
    });
    /* upper TV row above a far bleacher (photo 06) — four screens */
    for (let k = -1; k <= 2; k++) {
      const a = 1.15 + k * 0.28; /* a side sector */
      sideGeos.push(planeAt(T, 2.0, 1.2, Math.sin(a) * 13.6, Y + 4.4, Math.cos(a) * 13.6, 0, a + Math.PI, 0, (k % 2) * 0.5, 0.5, (k % 2) * 0.5 + 0.5, 1.0));
    }
    if (sideGeos.length) G.add(new T.Mesh(mergeGeos(T, sideGeos), scrMat));

    /* ============================================================
       4. Big Campeon Edition LED screen on blue truss at +Z
       ============================================================ */
    const pZ = 11.6;
    G.add(new T.Mesh(planeAt(T, 7.2, 3.6, 0, 5.2, pZ, 0, Math.PI, 0, 0, 0.5, 0.5, 1.0), scrMat));
    G.userData.ac178led = { pos: [0, 5.2, pZ - 0.06], w: 5.36, h: 3.6, ry: Math.PI }; /* prueba-selection LED over the main screen */
    addBoxes(G, T, M.truss, [
      [0, 7.15, pZ, 7.6, 0.16, 0.16],
      [0, 3.25, pZ, 7.6, 0.16, 0.16],
      [-3.7, 5.2, pZ, 0.16, 4.0, 0.16],
      [3.7, 5.2, pZ, 0.16, 4.0, 0.16]
    ]);
    /* side truss towers (photo 02) */
    const tower = [];
    for (let lv = 0; lv < 8; lv++) {
      const y = 1.0 + lv * 0.7;
      tower.push([-5.2, y, pZ + 0.4, 0.12, 0.7, 0.12], [5.2, y, pZ + 0.4, 0.12, 0.7, 0.12]);
      tower.push([-5.2, y, pZ + 0.4, 0.7, 0.08, 0.08, 0.6], [5.2, y, pZ + 0.4, 0.7, 0.08, 0.08, -0.6]);
    }
    addBoxes(G, T, M.truss, tower);
    /* green and red fixture dots on the screen frame */
    addInstanced(G, T, new T.BoxGeometry(0.18, 0.18, 0.18), basic(T, { color: 0x22dd33 }), [
      [-3.2, 6.9, pZ - 0.1, 0, 0, 0, 1, 1, 1], [-1.1, 6.9, pZ - 0.1, 0, 0, 0, 1, 1, 1],
      [1.1, 6.9, pZ - 0.1, 0, 0, 0, 1, 1, 1], [3.2, 6.9, pZ - 0.1, 0, 0, 0, 1, 1, 1]
    ]);
    addInstanced(G, T, new T.BoxGeometry(0.18, 0.18, 0.18), M.redLed, [
      [3.2, 6.5, pZ - 0.1, 0, 0, 0, 1, 1, 1], [-3.2, 6.5, pZ - 0.1, 0, 0, 0, 1, 1, 1]
    ]);

    /* ============================================================
       5. Yellow 30, 00:00 clock, orb column, red mat, blue tower
       ============================================================ */
    addBoxes(G, T, M.dark, [[0, 3.15, -10.05, 3.2, 2.2, 0.18]]);
    const clk = new T.Mesh(new T.PlaneGeometry(2.5, 0.75), basic(T, { map: clockTx }));
    clk.position.set(0, 3.55, -9.92); G.add(clk);
    const s30 = new T.Mesh(new T.PlaneGeometry(2.0, 0.62), basic(T, { map: cap30 }));
    s30.position.set(0.35, 2.55, -9.88); G.add(s30);
    /* side screens beside the clock */
    G.add(new T.Mesh(planeAt(T, 1.6, 0.9, -2.4, 3.55, -9.95, 0, 0, 0, 0, 0, 0.5, 0.5), scrMat));
    G.add(new T.Mesh(planeAt(T, 1.6, 0.9, 2.4, 3.55, -9.95, 0, 0, 0, 0.5, 0.5, 1, 1), scrMat));
    /* vertical light-orb column, left of the 30 (photo 15) */
    const orbs = [];
    for (let i = 0; i < 7; i++) orbs.push([-1.25, 1.55 + i * 0.28, -9.55, Math.PI / 2, 0, 0, 1, 1, 1]);
    addInstanced(G, T, new T.SphereGeometry(0.16, 8, 6), M.ice2, orbs);
    /* red mat and blue block tower near the host end (photos 04, 15) */
    addBoxes(G, T, M.redLed, [[0.0, Y + 0.06, -7.15, 1.15, 0.08, 1.15]]);
    const blocks = [];
    for (let i = 0; i < 6; i++) blocks.push([1.55 + (i % 2) * 0.05, Y + 0.22 + i * 0.32, -6.55, 0.55, 0.32, 0.55]);
    addBoxes(G, T, M.blueBlk, blocks);
    /* small white disc on the dais (photo 15) */
    addInstanced(G, T, new T.CylinderGeometry(0.16, 0.16, 0.05, 10), M.white, [[1.5, Y + 0.08, -1.2, 0, 0, 0, 1, 1, 1]]);

    /* ============================================================
       6. Overhead open lattice truss with hanging cans (photos 02, 13)
          High enough that a stage 3/4 view does not fill the frame with the grid.
       ============================================================ */
    const trussPos = [];
    const tY = 8.55;
    const sp = 2.4;
    for (let i = -3; i <= 3; i++) {
      trussPos.push([i * sp, tY, 0, 0.07, 0.07, 15.0]);
      trussPos.push([i * sp, tY - 0.32, 0, 0.07, 0.07, 15.0]);
      trussPos.push([0, tY, i * sp, 15.0, 0.07, 0.07]);
      trussPos.push([0, tY - 0.32, i * sp, 15.0, 0.07, 0.07]);
      for (let j = -3; j <= 3; j++)
        trussPos.push([i * sp, tY - 0.16, j * sp, 0.06, 0.32, 0.06]);
    }
    /* diagonals (open lattice) */
    for (let i = -3; i < 3; i++) for (let j = -3; j < 3; j++) {
      if ((i + j) & 1) continue;
      const cx = (i + 0.5) * sp, cz = (j + 0.5) * sp;
      trussPos.push([cx, tY, cz, sp * 1.2, 0.05, 0.05, Math.PI / 4]);
      trussPos.push([cx, tY - 0.32, cz, sp * 1.2, 0.05, 0.05, -Math.PI / 4]);
    }
    /* ring around the well */
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI * 2 / 16, a2 = (i + 1) * Math.PI * 2 / 16;
      const x = (Math.sin(a) + Math.sin(a2)) * 0.5 * 8.6;
      const z = (Math.cos(a) + Math.cos(a2)) * 0.5 * 8.6;
      const len = 8.6 * 2 * Math.sin(Math.PI / 16) * 1.05;
      trussPos.push([x, tY, z, len, 0.08, 0.08, (a + a2) / 2 + Math.PI / 2]);
      trussPos.push([x, tY - 0.32, z, len, 0.08, 0.08, (a + a2) / 2 + Math.PI / 2]);
    }
    addBoxes(G, T, M.truss, trussPos);
    const cans = [];
    for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
      if ((i + j) % 2) continue;
      cans.push([i * sp * 0.85, tY - 0.78, j * sp * 0.85, 0, 0, 0, 1, 1, 1]);
    }
    addInstanced(G, T, new T.CylinderGeometry(0.15, 0.2, 0.55, 8), M.head, cans);

    /* ============================================================
       7. Blue staircase with railings up to the control gallery (photo 07)
          Stairs climb from z~-16 toward the clock wall at z~-10.5
       ============================================================ */
    const steps = [];
    const nSt = 11;
    for (let i = 0; i < nSt; i++) {
      const y = 0.16 + i * 0.28, z = -16.9 + i * 0.48;
      steps.push([0, y, z, 2.5, 0.28, 0.48]);
    }
    addBoxes(G, T, M.navyStep, steps);
    /* dark landing in front of the first step (photo 07) */
    addBoxes(G, T, M.black, [[0, 0.03, -18.4, 8.0, 0.06, 3.6]]);
    /* railings */
    const rails = [];
    for (let side of [-1.2, 1.2]) {
      for (let i = 0; i < nSt; i++) {
        const y = 0.75 + i * 0.28, z = -16.9 + i * 0.48;
        rails.push([side, y, z, 0.05, 0.95, 0.05]);
      }
      rails.push([side, 2.35, -14.3, 0.05, 0.05, 5.6, 0.52]);
    }
    addBoxes(G, T, M.rail, rails);
    /* tube fences at the gallery opening (photo 07) */
    const tubes = [];
    for (let k = 0; k < 5; k++) {
      tubes.push([-2.2, 3.4 + k * 0.22, -10.8, 2.2, 0.08, 0.08]);
      tubes.push([2.2, 3.4 + k * 0.22, -10.8, 2.2, 0.08, 0.08]);
    }
    addBoxes(G, T, M.rail, tubes);
    /* silver truss either side of the stairs */
    const sTr = [];
    for (let lv = 0; lv < 10; lv++) {
      const y = 0.6 + lv * 0.55;
      sTr.push([-3.2, y, -15.4, 0.1, 0.55, 0.1], [3.2, y, -15.4, 0.1, 0.55, 0.1]);
      sTr.push([-3.2, y, -15.4, 0.55, 0.08, 0.08, 0.7], [3.2, y, -15.4, 0.55, 0.08, 0.08, -0.7]);
    }
    addBoxes(G, T, M.truss, sTr);
    /* gallery floor / soffit over the stairs */
    addBoxes(G, T, M.black, [[0, 4.55, -13.0, 8.0, 0.18, 6.0]]);

    /* ============================================================
       8. Backstage corridor of edition screens (photos 08, 09, 10)
          From the foot of the stairs, a corridor runs +X
       ============================================================ */
    const CX = 8.0, CZ = -16.8, cW = 12.0, cD = 5.5, cH = 3.6;
    addBoxes(G, T, M.black, [
      [CX, cH / 2, CZ - cD / 2, cW, cH, 0.12],
      [CX - 2.6, cH, CZ, 6.8, 0.12, cD],
      [CX + cW / 2, cH / 2, CZ, 0.12, cH, cD]
    ]);
    /* skylight slot at the far end (photo 10) — open to the sky sphere */
    /* short blue stair down into the corridor (photo 08) */
    addBoxes(G, T, M.navyStep, [
      [3.2, 0.35, -15.2, 1.6, 0.2, 0.8],
      [3.2, 0.15, -16.0, 1.6, 0.2, 0.8]
    ]);
    addBoxes(G, T, M.navyStep, [
      [2.4, 0.7, -15.4, 0.06, 0.9, 1.6],
      [4.0, 0.7, -15.4, 0.06, 0.9, 1.6]
    ]);
    /* corridor screens on the +Z interior wall, facing into the corridor (look toward -Z? wall at CZ+cD/2 is the studio side).
       Photo 09: screens on the left as you walk the corridor. Place on the wall closer to the studio. */
    /* -Z back wall: looking +X, camera-right is +Z, so the left wall of photo 09 is this -Z face. */
    const wallZ = CZ - cD / 2 + 0.08;
    const corGeos = [
      planeAt(T, 4.8, 2.6, 7.2, 1.85, wallZ, 0, 0, 0, 0.5, 0.5, 1.0, 1.0), /* Campionissimi, faces +Z into the corridor */
      planeAt(T, 2.6, 2.15, 10.6, 1.75, wallZ, 0, 0, 0, 0, 0, 0.5, 0.5),
      planeAt(T, 2.4, 2.05, 13.0, 1.7, wallZ, 0, 0, 0, 0.5, 0, 1.0, 0.5),
      planeAt(T, 2.3, 1.9, 15.2, 1.65, wallZ, 0, 0, 0, 0, 0.5, 0.5, 1.0),
      planeAt(T, 2.1, 1.8, 17.2, 1.6, wallZ, 0, 0, 0, 0.5, 0.5, 1.0, 1.0)
    ];
    G.add(new T.Mesh(mergeGeos(T, corGeos), scrMat));
    /* skylight over the far screens (photo 10): a hole in our ceiling is already a gap if we cut — use a thin frame and let the sky sphere show. */
    /* open a slot in the ceiling visually with a light-blue plane set back, plus we already have the sky sphere */
    addBoxes(G, T, M.ice, [[11.5, cH + 0.02, CZ, 4.0, 0.04, 2.4]]); /* will be hidden if flush; skip — instead leave a gap by not covering that roof section. Already a full roof; punch by not adding a second. A cyan opening plane just below the sky: */
    /* (optional visual) skip to avoid sealing the sky */

    /* ============================================================
       9. SONIDOS AHORA CAIGO room (photos 11, 12) — Iker's own room
          Past the corridor, further +X
       ============================================================ */
    const SX = 20.5, SZ = -16.8, sW = 11.0, sD = 8.0, sH = 3.8;
    addBoxes(G, T, M.black, [
      [SX, sH / 2, SZ - sD / 2, sW, sH, 0.12],
      [SX, sH / 2, SZ + sD / 2, sW, sH, 0.12],
      [SX + sW / 2, sH / 2, SZ, 0.12, sH, sD],
      [SX, sH, SZ, sW, 0.12, sD]
    ]);
    /* doorway on -X toward the corridor */
    addBoxes(G, T, M.black, [
      [SX - sW / 2, sH / 2, SZ - 2.8, 0.12, sH, 2.4],
      [SX - sW / 2, sH / 2, SZ + 2.8, 0.12, sH, 2.4],
      [SX - sW / 2, sH - 0.5, SZ, 0.12, 1.0, 3.2]
    ]);
    const sndFloor = new T.Mesh(new T.PlaneGeometry(sW, sD), M.dark);
    sndFloor.rotation.x = -Math.PI / 2; sndFloor.position.set(SX, 0.03, SZ); G.add(sndFloor);
    /* title on +Z interior? Photos: title on the far short wall. Put it on the +X wall (far end). */
    const title = new T.Mesh(new T.PlaneGeometry(4.6, 1.4), basic(T, { map: sndTitle }));
    title.position.set(SX + sW / 2 - 0.08, 2.6, SZ); title.rotation.y = -Math.PI / 2; G.add(title);
    /* play-button grid under the title */
    const btnPos = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++)
      btnPos.push([SX + sW / 2 - 0.1, 1.7 - r * 0.55, SZ - 1.8 + c * 0.55, 0, -Math.PI / 2, 0, 1, 1, 1]);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++)
      btnPos.push([SX + sW / 2 - 0.1, 1.7 - r * 0.55, SZ + 1.7 + c * 0.55, 0, -Math.PI / 2, 0, 1, 1, 1]);
    addInstanced(G, T, new T.CircleGeometry(0.24, 10), basic(T, { map: btnTx }), btnPos);
    const flag = new T.Mesh(new T.PlaneGeometry(0.8, 0.5), basic(T, { map: flagTx }));
    flag.position.set(SX + sW / 2 - 0.08, 2.55, SZ + 2.4); flag.rotation.y = -Math.PI / 2; G.add(flag);

    /* 1/10/11/12/13/2 panel on the -Z wall */
    const pan = new T.Mesh(new T.PlaneGeometry(2.0, 2.8), basic(T, { map: panelTx }));
    pan.position.set(SX + 1.4, 1.8, SZ - sD / 2 + 0.08); G.add(pan);
    /* level-meter columns */
    const metMat = basic(T, { map: meterTx });
    addInstanced(G, T, new T.PlaneGeometry(0.45, 1.8), metMat, [
      [SX - 1.6, 1.6, SZ - sD / 2 + 0.08, 0, 0, 0, 1, 1, 1],
      [SX - 2.15, 1.6, SZ - sD / 2 + 0.08, 0, 0, 0, 1, 1, 1],
      [SX - 2.7, 1.6, SZ - sD / 2 + 0.08, 0, 0, 0, 1, 1, 1],
      [SX + 3.3, 1.6, SZ - sD / 2 + 0.08, 0, 0, 0, 1, 1, 1]
    ]);
    /* light-blue console with coloured buttons */
    addBoxes(G, T, M.ice, [[SX - 0.2, 0.45, SZ - sD / 2 + 0.9, 1.3, 0.9, 0.9]]);
    addInstanced(G, T, new T.BoxGeometry(0.16, 0.06, 0.16), M.green, [
      [SX - 0.45, 0.92, SZ - sD / 2 + 0.7, 0, 0, 0, 1, 1, 1],
      [SX - 0.2, 0.92, SZ - sD / 2 + 0.7, 0, 0, 0, 1, 1, 1]
    ]);
    addInstanced(G, T, new T.BoxGeometry(0.16, 0.06, 0.16), M.redLed, [
      [SX + 0.1, 0.92, SZ - sD / 2 + 0.7, 0, 0, 0, 1, 1, 1],
      [SX + 0.3, 0.92, SZ - sD / 2 + 1.05, 0, 0, 0, 1, 1, 1]
    ]);
    /* green floor pads */
    addBoxes(G, T, M.green, [
      [SX + 0.6, 0.05, SZ - 0.4, 1.3, 0.08, 1.1],
      [SX + 3.6, 0.05, SZ + 1.6, 1.6, 0.08, 1.1]
    ]);
    /* green/red stack at the entrance (photo 11 left) */
    addBoxes(G, T, M.green, [[SX - 4.6, 0.7, SZ - 2.6, 0.5, 0.7, 0.5]]);
    addBoxes(G, T, M.redLed, [[SX - 4.6, 0.25, SZ - 2.6, 0.5, 0.5, 0.5]]);

    /* curved blue desk with red buttons along +Z wall */
    const deskArc = [], redBtns = [];
    for (let i = 0; i < 8; i++) {
      const t = i / 7, a = -0.7 + t * 1.4;
      const x = SX + 0.4 + Math.sin(a) * 3.4;
      const z = SZ + sD / 2 - 1.15 - (1 - Math.cos(a)) * 0.8;
      deskArc.push([x, 0.55, z, 0.7, 1.1, 0.7, a]);
      redBtns.push([x, 1.15, z - 0.05, 0, 0, 0, 1, 1, 1]);
    }
    addBoxes(G, T, M.blueBlk, deskArc);
    addInstanced(G, T, new T.CylinderGeometry(0.14, 0.14, 0.08, 10), M.redLed, redBtns);
    /* 1/100/1000 add-subtract on the near end of the curve */
    const addsub = new T.Mesh(new T.PlaneGeometry(1.3, 1.3), basic(T, { map: addSubTx }));
    addsub.position.set(SX - 2.4, 1.15, SZ + sD / 2 - 1.0); addsub.rotation.y = 0.5; G.add(addsub);
    /* lighting desk (sloped) and colour grid on the floor */
    const ldesk = new T.Mesh(new T.PlaneGeometry(2.4, 1.6), basic(T, { map: deskTx }));
    ldesk.position.set(SX + 2.2, 1.05, SZ + sD / 2 - 1.6); ldesk.rotation.set(-0.55, 0, 0); G.add(ldesk);
    const cgrid = new T.Mesh(new T.PlaneGeometry(1.8, 1.1), basic(T, { map: colorTx }));
    cgrid.rotation.x = -Math.PI / 2; cgrid.position.set(SX + 1.0, 0.06, SZ + 1.0); G.add(cgrid);
    /* a big green starter button at the curve end (photo 11) */
    addInstanced(G, T, new T.CylinderGeometry(0.22, 0.22, 0.1, 12), M.green, [
      [SX + 3.6, 1.15, SZ + sD / 2 - 1.3, 0, 0, 0, 1, 1, 1]
    ]);

    /* cameras matched to Iker's 15 photos (refined after first capture if needed) */
    G.userData.ac178cam = {
      ext: { pos: [14, 11.5, 52], look: [1, 2.2, 18], fov: 55 },
      stage: { pos: [6.2, 5.6, 10.5], look: [0, 1.4, -3] },
      pad3: { pos: [2.2, 1.7, 4.8], look: [5.4, 1.3, 6.2] },
      hostToScreen: { pos: [0.2, 4.6, -6.8], look: [0, 2.4, 8] },
      gallery: { pos: [-9.8, 5.0, -0.6], look: [2.0, 1.6, 5.5] },
      fromCenter: { pos: [0.0, 1.6, -0.2], look: [0.4, 1.5, 8.6] },
      stairs: { pos: [0.0, 1.05, -17.2], look: [0.3, 2.62, -9.9], fov: 58 },
      landing: { pos: [3.0, 1.45, -14.4], look: [9.5, 1.5, -16.4] },
      corridor: { pos: [3.8, 1.65, -16.85], look: [14.2, 1.7, -16.85], fov: 50 },
      editions: { pos: [10.0, 1.65, -16.4], look: [14.5, 1.7, -18.8] },
      sonidosA: { pos: [16.2, 1.7, -16.8], look: [25.2, 1.6, -16.8] },
      sonidosB: { pos: [24.6, 1.7, -13.8], look: [20.0, 1.4, -19.2] },
      trussUp: { pos: [0.6, 2.6, 0.4], look: [0, 8.4, 0] },
      floorWalk: { pos: [0.3, 3.1, 3.4], look: [0, 2.2, 10.5] },
      dais30: { pos: [0.2, 3.3, 3.6], look: [0, 2.2, -9.0] }
    };
    if (pad3cam) G.userData.ac178cam.pad3 = pad3cam;
    G.userData.ac178areas = ['exterior', 'platoIkeriano', 'trampas', 'gradas', 'pantallaCampeon', 'cronometro30', 'truss', 'escaleraGaleria', 'pasilloPantallas', 'salaSonidos'];
    return G;
  }

  function apply() {
    const X = I(); if (!X || !X.Oe || !X.Oe.studio || !X.T) return;
    const st = X.Oe.studio, T = X.T, Oe = X.Oe;
    const id = getSel(); /* '' | 'itsfox' | 'ikeriano' — empty means classic default */
    if (!id) {
      restoreClassic(st, Oe); removeOur(Oe.scene, st.root); st.__ac178Id = ''; st.__ac178 = null;
      try {
        if (st.__ac178bgHex != null && Oe.scene && Oe.scene.background && Oe.scene.background.setHex) Oe.scene.background.setHex(st.__ac178bgHex);
        if (Oe.scene && st.__ac178fog !== undefined) Oe.scene.fog = st.__ac178fog;
      } catch (e) { }
      try { classicDoor(st, T, Oe); } catch (e) { try { console.warn('[ac178] door', e); } catch (_) { } }
      try { budgetClassic(); } catch (e) { try { console.warn('[ac178] budget', e); } catch (_) { } }
      return;
    }
    try { if (window.AC177Platos && AC177Platos.getSaved && AC177Platos.getSaved()) { restoreClassic(st, Oe); removeOur(Oe.scene, st.root); st.__ac178Id = ''; return; } } catch (e) { }
    const forceA2 = !!(window.__ac178forceA2);
    if (forceA2) {
      try { if (Oe.setQuality && Oe.quality !== 'baja') Oe.setQuality('baja'); } catch (e) { }
    }
    const a2 = forceA2 || Oe.quality === 'baja';
    if (st.__ac178Id === id && st.__ac178 && st.__ac178.parent && st.__ac178A2 === a2) {
      cloakClassic(st, Oe);
      try { hookPadOpen(st, T); lodFigures(Oe, a2); } catch (e) { }
      st.__ac178budget = { ours: countBudget(st.__ac178), all: countBudget(Oe.scene), quality: Oe.quality, a2, parts: (function(){const p={};(Oe.scene?Oe.scene.children:[]).forEach((ch,i)=>{p[(ch.name||ch.type||"anon")+"#"+i]=countBudget(ch)});return p})() };
      window.__ac178budget = st.__ac178budget;
      window.__ac178cam = st.__ac178.userData.ac178cam;
      return;
    }
    removeOur(Oe.scene, st.root);
    cloakClassic(st, Oe);
    const G = (id === 'ikeriano') ? buildIkeriano(st, T, a2) : build(st, T, a2);
    st.root.add(G);
    st.__ac178 = G; st.__ac178Id = id; st.__ac178A2 = a2;
    try { hookPadOpen(st, T); lodFigures(Oe, a2); } catch (e) { }
    try {
      if (Oe.scene) {
        if (st.__ac178fog === undefined) st.__ac178fog = Oe.scene.fog;
        Oe.scene.fog = null; /* studio fog (22-48) washes out the exterior sky and long facades */
        if (Oe.scene.background && Oe.scene.background.setHex) {
          if (st.__ac178bgHex == null && Oe.scene.background.getHex) st.__ac178bgHex = Oe.scene.background.getHex();
          Oe.scene.background.setHex(id === 'ikeriano' ? 0x8eb8d8 : 0x07080c);
        }
      }
    } catch (e) { }
    const parts = {};
    (Oe.scene ? Oe.scene.children : []).forEach(ch => {
      parts[(ch.name || ch.type || 'anon') + '#' + parts._n] = countBudget(ch); parts._n = (parts._n||0)+1;
    });
    st.__ac178budget = { ours: countBudget(G), all: countBudget(Oe.scene), quality: Oe.quality, a2, parts };
    window.__ac178budget = st.__ac178budget;
    window.__ac178cam = G.userData.ac178cam;
    try { console.info('[ac178] applied', id, st.__ac178budget); } catch (e) { }
  }

  /* ---- Puerta del presentador on the classic (first-version) plató ----
     Front gap (+Z): the presenter walks in through this door, along the cyan light fan,
     and goes up the front stairs onto the plató. 4 draws, ~150 triangles. */
  function classicDoor(st, T, Oe) {
    const NAME_D = 'ac178presenterDoor';
    let D = st.root.getObjectByName(NAME_D);
    if (window.__ac178noDoor) { if (D && D.parent) D.parent.remove(D); window.__ac178budget = { door: null, all: countBudget(Oe.scene) }; return; }
    let plato = 'clasico';
    try { plato = (JSON.parse(localStorage.getItem('ac3d_opts') || '{}').plato) || 'clasico'; } catch (e) { }
    if (plato !== 'clasico') { if (D && D.parent) D.parent.remove(D); return; }
    if (D && st.__ac178doorTheme === st.theme) { window.__ac178budget = { door: countBudget(D), all: countBudget(Oe.scene) }; return; }
    if (D && D.parent) D.parent.remove(D);
    const th = st.theme || {};
    const glow = new T.Color(th.glow != null ? th.glow : 0x39c9ff);
    const hex = (c) => '#' + c.getHexString();
    const wallA = th.wallA || '#0b2fa8', wallB = th.wallB || '#1b52e6', chevA = th.chevA || '#ffd23a', chevB = th.chevB || '#f39a12';
    D = new T.Group(); D.name = NAME_D;
    const Z = 19.5, W = 2.4, H = 3.1, FT = 0.32, DEP = 0.5;
    /* frame: posts + lintel + header, merged into one draw */
    const frameTx = tex(T, 256, 256, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, wallB); gr.addColorStop(1, wallA);
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,.18)'; for (let y = 8; y < h; y += 32) g.fillRect(0, y, w, 3);
    });
    const fg = [];
    const bx = (x, y, z, sx, sy, sz) => { const b = new T.BoxGeometry(sx, sy, sz); b.translate(x, y, z); fg.push(b); };
    bx(-W / 2 - FT / 2, H / 2, 0, FT, H, DEP); bx(W / 2 + FT / 2, H / 2, 0, FT, H, DEP);
    bx(0, H + 0.35, 0, W + FT * 2 + 0.4, 0.7, DEP + 0.1);
    bx(0, 0.06, -0.9, W + 0.6, 0.12, 1.4); /* threshold plinth toward the plató */
    D.add(new T.Mesh(mergeGeos(T, fg), new T.MeshLambertMaterial({ map: frameTx, emissive: new T.Color(wallA).multiplyScalar(0.35) })));
    /* leaves: orange/yellow chevrons like the plató walls, slightly ajar with light behind */
    const leafTx = tex(T, 256, 512, (g, w, h) => {
      g.fillStyle = chevB; g.fillRect(0, 0, w, h);
      g.strokeStyle = chevA; g.lineWidth = 26;
      for (let y = -40; y < h + 80; y += 70) { g.beginPath(); g.moveTo(10, y); g.lineTo(w / 2, y + 50); g.lineTo(w - 10, y); g.stroke(); }
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, 6, h); g.fillRect(w - 6, 0, 6, h);
    });
    const lg = [];
    [-1, 1].forEach(s => { const pl = new T.PlaneGeometry(W / 2 - 0.09, H - 0.05); pl.translate(s * (W / 4 + 0.045), H / 2, 0.02); lg.push(pl); });
    D.add(new T.Mesh(mergeGeos(T, lg), new T.MeshBasicMaterial({ map: leafTx, side: T.DoubleSide })));
    /* cyan glow: frame outline + header strip + light slit between the leaves, one additive draw */
    const gg = [];
    const gp = (w, h, x, y) => { const pl = new T.PlaneGeometry(w, h); pl.translate(x, y, -DEP / 2 - 0.03); pl.rotateY(Math.PI); gg.push(pl); };
    const gpF = (w, h, x, y) => { const pl = new T.PlaneGeometry(w, h); pl.translate(x, y, -0.03); gg.push(pl); };
    gp(0.06, H, -W / 2 - 0.02, H / 2); gp(0.06, H, W / 2 + 0.02, H / 2); gp(W + 0.1, 0.06, 0, H + 0.02);
    gp(W + FT * 2 + 0.3, 0.08, 0, H + 0.62); gp(W + FT * 2 + 0.3, 0.08, 0, H + 0.08);
    gpF(0.05, H - 0.1, 0, H / 2);
    D.add(new T.Mesh(mergeGeos(T, gg), new T.MeshBasicMaterial({ color: glow, transparent: true, opacity: 0.95, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })));
    /* entrance carpet: a glowing strip from the door to the foot of the front stairs */
    const carpet = new T.Mesh(new T.PlaneGeometry(1.5, Z - 6.4), new T.MeshBasicMaterial({ color: glow, transparent: true, opacity: 0.22, blending: T.AdditiveBlending, depthWrite: false }));
    carpet.rotation.x = -Math.PI / 2; carpet.position.set(0, 0.03, -(Z - 6.4) / 2 - 0.5 + 0.0); D.add(carpet);
    D.position.set(0, 0, Z); D.rotation.y = Math.PI; /* faces the plató (−Z) */
    carpet.position.z = (Z - 6.4) / 2 + 0.5; /* in local space the plató is +Z after the flip */
    st.root.add(D);
    st.__ac178doorTheme = st.theme;
    window.__ac178budget = { door: countBudget(D), all: countBudget(Oe.scene) };
    window.__ac178cam = { puerta: { pos: [0.6, 2.6, 8.2], look: [0, 1.7, Z] } };
  }

  function hookTheme() {
    const X = I(); if (!X || !X.Oe || X.Oe.__ac178hook) return;
    const orig = X.Oe.setTheme.bind(X.Oe);
    X.Oe.setTheme = function () {
      const r = orig.apply(this, arguments);
      setTimeout(apply, 0);
      return r;
    };
    if (!X.Oe.__ac178qhook && X.Oe.setQuality) {
      const origQ = X.Oe.setQuality.bind(X.Oe);
      X.Oe.setQuality = function () {
        const r = origQ.apply(this, arguments);
        setTimeout(apply, 0);
        return r;
      };
      X.Oe.__ac178qhook = true;
    }
    X.Oe.__ac178hook = true;
  }

  /* ---- Promos: «Vídeos del juego 3D (versiones anteriores)» ----
     Recorded from Iker's own Ahora Caigo 3D (v1.75.1 game, promos v2 of 19-11-2026), 480p, offline. */
  const PROMO_VIDS = [
    ['videos/promos3d/promo1_estreno.mp4', '🎬 Promo 3D · Estreno', '18 s · plató, Arturo, trampillas que se abren · grabado del juego 3D (v1.75.1)'],
    ['videos/promos3d/promo2_esta_noche.mp4', '🎬 Promo 3D · Esta noche', '18 s · el duelo sobre las trampillas · grabado del juego 3D (v1.75.1)'],
    ['videos/promos3d/promo3_el_duelo.mp4', '🎬 Promo 3D · El duelo', '19 s · cara a cara y caída · grabado del juego 3D (v1.75.1)'],
    ['videos/promos3d/promo4_especial_famosos.mp4', '🎬 Promo 3D · Especial famosos', '18 s · caras conocidas que caen · grabado del juego 3D (v1.75.1)']
  ];
  function playPromoVid(src) {
    try { I().K.stopAll(); } catch (e) { }
    const ov = document.createElement('div'); ov.id = 'ac178vid';
    ov.style.cssText = 'position:fixed;inset:0;z-index:90;background:#000;display:flex;align-items:center;justify-content:center';
    const v = document.createElement('video'); v.src = src; v.autoplay = true; v.controls = true; v.playsInline = true;
    v.setAttribute('playsinline', ''); v.style.cssText = 'max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain';
    const x = document.createElement('button'); x.className = 'tbtn'; x.textContent = '✕ Cerrar';
    x.style.cssText = 'position:absolute;top:10px;right:10px;z-index:2';
    const close = () => { try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) { } ov.remove(); };
    x.onclick = (e) => { e.stopPropagation(); close(); }; v.onended = close;
    ov.append(v, x); document.body.appendChild(ov);
    try { const pr = v.play(); if (pr && pr.catch) pr.catch(() => { }); } catch (e) { }
  }
  function injectPromoVids() {
    const menu = document.getElementById('menu'); if (!menu || menu.querySelector('#ac178promoVids')) return;
    if (!/Promos de ¡Ahora caigo! en 3D/i.test(menu.textContent || '')) return;
    const box = document.createElement('div'); box.id = 'ac178promoVids';
    const h = document.createElement('div');
    h.style.cssText = 'background:#0a1a5acc;border:2px solid #3a6aff;border-radius:16px;padding:10px 14px;margin:10px 0 6px;color:#fff;font:15px system-ui';
    h.innerHTML = '<b>🎞️ Vídeos del juego 3D</b> · grabados de versiones anteriores de ¡Ahora Caigo! 3D (sin internet)';
    box.appendChild(h);
    PROMO_VIDS.forEach(([src, title, sub]) => {
      const b = document.createElement('button'); b.className = 'mbtn';
      b.innerHTML = '<span class="fp"></span><span>' + title + '<small>' + sub + '</small></span>';
      b.onclick = (e) => { e.stopPropagation(); try { I().K.play('Tecla'); } catch (_) { } playPromoVid(src); };
      box.appendChild(b);
    });
    const back = menu.querySelector('.tbtn.back');
    if (back && back.parentNode) back.parentNode.insertBefore(box, back); else menu.appendChild(box);
  }

  /* ---- Elección de la prueba en la pantalla LED — synced cut-for-cut to Iker's idea.mp4 (35.2 s) ----
     Each 6 s cycle: logo → footprints icon → blue energy → blank white pill → name pill (+ announcer voice) → flash out.
     Order as in the clip: ADIVINA, ¡DAME LETRA!, DUELO CLÁSICO, ENTRE TRES, ¿SÍ O NO?, ¡VAYA LÍO!; the chosen prueba is
     rotated to the last slot and gets the final zoom. Timestamps measured from the clip (cards and audio onsets). */
  const ELEC_ORDER = ['adivina', 'dameletra', 'clasico', 'entretres', 'sino', 'vayalio'];
  const ELEC_NAME = { adivina: 'ADIVINA', dameletra: '¡DAME LETRA!', clasico: 'DUELO CLÁSICO', entretres: 'ENTRE TRES', sino: '¿SÍ O NO?', vayalio: '¡VAYA LÍO!' };
  const ELEC_T = {
    L: [0, 5.8, 11.8, 17.8, 23.8, 29.8],      /* logo card */
    I: [1.8, 7.8, 13.8, 19.8, 25.8, 31.8],    /* logo → footprints icon */
    P: [2.9, 8.9, 14.95, 20.95, 27.0, 33.0],  /* blank white pill pops in (whoosh) */
    dur: 35.2
  };
  const ELEC_ROLL = [20, 15, 15, 20, 20, 15];  /* dutch angle per cycle on the logo card, degrees (measured on idea.mp4) */
  const ELEC_ROLLN = [15, 35, 22, 35, 40, 22];
  const ELEC_DN = [1.0, 1.4, 1.45, 1.3, 1.25, 1.15]; /* name-shot distance per cycle (pill size in idea.mp4) */ /* dutch angle on the name pill per cycle (idea.mp4 at 4.4/10.2/16.5/22.5/28.5/34.9 s) */
  function elecPlan(id, titulo) {
    /* 1.78 tienda: el orden cambia en cada programa (el clip de Iker era solo un ejemplo del estilo); la prueba elegida siempre queda la última */
    let pool = ELEC_ORDER.filter(o => o !== id);
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    let order = ELEC_NAME[id] ? pool.concat([id]) : pool.slice(0, 5).concat([id]);
    if (order.join() === ELEC_ORDER.join()) { const t = order[0]; order[0] = order[1]; order[1] = t; }
    const names = order.map(o => ELEC_NAME[o] || String(titulo || o).toUpperCase());
    const cyc = order.map((o, k) => ({ id: o, name: names[k], L: ELEC_T.L[k], I: ELEC_T.I[k], E: ELEC_T.I[k] + 0.55, P: ELEC_T.P[k], N: ELEC_T.P[k] + 0.45, X: k < 5 ? ELEC_T.L[k + 1] - 0.25 : ELEC_T.dur, V: ELEC_T.P[k] - 0.35 }));
    return { cyc, dur: ELEC_T.dur, segs: cyc };
  }
  function elecState(plan, t) {
    let k = 0; for (let i = 0; i < plan.cyc.length; i++) if (t >= plan.cyc[i].L) k = i;
    const c = plan.cyc[k];
    let ph, u;
    if (t < c.I) { ph = 'logo'; u = (t - c.L) / (c.I - c.L); }
    else if (t < c.E) { ph = 'icon'; u = (t - c.I) / (c.E - c.I); }
    else if (t < c.P) { ph = 'energy'; u = (t - c.E) / (c.P - c.E); }
    else if (t < c.N) { ph = 'blank'; u = (t - c.P) / (c.N - c.P); }
    else if (t < c.X) { ph = 'name'; u = (t - c.N) / (c.X - c.N); }
    else { ph = 'out'; u = (t - c.X) / 0.25; }
    return { k, c, ph, u: Math.max(0, Math.min(1, u)), last: k === plan.cyc.length - 1 };
  }
  let elecLogoImg = null;
  function elecDraw(g, w, h, s, t) {
    /* bright blue energy background with white/cyan streaks */
    const bg = g.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.75);
    bg.addColorStop(0, '#3d8cff'); bg.addColorStop(0.5, '#1450e0'); bg.addColorStop(1, '#06167a');
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.save(); g.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 12; k++) {
      const ph = t * (0.9 + k * 0.11) + k * 2.1;
      g.strokeStyle = 'rgba(170,220,255,' + (0.18 + 0.14 * Math.sin(ph * 1.7)) + ')'; g.lineWidth = 1.5 + (k % 4) * 1.5;
      g.beginPath();
      for (let x = -20; x <= w + 20; x += 16) {
        const y = h * 0.5 + Math.sin(x * 0.011 + ph) * h * (0.16 + 0.025 * k) + Math.sin(x * 0.037 - ph * 1.6) * 14 + Math.sin(x * 0.09 + ph * 3) * 4;
        x < 0 ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      g.stroke();
    }
    g.restore();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const cx = w / 2, cy = h / 2;
    const foot = (x, y, sc, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.fillStyle = '#fff';
      g.beginPath(); g.ellipse(0, -14, 11, 17, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(0, 16, 9, 11, 0, 0, 7); g.fill(); g.restore(); };
    const drawLogo = (a, sc) => {
      g.save(); g.globalAlpha = a; g.translate(cx, cy); g.scale(sc, sc);
      const img = (window.AC178Logo && AC178Logo.image && AC178Logo.image()) || null;
      if (img && img.width) { const r = Math.min(560 / img.width, 400 / img.height); g.drawImage(img, -img.width * r / 2, -img.height * r / 2, img.width * r, img.height * r); }
      else {
        g.fillStyle = '#fff'; g.shadowColor = 'rgba(0,20,80,.8)'; g.shadowBlur = 12;
        g.font = 'italic 900 78px Arial'; g.fillText('¡ACIERTA', 0, -40); g.font = 'italic 900 86px Arial'; g.fillText('ABISMO!', 0, 44);
        g.shadowBlur = 0; g.fillStyle = '#ffd23a'; g.font = '800 26px Arial'; g.fillText('O', 0, 4);
      }
      g.restore();
    };
    const icon = (a, sc) => {
      g.save(); g.globalAlpha = a; g.translate(cx, cy); g.scale(sc, sc);
      g.shadowColor = 'rgba(255,110,40,.95)'; g.shadowBlur = 34; g.fillStyle = '#0a1240'; g.beginPath(); g.arc(0, 0, 120, 0, 7); g.fill();
      g.shadowBlur = 0; g.lineWidth = 7; g.strokeStyle = '#ff7a3a'; g.stroke(); g.lineWidth = 2; g.strokeStyle = '#ffe0c0'; g.beginPath(); g.arc(0, 0, 113, 0, 7); g.stroke();
      foot(-30, 0, 1.6, -0.12); foot(30, -6, 1.6, 0.12); g.restore();
    };
    const pill = (a, sc, name, flash, glow) => {
      g.save(); g.globalAlpha = a; g.translate(cx, cy); g.scale(sc, sc);
      g.font = '700 66px AC178Pill, "Arial Black", Arial';
      const tw = Math.max(380, (name ? g.measureText(name).width : 300) + 110), r = 62;
      const shape = (pad) => { g.beginPath(); g.moveTo(-tw / 2 + r - pad, -r - pad); g.lineTo(tw / 2 - r + pad, -r - pad); g.arc(tw / 2 - r, 0, r + pad, -Math.PI / 2, Math.PI / 2); g.lineTo(-tw / 2 + r - pad, r + pad); g.arc(-tw / 2 + r, 0, r + pad, Math.PI / 2, Math.PI * 1.5); g.closePath(); };
      /* look of idea.mp4: blue outer edge, orange glow ring, cream-white rim, deep-blue inside */
      g.shadowColor = 'rgba(60,150,255,.9)'; g.shadowBlur = 30; shape(20); g.fillStyle = '#1e6cff'; g.fill();
      g.shadowColor = 'rgba(255,140,40,.95)'; g.shadowBlur = 22; shape(14); g.fillStyle = flash ? '#d070ff' : '#ff9a30'; g.fill(); g.shadowBlur = 0;
      shape(8); g.fillStyle = '#fff4e2'; g.fill();
      if (!name) { shape(1); const wg = g.createLinearGradient(0, -r, 0, r); wg.addColorStop(0, '#ffffff'); wg.addColorStop(1, '#ffe9d0'); g.fillStyle = wg; g.fill(); }
      if (name) {
        shape(2); g.fillStyle = flash ? '#c040ff' : '#ffb060'; g.fill();
        shape(-3); const pg = g.createLinearGradient(0, -r, 0, r); if (glow) { pg.addColorStop(0, '#fff6ea'); pg.addColorStop(0.5, '#ffd9b0'); pg.addColorStop(1, '#ff9a52'); } else pg.addColorStop(0, flash ? '#8a5cff' : '#3f86ff'); pg.addColorStop(0.45, flash ? '#5a2ad8' : '#1240c8'); pg.addColorStop(1, flash ? '#3a1290' : '#071a74'); g.fillStyle = pg; g.fill();
        g.save(); g.globalCompositeOperation = 'lighter'; const hg = g.createRadialGradient(0, -r * 0.3, 4, 0, -r * 0.3, tw * 0.45); hg.addColorStop(0, 'rgba(120,200,255,.45)'); hg.addColorStop(1, 'rgba(120,200,255,0)'); shape(-3); g.fillStyle = hg; g.fill(); g.restore();
        /* lettering as in idea.mp4: wide geometric bold, white-to-silver bevel, navy outline */
        g.lineJoin = 'round'; g.lineWidth = 11; g.strokeStyle = '#0a1850'; g.strokeText(name, 3, 9);
        g.lineWidth = 8; g.strokeStyle = '#0d2470'; g.strokeText(name, 0, 5);
        const tg = g.createLinearGradient(0, -30, 0, 36); tg.addColorStop(0, '#ffffff'); tg.addColorStop(0.55, '#eef3ff'); tg.addColorStop(1, '#a9b6d6'); g.fillStyle = tg; g.fillText(name, 0, 5);
      }
      g.restore();
    };
    const e = (x) => x * x * (3 - 2 * x);
    if (s.ph === 'logo') drawLogo(Math.min(1, s.u * 6 + (s.k === 0 ? 1 : 0)), 0.94 + 0.06 * s.u);
    else if (s.ph === 'icon') { drawLogo(1 - e(Math.min(1, s.u * 2.2)), 1 - 0.3 * s.u); icon(e(Math.min(1, s.u * 2)), 0.8 + 0.2 * s.u); }
    else if (s.ph === 'energy') icon(1 - e(Math.min(1, s.u * 1.6)), 1 + 0.25 * s.u);
    else if (s.ph === 'blank') pill(1, 0.55 + 0.45 * e(Math.min(1, s.u * 2.2)), '', false);
    else if (s.ph === 'name') {
      const sc = s.last ? 1 + 0.55 * e(Math.min(1, s.u)) : 1 + 0.04 * s.u;
      pill(Math.min(1, s.u * 8 + 0.4), sc, s.c.name, false, s.last && s.u > 0.35);
    } else pill(1 - s.u, 1 + 0.1 * s.u, s.c.name, true);
  }
  /* camera relative to the LED: d (distance), ox/oy (offsets), roll (deg); fov 70 */
  function elecCamAt(plan, t) {
    const s = elecState(plan, t), c = s.c, R = ELEC_ROLL[s.k] || 20, RN = ELEC_ROLLN[s.k] || 25, side = (s.k % 2 ? 1 : -1);
    const lerp = (a, b, x) => a + (b - a) * x, e = (x) => x * x * (3 - 2 * x);
    let d, ox, oy, roll;
    const logoA = { d: 9.2, ox: -1.6 * side, oy: 1.1, roll: R + 3 }, logoB = { d: 8.4, ox: -0.8 * side, oy: 0.9, roll: R };
    const iconB = { d: 6.3, ox: -0.3 * side, oy: 0.7, roll: (R + RN) / 2 };
    const DN = ELEC_DN[s.k] || 1; const nameA = { d: 7.6 * DN, ox: -0.5 * side, oy: 0.9, roll: RN - 2 }, nameB = { d: 7.1 * DN, ox: 0.4 * side, oy: 0.8, roll: RN + 2 };
    const mix = (A, B, x) => ({ d: lerp(A.d, B.d, x), ox: lerp(A.ox, B.ox, x), oy: lerp(A.oy, B.oy, x), roll: lerp(A.roll, B.roll, x) });
    let q;
    if (t < c.I) q = mix(logoA, logoB, e((t - c.L) / (c.I - c.L)));
    else if (t < c.E) q = mix(logoB, iconB, e((t - c.I) / (c.E - c.I)));
    else if (t < c.P) q = mix(iconB, nameA, e((t - c.E) / (c.P - c.E)));
    else if (t < c.X) {
      const x = (t - c.P) / (c.X - c.P);
      q = mix(nameA, nameB, x);
      if (s.last) { const z = e(Math.max(0, Math.min(1, (t - c.N) / (plan.dur - c.N)))); q = mix(q, { d: 5.5, ox: 0.1, oy: 0.4, roll: 21 }, z); }
    } else { /* whip to next cycle's opening frame */
      const n = plan.cyc[s.k + 1]; const R2 = ELEC_ROLL[s.k + 1] || 20, side2 = ((s.k + 1) % 2 ? 1 : -1);
      q = mix(nameB, { d: 9.2, ox: -1.6 * side2, oy: 1.1, roll: R2 + 3 }, e((t - c.X) / Math.max(0.05, n ? n.L - c.X : 0.25)));
    }
    /* light handheld drift */
    q.ox += Math.sin(t * 1.3) * 0.06; q.oy += Math.sin(t * 1.7 + 1) * 0.05; q.roll += Math.sin(t * 0.9) * 0.6;
    return q;
  }
  function elecSchedule(plan) {
    const ev = [];
    plan.cyc.forEach((c, k) => {
      if (k > 0) ev.push({ t: c.L + 0.35, s: 'stinger' }); else ev.push({ t: 0.15, s: 'stinger' });
      ev.push({ t: c.P, s: 'whoosh' }); ev.push({ t: c.N + 0.1, s: 'hit' }); ev.push({ t: c.N + 0.35, s: 'hit2' });
      ev.push({ t: c.V, s: 'voice', id: c.id });
    });
    ev.push({ t: plan.dur - 0.25, s: 'final' });
    return ev;
  }
  function elecTone(ac, when, f0, f1, dur, type, vol, dest) {
    const o = ac.createOscillator(), gn = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, when); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), when + dur);
    gn.gain.setValueAtTime(0.0001, when); gn.gain.exponentialRampToValueAtTime(vol, when + 0.015); gn.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    o.connect(gn); gn.connect(dest || ac.destination); o.start(when); o.stop(when + dur + 0.05);
  }
  const elecVoiceBuf = {};
  function elecAudio(plan) {
    try {
      const o = JSON.parse(localStorage.getItem('ac3d_opts') || '{}');
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const ac = elecAudio.ac || (elecAudio.ac = new AC()); if (ac.state === 'suspended' && ac.resume) ac.resume();
      const now = ac.currentTime + 0.05;
      /* original music from Iker's idea clip (voice removed with demucs), started at t=0 so every beat lands as in the clip */
      const musicOn = o.musica !== false && o.music !== false;
      const mus = ac.createGain(); mus.gain.value = 0.9; mus.connect(ac.destination);
      if (musicOn) {
        const playM = (buf) => { const src = ac.createBufferSource(); src.buffer = buf; src.connect(mus); const late = Math.max(0, ac.currentTime - now); src.start(Math.max(ac.currentTime, now), late); elecAudio.musSrc = src; };
        if (elecVoiceBuf.__mus) playM(elecVoiceBuf.__mus);
        else fetch('voz/elec178/musica_idea.mp3').then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b)).then(buf => { elecVoiceBuf.__mus = buf; playM(buf); }).catch(() => { });
      }
      elecSchedule(plan).forEach(e => {
        const w = now + e.t;
        if (e.s === 'voice' && musicOn) { /* duck the music under each name so the voice sits clearly above it */
          mus.gain.setTargetAtTime(0.55, w - 0.08, 0.05); mus.gain.setTargetAtTime(0.9, w + 1.5, 0.15);
        }
        if (musicOn && e.s !== 'voice') return; /* the clip's music already carries the stingers and hits */
        if (e.s === 'voice') {
          if (o.voz === false) return;
          const play = (buf) => { const src = ac.createBufferSource(); src.buffer = buf; src.connect(ac.destination); src.start(Math.max(ac.currentTime, w)); };
          if (elecVoiceBuf[e.id]) play(elecVoiceBuf[e.id]);
          else fetch('voz/elec178/' + e.id + '.mp3').then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b)).then(buf => { elecVoiceBuf[e.id] = buf; play(buf); }).catch(() => { });
          return;
        }
        if (o.sfx === false) return;
        if (e.s === 'stinger') { elecTone(ac, w, 196, 98, 0.9, 'sawtooth', 0.06); elecTone(ac, w, 392, 196, 0.7, 'triangle', 0.08); }
        if (e.s === 'whoosh') elecTone(ac, w - 0.25, 220, 1800, 0.35, 'sawtooth', 0.045);
        if (e.s === 'hit') elecTone(ac, w, 660, 640, 0.25, 'square', 0.06);
        if (e.s === 'hit2') elecTone(ac, w, 990, 960, 0.3, 'triangle', 0.08);
        if (e.s === 'final') { elecTone(ac, w, 523, 520, 0.8, 'triangle', 0.16); elecTone(ac, w + 0.06, 784, 780, 0.9, 'triangle', 0.14); elecTone(ac, w + 0.12, 1046, 1040, 1.0, 'triangle', 0.12); }
      });
    } catch (e) { }
  }
  let elecFontP = null;
  function elecFont() {
    if (elecFontP) return elecFontP;
    try { const f = new FontFace('AC178Pill', 'url(fonts/lexend700_ac178.ttf)', { weight: '700' }); elecFontP = Promise.race([f.load().then(ff => { document.fonts.add(ff); }).catch(() => { }), new Promise(r => setTimeout(r, 4000))]); }
    catch (e) { elecFontP = Promise.resolve(); }
    return elecFontP;
  }
  function elecRun(id, titulo, opts) {
    opts = opts || {};
    const X = I(); if (!X || !X.Oe || !X.Oe.studio) return Promise.resolve();
    const Oe = X.Oe, st = Oe.studio, T = X.T, V = X.V;
    const scr = elecScreen(st, T, V); if (!scr) return Promise.resolve();
    const mats = scr.mats, F = scr.F;
    const plan = elecPlan(id, titulo);
    const cv = document.createElement('canvas'); cv.width = 640; cv.height = 430;
    const g = cv.getContext('2d'); const tx = new T.CanvasTexture(cv);
    if (T.SRGBColorSpace) tx.colorSpace = T.SRGBColorSpace;
    const saved = mats.map(m => m.map);
    mats.forEach(m => { m.map = tx; m.needsUpdate = true; });
    if (scr.show) scr.show(true);
    const card = document.getElementById('pruebaCard'); if (card) card.style.visibility = 'hidden';
    const cam = Oe.camera, fov0 = cam.fov, up0 = cam.up.clone();
    try { budgetSplit(st, true); } catch (e) { }
    const hidden = [];
    const hide = (o) => { if (o.userData.__elecMask == null) { o.userData.__elecMask = o.layers.mask; o.layers.set(31); hidden.push(o); } };
    const camPos = (q) => {
      const n = scr.normal; /* screen faces this direction */
      const right = new V(n.z, 0, -n.x);
      return new V(F.x + n.x * q.d + right.x * q.ox, F.y + q.oy, F.z + n.z * q.d + right.z * q.ox);
    };
    try {
      const pts = []; for (let k = 0; k <= 80; k++) pts.push(camPos(elecCamAt(plan, plan.dur * k / 80)));
      const rc = new T.Raycaster(), screenSet = new Set(mats);
      const isScreen = (o) => { const m = o.material; return Array.isArray(m) ? m.some(x => screenSet.has(x)) : screenSet.has(m); };
      pts.forEach((o, i) => { if (i % 4) return; for (const ax of [-2.6, 0, 2.6]) for (const ay of [-1.4, 0, 1.4]) {
        const tgt = new V(F.x + scr.right.x * ax, F.y + ay, F.z + scr.right.z * ax); const d = tgt.clone().sub(o); const L = d.length(); rc.set(o, d.normalize()); rc.far = L - 0.2;
        for (const hh of rc.intersectObjects((Oe.scene || st.root).children, true)) { if (isScreen(hh.object)) break; if (!hh.object.isSprite) hide(hh.object); } } });
      const bb = new T.Box3();
      (Oe.scene || st.root).traverse(o => {
        if (!o.isMesh || isScreen(o)) return;
        if (o.geometry && !o.geometry.boundingBox) o.geometry.computeBoundingBox();
        if (!o.geometry || !o.geometry.boundingBox) return;
        bb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
        const sz = bb.getSize(new V()); if (Math.max(sz.x, sz.y, sz.z) > 16) return;
        bb.expandByScalar(0.35); if (pts.some(q => bb.containsPoint(q))) hide(o);
      });
    } catch (e) { }
    const frame = (t) => {
      const s = elecState(plan, t);
      elecDraw(g, cv.width, cv.height, s, t); tx.needsUpdate = true;
      try { const co = Oe.scene && Oe.scene.getObjectByName('CoreografiaLuces'); if (co) co.traverse(o => { if (o.isMesh && o.geometry && o.geometry.type === 'PlaneGeometry') hide(o); }); } catch (e) { }
      const q = elecCamAt(plan, t), pos = camPos(q);
      const look = new V(F.x, F.y + 0.02 * q.d, F.z), fwd = look.clone().sub(pos).normalize();
      const r = q.roll * Math.PI / 180, upv = new V(0, 1, 0).applyAxisAngle(fwd, r);
      cam.up.copy(upv); cam.fov = cam.aspect < 1 ? 70 : 50; if (cam.view && cam.view.enabled) cam.clearViewOffset(); cam.updateProjectionMatrix();
      try { Oe.cut(pos, look); } catch (e) { cam.position.copy(pos); cam.lookAt(look); }
      cam.up.copy(upv); cam.position.copy(pos); cam.lookAt(look); cam.updateMatrixWorld(true);
    };
    const end = () => {
      try { budgetSplit(st, false); } catch (e) { }
      mats.forEach((m, i) => { if (m.map === tx) { m.map = saved[i]; m.needsUpdate = true; } });
      if (scr.show) scr.show(false);
      if (card) card.style.visibility = '';
      hidden.forEach(o => { if (o.userData.__elecMask != null) { o.layers.mask = o.userData.__elecMask; delete o.userData.__elecMask; } });
      cam.up.copy(up0); cam.fov = fov0; cam.updateProjectionMatrix(); try { Oe.resize(); } catch (e) { }
      setTimeout(() => tx.dispose(), 500);
    };
    if (opts.manual) return elecFont().then(() => ({ plan, frame, end, schedule: elecSchedule(plan) }));
    elecAudio(plan);
    return new Promise(res => {
      const t0 = performance.now();
      const step = () => {
        const t = (performance.now() - t0) / 1000;
        frame(Math.min(t, plan.dur));
        if (t < plan.dur + 0.3) requestAnimationFrame(step); else { end(); res(); }
      };
      requestAnimationFrame(step);
    });
  }
  /* which LED to use: classic screenMats, or a dedicated LED plane on the optional platós */
  function elecScreen(st, T, V) {
    const G = st.__ac178;
    if (G && G.parent) {
      let led = G.getObjectByName('ac178elecLED');
      if (!led) {
        const sp = (G.userData.ac178led) || { pos: [0, 4.5, -10.9], w: 5.0, h: 3.36, ry: 0 };
        led = new T.Mesh(new T.PlaneGeometry(sp.w, sp.h), new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
        led.name = 'ac178elecLED'; led.position.set(sp.pos[0], sp.pos[1], sp.pos[2]); led.rotation.y = sp.ry || 0; led.visible = false; G.add(led);
      }
      const n = new V(Math.sin(led.rotation.y), 0, Math.cos(led.rotation.y));
      led.updateMatrixWorld(true);
      const F = new V(); led.getWorldPosition(F);
      return { mats: [led.material], F, normal: n, right: new V(n.z, 0, -n.x), show: (on) => { led.visible = on; } };
    }
    const mats = st.screenMats || []; if (!mats.length) return null;
    const F = st.screenFocus || new V(0, 3.45, -11.6);
    return { mats, F, normal: new V(0, 0, 1), right: new V(1, 0, 0) };
  }
  window.AC178Budget = { run: budgetClassic, split: budgetSplit };
  window.AC178Eleccion = { run: elecRun, plan: elecPlan, state: elecState, schedule: elecSchedule };

  function hookEleccion() {
    if (window.__ac178elecHook) return; window.__ac178elecHook = true;
    let cur = window.__prueba;
    Object.defineProperty(window, '__prueba', {
      configurable: true, get() { return cur; },
      set(v) {
        cur = v;
        try {
          if (localStorage.getItem('ac178_eleccion') === '0' || !v || !v.id) return;
          const X = I(); const hud = X && X.St; if (!hud || !hud.say) return;
          const orig = hud.say; let used = false;
          const run = elecRun(v.id, v.titulo);
          hud.say = function () { if (used) return orig.apply(this, arguments); used = true; hud.say = orig; const a = arguments, self = this; return run.then(() => orig.apply(self, a)); };
          setTimeout(() => { if (!used && hud.say !== orig) hud.say = orig; }, 1500);
        } catch (e) { }
      }
    });
  }

  /* ---- Logo del programa (Ajustes): easy-to-extend list; default «Original Antena 3» (Iker's choice) ----
     The images are Iker's files used as-is (only trimmed/scaled); they are animated in 3D, never redrawn. */
  const LOGOS178 = [
    { id: 'a3original', name: 'Original Antena 3', src: 'img/logos178/ahoracaigo_antena3_original.png' },
    { id: 'argentina', name: 'Versión Argentina', src: 'img/logos178/ahoracaigo_argentina.png' },
    { id: 'anterior', name: 'Anterior', src: null }
    /* add new logos here: { id: 'nuevo', name: 'Nombre', src: 'img/logos178/archivo.png' } */
  ];
  const LOGO_DEF = 'a3original';
  const logoImgs = {};
  function logoId() { let v = ''; try { v = localStorage.getItem('ac178_logo') || ''; } catch (e) { } return LOGOS178.some(l => l.id === v) ? v : LOGO_DEF; }
  function logoLoad(id) {
    const L = LOGOS178.find(l => l.id === id); if (!L || !L.src) return Promise.resolve(null);
    if (logoImgs[id]) return Promise.resolve(logoImgs[id]);
    return new Promise(res => { const im = new Image(); im.onload = () => { logoImgs[id] = im; res(im); }; im.onerror = () => res(null); im.src = L.src; });
  }
  let logoCanvasCache = null;
  function logoApplyNow(img) {
    try { if (window.__ac178logoSet) window.__ac178logoSet(img); } catch (e) { }
    logoCanvasCache = null;
    /* redraw logo canvases already on screen (menu / title) */
    try {
      document.querySelectorAll('canvas.mlogo, canvas.tlogo').forEach(c => {
        if (!window.__ac178d0) return; const src = window.__ac178d0(c.width, c.height, {});
        const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); g.drawImage(src, 0, 0);
      });
    } catch (e) { }
    /* rebuild the plató so the LED screens repaint with the logo */
    try { const X = I(); if (X && X.Oe && X.Oe.setTheme && X.Oe.theme) X.Oe.setTheme(X.Oe.theme); } catch (e) { }
  }
  function logoApply() { const id = logoId(); return logoLoad(id).then(img => { logoApplyNow(img); return img; }); }
  /* 3D logo card (cabecera / intro): textured plane with gentle rotation (done by the card) and a moving shine */
  window.__ac178g8 = function (T, e) {
    const id = logoId(); const img = logoImgs[id];
    if (id === 'anterior' || !img || (e && e.id === 'abismo')) return null;
    const G = new T.Group(); const w = 8.6, h = w * img.height / img.width;
    const tx = new T.Texture(img); tx.needsUpdate = true; if (T.SRGBColorSpace) tx.colorSpace = T.SRGBColorSpace;
    const geo = new T.PlaneGeometry(w, h), mat = new T.MeshBasicMaterial({ map: tx, transparent: true, side: T.DoubleSide, depthWrite: false });
    const m = new T.Mesh(geo, mat); G.add(m);
    const sc = document.createElement('canvas'); sc.width = 256; sc.height = 32; const sg = sc.getContext('2d');
    const gr = sg.createLinearGradient(0, 0, 256, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.45, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.75)'); gr.addColorStop(0.55, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    sg.fillStyle = gr; sg.fillRect(0, 0, 256, 32);
    const stx = new T.CanvasTexture(sc); stx.wrapS = T.RepeatWrapping;
    const smat = new T.MeshBasicMaterial({ map: stx, alphaMap: tx, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
    const sm = new T.Mesh(geo, smat); sm.position.z = 0.01; G.add(sm);
    const t0 = performance.now();
    sm.onBeforeRender = () => { stx.offset.x = -(((performance.now() - t0) / 2600) % 1) * 1.6 + 0.3; };
    return { G, tirar: [geo, mat, tx, smat, stx] };
  };
  window.AC178Logo = {
    list: LOGOS178, id: logoId, apply: logoApply,
    set(id) { try { localStorage.setItem('ac178_logo', id); } catch (e) { } return logoApply(); },
    image() { if (!logoCanvasCache && window.__ac178d0) logoCanvasCache = window.__ac178d0(480, 420, {}); return logoCanvasCache; }
  };
  function injectLogoRow() {
    const menu = document.querySelector('.opts'); if (!menu || menu.querySelector('#ac178logoRow')) return;
    const box = document.createElement('div'); box.id = 'ac178logoRow'; box.className = 'orow';
    box.style.cssText = 'flex-wrap:wrap;gap:6px;align-items:center';
    const lab = document.createElement('label'); lab.textContent = 'Logo del programa'; box.appendChild(lab);
    const cur = logoId();
    LOGOS178.forEach(L => {
      const b = document.createElement('button'); b.className = 'tbtn' + (L.id === cur ? ' sel' : ''); b.textContent = L.name + (L.id === LOGO_DEF ? ' ★' : '');
      b.onclick = (ev) => { ev.stopPropagation(); try { I().K.play('Tecla'); } catch (e) { }
        box.querySelectorAll('button').forEach(x => x.classList.toggle('sel', x === b)); AC178Logo.set(L.id).then(() => prev()); };
      box.appendChild(b);
    });
    const pv = document.createElement('canvas'); pv.width = 240; pv.height = 120; pv.style.cssText = 'height:60px;width:120px;background:#0a1a5a;border-radius:8px';
    const prev = () => { const g = pv.getContext('2d'); g.clearRect(0, 0, 240, 120); g.fillStyle = '#0a1a5a'; g.fillRect(0, 0, 240, 120); try { const c = AC178Logo.image(); if (c) g.drawImage(c, 20, 0, 200, 120 * 0.97); } catch (e) { } };
    box.appendChild(pv); prev();
    const h = [...menu.children].find(c => /Música/.test(c.textContent || '') && (c.textContent || '').length < 80) || [...menu.children].find(c => /Opciones/.test(c.textContent || '') && c.children.length < 3); if (h && h.nextSibling) menu.insertBefore(box, h.nextSibling); else menu.insertBefore(box, menu.firstChild);
  }

  function badge() {
    document.querySelectorAll('.mver').forEach(e => {
      if (e.textContent !== 'v1.90') e.textContent = 'v1.90';
    });
  }

  function boot() {
    hookTheme();
    try { hookEleccion(); elecFont(); } catch (e) { }
    try { logoApply(); } catch (e) { }
    apply(); /* no-op unless the user (or a capture hook) selected an optional plato */
    let moTO = 0;
    const mo = new MutationObserver(() => {
      if (moTO) return;
      moTO = setTimeout(() => { moTO = 0; injectRow(); badge(); try { injectPromoVids(); } catch (e) { } try { injectLogoRow(); } catch (e) { } }, 80);
    });
    const menu = document.getElementById('menu') || document.documentElement;
    mo.observe(menu, { childList: true, subtree: true });
    injectRow();
    badge();
  }

  const iv = setInterval(() => {
    try { const X = I(); if (X && X.Oe && X.Oe.studio) { clearInterval(iv); setTimeout(boot, 280); } } catch (e) { }
  }, 250);
})();
