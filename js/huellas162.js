/* v1.62 / v1.88 · Pedestales 3D numerados (1-10) delante de cada trampilla.
   Clásica (2011–feb 2021): cilindro blanco, cúpula transparente iluminada en azul,
   moneda amarilla con el número; volteo de 180° sobre el eje horizontal (~0,5 s)
   hasta la cara naranja con el premio.
   2021: parquímetro circular con lamas; izquierda huella negra, derecha huella blanca.
   Cada tapa bascula ~52° hacia fuera desde la bisagra inferior
   y deja ver una moneda circular (~42 % del diámetro) del mismo color que la pirámide:
   dorado para importes y 1 €, verde para comodín y × 2, rojo para ÷ 2 y LO PIERDES TODO.
   El disco mide ~1/3 del ancho de la trampilla y queda a la altura de la cadera. */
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

  // Suela de zapato nítida: planta ovalada, arco estrecho, corte fino y tacón en D.
  function suela(g, cx, cy, s, fill, stroke) {
    g.save();
    g.translate(cx, cy);
    g.scale(s, s);
    g.fillStyle = fill;
    g.strokeStyle = stroke || fill;
    // La huella blanca lleva un borde gris más marcado para leerse de lejos.
    g.lineWidth = stroke && stroke !== fill ? 2.35 : 1.15;
    g.lineJoin = 'round';
    g.lineCap = 'round';
    // Planta / puntera
    g.beginPath();
    g.moveTo(0, -52);
    g.bezierCurveTo(17, -52, 25, -40, 24, -24);
    g.bezierCurveTo(23, -12, 13, -4, 11, 4);
    g.bezierCurveTo(10, 8, 11, 11, 11, 13);
    g.lineTo(-11, 13);
    g.bezierCurveTo(-11, 11, -10, 8, -11, 4);
    g.bezierCurveTo(-13, -4, -23, -12, -24, -24);
    g.bezierCurveTo(-25, -40, -17, -52, 0, -52);
    g.closePath();
    g.fill();
    if (stroke) g.stroke();
    // Tacón en D, con un corte fino respecto a la planta
    g.beginPath();
    g.moveTo(-13, 18);
    g.lineTo(13, 18);
    g.bezierCurveTo(15.5, 18, 16.5, 22, 16.5, 29);
    g.bezierCurveTo(16.5, 43, 9, 52, 0, 52);
    g.bezierCurveTo(-9, 52, -16.5, 43, -16.5, 29);
    g.bezierCurveTo(-16.5, 22, -15.5, 18, -13, 18);
    g.closePath();
    g.fill();
    if (stroke) g.stroke();
    g.restore();
  }

  // CircleGeometry UV usa la caja del círculo entero: cada mitad solo muestrea su lado del lienzo.
  // v1.88: lamas grises; izquierda suela negra, derecha suela blanca con borde gris.
  function halfTex(lado) {
    return canvasTex(512, 512, (g) => {
      const left = lado === 'negra';
      g.fillStyle = '#d5d8de';
      g.fillRect(0, 0, 512, 512);
      for (let y = 16; y < 500; y += 22) {
        g.fillStyle = '#eceef2';
        g.fillRect(10, y, 492, 10);
        g.fillStyle = 'rgba(120,126,138,0.45)';
        g.fillRect(10, y + 10, 492, 4);
      }
      const cx = left ? 156 : 356;
      if (left) suela(g, cx, 268, 2.15, '#080808', '#080808');
      else suela(g, cx, 268, 2.15, '#F2F4F7', '#66707C');
      g.fillStyle = '#c5c9d2';
      g.fillRect(left ? 500 : 0, 0, 12, 512);
      // Muesca superior central para encajar el bloque trapecial del número.
      g.clearRect(left ? 214 : 256, 0, 42, 36);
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

  function tonoMoneda(texto) {
    const t = String(texto || '');
    if (/pierdes todo|mitad|÷\s*2/i.test(t)) return 'rojo';
    if (/comodín|vida extra|doble comod|×\s*2|\bx2\b|doble de tus|el doble/i.test(t)) return 'verde';
    return 'oro';
  }

  function lineasMoneda(texto) {
    const t = String(texto || '').replace(/\s+/g, ' ').trim();
    if (!t) return [];
    if (/pierdes todo/i.test(t)) return ['LO', 'PIERDES', 'TODO'];
    if (/doble comod/i.test(t)) return ['DOBLE', 'COMODÍN'];
    if (/comodín|vida extra/i.test(t)) return ['COMODÍN', 'EXTRA'];
    if (/mitad|÷\s*2/i.test(t)) return ['÷ 2'];
    if (/quíntuple|×\s*5|x5/i.test(t)) return ['× 5'];
    if (/doble|\bx2\b|×\s*2/i.test(t)) return ['× 2'];
    if (/huella de oro/i.test(t)) return ['HUELLA', 'DE ORO'];
    if (/15 segundos|\+15/i.test(t)) return ['+15 s'];
    if (/^1\s*€?$|1 euro|\+1$/i.test(t)) return ['1 €'];
    const n = t.match(/\d{1,3}(?:\.\d{3})+|\d+/);
    if (n) return [n[0]];
    return [t];
  }

  function pintaDivision2(g, cx, cy, size, fill, stroke) {
    const barW = size * 0.78;
    const barH = Math.max(4, size * 0.13);
    const dotR = Math.max(3.2, size * 0.12);
    const sep = size * 0.30;
    const hueco = size * 0.22;
    g.font = '900 ' + Math.round(size) + 'px Arial Black, Arial, sans-serif';
    const dosW = g.measureText('2').width;
    const total = barW + hueco + dosW;
    const sx = cx - total / 2 + barW / 2;
    const tx = cx + total / 2 - dosW / 2;
    const marca = (color, crece) => {
      g.fillStyle = color;
      g.fillRect(sx - barW / 2 - crece, cy - barH / 2 - crece * 0.4, barW + crece * 2, barH + crece * 0.8);
      g.beginPath(); g.arc(sx, cy - sep, dotR + crece * 0.45, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(sx, cy + sep, dotR + crece * 0.45, 0, Math.PI * 2); g.fill();
    };
    if (stroke) marca(stroke, 2.2);
    marca(fill, 0);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    if (stroke) {
      g.lineWidth = 5;
      g.strokeStyle = stroke;
      g.lineJoin = 'round';
      g.strokeText('2', tx, cy + 1);
    }
    g.fillStyle = fill;
    g.fillText('2', tx, cy + 1);
  }

  // Moneda circular 1:1. El color coincide con la pirámide del videowall.
  function monedaTex(texto) {
    return canvasTex(256, 256, (g) => {
      g.clearRect(0, 0, 256, 256);
      const lines = lineasMoneda(texto);
      if (!lines.length) return;
      const tono = tonoMoneda(texto);
      const cx = 128, cy = 128, r = 118;
      const grd = g.createRadialGradient(cx - 28, cy - 32, 10, cx, cy, r);
      if (tono === 'verde') {
        grd.addColorStop(0, '#9dff78');
        grd.addColorStop(0.55, '#2fbf3a');
        grd.addColorStop(1, '#0d7a22');
      } else if (tono === 'rojo') {
        grd.addColorStop(0, '#ff6a62');
        grd.addColorStop(0.55, '#e1262c');
        grd.addColorStop(1, '#9a1018');
      } else {
        grd.addColorStop(0, '#fff3b0');
        grd.addColorStop(0.5, '#ffc21a');
        grd.addColorStop(1, '#d08900');
      }
      g.fillStyle = grd;
      g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
      g.lineWidth = 8;
      g.strokeStyle = tono === 'verde' ? '#085816' : (tono === 'rojo' ? '#7a0c12' : '#8a5600');
      g.stroke();
      g.beginPath(); g.arc(cx, cy, r - 10, 0, Math.PI * 2);
      g.lineWidth = 3;
      g.strokeStyle = tono === 'oro' ? 'rgba(255,248,210,.85)' : 'rgba(255,255,255,.35)';
      g.stroke();
      const oscuro = tono === 'oro';
      g.fillStyle = oscuro ? '#1a0e00' : '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const largo = Math.max.apply(null, lines.map((ln) => ln.length));
      let size = lines.length >= 3 ? 34 : (lines.length === 2 ? 36 : (largo > 5 ? 40 : 52));
      g.font = '900 ' + size + 'px Arial Black, Arial, sans-serif';
      while (size > 18 && lines.some((ln) => g.measureText(ln).width > 168)) {
        size -= 2;
        g.font = '900 ' + size + 'px Arial Black, Arial, sans-serif';
      }
      const paso = lines.length >= 3 ? size + 4 : size + 8;
      if (!oscuro) {
        g.lineWidth = 5;
        g.strokeStyle = tono === 'rojo' ? '#5a080c' : '#064010';
        g.lineJoin = 'round';
      }
      lines.forEach((ln, i) => {
        const yy = cy + (i - (lines.length - 1) / 2) * paso;
        if (/^÷\s*2$/.test(ln)) {
          pintaDivision2(g, cx, yy, Math.max(size, 64), '#ffffff', tono === 'rojo' ? '#5a080c' : '#064010');
          return;
        }
        if (!oscuro) g.strokeText(ln, cx, yy);
        g.fillText(ln, cx, yy);
      });
    });
  }

  function prizeTex(lado, texto) {
    return canvasTex(512, 512, (g) => {
      g.fillStyle = lado === 'derecha' ? '#d8dce4' : '#14161c';
      g.fillRect(0, 0, 512, 512);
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
    // El poste queda detrás del borde inferior del disco, como en el plató real.
    pole.position.z = -0.028;
    g.add(pole);
    const base = mark(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.045, 14), mat));
    base.position.y = 0.022;
    base.position.z = -0.028;
    g.add(base);
  }

  function build2021(n) {
    const g = new THREE.Group();
    g.name = 'huellaStand' + n;
    g.userData.huella162 = true;
    g.userData.era = '2021';
    g.userData.n = n;
    // Disco a la altura de la cadera/raíl: el oponente se ve entero de cintura para arriba.
    const DY = 1.02, DR = 0.205, BIS = DY - DR;
    addPole(g, DY - DR + 0.04);

    const rim = mark(new THREE.Mesh(
      new THREE.TorusGeometry(DR + 0.012, 0.012, 8, 32),
      new THREE.MeshPhongMaterial({ color: 0xf4f7fb, specular: 0xffffff, shininess: 120, emissive: 0xaab2c0 })
    ));
    rim.position.set(0, DY, 0);
    g.add(rim);

    const backL = mark(new THREE.Mesh(
      new THREE.CircleGeometry(DR - 0.012, 28, Math.PI / 2, Math.PI),
      new THREE.MeshBasicMaterial({ color: 0x14161c, side: THREE.DoubleSide })
    ));
    backL.position.set(0, DY, -0.02);
    const backR = mark(new THREE.Mesh(
      new THREE.CircleGeometry(DR - 0.012, 28, -Math.PI / 2, Math.PI),
      new THREE.MeshBasicMaterial({ color: 0xd8dce4, side: THREE.DoubleSide })
    ));
    backR.position.set(0, DY, -0.02);
    g.add(backL);
    g.add(backR);

    const leftPrize = mark(new THREE.Mesh(
      new THREE.CircleGeometry(DR - 0.014, 22, Math.PI / 2, Math.PI),
      new THREE.MeshBasicMaterial({ map: prizeTex('izquierda', ''), side: THREE.DoubleSide })
    ));
    leftPrize.position.set(0, DY, -0.008);
    const rightPrize = mark(new THREE.Mesh(
      new THREE.CircleGeometry(DR - 0.014, 22, -Math.PI / 2, Math.PI),
      new THREE.MeshBasicMaterial({ map: prizeTex('derecha', ''), side: THREE.DoubleSide })
    ));
    rightPrize.position.set(0, DY, -0.008);
    g.add(leftPrize);
    g.add(rightPrize);

    // Monedas circulares independientes: no se recortan contra el semicírculo.
    const coinR = DR * 0.42;
    const leftCoin = mark(new THREE.Mesh(
      new THREE.CircleGeometry(coinR, 36),
      new THREE.MeshBasicMaterial({ map: monedaTex(''), transparent: true, side: THREE.DoubleSide, depthWrite: false })
    ));
    leftCoin.position.set(-DR * 0.46, DY + DR * 0.16, -0.002);
    leftCoin.visible = false;
    const rightCoin = mark(new THREE.Mesh(
      new THREE.CircleGeometry(coinR, 36),
      new THREE.MeshBasicMaterial({ map: monedaTex(''), transparent: true, side: THREE.DoubleSide, depthWrite: false })
    ));
    rightCoin.position.set(DR * 0.46, DY + DR * 0.16, -0.002);
    rightCoin.visible = false;
    g.add(leftCoin);
    g.add(rightCoin);

    // La cifra va dentro de la moneda compacta; estos rótulos quedan ocultos.
    const leftLabel = mark(new THREE.Mesh(
      new THREE.PlaneGeometry(0.10, 0.04),
      new THREE.MeshBasicMaterial({ map: labelTex(''), transparent: true, side: THREE.DoubleSide, depthWrite: false })
    ));
    leftLabel.position.set(-0.12, DY, 0.006);
    leftLabel.visible = false;
    const rightLabel = mark(new THREE.Mesh(
      new THREE.PlaneGeometry(0.10, 0.04),
      new THREE.MeshBasicMaterial({ map: labelTex(''), transparent: true, side: THREE.DoubleSide, depthWrite: false })
    ));
    rightLabel.position.set(0.12, DY, 0.006);
    rightLabel.visible = false;
    g.add(leftLabel);
    g.add(rightLabel);

    // Bisagra inferior central: la tapa bascula hacia abajo y hacia fuera.
    const left = new THREE.Group();
    const right = new THREE.Group();
    left.position.set(0, BIS, 0.012);
    right.position.set(0, BIS, 0.012);
    const leftDoor = mark(new THREE.Mesh(
      new THREE.CircleGeometry(DR - 0.014, 22, Math.PI / 2, Math.PI),
      new THREE.MeshBasicMaterial({ map: halfTex('negra'), side: THREE.DoubleSide, transparent: true })
    ));
    leftDoor.position.y = DR;
    const rightDoor = mark(new THREE.Mesh(
      new THREE.CircleGeometry(DR - 0.014, 22, -Math.PI / 2, Math.PI),
      new THREE.MeshBasicMaterial({ map: halfTex('blanca'), side: THREE.DoubleSide, transparent: true })
    ));
    rightDoor.position.y = DR;
    left.add(leftDoor);
    right.add(rightDoor);
    g.add(left);
    g.add(right);

    const tapa = mark(new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.045, 0.03),
      new THREE.MeshPhongMaterial({ color: 0x9aa0aa, specular: 0xffffff, shininess: 80 })
    ));
    tapa.position.set(0, DY + DR + 0.028, 0.02);
    g.add(tapa);

    const divider = mark(new THREE.Mesh(
      new THREE.BoxGeometry(0.012, DR * 2 - 0.02, 0.02),
      new THREE.MeshPhongMaterial({ color: 0xe8eef6, specular: 0xffffff, shininess: 80 })
    ));
    divider.position.set(0, DY, 0.02);
    g.add(divider);
    g.userData.divider = divider;

    const cap = mark(new THREE.Mesh(
      new THREE.PlaneGeometry(0.16, 0.10),
      new THREE.MeshBasicMaterial({ map: capTex(n), transparent: true, side: THREE.DoubleSide })
    ));
    cap.position.set(0, DY + DR + 0.078, 0.03);
    g.add(cap);
    g.userData.discoY = DY;
    g.userData.discoR = DR;
    g.userData.bisagra = BIS;

    g.userData.left = left;
    g.userData.right = right;
    leftPrize.userData.ladoPremio = 'izquierda';
    rightPrize.userData.ladoPremio = 'derecha';
    g.userData.leftPrize = leftPrize;
    g.userData.rightPrize = rightPrize;
    g.userData.leftCoin = leftCoin;
    g.userData.rightCoin = rightCoin;
    g.userData.leftLabel = leftLabel;
    g.userData.rightLabel = rightLabel;
    g.userData.baseScale = 1;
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
      stand.lookAt(new THREE.Vector3(0, pos.y + (clasica ? 1.2 : 0.9), 0));
      // El parquímetro queda vertical: la apertura de 52° se mide desde la vertical real.
      if (!clasica) { stand.rotation.x = 0; stand.rotation.z = 0; }
      if (clasica) stand.scale.setScalar(1.28);
      else {
        const diamTrap = (hole.r || 0.62) * 2;
        const diamDisco = (stand.userData.discoR || 0.205) * 2;
        stand.scale.setScalar((diamTrap * 0.33) / diamDisco);
      }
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

  function setPrize(mesh, label, texto, coin) {
    const lado = mesh && mesh.userData && mesh.userData.ladoPremio;
    if (mesh) setMap(mesh, prizeTex(lado || 'izquierda', texto));
    if (coin) {
      const hay = !!String(texto || '').trim();
      coin.visible = hay;
      if (hay) setMap(coin, monedaTex(texto));
    }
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
      const alto = s.userData.era === 'clasica' ? 1.15 : 0.92;
      const dist = s.userData.era === 'clasica' ? 1.85 : 1.15;
      e.cut(
        new a.T.Vector3(p.x + ix * dist, p.y + alto + 0.22, p.z + iz * dist),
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

  function clackMetal() {
    const ctx = audioCtx();
    if (!ctx) { tono(920, 0.06, 'square', 0.05); return; }
    try {
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      o.type = 'square';
      o.frequency.setValueAtTime(1480, t);
      o.frequency.exponentialRampToValueAtTime(420, t + 0.05);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.09, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.08);
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.04), ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const f = ctx.createBiquadFilter();
      f.type = 'highpass'; f.frequency.value = 1800;
      const ng = ctx.createGain(); ng.gain.value = 0.07;
      src.connect(f); f.connect(ng); ng.connect(ctx.destination);
      src.start(t);
    } catch (e) { tono(920, 0.06, 'square', 0.05); }
  }

  function fanfarriaPremio() {
    [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tono(f, 0.16, 'triangle', 0.07), i * 70));
    try { W.__fiel161 && W.__fiel161.publico && W.__fiel161.publico('aplauso', 2.2); } catch (e) { }
  }

  function acordeCastigo() {
    [392, 311, 247, 185].forEach((f, i) => setTimeout(() => tono(f, 0.28, 'sawtooth', 0.045), i * 90));
    try { W.__fiel161 && W.__fiel161.publico && W.__fiel161.publico('ooh', 1.1); } catch (e) { }
  }

  function sonidoTapa(txt) {
    clackMetal();
    const t = String(txt || '');
    setTimeout(() => {
      if (/pierdes todo|mitad|÷\s*2|\b1\s*€|1 euro/i.test(t)) acordeCastigo();
      else if (t) fanfarriaPremio();
    }, 80);
  }

  function swooshDing() {
    clackMetal();
  }

  function pulsoTension(stand) {
    // Suspense rítmico antes de abrir.
    tono(90, 0.22, 'sine', 0.045);
    setTimeout(() => tono(118, 0.16, 'sine', 0.04), 160);
    setTimeout(() => tono(90, 0.22, 'sine', 0.045), 320);
    setTimeout(() => tono(132, 0.16, 'sine', 0.04), 480);
    setTimeout(() => tono(86, 0.24, 'sine', 0.05), 640);
    if (!stand) return;
    const s0 = stand.scale.x || 1;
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
    const bis = s.userData.bisagra || 0.635;
    if (s.userData.left) { s.userData.left.rotation.x = 0; s.userData.left.rotation.z = 0; s.userData.left.position.x = 0; s.userData.left.position.y = bis; }
    if (s.userData.right) { s.userData.right.rotation.x = 0; s.userData.right.rotation.z = 0; s.userData.right.position.x = 0; s.userData.right.position.y = bis; }
    if (s.userData.divider) s.userData.divider.visible = true;
    const izqTxt = elegidaIzq ? (elegidoTxt || '') : (otroTxt || '');
    const derTxt = elegidaIzq ? (otroTxt || '') : (elegidoTxt || '');
    setPrize(s.userData.leftPrize, s.userData.leftLabel, izqTxt, s.userData.leftCoin);
    setPrize(s.userData.rightPrize, s.userData.rightLabel, derTxt, s.userData.rightCoin);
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
      stand: s, t0: performance.now() + 760, kind: 'abre', dur: 2800,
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
        // ~52° hacia fuera desde la vertical: derecha ~1:45, izquierda ~10:15.
        const open = 52 * Math.PI / 180;
        const a = u < 0.32 ? ease(u / 0.32) : 1;
        const b = u < 0.58 ? 0 : ease(Math.min(1, (u - 0.58) / 0.32));
        const first = s.userData[anim.first];
        const second = s.userData[anim.second];
        const baseY = s.userData.bisagra || 0.635;
        if (first) {
          first.rotation.x = 0;
          first.rotation.z = (anim.first === 'left' ? 1 : -1) * a * open;
          first.position.x = 0;
          first.position.y = baseY;
        }
        if (second) {
          second.rotation.x = 0;
          second.rotation.z = (anim.second === 'left' ? 1 : -1) * b * open;
          second.position.x = 0;
          second.position.y = baseY;
        }
        if (s.userData.divider) s.userData.divider.visible = a < 0.12;
        if (a > 0.08 && !anim.son1) { anim.son1 = true; sonidoTapa(anim.txt1); }
        if (b > 0.08 && !anim.son2) { anim.son2 = true; sonidoTapa(anim.txt2); }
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
    enfocar,
    cerrar: (n) => {
      const s = stands[(n || 1) - 1];
      if (!s) return;
      const bis = s.userData.bisagra || 0.635;
      ['left', 'right'].forEach((k) => {
        if (!s.userData[k]) return;
        s.userData[k].rotation.x = 0;
        s.userData[k].rotation.z = 0;
        s.userData[k].position.x = 0;
        s.userData[k].position.y = bis;
      });
      if (s.userData.leftCoin) s.userData.leftCoin.visible = false;
      if (s.userData.rightCoin) s.userData.rightCoin.visible = false;
    },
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
        left: s.userData.left ? s.userData.left.rotation.z : null,
        right: s.userData.right ? s.userData.right.rotation.z : null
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
