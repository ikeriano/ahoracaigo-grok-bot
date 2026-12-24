/* v1.62 / v1.88 · Pedestales 3D numerados (1-10) delante de cada trampilla.
   Clásica (2011–feb 2021): cilindro blanco, cúpula transparente iluminada en azul,
   moneda amarilla con el número; volteo de 180° sobre el eje horizontal (~0,5 s)
   hasta la cara naranja con el premio.
   2021: parquímetro circular con lamas; izquierda huella negra, derecha huella blanca.
   Cada tapa bascula hacia abajo y hacia fuera desde la bisagra inferior (~60°)
   y deja ver una moneda roja compacta (~42 % del diámetro). */
(function () {
  const W = window;
  const stands = [];
  let THREE = null, mountedKey = '', raf = 0, anim = null;
  let ultimoRival = 1, ladoElegido = 'negra';

  const api = () => { try { return W.__ac159 ? W.__ac159() : null; } catch (e) { return null; } };
  const eng = () => { const a = api(); return (a && a.Oe) || W.Xe || null; };
  const etapaId = () => { try { return localStorage.getItem('ac_etapa') || '2021'; } catch (e) { return '2021'; } };
  const esClasica = () => etapaId() !== '2021';

  function canvasTex(w, h, draw) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    tex.anisotropy = 4;
    tex.colorSpace = THREE.SRGBColorSpace || tex.colorSpace;
    return tex;
  }

  function foot(g, x, y, s, fill, stroke) {
    g.save();
    g.translate(x, y);
    g.scale(s, -s);
    g.fillStyle = fill;
    g.strokeStyle = stroke;
    g.lineWidth = 1.6;
    g.beginPath(); g.ellipse(0, -7, 7.4, 11.2, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(-5.2, -16.5, 2.1, 2.6, -0.4, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(-1.6, -18.4, 2.1, 2.7, -0.15, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(2.2, -18.2, 2.1, 2.7, 0.15, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(5.6, -15.8, 2.0, 2.5, 0.4, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(0, 10.5, 5.2, 6.4, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.restore();
  }

  // CircleGeometry UV usa la caja del círculo entero: cada mitad solo muestrea su lado del lienzo.
  // v1.88: lamas grises; izquierda huella negra, derecha huella blanca.
  function halfTex(lado) {
    return canvasTex(256, 256, (g) => {
      const left = lado === 'negra';
      g.fillStyle = '#d5d8de';
      g.fillRect(0, 0, 256, 256);
      for (let y = 10; y < 250; y += 14) {
        g.fillStyle = '#eceef2';
        g.fillRect(6, y, 244, 7);
        g.fillStyle = 'rgba(120,126,138,0.55)';
        g.fillRect(6, y + 7, 244, 3);
      }
      const cx = left ? 78 : 178;
      if (left) foot(g, cx, 138, 3.15, '#141820', '#141820');
      else foot(g, cx, 138, 3.15, '#ffffff', '#9aa3b2');
      g.fillStyle = '#c5c9d2';
      g.fillRect(left ? 248 : 0, 0, 8, 256);
    });
  }

  function corto(texto) {
    const t = String(texto || '').replace(/\s+/g, ' ').trim();
    if (!t) return '';
    if (/pierdes todo/i.test(t)) return 'LO PIERDES\nTODO';
    if (/doble comod/i.test(t)) return 'DOBLE\nCOMODÍN';
    if (/vida extra|comodín/i.test(t)) return 'COMODÍN';
    if (/mitad|÷\s*2/i.test(t)) return 'MITAD';
    if (/quíntuple|×\s*5|x5/i.test(t)) return '×5';
    if (/doble de tus|el doble|\bx2\b/i.test(t)) return '×2';
    if (/huella de oro/i.test(t)) return 'HUELLA\nDE ORO';
    if (/15 segundos|\+15/i.test(t)) return '+15 s';
    const n = t.match(/\d{1,3}(?:\.\d{3})+|\d+/);
    if (n) return n[0];
    return t.length > 12 ? t.slice(0, 12) : t;
  }

  function prizeTex(lado, texto) {
    return canvasTex(256, 256, (g) => {
      g.fillStyle = lado === 'derecha' ? '#d8dce4' : '#14161c';
      g.fillRect(0, 0, 256, 256);
      if (!texto) return;
      // Moneda compacta: ~42 % del diámetro del parquímetro, centrada en su mitad.
      const cx = lado === 'derecha' ? 176 : 80;
      const cy = 108;
      const r = 54;
      const grd = g.createRadialGradient(cx - 12, cy - 14, 8, cx, cy, r);
      grd.addColorStop(0, '#ff6a62');
      grd.addColorStop(0.55, '#e1262c');
      grd.addColorStop(1, '#9a1018');
      g.fillStyle = grd;
      g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
      g.lineWidth = 5; g.strokeStyle = '#7a0c12'; g.stroke();
      const label = (W.__mec188 && W.__mec188.textoMoneda) ? W.__mec188.textoMoneda(texto) : String(texto);
      const lines = String(label).split('\n');
      g.fillStyle = '#fff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = lines.length > 1 ? '900 16px Arial Black, Arial, sans-serif' : (String(label).length > 5 ? '900 18px Arial Black, Arial, sans-serif' : '900 22px Arial Black, Arial, sans-serif');
      lines.forEach((ln, i) => g.fillText(ln, cx, cy + (i - (lines.length - 1) / 2) * 18));
    });
  }

  function labelTex(texto) {
    return canvasTex(256, 96, (g) => {
      g.clearRect(0, 0, 256, 96);
      const label = corto(texto);
      if (!label) return;
      const lines = label.split('\n');
      g.fillStyle = '#ffd23a';
      g.font = lines.length > 1 ? '900 28px Arial Black, Arial, sans-serif' : '900 34px Arial Black, Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      lines.forEach((ln, i) => g.fillText(ln, 128, 50 + (i - (lines.length - 1) / 2) * 32));
    });
  }

  function capTex(n) {
    return canvasTex(160, 110, (g) => {
      g.clearRect(0, 0, 160, 110);
      g.fillStyle = '#f4f7fb';
      g.beginPath();
      g.moveTo(22, 8); g.lineTo(138, 8); g.lineTo(154, 100); g.lineTo(6, 100); g.closePath();
      g.fill();
      g.strokeStyle = '#c5ceda'; g.lineWidth = 5; g.stroke();
      g.fillStyle = '#1a4fd8';
      g.font = '900 68px Arial Black, Arial, sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(String(n), 80, 58);
    });
  }

  function placaTex(texto, euros) {
    return canvasTex(256, 256, (g) => {
      g.clearRect(0, 0, 256, 256);
      // La cara del premio se ve tras el volteo de 180°: el lienzo va espejado
      // para que la cifra se lea de izquierda a derecha.
      if (euros) {
        g.translate(256, 0);
        g.scale(-1, 1);
      }
      g.fillStyle = euros ? '#ff8a10' : '#ffcc00';
      g.beginPath();
      g.arc(128, 128, 118, 0, Math.PI * 2);
      g.fill();
      g.lineWidth = 10;
      g.strokeStyle = euros ? '#c45e00' : '#e0a800';
      g.stroke();
      g.fillStyle = '#14110c';
      const bruto = String(texto || '');
      const cifra = bruto.match(/\d{1,3}(?:\.\d{3})+|\d+/);
      const label = euros
        ? (cifra && !/comodín|doble|mitad|pierdes|oro|segundo/i.test(bruto) ? cifra[0] + ' €' : (corto(bruto) || bruto))
        : bruto;
      const lines = String(label).split('\n');
      g.font = euros
        ? (lines.join('').length > 7 ? '900 36px Arial Black, Arial, sans-serif' : '900 46px Arial Black, Arial, sans-serif')
        : '900 108px Arial Black, Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      lines.forEach((ln, i) => g.fillText(ln, 128, 132 + (i - (lines.length - 1) / 2) * 46));
    });
  }

  function chromeMat() {
    return new THREE.MeshPhongMaterial({ color: 0xd5dbe6, specular: 0xffffff, shininess: 150, emissive: 0x2c333c });
  }

  function mark(o) { o.userData.huella162 = true; return o; }

  function addPole(g, h) {
    const mat = chromeMat();
    const pole = mark(new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.04, h, 12), mat));
    pole.position.y = h / 2;
    g.add(pole);
    const base = mark(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.045, 14), mat));
    base.position.y = 0.022;
    g.add(base);
  }

  function build2021(n) {
    const g = new THREE.Group();
    g.name = 'huellaStand' + n;
    g.userData.huella162 = true;
    g.userData.era = '2021';
    g.userData.n = n;
    addPole(g, 1.08);

    const rim = mark(new THREE.Mesh(
      new THREE.TorusGeometry(0.37, 0.02, 8, 32),
      new THREE.MeshPhongMaterial({ color: 0xf4f7fb, specular: 0xffffff, shininess: 120, emissive: 0xaab2c0 })
    ));
    rim.position.set(0, 1.22, 0);
    g.add(rim);

    const backL = mark(new THREE.Mesh(
      new THREE.CircleGeometry(0.345, 28, Math.PI / 2, Math.PI),
      new THREE.MeshBasicMaterial({ color: 0x14161c, side: THREE.DoubleSide })
    ));
    backL.position.set(0, 1.22, -0.02);
    const backR = mark(new THREE.Mesh(
      new THREE.CircleGeometry(0.345, 28, -Math.PI / 2, Math.PI),
      new THREE.MeshBasicMaterial({ color: 0xd8dce4, side: THREE.DoubleSide })
    ));
    backR.position.set(0, 1.22, -0.02);
    g.add(backL);
    g.add(backR);

    const leftPrize = mark(new THREE.Mesh(
      new THREE.CircleGeometry(0.34, 22, Math.PI / 2, Math.PI),
      new THREE.MeshBasicMaterial({ map: prizeTex('izquierda', ''), side: THREE.DoubleSide })
    ));
    leftPrize.position.set(0, 1.22, -0.008);
    const rightPrize = mark(new THREE.Mesh(
      new THREE.CircleGeometry(0.34, 22, -Math.PI / 2, Math.PI),
      new THREE.MeshBasicMaterial({ map: prizeTex('derecha', ''), side: THREE.DoubleSide })
    ));
    rightPrize.position.set(0, 1.22, -0.008);
    g.add(leftPrize);
    g.add(rightPrize);

    // La cifra va dentro de la moneda compacta; estos rótulos quedan ocultos.
    const leftLabel = mark(new THREE.Mesh(
      new THREE.PlaneGeometry(0.17, 0.07),
      new THREE.MeshBasicMaterial({ map: labelTex(''), transparent: true, side: THREE.DoubleSide, depthWrite: false })
    ));
    leftLabel.position.set(-0.205, 1.22, 0.006);
    leftLabel.visible = false;
    const rightLabel = mark(new THREE.Mesh(
      new THREE.PlaneGeometry(0.17, 0.07),
      new THREE.MeshBasicMaterial({ map: labelTex(''), transparent: true, side: THREE.DoubleSide, depthWrite: false })
    ));
    rightLabel.position.set(0.205, 1.22, 0.006);
    rightLabel.visible = false;
    g.add(leftLabel);
    g.add(rightLabel);

    // Bisagra inferior central: la tapa bascula hacia abajo y hacia fuera.
    const left = new THREE.Group();
    const right = new THREE.Group();
    left.position.set(0, 1.22 - 0.34, 0.012);
    right.position.set(0, 1.22 - 0.34, 0.012);
    const leftDoor = mark(new THREE.Mesh(
      new THREE.CircleGeometry(0.34, 22, Math.PI / 2, Math.PI),
      new THREE.MeshBasicMaterial({ map: halfTex('negra'), side: THREE.DoubleSide })
    ));
    leftDoor.position.y = 0.34;
    const rightDoor = mark(new THREE.Mesh(
      new THREE.CircleGeometry(0.34, 22, -Math.PI / 2, Math.PI),
      new THREE.MeshBasicMaterial({ map: halfTex('blanca'), side: THREE.DoubleSide })
    ));
    rightDoor.position.y = 0.34;
    left.add(leftDoor);
    right.add(rightDoor);
    g.add(left);
    g.add(right);

    const tapa = mark(new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.08, 0.05),
      new THREE.MeshPhongMaterial({ color: 0x9aa0aa, specular: 0xffffff, shininess: 80 })
    ));
    tapa.position.set(0, 1.58, 0.02);
    g.add(tapa);

    const divider = mark(new THREE.Mesh(
      new THREE.BoxGeometry(0.018, 0.66, 0.03),
      new THREE.MeshPhongMaterial({ color: 0xe8eef6, specular: 0xffffff, shininess: 80 })
    ));
    divider.position.set(0, 1.22, 0.02);
    g.add(divider);
    g.userData.divider = divider;

    const cap = mark(new THREE.Mesh(
      new THREE.PlaneGeometry(0.30, 0.18),
      new THREE.MeshBasicMaterial({ map: capTex(n), transparent: true, side: THREE.DoubleSide })
    ));
    cap.position.set(0, 1.66, 0.03);
    g.add(cap);

    g.userData.left = left;
    g.userData.right = right;
    leftPrize.userData.ladoPremio = 'izquierda';
    rightPrize.userData.ladoPremio = 'derecha';
    g.userData.leftPrize = leftPrize;
    g.userData.rightPrize = rightPrize;
    g.userData.leftLabel = leftLabel;
    g.userData.rightLabel = rightLabel;
    g.userData.baseScale = 1.28;
    return g;
  }

  function buildClasica(n) {
    const g = new THREE.Group();
    g.name = 'huellaStand' + n;
    g.userData.huella162 = true;
    g.userData.era = 'clasica';
    g.userData.n = n;

    const blanco = new THREE.MeshPhongMaterial({ color: 0xf7f8fb, specular: 0xffffff, shininess: 70, emissive: 0x2a2e36 });
    const cuerpo = mark(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.20, 0.78, 22), blanco));
    cuerpo.position.y = 0.39;
    g.add(cuerpo);
    const base = mark(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.05, 22), blanco));
    base.position.y = 0.025;
    g.add(base);
    const tapa = mark(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.05, 22), blanco));
    tapa.position.y = 0.80;
    g.add(tapa);

    const azul = mark(new THREE.Mesh(
      new THREE.CircleGeometry(0.16, 24),
      new THREE.MeshBasicMaterial({ color: 0x3cb4ff })
    ));
    azul.rotation.x = -Math.PI / 2;
    azul.position.y = 0.835;
    g.add(azul);
    const haloAzul = mark(new THREE.Mesh(
      new THREE.CircleGeometry(0.20, 24),
      new THREE.MeshBasicMaterial({ color: 0x1a6dff, transparent: true, opacity: 0.45, depthWrite: false })
    ));
    haloAzul.rotation.x = -Math.PI / 2;
    haloAzul.position.y = 0.832;
    g.add(haloAzul);

    const cupula = mark(new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshPhongMaterial({
        color: 0xc8ecff, specular: 0xffffff, shininess: 160, emissive: 0x1a6aaa,
        transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false
      })
    ));
    cupula.position.y = 0.82;
    g.add(cupula);
    const aro = mark(new THREE.Mesh(
      new THREE.TorusGeometry(0.335, 0.016, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0x9ad8ff, transparent: true, opacity: 0.85 })
    ));
    aro.rotation.x = Math.PI / 2;
    aro.position.y = 0.83;
    g.add(aro);

    // Moneda plana dentro de la cúpula. El grupo voltea sobre X: el borde de arriba
    // se va hacia atrás y el de abajo hacia delante, 180° en ~0,5 s.
    const flip = new THREE.Group();
    flip.position.y = 1.04;
    const canto = mark(new THREE.Mesh(
      new THREE.CylinderGeometry(0.155, 0.155, 0.028, 28),
      new THREE.MeshPhongMaterial({ color: 0xe0a010, specular: 0xfff2c0, shininess: 80 })
    ));
    canto.rotation.x = Math.PI / 2;
    flip.add(canto);
    const frente = mark(new THREE.Mesh(
      new THREE.CircleGeometry(0.152, 28),
      new THREE.MeshBasicMaterial({ map: placaTex(n, false), side: THREE.FrontSide })
    ));
    frente.position.z = 0.016;
    flip.add(frente);
    const atras = mark(new THREE.Mesh(
      new THREE.CircleGeometry(0.152, 28),
      new THREE.MeshBasicMaterial({ map: placaTex('500 €', true), side: THREE.FrontSide })
    ));
    atras.position.z = -0.016;
    atras.rotation.y = Math.PI;
    flip.add(atras);
    g.add(flip);

    g.userData.flip = flip;
    g.userData.atras = atras;
    return g;
  }

  function hideOldPedestals(root, spots) {
    if (!root) return;
    root.traverse((o) => {
      if (!o.isMesh || o.userData.huella162) return;
      const p = o.getWorldPosition(new THREE.Vector3());
      for (const s of spots) {
        const dx = p.x - s.x, dz = p.z - s.z;
        if (dx * dx + dz * dz < 0.30 && p.y > s.y + 0.12 && p.y < s.y + 1.9) {
          const geo = o.geometry && o.geometry.type;
          if (geo === 'LatheGeometry' || geo === 'SphereGeometry' || geo === 'PlaneGeometry' || geo === 'CylinderGeometry' || geo === 'BoxGeometry') {
            if ((o.scale.x || 1) < 1.2) o.visible = false;
          }
        }
      }
    });
  }

  function clearStands() {
    stands.splice(0).forEach((s) => { try { s.parent && s.parent.remove(s); } catch (x) { } });
    mountedKey = '';
  }

  function place() {
    const e = eng();
    if (!e || !e.studio || !e.studio.holes || e.studio.holes.length < 11) return false;
    if (!THREE) {
      const a = api();
      THREE = (a && a.T) || W.THREE;
    }
    if (!THREE) return false;
    const root = e.studio.root || e.scene;
    if (!root) return false;
    const key = etapaId() + ':' + (root.uuid || 'studio');
    if (mountedKey === key && stands.length === 10) return true;
    clearStands();

    const clasica = esClasica();
    const spots = [];
    for (let n = 1; n <= 10; n++) {
      const hole = e.studio.holes[n];
      if (!hole || !hole.pos) continue;
      const pos = hole.pos;
      const inward = new THREE.Vector3(-pos.x, 0, -pos.z);
      if (inward.lengthSq() < 1e-4) inward.set(0, 0, 1);
      inward.normalize();
      const stand = clasica ? buildClasica(n) : build2021(n);
      const dist = (hole.r || 0.6) + 0.55;
      stand.position.set(pos.x + inward.x * dist, pos.y, pos.z + inward.z * dist);
      stand.lookAt(new THREE.Vector3(0, pos.y + 1.2, 0));
      stand.scale.setScalar(1.28);
      stand.userData.baseY = stand.rotation.y;
      root.add(stand);
      stands.push(stand);
      spots.push({
        x: pos.x + inward.x * ((hole.r || 0.6) + 0.28),
        y: pos.y,
        z: pos.z + inward.z * ((hole.r || 0.6) + 0.28)
      });
    }
    hideOldPedestals(root, spots);
    mountedKey = key;
    if (W.__huellas162) {
      W.__huellas162.stands = stands;
      W.__huellas162.era = clasica ? 'clasica' : '2021';
    }
    return stands.length === 10;
  }

  function setMap(mesh, tex) {
    if (!mesh || !THREE) return;
    const mat = mesh.material;
    if (mat.map) mat.map.dispose();
    mat.map = tex;
    mat.needsUpdate = true;
  }

  function setPrize(mesh, label, texto) {
    const lado = mesh && mesh.userData && mesh.userData.ladoPremio;
    if (mesh) setMap(mesh, prizeTex(lado || 'izquierda', texto));
    if (label) { label.visible = false; setMap(label, labelTex(texto)); }
  }

  function setEuros(n, texto) {
    const s = stands[n - 1];
    if (!s || !THREE || s.userData.era !== 'clasica') return;
    setMap(s.userData.atras, placaTex(texto, true));
  }

  function enfocar(n) {
    const e = eng();
    const a = api();
    const s = stands[(n || 1) - 1];
    if (!e || !e.cut || !a || !a.T || !s) return;
    const p = s.position;
    const len = Math.hypot(p.x, p.z) || 1;
    const ix = -p.x / len, iz = -p.z / len;
    try {
      const alto = s.userData.era === 'clasica' ? 1.15 : 1.38;
      e.cut(
        new a.T.Vector3(p.x + ix * 1.85, p.y + alto + 0.35, p.z + iz * 1.85),
        new a.T.Vector3(p.x, p.y + alto, p.z)
      );
    } catch (x) { }
  }

  function overlayGrande() {
    const nodes = document.querySelectorAll('#stageBox .spr, #stageBox img, #stageBox canvas');
    for (const el of nodes) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) continue;
      const r = el.getBoundingClientRect();
      if (r.width > 90 && r.height > 90) return true;
    }
    return false;
  }

  function audioCtx() {
    try {
      const a = api();
      const k = (a && a.K) || W.__sintK;
      if (k && k.ctx) return k.ctx;
    } catch (e) { }
    return null;
  }

  function tono(freq, dur, tipo, vol) {
    const ctx = audioCtx();
    if (!ctx) return;
    try {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = tipo || 'sine';
      o.frequency.value = freq;
      g.gain.value = vol || 0.08;
      o.connect(g); g.connect(ctx.destination);
      const t = ctx.currentTime;
      g.gain.setValueAtTime(vol || 0.08, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.start(t); o.stop(t + dur);
    } catch (e) { }
  }

  function swooshDing() {
    tono(180, 0.18, 'sawtooth', 0.05);
    setTimeout(() => tono(880, 0.22, 'triangle', 0.07), 70);
    setTimeout(() => tono(1320, 0.28, 'sine', 0.05), 120);
    try {
      const a = api();
      if (a && a.K && a.K.play) a.K.play('saltar@Moeda1');
    } catch (e) { }
  }

  function pulsoTension(stand) {
    tono(90, 0.35, 'sine', 0.04);
    if (!stand) return;
    const s0 = stand.scale.x || 1.28;
    stand.scale.setScalar(s0 * 1.04);
    setTimeout(() => { try { stand.scale.setScalar(s0); } catch (e) { } }, 220);
  }

  function aplausoGrande(txt) {
    const t = String(txt || '');
    if (!/50\.000|25\.000|15\.000|100\.000|doble|×\s*2|x2|×\s*5/i.test(t)) return;
    try { W.__fiel161 && W.__fiel161.publico && W.__fiel161.publico('aplauso', 2.4); } catch (e) { }
  }

  function valorDeTexto(txt) {
    const t = String(txt || '');
    if (/pierdes todo/i.test(t)) return 'cero';
    if (/mitad|÷\s*2/i.test(t)) return 'mitad';
    if (/doble|\bx2\b|×\s*2/i.test(t)) return 'doble';
    if (/comodín|vida extra/i.test(t)) return 'vida';
    if (/1\s*€|1 euro|1 punto/i.test(t)) return '+1';
    const n = t.replace(/[^\d]/g, '');
    return n ? ('+' + n) : t;
  }

  function revelar(n, lado, elegidoTxt, otroTxt) {
    if (!place()) return;
    const s = stands[(n || 1) - 1];
    if (!s) return;
    enfocar(n || 1);
    if (s.userData.era === 'clasica') {
      if (s.userData.flip) s.userData.flip.rotation.x = 0;
      if (elegidoTxt) setEuros(n, elegidoTxt);
      anim = { stand: s, t0: performance.now(), kind: 'voltea', dur: 500 };
      tick();
      return;
    }
    // izquierda = negra, derecha = blanca
    const elegidaIzq = (lado || ladoElegido) === 'negra' || lado === 'izquierda';
    if (s.userData.left) { s.userData.left.rotation.x = 0; s.userData.left.rotation.z = 0; }
    if (s.userData.right) { s.userData.right.rotation.x = 0; s.userData.right.rotation.z = 0; }
    if (s.userData.divider) s.userData.divider.visible = true;
    const izqTxt = elegidaIzq ? (elegidoTxt || '') : (otroTxt || '');
    const derTxt = elegidaIzq ? (otroTxt || '') : (elegidoTxt || '');
    setPrize(s.userData.leftPrize, s.userData.leftLabel, izqTxt);
    setPrize(s.userData.rightPrize, s.userData.rightLabel, derTxt);
    try {
      if (W.__mec188) {
        W.__mec188.marcar(n, 'izquierda');
        W.__mec188.marcar(n, 'derecha');
        const v = valorDeTexto(elegidoTxt);
        W.__pantalla188 && W.__pantalla188.especial && W.__pantalla188.especial(v);
        W.__pantalla188 && W.__pantalla188.sync && W.__pantalla188.sync();
      }
    } catch (e) { }
    pulsoTension(s);
    anim = {
      stand: s, t0: performance.now() + 380, kind: 'abre', dur: 2800,
      first: elegidaIzq ? 'left' : 'right',
      second: elegidaIzq ? 'right' : 'left',
      son1: false, son2: false,
      txt1: elegidoTxt, txt2: otroTxt
    };
    tick();
  }

  function ease(u) { return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }

  function tick() {
    if (raf) return;
    const step = () => {
      raf = 0;
      if (!anim) return;
      const s = anim.stand;
      const u = Math.min(1, (performance.now() - anim.t0) / anim.dur);
      if (anim.kind === 'voltea' && s.userData.flip) {
        // 180° sobre el eje horizontal: arriba hacia atrás, abajo hacia delante
        const k = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        s.userData.flip.rotation.x = -k * Math.PI;
      } else if (anim.kind === 'abre') {
        if (performance.now() < anim.t0) { raf = requestAnimationFrame(step); return; }
        const open = 1.05; // ~60°, dentro de 55–65°
        const a = u < 0.32 ? ease(u / 0.32) : 1;
        const b = u < 0.58 ? 0 : ease(Math.min(1, (u - 0.58) / 0.32));
        const first = s.userData[anim.first];
        const second = s.userData[anim.second];
        if (first) {
          first.rotation.x = a * open;
          first.rotation.z = (anim.first === 'left' ? -1 : 1) * a * 0.18;
        }
        if (second) {
          second.rotation.x = b * open;
          second.rotation.z = (anim.second === 'left' ? -1 : 1) * b * 0.18;
        }
        if (s.userData.divider) s.userData.divider.visible = a < 0.12;
        if (a > 0.08 && !anim.son1) { anim.son1 = true; swooshDing(); aplausoGrande(anim.txt1); }
        if (b > 0.08 && !anim.son2) { anim.son2 = true; swooshDing(); aplausoGrande(anim.txt2); }
      }
      if (u < 1) raf = requestAnimationFrame(step);
      else anim = null;
    };
    raf = requestAnimationFrame(step);
  }

  function limpia(txt) {
    return String(txt || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function parse2021(toast) {
    const dos = /Has ganado\s+(.+?)\s+\+\s+(.+?)\s+\(los 2 lados\)/i.exec(toast);
    if (dos) return { elegido: dos[1].trim(), otro: dos[2].trim() };
    const otro = /Al otro lado había:\s*(.+)$/i.exec(toast);
    const ganado = /Has ganado\s+(.+?)(?:\s+Al otro lado había:|$)/i.exec(toast);
    if (!ganado) return null;
    let elegido = ganado[1].replace(/\s+Al otro lado había:.*$/i, '').trim();
    elegido = elegido.replace(/\s+✨.*$/, '').replace(/\s+Total de la moneda:.*$/i, '').trim();
    return { elegido, otro: otro ? otro[1].trim() : '' };
  }

  let lastToast = '';
  let lastBubble = '';
  let pending = 0;
  function lanzar(fn) {
    const token = ++pending;
    const t0 = Date.now();
    const go = () => {
      if (token !== pending) return;
      if (overlayGrande() && Date.now() - t0 < 2600) { setTimeout(go, 90); return; }
      fn();
    };
    go();
  }

  function watchReveal() {
    const bubble = document.getElementById('bubble');
    const btxt = bubble && !bubble.classList.contains('hidden') ? limpia(bubble.innerText) : '';
    if (btxt && btxt !== lastBubble) {
      lastBubble = btxt;
      const op = /oponente número\s*(\d+)/i.exec(btxt);
      if (op) ultimoRival = +op[1];
    }
    const hint = (document.getElementById('hint') || {}).textContent || '';
    const hn = /trampilla\s*(\d+)/i.exec(hint);
    if (hn) ultimoRival = +hn[1];

    const toastEl = document.getElementById('toast');
    const toast = toastEl && !toastEl.classList.contains('hidden') ? limpia(toastEl.innerText) : '';
    if (!toast || toast === lastToast) return;
    lastToast = toast;

    const clas = /Trampilla\s*(\d+)\s*:\s*(.+)$/i.exec(toast);
    if (clas) {
      const n = +clas[1], txt = clas[2].trim();
      lanzar(() => revelar(n, null, txt));
      return;
    }
    if (esClasica()) return;
    const parsed = parse2021(toast);
    if (parsed) {
      const n = ultimoRival, lado = ladoElegido;
      lanzar(() => revelar(n, lado, parsed.elegido, parsed.otro));
    }
  }

  document.addEventListener('pointerdown', (ev) => {
    const hint = (document.getElementById('hint') || {}).textContent || '';
    if (!/lado de la moneda|Elige un lado|huella/i.test(hint)) return;
    if (esClasica()) return;
    ladoElegido = ev.clientX < innerWidth / 2 ? 'negra' : 'blanca';
    const nM = /trampilla\s*(\d+)/i.exec(hint);
    if (nM) ultimoRival = +nM[1];
  }, true);

  addEventListener('keydown', (ev) => {
    const hint = (document.getElementById('hint') || {}).textContent || '';
    if (!/lado de la moneda|Elige un lado/i.test(hint) || esClasica()) return;
    if (ev.key === 'ArrowLeft') ladoElegido = 'negra';
    if (ev.key === 'ArrowRight') ladoElegido = 'blanca';
  });

  W.__huellas162 = {
    place, revelar, setEuros, stands,
    count: () => stands.length,
    era: esClasica() ? 'clasica' : '2021',
    version: '1.62',
    setRival: (n) => { ultimoRival = n; },
    setLado: (l) => { ladoElegido = l; },
    estado: (n) => {
      const s = stands[(n || 1) - 1];
      if (!s) return null;
      return {
        era: s.userData.era,
        flip: s.userData.flip ? s.userData.flip.rotation.x : null,
        left: s.userData.left ? s.userData.left.rotation.x : null,
        right: s.userData.right ? s.userData.right.rotation.x : null
      };
    }
  };

  const boot = () => { try { place(); watchReveal(); } catch (e) { } };
  setInterval(boot, 200);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  const toastEl = document.getElementById('toast');
  if (toastEl && W.MutationObserver) {
    new MutationObserver(() => { try { watchReveal(); } catch (e) { } })
      .observe(toastEl, { attributes: true, childList: true, subtree: true, characterData: true });
  }
})();
