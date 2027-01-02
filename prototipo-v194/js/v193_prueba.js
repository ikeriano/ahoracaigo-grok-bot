/* ¡Ahora Caigo! v1.93 de prueba
   Todo lo de la hoja de ruta, marcado 🆕 INVENTADO y APAGADO por defecto:
   - Karlos Arguiñano como personaje (mismo estilo monigote del plató, con chaquetilla de cocinero y bigote)
   - Sala de Vídeos: vídeo original intacto o pantalla gigante 3D en el plató real + Subir mi vídeo + ¿Quién sale en el vídeo?
   - Comentarios naturales con voces de España (Piper es_ES) y reacciones al verse a sí mismos
   - Personalizar cabecera + logo propio (siempre termina con el barrido real del plató 3D)
   - Pruebas nuevas: Duelo Relámpago, Ronda de Vídeo Sorpresa, Palabra Encadenada
   - Más premios hasta 400.000 €
   - Modo Presentador muy mejorado
   - Que todos hablen más y digan más nombres
*/
(function () {
  'use strict';
  var D = document;
  var W = window;
  var KEYS = {
    karlos: 'ac_v193_karlos', videos: 'ac_v193_videos', cabecera: 'ac_v193_cabecera',
    pruebas: 'ac_v193_pruebas', premios: 'ac_v193_premios', presentador: 'ac_v193_presentador', hablar: 'ac_v193_hablar'
  };
  function on(k) { try { return localStorage.getItem(KEYS[k]) === '1'; } catch (e) { return false; } }
  function setOn(k, v) { try { localStorage.setItem(KEYS[k], v ? '1' : '0'); } catch (e) { } }
  function eng() { try { return W.__eng || (W.__ac159 && W.__ac159().Oe) || null; } catch (e) { return W.__eng || null; } }
  function three() { try { return (W.__ac159 && W.__ac159().T) || W.THREE || W.__THREE__ || null; } catch (e) { return null; } }
  function menuEl() { return D.getElementById('menu'); }
  function menuVisible() { var m = menuEl(); return !!(m && !m.classList.contains('hidden') && m.childElementCount && getComputedStyle(m).visibility !== 'hidden'); }
  function enOpciones() { var m = menuEl(); if (!m || !menuVisible()) return false; return [].some.call(m.querySelectorAll('h2'), function (h) { return /Opciones/i.test(h.textContent || ''); }); }
  function irOpciones() { try { if (W.__menu) W.__menu('options'); } catch (e) { } }
  function mostrarMenu() { var m = menuEl(); if (m) { m.style.visibility = ''; m.classList.remove('hidden'); } }
  function ocultarMenu() { var m = menuEl(); if (m) m.style.visibility = 'hidden'; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var NOMBRES = { arturo: 'Arturo Valls', silvia: 'Silvia Abril', adrian: 'Adrián Vega', karlos: 'Karlos Arguiñano', oponente: 'Oponente nº 3', oponente2: 'Oponente nº 7' };
  var COLORES = { arturo: '#ffd23a', silvia: '#ff7ad9', adrian: '#6fe3ff', karlos: '#9dff7a', oponente: '#ffb27a', oponente2: '#ffb27a' };

  /* ===================== Voces (clips Piper es_ES pregenerados) ===================== */
  var LINEAS = {};
  var audioActual = null;
  function sonar(id) {
    return new Promise(function (res) {
      try {
        if (audioActual) { try { audioActual.pause(); } catch (e) { } }
        var a = new Audio('v193/voz/' + id + '.ogg');
        audioActual = a;
        var listo = false;
        var fin = function () { if (!listo) { listo = true; res(); } };
        a.onended = fin; a.onerror = fin;
        var p = a.play();
        if (p && p.catch) p.catch(fin);
        setTimeout(fin, 16000);
      } catch (e) { res(); }
    });
  }
  function pararVoz() { if (audioActual) { try { audioActual.pause(); } catch (e) { } audioActual = null; } }

  /* ===================== Bocadillos ===================== */
  var capaBoc = null;
  function capa() {
    if (capaBoc && capaBoc.isConnected) return capaBoc;
    capaBoc = D.createElement('div');
    capaBoc.id = 'v193bocadillos';
    capaBoc.style.cssText = 'position:fixed;left:0;right:0;bottom:8px;z-index:2147482000;display:flex;flex-direction:column;align-items:center;gap:4px;pointer-events:none;padding:0 8px';
    D.body.appendChild(capaBoc);
    if (sala) { capaBoc.style.bottom = 'auto'; capaBoc.style.top = '86px'; }
    return capaBoc;
  }
  function bocadillo(quien, texto, ms) {
    var c = capa();
    var b = D.createElement('div');
    b.className = 'v193boc';
    b.dataset.quien = quien;
    b.style.cssText = 'max-width:min(760px,94vw);background:rgba(255,255,255,.95);color:#111;border-radius:14px;padding:6px 12px 7px;font:600 15px Montserrat,Arial,sans-serif;box-shadow:0 4px 14px #000a;border-left:7px solid ' + (COLORES[quien] || '#fff') + ';line-height:1.25';
    b.innerHTML = '<b style="color:#0a2a8a;margin-right:6px">' + esc(NOMBRES[quien] || quien) + ':</b>' + esc(texto);
    c.appendChild(b);
    while (c.children.length > 2) c.removeChild(c.firstChild);
    setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, ms || 7000);
    return b;
  }
  function limpiarBocadillos() { if (capaBoc) capaBoc.innerHTML = ''; }

  var turnoHabla = 0;
  async function decir(id, quien, texto, extra) {
    var mio = ++turnoHabla;
    bocadillo(quien, texto, Math.max(5000, texto.length * 75));
    gesto(quien);
    await sonar(id);
    if (mio !== turnoHabla) return;
    if (extra) await new Promise(function (r) { setTimeout(r, extra); });
  }

  /* ===================== Karlos Arguiñano 3D ===================== */
  var karlos = null;
  function mat(T, color) { return new T.MeshLambertMaterial({ color: color }); }
  function caraKarlos(T) {
    var cv = D.createElement('canvas'); cv.width = 128; cv.height = 128;
    var g = cv.getContext('2d');
    // ojos
    g.fillStyle = '#1a1a1a';
    g.beginPath(); g.ellipse(42, 54, 9, 12, 0, 0, 7); g.fill();
    g.beginPath(); g.ellipse(86, 54, 9, 12, 0, 0, 7); g.fill();
    g.fillStyle = '#fff';
    g.beginPath(); g.arc(45, 50, 3.5, 0, 7); g.fill();
    g.beginPath(); g.arc(89, 50, 3.5, 0, 7); g.fill();
    // cejas blancas
    g.strokeStyle = '#e8e8e8'; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(30, 34); g.lineTo(54, 31); g.stroke();
    g.beginPath(); g.moveTo(74, 31); g.lineTo(98, 34); g.stroke();
    // sonrisa amplia y simpática
    g.fillStyle = '#8a1c1c';
    g.beginPath(); g.moveTo(34, 84); g.quadraticCurveTo(64, 118, 94, 84); g.closePath(); g.fill();
    g.fillStyle = '#fff'; g.fillRect(42, 84, 44, 8);
    // bigote blanco grande
    g.fillStyle = '#f2f2f2'; g.strokeStyle = '#cfcfcf'; g.lineWidth = 2;
    g.beginPath();
    g.moveTo(64, 76);
    g.quadraticCurveTo(50, 68, 30, 74);
    g.quadraticCurveTo(22, 80, 30, 84);
    g.quadraticCurveTo(48, 82, 64, 80);
    g.quadraticCurveTo(80, 82, 98, 84);
    g.quadraticCurveTo(106, 80, 98, 74);
    g.quadraticCurveTo(78, 68, 64, 76);
    g.closePath(); g.fill(); g.stroke();
    var t = new T.CanvasTexture(cv);
    return t;
  }
  function construirKarlos() {
    var T = three(); if (!T) return null;
    var piel = mat(T, 0xe8b48c), blanco = mat(T, 0xf7f7f5), negro = mat(T, 0x1b1b1f), gris = mat(T, 0xdcdcdc);
    var o = new T.Group(), n = new T.Group(); o.add(n);
    function pierna(x) { var l = new T.Mesh(new T.CylinderGeometry(0.085, 0.085, 0.62, 10), negro); l.position.set(x, 0.86, 0); var z = new T.Mesh(new T.BoxGeometry(0.13, 0.08, 0.26), negro); z.position.set(0, -0.34, 0.05); l.add(z); n.add(l); return l; }
    var legL = pierna(-0.11), legR = pierna(0.11);
    // chaquetilla de cocinero, un poco más ancha (Karlos es campechano)
    var torso = new T.Mesh(new T.CylinderGeometry(0.24, 0.26, 0.62, 14), blanco); torso.position.y = 1.17; torso.scale.set(1.08, 1, 0.78); n.add(torso);
    var pechera = new T.Mesh(new T.BoxGeometry(0.2, 0.42, 0.02), blanco); pechera.position.set(0, 1.2, 0.19); n.add(pechera);
    // botones negros de la chaquetilla
    [[-0.06, 1.34], [0.06, 1.34], [-0.06, 1.2], [0.06, 1.2], [-0.06, 1.06], [0.06, 1.06]].forEach(function (p) { var b = new T.Mesh(new T.SphereGeometry(0.018, 8, 6), negro); b.position.set(p[0], p[1], 0.205); n.add(b); });
    // pañuelo rojo al cuello
    var pan = new T.Mesh(new T.BoxGeometry(0.16, 0.06, 0.04), mat(T, 0xd0202a)); pan.position.set(0, 1.47, 0.17); n.add(pan);
    function brazo(x, rz) { var a = new T.Mesh(new T.CylinderGeometry(0.075, 0.07, 0.52, 10), blanco); a.position.set(x, 1.42, 0); a.rotation.z = rz; var m = new T.Mesh(new T.SphereGeometry(0.07, 8, 6), piel); m.position.y = -0.3; a.add(m); n.add(a); return a; }
    var armL = brazo(-0.31, -0.14), armR = brazo(0.31, 0.14);
    var cuello = new T.Mesh(new T.CylinderGeometry(0.06, 0.07, 0.12, 8), piel); cuello.position.y = 1.5; n.add(cuello);
    var head = new T.Group(); head.position.y = 1.7; n.add(head);
    var craneo = new T.Mesh(new T.SphereGeometry(0.16, 16, 12), piel); craneo.scale.set(0.94, 1.08, 0.98); head.add(craneo);
    var cara = new T.Mesh(new T.CircleGeometry(0.13, 20), new T.MeshBasicMaterial({ map: caraKarlos(T), transparent: true })); cara.position.set(0, -0.01, 0.152); head.add(cara);
    // pelo blanco a los lados (calvo por arriba, como Karlos)
    [-1, 1].forEach(function (s) { var p = new T.Mesh(new T.SphereGeometry(0.07, 10, 8), gris); p.scale.set(0.6, 1.1, 1.2); p.position.set(s * 0.15, -0.01, -0.02); head.add(p); });
    var atras = new T.Mesh(new T.SphereGeometry(0.15, 12, 8, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.4), gris); atras.rotation.x = -0.4; head.add(atras);
    // gorro de cocinero
    var banda = new T.Mesh(new T.CylinderGeometry(0.15, 0.155, 0.12, 16), blanco); banda.position.y = 0.17; head.add(banda);
    var copa = new T.Mesh(new T.SphereGeometry(0.19, 14, 10), blanco); copa.scale.set(1, 0.75, 1); copa.position.y = 0.29; head.add(copa);
    o.userData.v193 = 'karlos';
    return { root: o, body: n, legL: legL, legR: legR, armL: armL, armR: armR, head: head, t: 0 };
  }
  var POS_KARLOS = [3.9, 1.1, 2.9];
  function ponerKarlos(si) {
    var e = eng(); if (!e || !e.scene) return;
    if (si && !karlos) {
      karlos = construirKarlos();
      if (!karlos) return;
      karlos.root.position.set(POS_KARLOS[0], POS_KARLOS[1], POS_KARLOS[2]);
      karlos.root.rotation.y = -0.55;
      e.scene.add(karlos.root);
    }
    if (karlos) karlos.root.visible = !!si;
  }
  function personaje(quien) {
    var e = eng(); if (!e) return null;
    if (quien === 'karlos') return karlos;
    if (quien === 'arturo' || quien === 'adrian') return e.host;
    if (quien === 'silvia') return e.host;
    if (quien === 'oponente') return e.opps && e.opps[1];
    if (quien === 'oponente2') return e.opps && e.opps[6];
    return null;
  }
  var gestos = {};
  function gesto(quien) { gestos[quien] = performance.now(); }
  function animarPersonajes() {
    var t = performance.now();
    var lista = [['karlos', karlos]];
    var e = eng();
    if (e) { lista.push(['host', e.host]); if (e.opps) { lista.push(['oponente', e.opps[1]]); lista.push(['oponente2', e.opps[6]]); } }
    lista.forEach(function (par) {
      var p = par[1]; if (!p || !p.root || !p.root.visible) return;
      var cuando = Math.max(gestos[par[0]] || 0, par[0] === 'host' ? Math.max(gestos.arturo || 0, gestos.adrian || 0, gestos.silvia || 0) : 0);
      var dt = (t - cuando) / 1000;
      if (p.armR) {
        if (dt < 3.2) { p.armR.rotation.z = 0.14 + Math.sin(dt * 9) * 0.55 + 0.6; if (p.armL) p.armL.rotation.z = -0.14 - Math.abs(Math.sin(dt * 6)) * 0.35; }
      }
      if (par[0] === 'karlos' && p.head) p.head.rotation.y = Math.sin(t / 900) * 0.18;
    });
  }


  /* Invitados en el plató durante la Sala de Vídeos: Silvia Abril y Adrián Vega (mismo estilo que los personajes del plató) */
  var invitados = {};
  function vestirInvitado(g, quien) {
    var T = three();
    if (quien === 'adrian') {
      var negro = new T.MeshBasicMaterial({ color: 0x111111 });
      [-1, 1].forEach(function (sx) { [1, -1].forEach(function (sz) { var t = new T.Mesh(new T.BoxGeometry(0.045, 0.54, 0.018), negro); t.position.set(sx * 0.09, 1.22, sz * 0.2); g.body.add(t); }); });
      if (g.head) [-1, 1].forEach(function (sx) { var aro = new T.Mesh(new T.BoxGeometry(0.05, 0.028, 0.006), negro); aro.position.set(sx * 0.046, 0.01, 0.166); g.head.add(aro); });
      g.body.traverse(function (m) { if (m.isMesh && m.material && m.material.color) { var c = m.material.color.getHex(); if (c < 0x404060 && m.position.y > 1.0) { m.material = m.material.clone(); m.material.color.setHex(0xf6f6f8); } } });
    } else {
      // Silvia Abril: melena castaña y chaqueta fucsia
      g.body.traverse(function (m) { if (m.isMesh && m.material && m.material.color) { var c = m.material.color.getHex(); if (c < 0x404060 && m.position.y > 1.0) { m.material = m.material.clone(); m.material.color.setHex(0xd6338a); } } });
      if (g.head) {
        var mel = new T.Mesh(new T.SphereGeometry(0.185, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), mat(T, 0x5a3218)); mel.position.y = 0.03; g.head.add(mel);
        [-1, 1].forEach(function (sx) { var lado = new T.Mesh(new T.SphereGeometry(0.07, 10, 8), mat(T, 0x5a3218)); lado.scale.set(0.7, 1.9, 1.1); lado.position.set(sx * 0.16, -0.08, -0.02); g.head.add(lado); });
      }
    }
  }
  function ponerInvitados(si) {
    var e = eng(); if (!e || !e.host || !e.scene) return;
    if (si) {
      [['silvia', [-2.6, 1.1, 2.6], 0.5], ['adrian', [-3.9, 1.1, 1.4], 0.7]].forEach(function (d) {
        var q = d[0];
        if (!invitados[q]) {
          try {
            var root = e.host.root.clone(true);
            var viejo = root.getObjectByName('look162'); if (viejo) viejo.parent.remove(viejo);
            var g = { root: root, body: root.children[0] };
            g.head = null;
            root.traverse(function (o) { if (!g.head && o.isGroup && o !== root && o !== g.body && o.parent === g.body && o.position.y > 1.55) g.head = o; });
            root.userData.v193 = q;
            vestirInvitado(g, q);
            invitados[q] = g;
          } catch (er) { return; }
        }
        var gg = invitados[q];
        if (!gg.root.parent) e.scene.add(gg.root);
        gg.root.position.set(d[1][0], d[1][1], d[1][2]);
        gg.root.rotation.y = d[2];
        gg.root.visible = true;
      });
    } else {
      Object.keys(invitados).forEach(function (q) { invitados[q].root.visible = false; });
    }
  }

  /* ===================== Pantalla gigante 3D ===================== */
  var videoEl = null, videoTex = null, pantallasPrevias = null, marco = null;
  function crearVideo() {
    if (videoEl) return videoEl;
    videoEl = D.createElement('video');
    videoEl.id = 'v193video';
    videoEl.playsInline = true; videoEl.setAttribute('playsinline', ''); videoEl.setAttribute('webkit-playsinline', '');
    videoEl.preload = 'auto';
    /* Arreglo Sala: nunca crossOrigin en blob:/file: (dejaba el vídeo negro / como sin conexión en Android WebView; mismo arreglo que pantalla177). */
    try { videoEl.removeAttribute('crossorigin'); videoEl.crossOrigin = null; } catch (e) {}
    videoEl.style.cssText = 'position:fixed;left:50%;top:46%;transform:translate(-50%,-50%);max-width:92vw;max-height:74vh;z-index:2147481500;background:#000;border-radius:10px;box-shadow:0 0 0 4px #ffd23a,0 10px 40px #000;display:none';
    videoEl.controls = true;
    D.body.appendChild(videoEl);
    return videoEl;
  }
  function mallasPantalla() {
    var e = eng(); var out = [];
    if (!e || !e.studio || !e.studio.screenMats) return out;
    var mats = e.studio.screenMats;
    e.scene.traverse(function (x) {
      if (!x.isMesh) return;
      var ms = Array.isArray(x.material) ? x.material : [x.material];
      if (ms.some(function (m) { return mats.indexOf(m) >= 0; })) out.push(x);
    });
    return out;
  }
  function ponerVideoEnPantallas() {
    var T = three(); if (!T || !videoEl) return;
    if (!videoTex) { videoTex = new T.VideoTexture(videoEl); videoTex.colorSpace = T.SRGBColorSpace || videoTex.colorSpace; }
    var ms = mallasPantalla();
    if (!pantallasPrevias) pantallasPrevias = ms.map(function (x) { return { x: x, m: x.material }; });
    ms.forEach(function (x) {
      var m = new T.MeshBasicMaterial({ map: videoTex, toneMapped: false });
      x.material = m;
    });
    // marco luminoso alrededor de la pantalla central
    if (!marco && ms.length) {
      var central = ms.slice().sort(function (a, b) { return a.position.z - b.position.z; })[0];
      marco = new T.Group();
      var col = new T.MeshBasicMaterial({ color: 0x66e0ff });
      var w = 5.6, h = 3.8, g = 0.09;
      [[w, g, 0, h / 2], [w, g, 0, -h / 2], [g, h, -w / 2, 0], [g, h, w / 2, 0]].forEach(function (p) {
        var b = new T.Mesh(new T.BoxGeometry(p[0], p[1], 0.05), col); b.position.set(p[2], p[3], 0.03); marco.add(b);
      });
      central.getWorldPosition(marco.position);
      marco.position.z += 0.04;
      marco.name = 'v193marco';
      eng().scene.add(marco);
    }
    if (marco) marco.visible = true;
  }
  function quitarVideoDePantallas() {
    if (pantallasPrevias) { pantallasPrevias.forEach(function (p) { p.x.material = p.m; }); pantallasPrevias = null; }
    if (marco) marco.visible = false;
  }

  /* ===================== Sala de Vídeos ===================== */
  var sala = null, modoSala = '3d', quienSale = 'karlos', urlPropia = null, nombrePropio = '', comentando = false, salaTimers = [];
  var salaKarlosAntes = false;
  function boton(txt, fn, estilo) {
    var b = D.createElement('button');
    b.type = 'button'; b.textContent = txt;
    b.style.cssText = 'pointer-events:auto;padding:4px 8px;border-radius:9px;border:2px solid #fff;background:linear-gradient(#2a5ae6,#0b2a9a);color:#fff;font:800 13px Arial,Roboto,sans-serif;cursor:pointer;box-shadow:0 2px 8px #000a;' + (estilo || '');
    ['pointerdown', 'touchstart', 'mousedown'].forEach(function (ev) { b.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    b.addEventListener('click', function (e) { e.stopPropagation(); fn(e); });
    return b;
  }
  function chip(txt, activo, fn) {
    var b = boton(txt, fn, activo ? 'background:linear-gradient(#ffd84a,#f0a000);color:#3a2600;border-color:#fff2b0;' : '');
    b.className = 'v193chip';
    return b;
  }
  function abrirSala(op) {
    op = op || {};
    if (sala) return;
    salaKarlosAntes = !!(karlos && karlos.root.visible);
    ocultarMenu();
    crearVideo();
    sala = D.createElement('div');
    sala.id = 'v193sala';
    sala.style.cssText = 'position:fixed;inset:0;z-index:2147481600;pointer-events:none;font-family:Arial,Roboto,sans-serif';
    D.body.appendChild(sala);
    D.body.classList.add('v193salaabierta');
    modoSala = '3d';
    quienSale = op.quien || 'karlos';
    if (!urlPropia) videoEl.src = 'v193/karlos_tomate_480p.mp4';
    pintarSala();
    ponerKarlos(on('karlos')); /* nadie aparece con su interruptor apagado */
    ponerInvitados(true);
    aplicarModoSala();
    camaraSala();
    videoEl.currentTime = 0;
    var p = videoEl.play(); if (p && p.catch) p.catch(function () { });
    if (op.adrian) { quienSale = 'adrian'; pintarSala(); }
    programarComentarios(op.adrian ? 'adrian' : null);
  }
  function camaraSala(vista) {
    salaCam = true;
    if (vista === 'karlos') fijarCamara([4.6, 3.1, 7.4], [2.6, 2.1, -1.5]);
    else if (vista === 'lado') fijarCamara([-7.5, 4.2, 8.5], [0, 2.2, -4]);
    else if (vista === 'alto') fijarCamara([0.2, 7.2, 13.5], [0, 1.6, -1]);
    else fijarCamara([1.6, 3.6, 10.2], [1.2, 2.3, -3.0]);
  }
  var salaCam = false;
  var camFija = null;
  function fijarCamara(pos, look) {
    camFija = { pos: pos, look: look };
    var e = eng(); if (!e) return;
    if (!e.__v193hook) {
      e.__v193hook = true;
      var prev = e.extraUpdate;
      e.extraUpdate = function (dt) {
        try { prev && prev.call(this, dt); } catch (er) { }
        if (camFija && this.camera) {
          this.camera.position.set(camFija.pos[0], camFija.pos[1], camFija.pos[2]);
          this.camera.up.set(0, 1, 0);
          this.camera.lookAt(camFija.look[0], camFija.look[1], camFija.look[2]);
          this.camera.updateMatrixWorld();
        }
      };
    }
    aplicarCam();
  }
  function aplicarCam() {
    var e = eng(); if (!e || !camFija) return;
    e.camera.position.set(camFija.pos[0], camFija.pos[1], camFija.pos[2]);
    e.camera.lookAt(camFija.look[0], camFija.look[1], camFija.look[2]);
  }
  function soltarCamara() { camFija = null; }
  function mantenerCamara() {
    if (camFija && W.__barrido192 && W.__barrido192.activo) return;
    aplicarCam();
  }
  function aplicarModoSala() {
    if (!videoEl) return;
    if (modoSala === '3d') {
      videoEl.style.display = 'none';
      ponerVideoEnPantallas();
      camaraSala();
    } else {
      quitarVideoDePantallas();
      videoEl.style.display = 'block';
    }
  }
  function pintarSala() {
    if (!sala) return;
    sala.innerHTML = '';
    var arriba = D.createElement('div');
    arriba.style.cssText = 'position:absolute;left:8px;right:8px;top:6px;display:flex;gap:6px;align-items:center;flex-wrap:wrap;pointer-events:none';
    var volver = boton('⟵ Volver', cerrarSala, 'background:linear-gradient(#e63a3a,#9a0b0b)');
    volver.id = 'v193volver';
    arriba.appendChild(volver);
    var tit = D.createElement('div');
    tit.textContent = '🎬 Sala de Vídeos 🆕 INVENTADO';
    tit.style.cssText = 'color:#fff;font:900 15px Arial;text-shadow:0 2px 4px #000;background:#06145acc;padding:5px 10px;border-radius:10px';
    arriba.appendChild(tit);
    var b3d = chip('📺 Pantalla gigante 3D en el plató real', modoSala === '3d', function () { modoSala = '3d'; pintarSala(); aplicarModoSala(); });
    b3d.id = 'v193modo3d';
    var borg = chip('🎞 Vídeo original intacto', modoSala === 'original', function () { modoSala = 'original'; pintarSala(); aplicarModoSala(); });
    borg.id = 'v193modoOrig';
    arriba.appendChild(b3d); arriba.appendChild(borg);
    sala.appendChild(arriba);
    var estado = D.createElement('div');
    estado.id = 'v193estadoVideo';
    estado.textContent = '📱 Vídeo local del juego · sin conexión necesaria';
    estado.style.cssText = 'position:absolute;left:8px;top:48px;color:#fff;background:rgba(4,10,40,.82);border:2px solid #28b463;border-radius:10px;padding:4px 10px;font:800 13px Arial;pointer-events:none';
    sala.appendChild(estado);
    videoEl.onloadedmetadata = function () { estado.textContent = '✅ Vídeo listo en local · ' + Math.round(videoEl.duration || 0) + ' s · sin conexión necesaria'; estado.style.borderColor = '#28b463'; };
    videoEl.onplaying = function () { estado.textContent = '▶ Reproduciendo en la Sala · vídeo local, sin conexión necesaria'; };
    videoEl.onerror = function () { estado.textContent = '⚠️ Este vídeo no se puede reproducir aquí (códec no compatible). Prueba con MP4 (H.264) o WebM, o usa el modo Vídeo original intacto.'; estado.style.borderColor = '#e63a3a'; };

    var abajo = D.createElement('div');
    abajo.style.cssText = 'position:absolute;left:6px;right:6px;bottom:4px;display:flex;gap:4px;align-items:center;flex-wrap:wrap;justify-content:center;pointer-events:none;background:rgba(4,10,40,.72);padding:4px;border-radius:12px';
    var lab = D.createElement('span');
    lab.textContent = '¿Quién sale en el vídeo?';
    lab.style.cssText = 'color:#fff;font:800 13px Arial;text-shadow:0 1px 3px #000';
    abajo.appendChild(lab);
    [['karlos', 'Karlos Arguiñano'], ['adrian', 'Adrián Vega'], ['silvia', 'Silvia Abril'], ['arturo', 'Arturo Valls'], ['otro', 'Otro vídeo']].forEach(function (q) {
      var c = chip(q[1], quienSale === q[0], function () { quienSale = q[0]; pintarSala(); programarComentarios(q[0]); });
      c.dataset.quien = q[0];
      abajo.appendChild(c);
    });
    var subir = boton('📁 Subir mi vídeo', function () { D.getElementById('v193file').click(); }, 'background:linear-gradient(#28b463,#0e6b34)');
    subir.id = 'v193subir';
    abajo.appendChild(subir);
    var inp = D.createElement('input');
    inp.type = 'file'; inp.accept = 'video/*'; inp.id = 'v193file'; inp.style.display = 'none';
    inp.addEventListener('change', function () {
      var f = inp.files && inp.files[0]; if (!f) return;
      var est = D.getElementById('v193estadoVideo');
      var tipo = f.type || '';
      if (tipo && videoEl.canPlayType && !videoEl.canPlayType(tipo)) {
        if (est) { est.textContent = '⚠️ Códec no compatible (' + tipo + '). No es la conexión: prueba con MP4 (H.264) o WebM.'; est.style.borderColor = '#e63a3a'; }
        bocadillo('adrian', 'Ese vídeo no se puede reproducir aquí por el códec, no por la conexión. Prueba con MP4 o WebM.', 7000);
        return;
      }
      if (est) est.textContent = '📱 Cargando tu vídeo local… sin conexión necesaria';
      if (urlPropia) { try { URL.revokeObjectURL(urlPropia); } catch (e) { } }
      urlPropia = URL.createObjectURL(f);
      nombrePropio = f.name || 'tu vídeo';
      videoEl.src = urlPropia;
      videoEl.play().catch(function () { });
      programarComentarios();
    });
    abajo.appendChild(inp);
    var com = boton('💬 Comentar vídeo', function () { comentarAhora(); }, 'background:linear-gradient(#ffd84a,#f0a000);color:#3a2600');
    com.id = 'v193comentar';
    abajo.appendChild(com);
    var pausa = boton('⏯', function () { if (videoEl.paused) videoEl.play().catch(function () { }); else videoEl.pause(); });
    abajo.appendChild(pausa);
    sala.appendChild(abajo);
    // dejar sitio a los bocadillos por encima de la barra
    if (capaBoc) capaBoc.style.bottom = 'auto'; if (capaBoc) capaBoc.style.top = '84px';
  }
  function limpiarTimers() { salaTimers.forEach(function (t) { clearTimeout(t); }); salaTimers = []; turnoHabla++; pararVoz(); }
  function esTomate() { return !urlPropia; }
  function guion(forzar) {
    var q = forzar || quienSale;
    var g = [];
    if (q === 'karlos') {
      if (esTomate()) { g.push(['karlos_self', 'karlos']); g.push(['arturo_tomate', 'arturo']); g.push(['silvia_karlos', 'silvia']); }
      else { g.push(['karlos_self2', 'karlos']); g.push(['adrian_karlos', 'adrian']); g.push(['silvia_karlos', 'silvia']); }
    } else if (q === 'adrian') {
      g.push(['adrian_self', 'adrian']); g.push(['karlos_adrian', 'karlos']); g.push(['silvia_gen2', 'silvia']);
    } else if (q === 'silvia') {
      g.push(['silvia_self', 'silvia']); g.push(['arturo_silvia', 'arturo']); g.push(['opo_gen1', 'oponente']);
    } else if (q === 'arturo') {
      g.push(['arturo_self', 'arturo']); g.push(['silvia_gen1', 'silvia']); g.push(['adrian_gen1', 'adrian']);
    } else {
      g.push(['arturo_gen1', 'arturo']); g.push(['karlos_gen1', 'karlos']); g.push(['opo_gen2', 'oponente2']); g.push(['adrian_gen2', 'adrian']);
    }
    var extras = [['arturo_gen2','arturo'],['silvia_gen2','silvia'],['adrian_gen2','adrian'],['karlos_gen2','karlos'],['opo_gen1','oponente']];
    var rot = (window.__v193rot = ((window.__v193rot || 0) + 1) % extras.length);
    g.push(extras[rot]); g.push(extras[(rot + 2) % extras.length]);
    return g;
  }
  var TEXTOS = {"karlos_self": "¡Pero bueno, si ese soy yo con el tomate! ¡Mira qué pinta tiene, eh! Con un chorrito de aceite y un poco de perejil te arregla la semana entera, ¡qué rico!", "arturo_tomate": "¡Ojo, ojo, que Karlos se está viendo en la pantalla y ya le está entrando hambre! Que ese tomate no cabe ni por la trampilla, ¿eh?", "silvia_karlos": "¡Mira, Karlos en la tele! Seguro que ahora nos dice lo de rico, rico, y con fundamento.", "karlos_self2": "¡Hombre, pero si soy yo! ¡Qué alegría verme por aquí, en el plató de Ahora Caigo! A ver si me invitáis a comer algo, que vengo con hambre.", "adrian_karlos": "Karlos, que te estás viendo, ¿eh? Disimula un poco, hombre, que se te nota la ilusión.", "adrian_self": "¡Eh, eh, para el vídeo un segundo! ¡Que ese soy yo! Madre mía, qué cara de concentrado llevaba ahí, ni que me jugara los cien mil euros.", "karlos_adrian": "¡Anda, si es Adrián! Qué elegante con los tirantes, parece que va a servir la mesa.", "silvia_gen2": "Oye, pues tiene su gracia, ¿no? Yo le doy un siete, pero porque hoy estoy generosa.", "silvia_self": "¡Anda, pero si soy yo! Oye, qué bien salgo, ¿eh? Dejadlo un poquito más, que me hace ilusión verme ahí arriba.", "arturo_silvia": "¡Silvia, que sales tú! Y encima tan contenta, mírala, mírala.", "opo_gen1": "¡Eh, que yo también quiero salir en la pantalla! Que llevo aquí en la trampilla toda la tarde.", "arturo_self": "¡Oye, mira qué planta tengo en la tele! Si es que la cámara me quiere, decidme la verdad.", "silvia_gen1": "¡Ay, qué bueno esto! Yo me quedo mirando, ¿eh? Que luego me preguntan y no me he enterado de nada.", "adrian_gen1": "A ver, a ver, que me lo estoy mirando con lupa. Aquí hay algo raro, pero me gusta, ¿eh?", "arturo_gen1": "¡Uy, uy, uy! Esto se pone interesante, ¿eh? A ver qué pasa ahora, que aquí nadie se libra.", "karlos_gen1": "¡Qué rico, qué rico! Bueno, rico no sé, pero entretenido sí que es, ¿eh?", "opo_gen2": "Pues yo le pongo un diez, pero que conste que lo digo para caerle bien a Arturo.", "adrian_gen2": "¡Madre mía! Esto en mi programa lo poníamos en bucle, os lo digo yo.", "karlos_gen2": "Esto me recuerda a cuando se me quemaba el sofrito en directo... ¡qué tiempos aquellos!", "arturo_gen2": "Bueno, bueno, bueno... yo esto no me lo esperaba, la verdad. ¡Qué cosas se ven en esta pantalla!"}; /* respaldo si fetch(lineas.json) falla en file:// */
  async function reproducirGuion(g) {
    comentando = true;
    limpiarBocadillos();
    for (var i = 0; i < g.length; i++) {
      if (!sala) break;
      await decir(g[i][0], g[i][1], TEXTOS[g[i][0]] || '');
      await new Promise(function (r) { setTimeout(r, 350); });
    }
    comentando = false;
  }
  function programarComentarios(forzar) {
    limpiarTimers();
    salaTimers.push(setTimeout(function () { if (sala) reproducirGuion(guion(forzar)); }, 1400));
  }
  function comentarAhora() { limpiarTimers(); reproducirGuion(guion()); }
  function cerrarSala() {
    if (!sala) return;
    limpiarTimers();
    limpiarBocadillos();
    if (capaBoc) { capaBoc.style.bottom = '8px'; capaBoc.style.top = 'auto'; }
    quitarVideoDePantallas();
    if (videoEl) { try { videoEl.pause(); } catch (e) { } videoEl.style.display = 'none'; }
    sala.remove(); sala = null; D.body.classList.remove('v193salaabierta'); salaCam = false; soltarCamara();
    ponerKarlos(on('karlos') || salaKarlosAntes);
    if (!on('karlos')) ponerKarlos(false);
    ponerInvitados(false);
    mostrarMenu();
    if (!enOpciones()) irOpciones();
    mostrarMenu();
  }

  /* ===================== Cabecera personalizada ===================== */
  var cabTxt = { titulo: '', subtitulo: '' }, logoPropio = null;
  try { cabTxt.titulo = localStorage.getItem('ac_v193_cab_titulo') || ''; cabTxt.subtitulo = localStorage.getItem('ac_v193_cab_sub') || ''; logoPropio = localStorage.getItem('ac_v193_cab_logo') || null; } catch (e) { }
  var cabDiv = null;
  async function probarCabecera() {
    if (cabDiv) return;
    ocultarMenu();
    cabDiv = D.createElement('div');
    cabDiv.id = 'v193cabecera';
    cabDiv.style.cssText = 'position:fixed;inset:0;z-index:2147481700;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 45%,#2a6cff 0%,#0a2a9a 45%,#02062a 100%);transition:opacity .6s';
    var img = D.createElement('img');
    img.id = 'v193cabLogo';
    img.src = logoPropio || 'logo.png';
    img.style.cssText = 'max-width:46vw;max-height:46vh;object-fit:contain;filter:drop-shadow(0 6px 18px #000a);animation:v193pop .8s ease-out';
    var t = D.createElement('div');
    t.id = 'v193cabTitulo';
    t.textContent = cabTxt.titulo || '¡Ahora Caigo!';
    t.style.cssText = 'margin-top:10px;color:#fff;font:900 44px "Arial Black",Arial,sans-serif;text-shadow:0 4px 0 #0a1a5a,0 0 18px #6fd0ff;letter-spacing:1px;text-align:center';
    var s = D.createElement('div');
    s.id = 'v193cabSub';
    s.textContent = cabTxt.subtitulo || '';
    s.style.cssText = 'margin-top:4px;color:#ffd23a;font:800 22px Arial,sans-serif;text-shadow:0 2px 6px #000;text-align:center';
    var tag = D.createElement('div');
    tag.textContent = '🆕 INVENTADO · Cabecera personalizada';
    tag.style.cssText = 'position:absolute;top:10px;right:12px;color:#fff;background:#0008;padding:4px 8px;border-radius:8px;font:700 12px Arial';
    if (!D.getElementById('v193css')) { var st = D.createElement('style'); st.id = 'v193css'; st.textContent = '@keyframes v193pop{0%{transform:scale(.2) rotate(-12deg);opacity:0}70%{transform:scale(1.08) rotate(2deg)}100%{transform:scale(1) rotate(0);opacity:1}}'; D.head.appendChild(st); }
    cabDiv.append(img, t, s, tag);
    D.body.appendChild(cabDiv);
    await new Promise(function (r) { setTimeout(r, 3800); });
    if (!cabDiv) return;
    cabDiv.style.opacity = '0';
    await new Promise(function (r) { setTimeout(r, 600); });
    if (cabDiv) { cabDiv.remove(); cabDiv = null; }
    // SIEMPRE: barrido real por el plató 3D en vivo
    if (W.__barridoPlato192) { try { await W.__barridoPlato192({ dur: 8, volverMenu: true }); } catch (e) { } }
    mostrarMenu();
    if (!enOpciones()) irOpciones();
    mostrarMenu();
  }

  /* ===================== Premios hasta 400.000 € ===================== */
  var premiosGuardado = null;
  var ESCALA = { 1: 1, 500: 2000, 1000: 4000, 2000: 8000, 5000: 20000, 10000: 40000, 15000: 60000, 20000: 80000, 25000: 100000, 50000: 200000, 100000: 400000 };
  function escalaValor(v) {
    if (typeof v === 'number') return ESCALA[v] || v;
    if (typeof v === 'string' && /^\+\d+$/.test(v)) { var n = +v.slice(1); return '+' + (ESCALA[n] || n); }
    return v;
  }
  function aplicarPremios() {
    var TB = W.__tablasPremio193; if (!TB) return;
    var quiero = on('premios');
    if (quiero && !premiosGuardado) {
      premiosGuardado = [];
      ['Ow', 'Nw', 'qw', 'Dw'].forEach(function (k) { var o = TB[k]; if (!o) return; Object.keys(o).forEach(function (i) { premiosGuardado.push([o, i, o[i]]); o[i] = escalaValor(o[i]); }); });
      ['Uw', 'Bw'].forEach(function (k) { var a = TB[k]; if (!a) return; a.forEach(function (v, i) { premiosGuardado.push([a, i, v]); a[i] = escalaValor(v); }); });
      Object.keys(TB._u || {}).forEach(function (et) {
        var u = TB._u[et];
        if (typeof u.bote === 'number') { premiosGuardado.push([u, 'bote', u.bote]); u.bote = 400000; }
        if (Array.isArray(u.cifras)) u.cifras.forEach(function (v, i) { premiosGuardado.push([u.cifras, i, v]); u.cifras[i] = escalaValor(v); });
      });
    } else if (!quiero && premiosGuardado) {
      premiosGuardado.forEach(function (p) { p[0][p[1]] = p[2]; });
      premiosGuardado = null;
    }
  }

  /* ===================== Pruebas nuevas ===================== */
  var pruebaDiv = null;
  var PREG_RELAMPAGO = [
    ['¿Capital de España?', ['Madrid', 'Barcelona', 'Sevilla'], 0],
    ['¿Cuántos lados tiene un hexágono?', ['Cinco', 'Seis', 'Ocho'], 1],
    ['¿Qué planeta es el más grande?', ['Marte', 'Júpiter', 'Venus'], 1],
    ['¿Quién pintó el Guernica?', ['Dalí', 'Picasso', 'Goya'], 1],
    ['¿En qué continente está Egipto?', ['Asia', 'África', 'Europa'], 1]
  ];
  var CADENA = [['SOL', 'L'], ['LUNA', 'A'], ['AVIÓN', 'N'], ['NUBE', 'E'], ['ESTRELLA', 'A'], ['ARBOL', 'L'], ['LIMÓN', 'N']];
  function cerrarPrueba() { if (pruebaDiv) { pruebaDiv.remove(); pruebaDiv = null; } limpiarBocadillos(); pararVoz(); mostrarMenu(); if (!enOpciones()) irOpciones(); mostrarMenu(); }
  function panelPrueba(titulo) {
    cerrarPrueba();
    ocultarMenu();
    pruebaDiv = D.createElement('div');
    pruebaDiv.id = 'v193prueba';
    pruebaDiv.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147481700;width:min(640px,94vw);max-height:92vh;overflow:auto;background:linear-gradient(#1236b0,#06145a);border:3px solid #ffd23a;border-radius:18px;padding:12px 14px;color:#fff;font:600 16px Arial,sans-serif;box-shadow:0 10px 40px #000c;text-align:center';
    var h = D.createElement('div');
    h.innerHTML = '<b style="font-size:22px;color:#ffd23a">' + esc(titulo) + '</b> <small style="background:#ffd23a;color:#3a2600;border-radius:6px;padding:1px 6px;font-weight:900">🆕 INVENTADO</small>';
    pruebaDiv.appendChild(h);
    D.body.appendChild(pruebaDiv);
    return pruebaDiv;
  }
  function botonesRespuesta(cont, ops, ok, alFin) {
    var fila = D.createElement('div');
    fila.style.cssText = 'display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px';
    ops.forEach(function (o, i) {
      var b = boton(o, function () {
        var bien = i === ok;
        b.style.background = bien ? 'linear-gradient(#28b463,#0e6b34)' : 'linear-gradient(#e63a3a,#9a0b0b)';
        setTimeout(function () { alFin(bien); }, 650);
      }, 'font-size:16px;padding:9px 16px');
      fila.appendChild(b);
    });
    cont.appendChild(fila);
  }
  function dueloRelampago() {
    var p = panelPrueba('⚡ Duelo Relámpago');
    decir('arturo_relampago', 'arturo', TEXTOS.arturo_relampago);
    var i = 0, puntos = 0, tiempo = 20, reloj = null;
    var info = D.createElement('div'); info.style.marginTop = '6px';
    var preg = D.createElement('div'); preg.style.cssText = 'margin-top:8px;font-size:20px;font-weight:800';
    p.append(info, preg);
    function pinta() {
      info.textContent = '⏱ ' + tiempo + ' s · Aciertos: ' + puntos + ' · Pregunta ' + Math.min(i + 1, PREG_RELAMPAGO.length) + '/' + PREG_RELAMPAGO.length;
      var q = PREG_RELAMPAGO[i];
      preg.textContent = q[0];
      var viejo = p.querySelector('.fila'); if (viejo) viejo.remove();
      var tmp = D.createElement('div'); tmp.className = 'fila';
      p.appendChild(tmp);
      botonesRespuesta(tmp, q[1], q[2], function (bien) { if (bien) puntos++; i++; if (i >= PREG_RELAMPAGO.length || tiempo <= 0) fin(); else pinta(); });
    }
    function fin() {
      clearInterval(reloj);
      info.textContent = '¡Se acabó! Has acertado ' + puntos + ' de ' + PREG_RELAMPAGO.length;
      preg.textContent = puntos >= 4 ? '¡Qué crack! Ni Arturo se lo esperaba.' : '¡Buena partida! A la próxima cae alguna menos.';
      var viejo = p.querySelector('.fila'); if (viejo) viejo.remove();
      var v = boton('⟵ Volver', cerrarPrueba); v.style.marginTop = '10px'; p.appendChild(v);
      decir(puntos >= 4 ? 'adrian_mas2' : 'silvia_prueba', puntos >= 4 ? 'adrian' : 'silvia', TEXTOS[puntos >= 4 ? 'adrian_mas2' : 'silvia_prueba']);
    }
    reloj = setInterval(function () { if (!pruebaDiv) { clearInterval(reloj); return; } tiempo--; if (tiempo <= 0) fin(); else info.textContent = '⏱ ' + tiempo + ' s · Aciertos: ' + puntos + ' · Pregunta ' + Math.min(i + 1, PREG_RELAMPAGO.length) + '/' + PREG_RELAMPAGO.length; }, 1000);
    pinta();
  }
  function palabraEncadenada() {
    var p = panelPrueba('🔗 Palabra Encadenada');
    decir('arturo_palabra', 'arturo', TEXTOS.arturo_palabra);
    var i = 0, puntos = 0;
    var info = D.createElement('div'); info.style.marginTop = '6px';
    var preg = D.createElement('div'); preg.style.cssText = 'margin-top:8px;font-size:20px;font-weight:800';
    p.append(info, preg);
    function letras(l) { var abc = 'ABCDEFGHIJLMNOPRSTV'; var ops = [l]; while (ops.length < 3) { var c = abc[(Math.random() * abc.length) | 0]; if (ops.indexOf(c) < 0) ops.push(c); } return ops.sort(function () { return Math.random() - 0.5; }); }
    function pinta() {
      var c = CADENA[i];
      info.textContent = 'Aciertos: ' + puntos + ' · Ronda ' + (i + 1) + '/' + CADENA.length;
      preg.textContent = 'La palabra anterior acaba en «' + c[1] + '». ¿Cuál empieza por esa letra?';
      var viejo = p.querySelector('.fila'); if (viejo) viejo.remove();
      var ops = letras(c[1]);
      // opciones: palabra correcta que empieza por esa letra, y dos que no
      var correcta = CADENA.filter(function (x) { return x[0][0] === c[1]; })[0];
      var otras = CADENA.filter(function (x) { return x[0][0] !== c[1]; }).sort(function () { return Math.random() - 0.5; }).slice(0, 2);
      var lista = [correcta[0]].concat(otras.map(function (x) { return x[0]; })).sort(function () { return Math.random() - 0.5; });
      var tmp = D.createElement('div'); tmp.className = 'fila'; p.appendChild(tmp);
      botonesRespuesta(tmp, lista, lista.indexOf(correcta[0]), function (bien) {
        if (bien) puntos++;
        i++;
        if (i >= CADENA.length - 1) fin(); else pinta();
      });
      void ops;
    }
    function fin() {
      info.textContent = '¡Cadena terminada! Aciertos: ' + puntos;
      preg.textContent = puntos >= 4 ? '¡Vaya memoria, así da gusto!' : '¡Buen intento! La cadena es traicionera, ¿eh?';
      var viejo = p.querySelector('.fila'); if (viejo) viejo.remove();
      var v = boton('⟵ Volver', cerrarPrueba); v.style.marginTop = '10px'; p.appendChild(v);
    }
    pinta();
  }
  async function videoSorpresa() {
    abrirSala({ quien: 'otro' });
    quienSale = 'otro';
    pintarSala();
    decir('arturo_video_sorpresa', 'arturo', TEXTOS.arturo_video_sorpresa);
    salaTimers.push(setTimeout(function () {
      if (!sala) return;
      var preg = D.createElement('div');
      preg.id = 'v193pregVideo';
      preg.style.cssText = 'position:absolute;left:50%;top:52px;transform:translateX(-50%);background:rgba(6,20,90,.92);border:3px solid #ffd23a;border-radius:14px;padding:8px 12px;color:#fff;font:800 16px Arial;text-align:center;pointer-events:auto;z-index:5';
      preg.textContent = '❓ ¿Quién sale cocinando en este vídeo?';
      botonesRespuesta(preg, ['Karlos Arguiñano', 'Arturo Valls', 'Adrián Vega'], 0, function (bien) {
        preg.textContent = bien ? '✅ ¡Eso es, Karlos Arguiñano!' : '❌ Era Karlos Arguiñano, ¡fíjate en el bigote!';
        decir(bien ? 'karlos_gen1' : 'silvia_gen2', bien ? 'karlos' : 'silvia', TEXTOS[bien ? 'karlos_gen1' : 'silvia_gen2']);
        setTimeout(function () { preg.remove(); }, 3500);
      });
      sala.appendChild(preg);
    }, 6500));
  }

  /* ===================== Modo Presentador ===================== */
  var modoDiv = null, oppOcultos = {};
  function abrirModo() {
    if (modoDiv) return;
    ocultarMenu();
    ponerKarlos(true);
    modoDiv = D.createElement('div');
    modoDiv.id = 'v193modo';
    modoDiv.style.cssText = 'position:fixed;right:6px;top:6px;bottom:6px;z-index:2147481650;width:min(330px,46vw);overflow:auto;background:rgba(6,16,70,.9);border:3px solid #ffd23a;border-radius:14px;padding:8px;color:#fff;font:700 13px Arial,sans-serif';
    var h = D.createElement('div');
    h.innerHTML = '<b style="color:#ffd23a;font-size:16px">🎙 Modo Presentador</b> <small style="background:#ffd23a;color:#3a2600;border-radius:6px;padding:1px 5px">🆕 INVENTADO</small>';
    modoDiv.appendChild(h);
    function sec(t) { var s = D.createElement('div'); s.style.cssText = 'margin-top:7px;border-top:1px solid #ffffff44;padding-top:5px'; s.innerHTML = '<div style="color:#9fd0ff;margin-bottom:4px">' + t + '</div>'; var f = D.createElement('div'); f.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px'; s.appendChild(f); modoDiv.appendChild(s); return f; }
    function mini(f, txt, fn, id) { var b = boton(txt, fn, 'font-size:12px;padding:5px 8px'); if (id) b.id = id; f.appendChild(b); return b; }
    var f0 = sec('Salir');
    mini(f0, '⟵ Volver a Opciones', cerrarModo, 'v193modoVolver');
    var f1 = sec('👥 Oponentes');
    for (var i = 1; i <= 10; i++) (function (n) {
      mini(f1, String(n), function () {
        var e = eng(); var o = e && e.opps && e.opps[n - 1]; if (!o) return;
        oppOcultos[n] = !oppOcultos[n];
        o.root.visible = !oppOcultos[n];
      });
    })(i);
    var f2 = sec('🕳 Trampillas (toca para abrir o cerrar)');
    for (var k = 1; k <= 10; k++) (function (n) {
      mini(f2, String(n), function () {
        var e = eng(); var h = e && e.studio && e.studio.holes && e.studio.holes[n]; if (!h) return;
        h.target = h.target > 0.5 ? 0 : 1;
      });
    })(k);
    mini(f2, 'Abrir todas', function () { var e = eng(); if (e && e.studio) e.studio.holes.forEach(function (h, ix) { if (ix > 0 && h) h.target = 1; }); });
    mini(f2, 'Cerrar todas', function () { var e = eng(); if (e && e.studio) e.studio.holes.forEach(function (h, ix) { if (ix > 0 && h) h.target = 0; }); });
    var f3 = sec('🎥 Cámaras del plató 3D');
    [['General', 'alto'], ['Presentador', null], ['Karlos', 'karlos'], ['Lateral', 'lado']].forEach(function (c) {
      mini(f3, c[0], function () {
        var e = eng(); if (!e) return;
        if (c[1]) { sala = sala; camaraLibre(c[1]); }
        else { camaraLibre('host'); }
      });
    });
    var f4 = sec('🎯 Pruebas y rondas');
    mini(f4, '⚡ Duelo Relámpago', function () { cerrarModo(true); dueloRelampago(); });
    mini(f4, '🎬 Vídeo Sorpresa', function () { cerrarModo(true); videoSorpresa(); });
    mini(f4, '🔗 Palabra Encadenada', function () { cerrarModo(true); palabraEncadenada(); });
    var f5 = sec('📺 Vídeos y comentarios');
    mini(f5, 'Sala de Vídeos', function () { cerrarModo(true); abrirSala(); });
    mini(f5, 'Karlos se ve a sí mismo', function () { reproducirLibre([['karlos_self', 'karlos'], ['arturo_tomate', 'arturo']]); });
    var f6 = sec('😂 Bromas espontáneas');
    [['Arturo', 'arturo', ['arturo_broma1', 'arturo_broma2', 'arturo_broma3']], ['Silvia Abril', 'silvia', ['silvia_broma1', 'silvia_broma2']], ['Adrián Vega', 'adrian', ['adrian_broma1', 'adrian_broma2']], ['Karlos', 'karlos', ['karlos_broma1', 'karlos_broma2']]].forEach(function (b) {
      mini(f6, b[0], function () { var id = b[2][(Math.random() * b[2].length) | 0]; decir(id, b[1], TEXTOS[id]); });
    });
    var f7 = sec('🗣 Que hablen más');
    [['Arturo', 'arturo_mas1', 'arturo'], ['Silvia', 'silvia_mas1', 'silvia'], ['Adrián', 'adrian_mas1', 'adrian'], ['Karlos', 'karlos_mas1', 'karlos'], ['Oponente', 'opo_mas1', 'oponente']].forEach(function (b) {
      mini(f7, b[0], function () { decir(b[1], b[2], TEXTOS[b[1]]); });
    });
    mini(f7, 'Decir un nombre', function () { var n = (Math.random() * 24) | 0; decir('nombre_' + n, 'arturo', TEXTOS['nombre_' + n]); });
    D.body.appendChild(modoDiv);
    camaraLibre('alto');
    decir('arturo_modo', 'arturo', TEXTOS.arturo_modo);
  }
  function camaraLibre(v) {
    if (v === 'karlos') fijarCamara([5.6, 2.9, 6.4], [3.75, 2.3, 2.35]);
    else if (v === 'lado') fijarCamara([-8.5, 4.2, 8.0], [0, 1.6, -1]);
    else if (v === 'host') fijarCamara([2.6, 3.0, 6.0], [2.35, 2.2, 1.5]);
    else fijarCamara([0.2, 6.6, 13.0], [0, 1.4, -0.4]);
  }
  async function reproducirLibre(g) { for (var i = 0; i < g.length; i++) { await decir(g[i][0], g[i][1], TEXTOS[g[i][0]]); } }
  function cerrarModo(sinMenu) {
    if (!modoDiv) return;
    modoDiv.remove(); modoDiv = null; soltarCamara();
    if (sinMenu === true) return;
    limpiarBocadillos(); pararVoz();
    if (!on('karlos')) ponerKarlos(false);
    ponerInvitados(false);
    mostrarMenu(); if (!enOpciones()) irOpciones(); mostrarMenu();
  }

  /* ===================== Que todos hablen más ===================== */
  var hablarTimer = null, hablarIx = 0;
  var HABLAR = [['arturo_mas1', 'arturo'], ['silvia_mas2', 'silvia'], ['adrian_mas1', 'adrian'], ['karlos_mas2', 'karlos'], ['opo_mas2', 'oponente2'], ['nombre_0', 'arturo'], ['arturo_mas3', 'arturo'], ['nombre_5', 'arturo'], ['silvia_mas1', 'silvia'], ['nombre_12', 'arturo'], ['adrian_mas2', 'adrian'], ['karlos_mas1', 'karlos'], ['opo_mas1', 'oponente']];
  function vigilarHablar() {
    var e = eng();
    var jugando = e && !menuVisible() && !sala && !modoDiv && !pruebaDiv;
    if (on('hablar') && jugando) {
      if (!hablarTimer) hablarTimer = setTimeout(function turno() {
        hablarTimer = null;
        if (!on('hablar')) return;
        var e2 = eng();
        if (e2 && !menuVisible() && !sala && !modoDiv && !pruebaDiv) {
          var h = HABLAR[hablarIx++ % HABLAR.length];
          decir(h[0], h[1], TEXTOS[h[0]]);
        }
        hablarTimer = setTimeout(turno, 14000);
      }, 6000);
    }
  }

  /* ===================== Panel en Opciones ===================== */
  function filaToggle(cont, k, texto, extra) {
    var row = D.createElement('div');
    row.className = 'orow';
    row.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:1px 4px';
    var lab = D.createElement('label');
    lab.style.cssText = 'flex:1;min-width:200px;font-weight:700;font-size:13px';
    lab.innerHTML = esc(texto) + ' <span style="background:#ffd23a;color:#3a2600;border-radius:6px;padding:0 6px;font-size:12px;font-weight:900">🆕 INVENTADO</span>';
    var b = D.createElement('button');
    b.type = 'button'; b.className = 'tbtn'; b.id = 'v193tg_' + k; b.style.padding = '3px 10px'; b.style.fontSize = '13px'; b.style.minHeight = '0';
    function pinta() { var v = on(k); b.textContent = v ? 'Encendido' : 'Apagado'; b.classList.toggle('sel', v); b.style.background = v ? 'linear-gradient(#28b463,#0e6b34)' : ''; b.style.color = v ? '#fff' : ''; }
    b.onclick = function (ev) { ev.stopPropagation(); setOn(k, !on(k)); pinta(); aplicarPremios(); ponerKarlos(on('karlos')); if (extra) extra(); refrescarExtras(); };
    ['pointerdown', 'touchstart'].forEach(function (ev) { b.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    pinta();
    row.append(lab, b);
    cont.appendChild(row);
    return row;
  }
  function inputTexto(valor, ph, alCambiar) {
    var i = D.createElement('input');
    i.type = 'text'; i.value = valor; i.placeholder = ph; i.maxLength = 40;
    i.style.cssText = 'flex:1;min-width:130px;font:700 15px Arial;padding:6px 8px;border-radius:8px;border:2px solid #ffc21a;background:#06145a;color:#fff';
    ['pointerdown', 'keydown', 'keyup', 'click', 'touchstart'].forEach(function (ev) { i.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    i.addEventListener('input', function () { alCambiar(i.value); });
    return i;
  }
  function construirPanel() {
    var p = D.createElement('div');
    p.id = 'v193panel';
    p.style.cssText = 'margin:6px 0;padding:5px 8px;border:3px solid #ffd23a;border-radius:14px;background:rgba(6,20,90,.72)';
    var h = D.createElement('div');
    h.innerHTML = '<b style="color:#ffd23a;font-size:17px">🧪 v1.93 de prueba · Novedades</b> <span style="background:#ffd23a;color:#3a2600;border-radius:6px;padding:0 6px;font-size:12px;font-weight:900">🆕 INVENTADO</span><div style="font-size:12px;opacity:.9">Todo apagado por defecto: el juego clásico se queda tal cual.</div>';
    p.appendChild(h);
    filaToggle(p, 'karlos', '👨‍🍳 Karlos Arguiñano en el plató');
    filaToggle(p, 'videos', '🎬 Vídeos en 3D y subir mi vídeo (Sala de Vídeos)');
    filaToggle(p, 'cabecera', '🎨 Personalizar cabecera y logo propio');
    filaToggle(p, 'pruebas', '🎯 Pruebas nuevas');
    filaToggle(p, 'premios', '💰 Más premios hasta 400.000 €');
    filaToggle(p, 'presentador', '🎙 Modo Presentador muy mejorado');
    filaToggle(p, 'hablar', '🗣 Que todos hablen más y digan más nombres');
    var extras = D.createElement('div'); extras.id = 'v193extras'; p.appendChild(extras);
    return p;
  }
  function refrescarExtras() {
    var ex = D.getElementById('v193extras'); if (!ex) return;
    var firma = ['videos', 'cabecera', 'pruebas', 'premios', 'presentador', 'hablar'].map(function (k) { return on(k) ? 1 : 0; }).join('');
    if (ex.dataset.firma === firma) return;
    ex.dataset.firma = firma;
    ex.innerHTML = '';
    function grupo(titulo) { var g = D.createElement('div'); g.style.cssText = 'margin-top:3px;padding:4px;border-radius:10px;background:#0003;display:flex;gap:6px;flex-wrap:wrap;align-items:center'; var t = D.createElement('div'); t.style.cssText = 'width:100%;font-weight:800;color:#ffe58a'; t.textContent = titulo; g.appendChild(t); ex.appendChild(g); return g; }
    if (on('videos')) {
      var g = grupo('🎬 Sala de Vídeos');
      var b = boton('▶ Probar Sala de Vídeos', function () { abrirSala(); }, 'background:linear-gradient(#ffd84a,#f0a000);color:#3a2600');
      b.id = 'v193probarSala'; g.appendChild(b);
      var b2 = boton('📁 Subir mi vídeo', function () { abrirSala(); setTimeout(function () { var f = D.getElementById('v193file'); if (f) f.click(); }, 300); }, 'background:linear-gradient(#28b463,#0e6b34)');
      g.appendChild(b2);
    }
    {
      var c = grupo(on('cabecera') ? '🎨 Personalizar cabecera' : '🎨 Personalizar cabecera (enciende el interruptor de arriba para usarla en las cabeceras)');
      var it = inputTexto(cabTxt.titulo, 'Título (ej. ¡Ahora Caigo!)', function (v) { cabTxt.titulo = v; try { localStorage.setItem('ac_v193_cab_titulo', v); } catch (e) { } });
      it.id = 'v193cabTituloInp';
      var is = inputTexto(cabTxt.subtitulo, 'Subtítulo', function (v) { cabTxt.subtitulo = v; try { localStorage.setItem('ac_v193_cab_sub', v); } catch (e) { } });
      is.id = 'v193cabSubInp';
      c.append(it, is);
      var bl = boton('🖼 Elegir mi logo', function () { D.getElementById('v193logoFile').click(); });
      bl.id = 'v193logoBtn';
      var fi = D.createElement('input'); fi.type = 'file'; fi.accept = 'image/*'; fi.id = 'v193logoFile'; fi.style.display = 'none';
      fi.addEventListener('change', function () {
        var f = fi.files && fi.files[0]; if (!f) return;
        var r = new FileReader();
        r.onload = function () {
          var im = new Image();
          im.onload = function () {
            var cv = D.createElement('canvas'); var esc2 = Math.min(1, 512 / Math.max(im.width, im.height));
            cv.width = Math.round(im.width * esc2); cv.height = Math.round(im.height * esc2);
            cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
            logoPropio = cv.toDataURL('image/png');
            try { localStorage.setItem('ac_v193_cab_logo', logoPropio); } catch (e) { }
            var pv = D.getElementById('v193logoPrev'); if (pv) pv.src = logoPropio;
          };
          im.src = r.result;
        };
        r.readAsDataURL(f);
      });
      var br = boton('↩ Logo oficial', function () { logoPropio = null; try { localStorage.removeItem('ac_v193_cab_logo'); } catch (e) { } var pv = D.getElementById('v193logoPrev'); if (pv) pv.src = 'logo.png'; });
      br.id = 'v193logoReset';
      var prev = D.createElement('img'); prev.id = 'v193logoPrev'; prev.src = logoPropio || 'logo.png'; prev.style.cssText = 'height:38px;max-width:90px;object-fit:contain;background:#fff2;border-radius:6px';
      var bp = boton('▶ Probar cabecera personalizada', function () { probarCabecera(); }, 'background:linear-gradient(#ffd84a,#f0a000);color:#3a2600');
      bp.id = 'v193probarCab';
      c.append(bl, fi, br, prev, bp);
      [['Logo 1 (letras)', 'aps/logos/ahora_caigo_v1.png'], ['Logo 2 (huellas)', 'aps/logos/ahora_caigo_v2.png'], ['Logo nuevo de ikeriano', 'aps/logos/ahora_caigo_nuevo_ikeriano.png']].forEach(function (L) {
        var blg = boton('🖼 ' + L[0], function () {
          logoPropio = L[1];
          try { localStorage.setItem('ac_v193_cab_logo', logoPropio); } catch (e) { }
          var pv = D.getElementById('v193logoPrev'); if (pv) pv.src = logoPropio;
        });
        blg.dataset.logo = L[1];
        c.appendChild(blg);
      });
    }
    if (on('pruebas')) {
      var q = grupo('🎯 Pruebas nuevas');
      var p1 = boton('⚡ Duelo Relámpago', dueloRelampago); p1.id = 'v193relampago';
      var p2 = boton('🎬 Ronda de Vídeo Sorpresa', videoSorpresa); p2.id = 'v193videosorpresa';
      var p3 = boton('🔗 Palabra Encadenada', palabraEncadenada); p3.id = 'v193palabra';
      q.append(p1, p2, p3);
    }
    if (on('premios')) {
      var m = grupo('💰 Tabla ampliada hasta 400.000 €');
      var tb = D.createElement('div'); tb.id = 'v193tablaPremios';
      tb.style.cssText = 'font-weight:800;color:#fff';
      tb.textContent = 'Clásica: 500 · 1.000 · 2.000 · 5.000 · 10.000 · 15.000 · 25.000 · 50.000 · 100.000 € → Nueva: 2.000 · 4.000 · 8.000 · 20.000 · 40.000 · 60.000 · 100.000 · 200.000 · 400.000 €';
      m.appendChild(tb);
      m.appendChild(boton('🔊 Que lo diga Arturo', function () { decir('arturo_premios', 'arturo', TEXTOS.arturo_premios); }));
    }
    if (on('presentador')) {
      var mp = grupo('🎙 Modo Presentador');
      var bm = boton('▶ Abrir Modo Presentador', abrirModo, 'background:linear-gradient(#ffd84a,#f0a000);color:#3a2600');
      bm.id = 'v193abrirModo'; mp.appendChild(bm);
    }
    if (on('hablar')) {
      var mh = grupo('🗣 Más frases y más nombres');
      mh.appendChild(boton('🔊 Escuchar a todos', function () { reproducirLibre([['arturo_mas2', 'arturo'], ['silvia_mas1', 'silvia'], ['adrian_mas2', 'adrian'], ['karlos_mas1', 'karlos'], ['opo_mas1', 'oponente']]); }));
      mh.appendChild(boton('🔊 Decir nombres nuevos', function () { var n = (Math.random() * 24) | 0; decir('nombre_' + n, 'arturo', TEXTOS['nombre_' + n]); }));
      var nn = D.createElement('div'); nn.style.cssText = 'width:100%;font-size:12px';
      nn.textContent = 'Nombres nuevos: Iker, Lucía, Javier, Carmen, Pablo, Elena, Sergio, Nuria, Raúl, Paula, Diego, Laura, Álvaro, Irene, Hugo, Claudia, Marcos, Sofía, Manuel, Rocío, Andrés, Teresa, Rubén, Alicia';
      mh.appendChild(nn);
    }
  }
  function ponerPanel() {
    if (!enOpciones()) return;
    if (D.getElementById('v193panel')) { refrescarExtras(); return; }
    var m = menuEl();
    var col = m.querySelector('.col') || m;
    var p = construirPanel();
    var ancla = D.getElementById('dfProbar191') || D.getElementById('introSel');
    if (ancla && ancla.parentElement) ancla.after(p); else col.appendChild(p);
    refrescarExtras();
  }

  /* botón en menú principal cuando la Sala de Vídeos está encendida */
  function ponerMenuPrincipal() {
    var m = menuEl(); if (!m || !menuVisible()) return;
    var existe = D.getElementById('v193menuSala');
    if (!on('videos')) { if (existe) existe.remove(); return; }
    if (existe) return;
    var ref = [...m.querySelectorAll('button, .mbtn')].find(function (b) { return /Chat · Foto/.test(b.textContent || ''); });
    if (!ref) return;
    var b = D.createElement('button');
    b.id = 'v193menuSala'; b.className = ref.className;
    b.innerHTML = '<span>🎬 Sala de Vídeos <small>🆕 INVENTADO · vídeos en el plató 3D y subir tus vídeos</small></span>';
    b.onclick = function (ev) { ev.stopPropagation(); abrirSala(); };
    ref.after(b);
  }

  var stSala = D.createElement('style');
  stSala.textContent = 'body.v193salaabierta #rb174, body.v193salaabierta #cm174t, body.v193salaabierta #chatFoto162, body.v193salaabierta #ac175launch{display:none!important} #v193sala button{padding:5px 8px!important;font-size:12px!important}';
  D.head.appendChild(stSala);

  /* versión visible */
  function version() {
    D.querySelectorAll('.mver').forEach(function (e) { if (e.textContent !== 'v1.93-prueba') e.textContent = 'v1.93-prueba'; });
  }

  // textos = líneas
  fetch('v193/voz/lineas.json').then(function (r) { return r.json(); }).then(function (j) { TEXTOS = j; }).catch(function () { });

  setInterval(function () {
    try {
      ponerPanel(); ponerMenuPrincipal(); version(); aplicarPremios(); vigilarHablar(); mantenerCamara();
      if (karlos) { if (!karlos.root.parent && eng()) eng().scene.add(karlos.root); }
      else if (on('karlos') && eng() && eng().scene) ponerKarlos(true);
      animarPersonajes();
      if (sala && modoSala === '3d' && videoTex) videoTex.needsUpdate = true;
    } catch (e) { }
  }, 300);

  D.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape' && ev.key !== 'GoBack' && ev.key !== 'BrowserBack') return;
    if (sala) { ev.preventDefault(); cerrarSala(); }
    else if (modoDiv) { ev.preventDefault(); cerrarModo(); }
    else if (pruebaDiv) { ev.preventDefault(); cerrarPrueba(); }
  });

  W.__v193 = {
    on: on, setOn: setOn, abrirSala: abrirSala, cerrarSala: cerrarSala, probarCabecera: probarCabecera,
    ponerKarlos: ponerKarlos, karlos: function () { return karlos; }, abrirModo: abrirModo,
    estado: function () { return { sala: !!sala, modoSala: modoSala, quienSale: quienSale, comentando: comentando, karlos: !!(karlos && karlos.root.visible) }; },
    setQuien: function (q) { quienSale = q; if (sala) { pintarSala(); programarComentarios(q); } },
    version: '1.93-prueba'
  };
})();
