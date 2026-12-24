/* v1.62 · Perri, la cámara-perro del plató, y la gallina en el borde de la trampilla central. */
(function () {
  const W = window;
  let THREE = null, root = null, perri = null, gallina = null, mounted = '';
  let tPrev = 0, barkUntil = 0, hopUntil = 0, lookT = 0;

  const api = () => { try { return W.__ac159 ? W.__ac159() : null; } catch (e) { return null; } };
  const eng = () => { const a = api(); return (a && a.Oe) || W.Xe || null; };

  function mark(o) { o.userData.plato162 = true; return o; }

  function mat(color, extra) {
    return new THREE.MeshPhongMaterial(Object.assign({ color, specular: 0x666666, shininess: 40 }, extra || {}));
  }

  function buildPerri() {
    const g = new THREE.Group();
    g.name = 'perri162';
    g.userData.plato162 = true;

    const base = mark(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.08, 16), mat(0x2a2e36, { shininess: 80 })));
    base.position.y = 0.08;
    g.add(base);
    [[-0.18, 0.16], [0.18, 0.16], [-0.18, -0.16], [0.18, -0.16]].forEach(([x, z]) => {
      const w = mark(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 12), mat(0x111318)));
      w.rotation.z = Math.PI / 2;
      w.position.set(x, 0.055, z);
      g.add(w);
    });

    const cuerpo = mark(new THREE.Mesh(new THREE.SphereGeometry(0.20, 16, 12), mat(0xf4f1ea)));
    cuerpo.scale.set(1.15, 0.85, 1.35);
    cuerpo.position.set(0, 0.30, 0.02);
    g.add(cuerpo);

    const cabeza = new THREE.Group();
    cabeza.position.set(0, 0.46, 0.22);
    const craneo = mark(new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), mat(0xf7f4ee)));
    cabeza.add(craneo);
    const hocico = mark(new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 10), mat(0xe7e1d6)));
    hocico.scale.set(1, 0.75, 1.15);
    hocico.position.set(0, -0.03, 0.13);
    cabeza.add(hocico);
    const lente = mark(new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.05, 0.05, 16),
      mat(0x1a1e28, { shininess: 140, specular: 0xffffff })
    ));
    lente.rotation.x = Math.PI / 2;
    lente.position.set(0, -0.02, 0.20);
    cabeza.add(lente);
    const cristal = mark(new THREE.Mesh(
      new THREE.CircleGeometry(0.032, 16),
      new THREE.MeshBasicMaterial({ color: 0x7ec8ff })
    ));
    cristal.position.set(0, -0.02, 0.228);
    cabeza.add(cristal);
    [-1, 1].forEach((s) => {
      const oreja = mark(new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), mat(0x2b241c)));
      oreja.scale.set(0.55, 1.15, 0.35);
      oreja.position.set(s * 0.12, 0.10, -0.02);
      oreja.rotation.z = s * 0.35;
      cabeza.add(oreja);
      const ojo = mark(new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), mat(0x1a120c)));
      ojo.position.set(s * 0.055, 0.03, 0.12);
      cabeza.add(ojo);
    });
    g.add(cabeza);

    const cola = mark(new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.22, 8), mat(0xf4f1ea)));
    cola.position.set(0, 0.36, -0.26);
    cola.rotation.x = 0.9;
    g.add(cola);

    g.userData.cabeza = cabeza;
    g.userData.cola = cola;
    g.scale.setScalar(1.15);
    return g;
  }

  function buildGallina() {
    const g = new THREE.Group();
    g.name = 'gallina162';
    g.userData.plato162 = true;
    const amarillo = mat(0xffd21a, { shininess: 20, emissive: 0x3a2a00 });
    const cuerpo = mark(new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 12), amarillo));
    cuerpo.scale.set(1.05, 0.9, 1.25);
    cuerpo.position.y = 0.13;
    g.add(cuerpo);
    const cabeza = mark(new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), amarillo));
    cabeza.position.set(0, 0.26, 0.10);
    g.add(cabeza);
    const pico = mark(new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.07, 8), mat(0xff8a1a)));
    pico.rotation.x = Math.PI / 2;
    pico.position.set(0, 0.25, 0.18);
    g.add(pico);
    const cresta = mark(new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), mat(0xe02030)));
    cresta.scale.set(0.6, 1.1, 0.8);
    cresta.position.set(0, 0.33, 0.08);
    g.add(cresta);
    [-1, 1].forEach((s) => {
      const ala = mark(new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), amarillo));
      ala.scale.set(0.45, 0.7, 1);
      ala.position.set(s * 0.12, 0.13, 0);
      g.add(ala);
      const ojo = mark(new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 6), mat(0x1a1208)));
      ojo.position.set(s * 0.03, 0.275, 0.16);
      g.add(ojo);
    });
    g.scale.setScalar(1.05);
    return g;
  }

  function place() {
    const e = eng();
    if (!e || !e.studio || !e.studio.holes || !e.studio.holes[0]) return false;
    if (!THREE) {
      const a = api();
      THREE = (a && a.T) || W.THREE;
    }
    if (!THREE) return false;
    const studio = e.studio.root || e.scene;
    if (!studio) return false;
    const key = studio.uuid || 'studio';
    if (mounted === key && perri && gallina && perri.parent) return true;
    if (perri && perri.parent) perri.parent.remove(perri);
    if (gallina && gallina.parent) gallina.parent.remove(gallina);

    const centro = e.studio.holes[0];
    const y = (centro.pos && centro.pos.y) || 0;
    const r = centro.r || 0.8;

    perri = buildPerri();
    perri.position.set(-1.85, y, 2.35);
    perri.lookAt(new THREE.Vector3(2.2, y, 1.4));
    studio.add(perri);

    gallina = buildGallina();
    gallina.position.set(0.18, y + 0.01, r + 0.42);
    gallina.scale.setScalar(1.25);
    gallina.rotation.y = 0.15;
    studio.add(gallina);

    root = studio;
    mounted = key;
    if (W.__plato162) {
      W.__plato162.perri = perri;
      W.__plato162.gallina = gallina;
    }
    return true;
  }

  function destino() {
    const e = eng();
    if (!e) return null;
    const hint = ((document.getElementById('hint') || {}).textContent || '') + ' ' + ((document.getElementById('bubble') || {}).innerText || '');
    const m = /oponente número\s*(\d+)|trampilla\s*(\d+)/i.exec(hint);
    if (m && e.opps) {
      const n = +(m[1] || m[2]);
      const opp = e.opps[n - 1];
      if (opp && opp.root && opp.root.visible) return opp.root.position;
    }
    if (e.player && e.player.root && e.player.root.visible && Math.hypot(e.player.root.position.x, e.player.root.position.z) < 1.4) {
      return e.player.root.position;
    }
    if (e.host && e.host.root) return e.host.root.position;
    return null;
  }

  function ladrido() {
    try {
      const mute = localStorage.getItem('ac_mute') === '1';
      if (mute) return;
    } catch (x) { }
    try {
      const Ctx = W.AudioContext || W.webkitAudioContext;
      if (!Ctx) return;
      const ctx = ladrido.ctx || (ladrido.ctx = new Ctx());
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'square';
      o.frequency.setValueAtTime(420, t);
      o.frequency.exponentialRampToValueAtTime(180, t + 0.12);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.08, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.18);
      const o2 = ctx.createOscillator();
      const g2 = ctx.createGain();
      o2.type = 'square';
      o2.frequency.setValueAtTime(360, t + 0.18);
      o2.frequency.exponentialRampToValueAtTime(160, t + 0.30);
      g2.gain.setValueAtTime(0.0001, t + 0.18);
      g2.gain.exponentialRampToValueAtTime(0.06, t + 0.20);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
      o2.connect(g2); g2.connect(ctx.destination);
      o2.start(t + 0.18); o2.stop(t + 0.36);
    } catch (x) { }
  }

  function saluda(conCamara) {
    if (!place() || !perri) return;
    barkUntil = performance.now() + 900;
    lookT = performance.now() + 1600;
    ladrido();
    const e = eng();
    const a = api();
    if (conCamara && e && e.cut && a && a.T && e.host && e.host.root) {
      const p = perri.position;
      const h = e.host.root.position;
      try {
        e.cut(
          new a.T.Vector3(p.x + 0.15, p.y + 0.42, p.z + 0.55),
          new a.T.Vector3(h.x, h.y + 1.45, h.z)
        );
      } catch (x) { }
    }
  }

  function anima(now) {
    if (!perri || !gallina) return;
    const dt = Math.min(0.05, (now - (tPrev || now)) / 1000);
    tPrev = now;
    const dest = destino();
    if (dest) {
      const dx = dest.x - perri.position.x;
      const dz = dest.z - perri.position.z;
      const want = Math.atan2(dx, dz);
      let dy = want - perri.rotation.y;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      perri.rotation.y += dy * Math.min(1, dt * 1.6);
      // planeo corto hacia el objetivo, sin salirse de su sitio
      const dist = Math.hypot(dx, dz) || 1;
      const paso = Math.min(0.18, dt * 0.12);
      if (lookT > now || Math.abs(dy) > 0.4) {
        perri.position.x += (dx / dist) * paso * 0.15;
        perri.position.z += (dz / dist) * paso * 0.15;
      }
      const hx = -1.85, hz = 2.35;
      const ox = perri.position.x - hx, oz = perri.position.z - hz;
      const od = Math.hypot(ox, oz);
      if (od > 0.28) {
        perri.position.x = hx + ox / od * 0.28;
        perri.position.z = hz + oz / od * 0.28;
      }
    }
    const cabeza = perri.userData.cabeza;
    if (cabeza) {
      const bark = now < barkUntil;
      cabeza.rotation.x = bark ? Math.sin(now / 70) * 0.18 : Math.sin(now / 700) * 0.04;
      cabeza.position.y = 0.46 + (bark ? Math.abs(Math.sin(now / 80)) * 0.03 : 0);
    }
    if (perri.userData.cola) perri.userData.cola.rotation.z = Math.sin(now / 180) * (now < barkUntil ? 0.5 : 0.18);

    const hop = now < hopUntil;
    gallina.position.y = ((eng() && eng().studio.holes[0].pos.y) || 0) + 0.02 + (hop ? Math.abs(Math.sin(now / 90)) * 0.08 : Math.sin(now / 900) * 0.008);
    gallina.rotation.z = hop ? Math.sin(now / 110) * 0.18 : Math.sin(now / 1200) * 0.04;
  }

  let lastBubble = '';
  let lastEntre = 0;
  function vigilar() {
    const b = document.getElementById('bubble');
    const txt = b && !b.classList.contains('hidden') ? (b.innerText || '') : '';
    if (!txt || txt === lastBubble) return;
    lastBubble = txt;
    if (/perri/i.test(txt)) saluda(false);
    if (/palabra gallina|gallina triplicadora|la gallina/i.test(txt)) hopUntil = performance.now() + 1600;
    if (/seguimos|quedan \d+ oponentes|entre ronda/i.test(txt) && Date.now() - lastEntre > 12000) {
      lastEntre = Date.now();
      barkUntil = performance.now() + 500;
    }
  }

  function tick() {
    try {
      place();
      vigilar();
      anima(performance.now());
    } catch (e) { }
    requestAnimationFrame(tick);
  }

  W.__plato162 = {
    place, saluda, ladrido,
    hop: () => { hopUntil = performance.now() + 1600; },
    get perri() { return perri; },
    get gallina() { return gallina; },
    version: '1.62'
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => requestAnimationFrame(tick));
  else requestAnimationFrame(tick);
})();
