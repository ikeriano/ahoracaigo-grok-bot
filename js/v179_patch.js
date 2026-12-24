/* ¡Ahora Caigo! v1.79 · Parche aditivo sobre la v1.78 real de Ikeriano.
   Conserva 100% intactos los personajes, menús, modos, voces y sonidos de v1.78.
   Añade:
   - 136 concursantes españoles únicos sin repetir nombres
   - Etapas auténticas 2011-2021 (2011 200.000€/3 comodines, 2015 Videojuegos, 2019 Silvia Abril, 2021 300.000€ nuevos parquímetros)
   - Plató Nuevo (Azul y Dorado) con parquímetros iluminados (5 azules + 5 rojos) y los 2 nuevos logos 3D
   - Detrás de las cámaras 3D: Pasillo, Baños y Escaleras accesibles desde botón 🚪
   - Focos fijos durante los duelos (solo se mueven en cabecera/inicio y elección de oponente)
   - Mosca de Antena 3 HD en la esquina
   - Comentarios reales basados en píxeles de las fotos y vídeos que suba el usuario
   - Humor auténtico de Arturo Valls (chistes malos, bromas y despedidas antes de abrir la trampilla) */
(function () {
  'use strict';

  const I = () => window.__ac159 && window.__ac159();
  const LS_USED = 'ac179_usedNames';
  const LS_MOSCA = 'ac179_mosca';
  const LS_PLATO_NUEVO = 'ac179_platoNuevo';
  const LS_LOGO_3D = 'ac179_logo3d';
  const LS_HOST = 'ac179_host';

  /* =========================================================================
     1. POOL DE 136 NOMBRES ESPAÑOLES ÚNICOS SIN REPETIR
     ========================================================================= */
  const POOL_136 = [
    'Alejandro','Lucía','Martín','Sofía','Hugo','María','Mateo','Paula','Leo','Daniela',
    'Lucas','Valeria','Daniel','Alba','Pablo','Julia','Manuel','Noa','Álvaro','Emma',
    'Adrián','Carla','David','Sara','Mario','Carmen','Enzo','Claudia','Diego','Valentina',
    'Marcos','Elena','Izan','Vega','Javier','Marta','Bruno','Lara','Oliver','Irene',
    'Thiago','Aitana','Nicolás','Lola','Gael','Triana','Marc','Olivia','Gonzalo','Inés',
    'Sergio','Jimena','Dylan','Candela','Carlos','Nora','Jorge','Laia','Antonio','Ariadna',
    'Juan','Nerea','Miguel','Marina','Rubén','Blanca','Raúl','Clara','Iván','Rocío',
    'Héctor','Celia','Víctor','Adriana','Óscar','Alicia','Alberto','Cristina','Guillermo','Natalia',
    'Gabriel','Andrea','Samuel','Beatriz','Rodrigo','Patricia','Francisco','Raquel','Jesús','Silvia',
    'Pedro','Eva','Ángel','Sandra','Fernando','Mónica','Luis','Verónica','José','Nuria',
    'Rafa','Pilar','Andrés','Rosa','César','Teresa','Ismael','Estela','Joaquín','Miriam',
    'Tomás','Lorena','Ignacio','Olga','Emilio','Sonia','Jaime','Lidia','Cristian','Ainhoa',
    'Félix','Berta','Aitor','Maite','Unai','Leire','Iker','Amaia','Gorka','Ane',
    'Pol','Biel','Arnau','Ona','Jordi','Montse'
  ];

  function getUsedSet() {
    try {
      const a = JSON.parse(localStorage.getItem(LS_USED) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }
  function saveUsedSet(arr) {
    try { localStorage.setItem(LS_USED, JSON.stringify(arr)); } catch (e) { }
  }
  function draw10UniqueNames() {
    let used = getUsedSet();
    let avail = POOL_136.filter(n => !used.includes(n));
    if (avail.length < 10) {
      used = [];
      avail = POOL_136.slice();
    }
    for (let i = avail.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      const tmp = avail[i]; avail[i] = avail[j]; avail[j] = tmp;
    }
    const picked = avail.slice(0, 10);
    saveUsedSet(used.concat(picked));
    return picked;
  }
  function hasCustomNames() {
    try { return !!localStorage.getItem('ac177_nombresCustom'); } catch (e) { return false; }
  }
  function applyFreshContestants(force) {
    const X = I(); if (!X || !X.Pe) return;
    if (!force && hasCustomNames()) return;
    const names = draw10UniqueNames();
    names.forEach((n, idx) => {
      try { X.Pe.setRival(idx + 1, n); } catch (e) { }
    });
    try { X.Oe && X.Oe.studio && X.Oe.studio.refreshNames && X.Oe.studio.refreshNames(); } catch (e) { }
    return names;
  }

  /* =========================================================================
     2. ETAPAS AUTÉNTICAS 2011–2021 + SILVIA ABRIL
     ========================================================================= */
  function registerAuthenticEras() {
    const cm = window.__ac179_cm;
    if (!cm || cm.__ac179_ready) return;
    Object.defineProperty(cm, '__ac179_ready', { value: true, enumerable: false });

    // 2011 Prime Time: 200.000 € y 3 comodines
    if (cm[2011]) {
      cm[2011].nombre = '2011-2014 (200.000 €)';
      cm[2011].sub = 'Antena 3 · 10 rivales, 3 comodines, bote 200.000 €';
      cm[2011].bote = 200000;
      cm[2011].comodines = 3;
      cm[2011].nota = 'Estreno de 2011 en Antena 3: 10 rivales en sus trampillas con parquímetros clásicos, 3 comodines y gran premio de 200.000 €.';
    }

    // 2015 Especial Videojuegos
    cm['2015v'] = {
      nombre: '2015 · Esp. Videojuegos',
      sub: 'Antena 3 · Especial Videojuegos 2015 (10 rivales)',
      plato: 'antena3',
      nota: 'Especial Videojuegos de 2015 en el plató de Antena 3 con guiños gamer, 10 rivales, parquímetros clásicos y 100.000 € de premio.',
      duelos: 10,
      pruebas: ['clasico', 'entretres', 'adivina', 'gallina', 'vayalio'],
      eleccion: true,
      moneda: 'fija',
      plantarse: true,
      final: 'bote',
      bote: 100000,
      comodines: 2,
      relevo: true,
      dobladora: false,
      cifras: [5000, 5000, 2000, 2000, 1000, 1000, 500, 500, 10000, 20000]
    };

    // 2019 Verano · Silvia Abril
    cm['2019'] = {
      nombre: '2019 · Silvia Abril',
      sub: 'Verano 2019 con Silvia Abril · 10 rivales y Gallina',
      plato: 'oscuro',
      nota: 'Etapa de verano 2019 presentada por Silvia Abril en el plató oscuro de Antena 3, con 10 rivales, parquímetros y Gallina Triplicadora.',
      duelos: 10,
      pruebas: ['clasico', 'entretres', 'adivina', 'gallina', 'vayalio'],
      eleccion: true,
      moneda: 'fija',
      plantarse: true,
      final: 'bote',
      bote: 100000,
      comodines: 2,
      relevo: true,
      dobladora: true,
      hostDefault: 'Silvia Abril',
      cifras: [5000, 5000, 2000, 2000, 1000, 1000, 500, 500, 10000, 20000]
    };

    // 2021 · Nueva etapa 300.000 € y nuevos parquímetros
    cm['2021n'] = {
      nombre: '2021 · 300.000 €',
      sub: 'Nueva mecánica 2021 · 8 rivales, 300.000 € y Duelo Final',
      plato: 'virtual',
      nota: 'Etapa final de 2021 en Antena 3: 8 rivales, nuevos parquímetros con huellas blanca y negra, bote hasta 300.000 € y Duelo Final.',
      duelos: 8,
      pruebas: null,
      eleccion: true,
      moneda: 'huella',
      plantarse: false,
      final: 'duelo10',
      bote: 300000,
      comodines: 2,
      relevo: false,
      dobladora: false,
      cifras: (cm[2021] && cm[2021].cifras) ? cm[2021].cifras : ['+5000', '+10000', '+25000', '+50000', '+100000', 'vida', 'doble', 'mitad', 'cero', 'oro']
    };
  }

  function getHostName() {
    try {
      const saved = localStorage.getItem(LS_HOST);
      if (saved) return saved;
      const etapa = localStorage.getItem('ac_etapa') || '';
      if (etapa === '2019') return 'Silvia Abril';
    } catch (e) { }
    return 'Arturo Valls';
  }
  function setHostName(name) {
    try { localStorage.setItem(LS_HOST, name); } catch (e) { }
    const X = I();
    if (X && X.Pe && X.Pe.setPresentador) {
      try { X.Pe.setPresentador(name); } catch (e) { }
    }
  }

  /* =========================================================================
     3. MOSCA ANTENA 3 HD (ESQUINA INFERIOR DERECHA)
     ========================================================================= */
  function isMoscaOn() {
    try { return localStorage.getItem(LS_MOSCA) !== '0'; } catch (e) { return true; }
  }
  function setMoscaOn(on) {
    try { localStorage.setItem(LS_MOSCA, on ? '1' : '0'); } catch (e) { }
    const el = document.getElementById('ac179-mosca');
    if (el) el.classList.toggle('hidden', !on);
  }
  function mountMosca() {
    if (document.getElementById('ac179-mosca')) return;
    const d = document.createElement('div');
    d.id = 'ac179-mosca';
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML =
      '<img src="img/mosca_antena3.png" alt="Antena 3" class="a3-logo-img">' +
      '<span class="a3hd-txt">HD</span>';
    document.body.appendChild(d);
    setMoscaOn(isMoscaOn());
  }

  /* =========================================================================
     4. HUMOR AUTÉNTICO DE ARTURO VALLS ("CHISTES MALOS" Y BROMA EN TRAMPILLA)
     ========================================================================= */
  const GAGS_DUELO = [
    '¡Ojo, que esta pregunta tiene más peligro que un mono con dos pistolas!',
    'Concéntrate, que si aciertas te aplaude hasta el regidor... y si no, ya sabes dónde está el sótano.',
    '¿Sabes qué le dice un semáforo a otro? ¡No me mires que me estoy cambiando! Venga, ¡al lío!',
    'A ver si resolvemos esto rápido, que me está esperando el bocadillo de tortilla en el pasillo.',
    '¡Qué tensión! Se puede cortar el aire con un cuchillo de mantequilla.',
    'Nivel de concentración: máximo. Nivel de mis chistes: bajo mínimos, ¡pero con cariño!',
    '¡Dale caña, que las letras no muerden... la trampilla sí!',
    '¿Qué hace una abeja en el gimnasio? ¡Zum-ba! Venga, ahora a por la palabra.'
  ];
  const GAGS_CAIDA = [
    '¡Hasta luego, Mari Carmen! ¡Cuidado con el escalón, que no hay!',
    '¡Abajo que hay sitio! Saluda a los que ya están tomando café en el sótano.',
    '¡Buen viaje! Si encuentras unas llaves ahí abajo, son las mías del coche.',
    '¡A volar! Menos mal que hemos puesto colchoneta... creo.',
    '¡Plof! Otro concursante que se va directo a conocer los cimientos de Antena 3.',
    '¡Se abre la trampilla! ¡Recuerdos a la planta menos uno!',
    '¡Adiós con el corazón! Que tengas buena caída libre.'
  ];
  const GAGS_ACIERTO = [
    '¡Toma ya! ¡Así se contesta, con arte y sin despeinarse!',
    '¡Clavada! Esto merece un aplauso y medio chiste malo de regalo.',
    '¡Bravo! La trampilla se queda cerradita un rato más.'
  ];
  const GAGS_SILVIA = [
    '¡Venga arriba ese ánimo, que este verano en Antena 3 venimos a pasarlo bomba!',
    '¡A por todas! Y si cae alguien, ¡que caiga con estilo veraniego!',
    '¡Eso es! ¡Vaya nivelazo tenemos hoy en el plató!'
  ];

  let gagTimer = 0;
  function showGag(text, speaker) {
    let el = document.getElementById('ac179-gag');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ac179-gag';
      document.body.appendChild(el);
    }
    const who = speaker || getHostName();
    el.innerHTML = '<b>' + who + ':</b>' + text;
    el.classList.add('on');
    clearTimeout(gagTimer);
    gagTimer = setTimeout(() => el.classList.remove('on'), 5200);
  }
  function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }

  function bounceHost() {
    try {
      const X = I();
      const h = X && X.Oe && X.Oe.host && X.Oe.host.root;
      if (!h) return;
      const y0 = h.position.y;
      let f = 0;
      const step = () => {
        f++;
        if (f > 18) { h.position.y = y0; return; }
        h.position.y = y0 + Math.sin((f / 18) * Math.PI) * 0.14;
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    } catch (e) { }
  }

  /* =========================================================================
     5. FOCOS FIJOS EN DUELOS (SOLO SE MUEVEN EN INICIO Y ELECCIÓN DE OPONENTE)
     ========================================================================= */
  function hookLightsAndGags() {
    const X = I();
    if (!X || !X.Oe || !X.Oe.lights || X.Oe.lights.__ac179hook) return;
    const L = X.Oe.lights;
    L.__ac179hook = true;

    const MOVING_EVENTS = { intro: true, outro: true, eleccion: true };
    let allowMove = false;

    const origEvent = L.event && L.event.bind(L);
    if (origEvent) {
      L.event = function (ev, target) {
        const res = origEvent(ev, target);
        allowMove = !!MOVING_EVENTS[ev];
        if (!allowMove && L.groups) {
          // Bloqueamos los focos en posición fija/estática durante duelos y preguntas
          for (const k of Object.keys(L.groups)) {
            const g = L.groups[k];
            for (const sub of [g.A, g.B]) {
              if (!sub) continue;
              sub.move = 'IN';
              sub.follow = false;
              sub.mspeed = 'SLOW';
            }
          }
          L.eventUntil = L.t + 9999;
        }

        // Humor auténtico de Arturo Valls / Silvia Abril en los momentos clave
        const host = getHostName();
        const isSilvia = /silvia/i.test(host);
        if (ev === 'duelo') {
          showGag(isSilvia ? pick(GAGS_SILVIA) : pick(GAGS_DUELO), host);
          bounceHost();
        } else if (ev === 'caida') {
          showGag(isSilvia ? '¡Hala, para abajo con estilo!' : pick(GAGS_CAIDA), host);
          bounceHost();
        } else if (ev === 'acierto' && Math.random() < 0.45) {
          showGag(isSilvia ? pick(GAGS_SILVIA) : pick(GAGS_ACIERTO), host);
        } else if (ev === 'intro') {
          applyFreshContestants(false);
        }
        return res;
      };
    }

    const origAuto = L.autoStep && L.autoStep.bind(L);
    if (origAuto) {
      L.autoStep = function () {
        if (!allowMove) return; // Evita que los focos empiecen a barrer solos durante el duelo
        return origAuto();
      };
    }
  }

  /* =========================================================================
     6. PLATÓ NUEVO (AZUL Y DORADO) + PARQUÍMETROS ILUMINADOS + 2 LOGOS 3D
        + BACKSTAGE 3D (PASILLO, BAÑOS Y ESCALERAS)
     ========================================================================= */
  function isPlatoNuevoOn() {
    try { return localStorage.getItem(LS_PLATO_NUEVO) === '1'; } catch (e) { return false; }
  }
  function setPlatoNuevoOn(on) {
    try { localStorage.setItem(LS_PLATO_NUEVO, on ? '1' : '0'); } catch (e) { }
  }
  function getLogoChoice() {
    try { return localStorage.getItem(LS_LOGO_3D) || 'cyan'; } catch (e) { return 'cyan'; }
  }
  function setLogoChoice(v) {
    try { localStorage.setItem(LS_LOGO_3D, v); } catch (e) { }
  }

  function makeParquimetroTexture(num, prizeText, colorHex) {
    const etapa = (function(){ try { return localStorage.getItem('ac_etapa') || ''; } catch(e){ return ''; } })();
    const is2021 = etapa === '2021' || etapa === '2021n';
    const cv = document.createElement('canvas');
    cv.width = 256; cv.height = 384;
    const c = cv.getContext('2d');
    if (is2021) {
      // Parquímetro / disco 2021: disco lavanda-blanco con borde rosa e icono de huella
      c.fillStyle = '#120826';
      c.fillRect(0, 0, 256, 384);
      c.beginPath(); c.arc(128, 160, 108, 0, Math.PI * 2);
      c.fillStyle = '#eee6ff'; c.fill();
      c.lineWidth = 14; c.strokeStyle = '#ff4da6'; c.stroke();
      // Huella estilizada
      c.fillStyle = '#2d1657';
      c.beginPath(); c.ellipse(128, 178, 28, 38, 0, 0, Math.PI * 2); c.fill();
      [-34,-14,10,32].forEach((dx, idx) => {
        c.beginPath(); c.arc(128 + dx, 122 - (idx === 1 || idx === 2 ? 10 : 0), 11, 0, Math.PI * 2); c.fill();
      });
      c.fillStyle = '#ffffff'; c.font = '900 34px system-ui, sans-serif'; c.textAlign = 'center';
      c.fillText('#' + num + ' · ' + prizeText, 128, 336);
      return cv;
    }
    // Parquímetro clásico Antena 3 (2011-2019): cristal translúcido + placa amarilla/naranja con número en negro
    const grad = c.createLinearGradient(0, 0, 0, 384);
    grad.addColorStop(0, 'rgba(180,225,255,0.42)');
    grad.addColorStop(1, 'rgba(15,38,84,0.88)');
    c.fillStyle = grad;
    c.fillRect(0, 0, 256, 384);
    c.strokeStyle = colorHex;
    c.lineWidth = 12;
    c.strokeRect(10, 10, 236, 364);
    // Placa amarilla/naranja con número de concursante en negro (como en Antena 3)
    const pGrad = c.createLinearGradient(0, 32, 0, 152);
    pGrad.addColorStop(0, '#ffd93d'); pGrad.addColorStop(1, '#ff9800');
    c.fillStyle = pGrad;
    c.fillRect(32, 34, 192, 120);
    c.strokeStyle = '#111111'; c.lineWidth = 6; c.strokeRect(32, 34, 192, 120);
    c.fillStyle = '#111111';
    c.font = '900 84px system-ui, sans-serif';
    c.textAlign = 'center';
    c.fillText(String(num), 128, 124);
    // Premio iluminado debajo
    c.fillStyle = '#071638';
    c.fillRect(28, 184, 200, 96);
    c.strokeStyle = '#ffd54f'; c.lineWidth = 4; c.strokeRect(28, 184, 200, 96);
    c.fillStyle = '#ffd54f';
    c.font = '900 34px system-ui, sans-serif';
    c.fillText(prizeText, 128, 246);
    c.fillStyle = '#cdeeff';
    c.font = '700 20px system-ui, sans-serif';
    c.fillText('ANTENA 3', 128, 336);
    return cv;
  }

  function removePlatoNuevo() {
    const X = I(); if (!X || !X.Oe || !X.Oe.scene) return;
    const old = X.Oe.scene.getObjectByName('ac179_platoNuevo');
    if (old && old.parent) old.parent.remove(old);
  }

  function buildPlatoNuevo() {
    const X = I(); if (!X || !X.Oe || !X.Oe.scene || !X.T) return;
    removePlatoNuevo();
    if (!isPlatoNuevoOn()) return;

    const T = X.T;
    const g = new T.Group();
    g.name = 'ac179_platoNuevo';

    // Aro exterior azul eléctrico y chevrones dorados alrededor de la plataforma central (sin tapar personajes ni trampillas)
    const ringBlue = new T.Mesh(
      new T.RingGeometry(2.35, 3.35, 48),
      new T.MeshStandardMaterial({ color: 0x0a3d91, emissive: 0x082a6b, emissiveIntensity: 0.65, metalness: 0.55, roughness: 0.25, side: T.DoubleSide })
    );
    ringBlue.rotation.x = -Math.PI / 2;
    ringBlue.position.y = 0.045;
    g.add(ringBlue);

    const ringGold = new T.Mesh(
      new T.RingGeometry(3.35, 3.62, 48),
      new T.MeshStandardMaterial({ color: 0xffc83d, emissive: 0xd99b00, emissiveIntensity: 0.7, metalness: 0.75, roughness: 0.2, side: T.DoubleSide })
    );
    ringGold.rotation.x = -Math.PI / 2;
    ringGold.position.y = 0.048;
    g.add(ringGold);

    // 10 chevrones dorados apuntando al centro
    const chevMat = new T.MeshStandardMaterial({ color: 0xffcf40, emissive: 0xc28a00, emissiveIntensity: 0.5, metalness: 0.7, roughness: 0.25 });
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2;
      const chev = new T.Mesh(new T.BoxGeometry(0.18, 0.03, 0.85), chevMat);
      chev.position.set(Math.sin(ang) * 4.35, 0.042, Math.cos(ang) * 4.35);
      chev.rotation.y = ang;
      g.add(chev);
    }

    // 10 Parquímetros iluminados (5 azules + 5 rojos, pedestales verticales delante de cada trampilla — NO monedas flotantes)
    const prizes = ['100.000€', '50.000€', '25.000€', '10.000€', '5.000€', '2.000€', '1.000€', '500€', 'COMODÍN', '×2'];
    const holes = (X.Oe.studio && X.Oe.studio.holes) || [];
    for (let i = 1; i <= 10; i++) {
      const isBlue = i <= 5;
      const hex = isBlue ? 0x1e88ff : 0xff2e55;
      const hexStr = isBlue ? '#1e88ff' : '#ff2e55';

      let px, pz, ang;
      if (holes[i] && holes[i].pos) {
        const hp = holes[i].pos;
        const len = Math.hypot(hp.x, hp.z) || 5.5;
        const rIn = Math.max(2.9, len - 1.15);
        px = (hp.x / len) * rIn;
        pz = (hp.z / len) * rIn;
        ang = Math.atan2(-px, -pz);
      } else {
        ang = ((i - 1) / 10) * Math.PI * 2;
        px = Math.sin(ang) * 4.9;
        pz = Math.cos(ang) * 4.9;
        ang = Math.atan2(-px, -pz);
      }

      const parq = new T.Group();
      parq.position.set(px, (holes[i] && holes[i].pos ? holes[i].pos.y : 0.92) || 0.92, pz);
      parq.rotation.y = ang;

      // Base metálica + columna del parquímetro
      const col = new T.Mesh(
        new T.CylinderGeometry(0.11, 0.16, 1.05, 16),
        new T.MeshStandardMaterial({ color: 0x162238, metalness: 0.75, roughness: 0.25 })
      );
      col.position.y = 0.525;
      parq.add(col);

      // Marco luminoso LED del parquímetro
      const frame = new T.Mesh(
        new T.BoxGeometry(0.56, 0.72, 0.12),
        new T.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.55, metalness: 0.4, roughness: 0.25 })
      );
      frame.position.set(0, 1.15, 0);
      frame.rotation.x = -0.18;
      parq.add(frame);

      // Pantalla frontal del parquímetro
      const cv = makeParquimetroTexture(i, prizes[i - 1], hexStr);
      const tex = new T.CanvasTexture(cv);
      tex.colorSpace = T.SRGBColorSpace;
      const screen = new T.Mesh(
        new T.PlaneGeometry(0.46, 0.62),
        new T.MeshBasicMaterial({ map: tex })
      );
      screen.position.set(0, 1.15, 0.068);
      screen.rotation.x = -0.18;
      parq.add(screen);

      g.add(parq);
    }

    // Pantalla gigante curva con los 2 nuevos logos 3D de Ikeriano (logo_cyan3d.png / logo_silver3d.png)
    const logoFile = getLogoChoice() === 'silver' ? 'img/logo_silver3d.png' : 'img/logo_cyan3d.png';
    const loader = new T.TextureLoader();
    loader.load(logoFile, tex => {
      tex.colorSpace = T.SRGBColorSpace;
      const panel = new T.Mesh(
        new T.PlaneGeometry(6.8, 3.2),
        new T.MeshBasicMaterial({ map: tex, transparent: true })
      );
      panel.position.set(0, 6.2, -9.4);
      g.add(panel);
    });

    const pt1 = new T.PointLight(0xffffff, 2.2, 24);
    pt1.position.set(0, 3.1, 0);
    g.add(pt1);
    const pt2 = new T.PointLight(0xd8f0ff, 1.8, 18);
    pt2.position.set(-5.7, 2.8, -4.2);
    g.add(pt2);
    const pt3 = new T.PointLight(0xffe8b0, 1.8, 18);
    pt3.position.set(5.5, 3.1, 0);
    g.add(pt3);
    X.Oe.scene.add(g);
  }

  /* =========================================================================
     7. BACKSTAGE 3D (PASILLO, BAÑOS Y ESCALERAS) + CÁMARA RÁPIDA
     ========================================================================= */
  function buildBackstage() {
    const X = I(); if (!X || !X.Oe || !X.Oe.scene || !X.T) return;
    if (X.Oe.scene.getObjectByName('ac179_backstage')) return;
    const T = X.T;
    const g = new T.Group();
    g.name = 'ac179_backstage';
    g.position.set(0, 0, -26.0);

    const floorMat = new T.MeshStandardMaterial({ color: 0x262c3a, roughness: 0.55, metalness: 0.15 });
    const wallMat = new T.MeshStandardMaterial({ color: 0x3a4358, roughness: 0.7 });
    const doorMat = new T.MeshStandardMaterial({ color: 0x1a56b8, roughness: 0.4 });
    const tileMat = new T.MeshStandardMaterial({ color: 0xdbe6f2, roughness: 0.35 });

    // Pasillo principal detrás del plató
    const pasilloFloor = new T.Mesh(new T.BoxGeometry(16, 0.15, 4.2), floorMat);
    pasilloFloor.position.set(0, 0, 0);
    g.add(pasilloFloor);

    const backWall = new T.Mesh(new T.BoxGeometry(16, 3.6, 0.2), wallMat);
    backWall.position.set(0, 1.8, -2.1);
    g.add(backWall);

    // Luces de techo del pasillo
    for (let x = -5; x <= 5; x += 5) {
      const lamp = new T.Mesh(
        new T.BoxGeometry(1.4, 0.08, 0.35),
        new T.MeshBasicMaterial({ color: 0xeaf6ff })
      );
      lamp.position.set(x, 3.45, 0);
      g.add(lamp);
    }

    // Zona Baños (izquierda del pasillo, x = -5.5)
    const bathFloor = new T.Mesh(new T.BoxGeometry(4.6, 0.16, 4.2), tileMat);
    bathFloor.position.set(-5.7, 0.01, -4.2);
    g.add(bathFloor);
    const bathDoor = new T.Mesh(new T.BoxGeometry(1.1, 2.3, 0.12), doorMat);
    bathDoor.position.set(-5.7, 1.15, -2.02);
    g.add(bathDoor);

    // Lavabos y espejo en baños
    const mirror = new T.Mesh(
      new T.BoxGeometry(2.6, 1.1, 0.08),
      new T.MeshStandardMaterial({ color: 0x99d6ff, metalness: 0.9, roughness: 0.1 })
    );
    mirror.position.set(-5.7, 1.75, -6.1);
    g.add(mirror);
    const sinkCounter = new T.Mesh(new T.BoxGeometry(2.8, 0.9, 0.7), tileMat);
    sinkCounter.position.set(-5.7, 0.45, -5.75);
    g.add(sinkCounter);

    // Cartel "BAÑOS"
    const signCv = document.createElement('canvas');
    signCv.width = 256; signCv.height = 96;
    const sc = signCv.getContext('2d');
    sc.fillStyle = '#0e3a8a'; sc.fillRect(0, 0, 256, 96);
    sc.strokeStyle = '#ffd54f'; sc.lineWidth = 6; sc.strokeRect(4, 4, 248, 88);
    sc.fillStyle = '#ffffff'; sc.font = 'bold 38px system-ui, sans-serif'; sc.textAlign = 'center';
    sc.fillText('🚻 BAÑOS', 128, 62);
    const signMesh = new T.Mesh(
      new T.PlaneGeometry(1.4, 0.52),
      new T.MeshBasicMaterial({ map: new T.CanvasTexture(signCv) })
    );
    signMesh.position.set(-5.7, 2.65, -1.95);
    g.add(signMesh);

    // Zona Escaleras (derecha del pasillo, x = +5.5) subiendo hacia el acceso del plató
    const stairMat = new T.MeshStandardMaterial({ color: 0x525d73, roughness: 0.5, metalness: 0.35 });
    const railMat = new T.MeshStandardMaterial({ color: 0xffc83d, metalness: 0.8, roughness: 0.25 });
    for (let s = 0; s < 10; s++) {
      const step = new T.Mesh(new T.BoxGeometry(2.4, 0.24, 0.42), stairMat);
      step.position.set(5.5, 0.12 + s * 0.26, -1.6 + s * 0.38);
      g.add(step);
    }
    const rail = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 4.6, 10), railMat);
    rail.position.set(4.35, 1.85, 0.15);
    rail.rotation.x = Math.PI / 2 - 0.58;
    g.add(rail);

    const stairCv = document.createElement('canvas');
    stairCv.width = 256; stairCv.height = 96;
    const stc = stairCv.getContext('2d');
    stc.fillStyle = '#1b3b6f'; stc.fillRect(0, 0, 256, 96);
    stc.strokeStyle = '#60d0ff'; stc.lineWidth = 6; stc.strokeRect(4, 4, 248, 88);
    stc.fillStyle = '#ffffff'; stc.font = 'bold 32px system-ui, sans-serif'; stc.textAlign = 'center';
    stc.fillText('🪜 ESCALERAS', 128, 60);
    const stairSign = new T.Mesh(
      new T.PlaneGeometry(1.5, 0.55),
      new T.MeshBasicMaterial({ map: new T.CanvasTexture(stairCv) })
    );
    stairSign.position.set(5.5, 2.65, -1.95);
    g.add(stairSign);

    X.Oe.scene.add(g);
  }

  let bsTarget = null;
  function hookRendererForBackstage() {
    const X = I();
    if (!X || !X.Oe || !X.Oe.renderer || X.Oe.renderer.__ac179bs) return;
    const R = X.Oe.renderer;
    R.__ac179bs = true;
    const origRender = R.render.bind(R);
    R.render = function (scene, camera) {
      if (bsTarget && camera && X.V) {
        camera.position.set(bsTarget.pos[0], bsTarget.pos[1], bsTarget.pos[2]);
        camera.lookAt(new X.V(bsTarget.lookAt[0], bsTarget.lookAt[1], bsTarget.lookAt[2]));
        camera.updateMatrixWorld();
      }
      return origRender(scene, camera);
    };
  }
  function stopBackstageCam() {
    bsTarget = null;
  }
  function moveCamTo(pos, lookAt) {
    hookRendererForBackstage();
    bsTarget = { pos, lookAt };
  }

  function mountBackstageControls() {
    const topbar = document.getElementById('topbar');
    if (topbar && !document.getElementById('btnBackstage179')) {
      const btn = document.createElement('button');
      btn.id = 'btnBackstage179';
      btn.title = 'Detrás de las cámaras (Pasillo, Baños y Escaleras)';
      btn.textContent = '🚪';
      btn.onclick = ev => {
        ev.stopPropagation();
        buildBackstage();
        const bar = document.getElementById('ac179-backstage-bar');
        if (bar) bar.classList.toggle('open');
      };
      topbar.appendChild(btn);
    }

    if (!document.getElementById('ac179-backstage-bar')) {
      const bar = document.createElement('div');
      bar.id = 'ac179-backstage-bar';
      const views = [
        ['🏟️ Plató', [0, 4.8, 10.8], [0, 1.4, 0]],
        ['🚪 Pasillo', [0, 2.2, -23.0], [0, 1.6, -28.5]],
        ['🚻 Baños', [-5.7, 2.0, -27.2], [-5.7, 1.4, -31.8]],
        ['🪜 Escaleras', [5.5, 2.6, -22.2], [5.5, 1.6, -27.5]]
      ];
      views.forEach(([label, pos, look], idx) => {
        const b = document.createElement('button');
        b.textContent = label;
        if (idx === 0) b.className = 'sel';
        b.onclick = ev => {
          ev.stopPropagation();
          buildBackstage();
          bar.querySelectorAll('button').forEach(x => x.classList.toggle('sel', x === b));
          if (idx === 0) {
            stopBackstageCam();
            const X = I();
            try { X.Oe.startOrbit && X.Oe.startOrbit(new X.V(0, 0, 0), 10.8, 4.8, 0.5, 0.06, 1.2); } catch (e) { moveCamTo(pos, look); }
          } else {
            moveCamTo(pos, look);
          }
        };
        bar.appendChild(b);
      });
      const close = document.createElement('button');
      close.textContent = '✖';
      close.onclick = ev => { ev.stopPropagation(); stopBackstageCam(); bar.classList.remove('open'); };
      bar.appendChild(close);
      document.body.appendChild(bar);
    }
  }

  /* =========================================================================
     8. COMENTARIOS REALES SOBRE FOTOS Y VÍDEOS SUBIDOS POR EL USUARIO
     ========================================================================= */
  function analyzeRealPixels(cv) {
    const g = cv.getContext('2d');
    const w = cv.width, h = cv.height;
    const data = g.getImageData(0, 0, w, h).data;
    let r = 0, gr = 0, b = 0, luma = 0, skin = 0, count = 0;
    const step = 16;
    for (let i = 0; i < data.length; i += 4 * step) {
      const R = data[i], G = data[i + 1], B = data[i + 2];
      r += R; gr += G; b += B;
      luma += 0.299 * R + 0.587 * G + 0.114 * B;
      if (R > 95 && G > 40 && B > 20 && R > G && R > B && Math.abs(R - G) > 15) skin++;
      count++;
    }
    r /= count; gr /= count; b /= count; luma /= count;
    const skinRatio = skin / count;

    let colorName = 'neutro';
    if (luma < 52) colorName = 'oscuro y nocturno';
    else if (luma > 210 && Math.abs(r - b) < 25) colorName = 'muy luminoso y blanco';
    else if (r > gr + 35 && r > b + 35) colorName = 'rojo intenso';
    else if (b > r + 30 && b > gr + 15) colorName = 'azul televisivo';
    else if (gr > r + 25 && gr > b + 20) colorName = 'verde natural';
    else if (r > 180 && gr > 140 && b < 110) colorName = 'dorado y cálido';
    else if (r > 140 && b > 140 && gr < 115) colorName = 'morado neón';

    const orient = w > h * 1.12 ? 'horizontal panorámica' : (h > w * 1.12 ? 'vertical de móvil' : 'cuadrada');
    return { colorName, luma: Math.round(luma), skinRatio, orient };
  }

  function commentOnUploadedFile(file) {
    if (!file) return;
    const host = getHostName();
    if (file.type && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      const im = new Image();
      im.onload = () => {
        const cv = document.createElement('canvas');
        cv.width = Math.min(320, im.naturalWidth || 320);
        cv.height = Math.min(320, im.naturalHeight || 240);
        cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
        const info = analyzeRealPixels(cv);
        URL.revokeObjectURL(url);
        const personBit = info.skinRatio > 0.14 ? '¡Y se ve a alguien ahí en primer plano posando como una estrella!' : '¡Menudo encuadre te has marcado!';
        const lightBit = info.luma > 160 ? 'Tiene una luz buenísima' : (info.luma < 65 ? 'Tiene un toque misterioso con poca luz' : 'Tiene un contraste muy chulo');
        showGag('¡Mira la pantalla gigante! Foto ' + info.orient + ' con tono ' + info.colorName + '. ' + lightBit + '. ' + personBit, host);
      };
      im.src = url;
    } else if (file.type && file.type.startsWith('video/')) {
      const url = URL.createObjectURL(file);
      const v = document.createElement('video');
      v.muted = true; v.playsInline = true; v.src = url;
      v.onloadeddata = () => {
        const dur = isFinite(v.duration) ? Math.round(v.duration) : 0;
        const cv = document.createElement('canvas');
        cv.width = 240; cv.height = 136;
        cv.getContext('2d').drawImage(v, 0, 0, cv.width, cv.height);
        const info = analyzeRealPixels(cv);
        URL.revokeObjectURL(url);
        const durTxt = dur > 0 ? (' de ' + dur + ' segundos') : '';
        showGag('¡Dentro vídeo' + durTxt + ' en la pantalla LED! Con ese tono ' + info.colorName + ' y formato ' + info.orient + ' parece sacado de la emisión real de Antena 3.', host);
      };
    }
  }

  document.addEventListener('change', ev => {
    const t = ev.target;
    if (t && t.tagName === 'INPUT' && t.type === 'file' && t.files && t.files[0]) {
      commentOnUploadedFile(t.files[0]);
    }
  }, true);

  /* =========================================================================
     9. INYECCIÓN NO INVASIVA EN OPCIONES (SIN ALTERAR EL MENÚ PRINCIPAL)
     ========================================================================= */
  function injectOptions() {
    // 1) Botón Plató Nuevo (Azul y Dorado) dentro de #rowPlato
    const row = document.getElementById('rowPlato');
    if (row && !row.dataset.ac179) {
      row.dataset.ac179 = '1';
      const b = document.createElement('button');
      b.className = 'tbtn' + (isPlatoNuevoOn() ? ' sel' : '');
      b.textContent = '✨ Plató Nuevo (Azul/Oro)';
      b.title = 'Plató Nuevo azul y dorado con 10 parquímetros iluminados y los 2 nuevos logos 3D';
      b.dataset.v = 'v179-plato-nuevo';
      b.onclick = ev => {
        ev.stopPropagation();
        const next = !isPlatoNuevoOn();
        setPlatoNuevoOn(next);
        b.classList.toggle('sel', next);
        buildPlatoNuevo();
        if (next) showGag('¡Estrenamos el Plató Nuevo azul y dorado con sus 10 parquímetros iluminados!', getHostName());
      };
      row.appendChild(b);

      // Botón rápido para alternar los 2 nuevos logos 3D cuando el Plató Nuevo está activo
      const bLogo = document.createElement('button');
      bLogo.className = 'tbtn';
      bLogo.textContent = getLogoChoice() === 'silver' ? '🔷 Logo 3D: Plata' : '🔷 Logo 3D: Cian';
      bLogo.onclick = ev => {
        ev.stopPropagation();
        const next = getLogoChoice() === 'silver' ? 'cyan' : 'silver';
        setLogoChoice(next);
        bLogo.textContent = next === 'silver' ? '🔷 Logo 3D: Plata' : '🔷 Logo 3D: Cian';
        if (isPlatoNuevoOn()) buildPlatoNuevo();
      };
      row.appendChild(bLogo);

      // Fila compacta de mejoras v1.79 justo debajo de #rowPlato dentro de Opciones
      const parent = row.parentElement;
      if (parent && !document.getElementById('rowV179Extras')) {
        const extra = document.createElement('div');
        extra.className = 'orow';
        extra.id = 'rowV179Extras';

        const lbl = document.createElement('label');
        lbl.textContent = '📺 v1.85 TV';
        extra.appendChild(lbl);

        // Toggle Presentador Arturo Valls / Silvia Abril
        const bHost = document.createElement('button');
        bHost.className = 'tbtn sel';
        bHost.textContent = '🎤 ' + getHostName();
        bHost.onclick = ev => {
          ev.stopPropagation();
          const next = /silvia/i.test(getHostName()) ? 'Arturo Valls' : 'Silvia Abril';
          setHostName(next);
          bHost.textContent = '🎤 ' + next;
          showGag(/silvia/i.test(next) ? '¡Holaaa! Toma el mando Silvia Abril en verano.' : '¡Vuelve Arturo Valls con batería nueva de chistes malos!', next);
        };
        extra.appendChild(bHost);

        // Toggle Mosca Antena 3 HD
        const bMosca = document.createElement('button');
        bMosca.className = 'tbtn' + (isMoscaOn() ? ' sel' : '');
        bMosca.textContent = '🍊 Mosca A3 HD';
        bMosca.onclick = ev => {
          ev.stopPropagation();
          const next = !isMoscaOn();
          setMoscaOn(next);
          bMosca.classList.toggle('sel', next);
        };
        extra.appendChild(bMosca);

        // Botón barajar 10 nuevos concursantes sin repetir (136 disponibles)
        const bNames = document.createElement('button');
        bNames.className = 'tbtn';
        bNames.textContent = '🎲 10 concursantes nuevos';
        bNames.onclick = ev => {
          ev.stopPropagation();
          const list = applyFreshContestants(true) || [];
          showGag('¡Concursantes renovados sin repetir! Hoy juegan: ' + list.slice(0, 5).join(', ') + ' y 5 más.', getHostName());
        };
        extra.appendChild(bNames);

        parent.appendChild(extra);
      }
    }

    // Badge oficial v1.79 (sin "PRUEBA")
    document.querySelectorAll('.mver').forEach(e => {
      if (e.textContent !== 'v1.89') e.textContent = 'v1.89';
    });
  }

  /* =========================================================================
     10. ARRANQUE SEGURO
     ========================================================================= */
  function boot() {
    registerAuthenticEras();
    mountMosca();
    /* v1.85: clutter removed */
    hookLightsAndGags();
    applyFreshContestants(false);
    buildBackstage();
    if (isPlatoNuevoOn()) buildPlatoNuevo();

    // Enganchar setTheme para reconstruir Backstage y Plató Nuevo si cambia el tema
    const X = I();
    if (X && X.Oe && !X.Oe.__ac179theme) {
      X.Oe.__ac179theme = true;
      const origTheme = X.Oe.setTheme.bind(X.Oe);
      X.Oe.setTheme = function () {
        const r = origTheme.apply(this, arguments);
        setTimeout(() => {
          buildBackstage();
          if (isPlatoNuevoOn()) buildPlatoNuevo();
          hookLightsAndGags();
        }, 60);
        return r;
      };
    }

    let moTO = 0;
    const menu = document.getElementById('menu') || document.body;
    const mo = new MutationObserver(() => {
      if (moTO) return;
      moTO = setTimeout(() => { moTO = 0; injectOptions(); }, 150);
    });
    mo.observe(menu, { childList: true, subtree: true });
    injectOptions();

    // API de inspección/pruebas
    window.__ac179 = {
      version: '1.85',
      poolSize: POOL_136.length,
      applyFreshContestants,
      setPlatoNuevo(on) { setPlatoNuevoOn(on); buildPlatoNuevo(); },
      setLogo(v) { setLogoChoice(v); if (isPlatoNuevoOn()) buildPlatoNuevo(); },
      setHost: setHostName,
      setMosca: setMoscaOn,
      showGag,
      moveCamTo,
      stopBackstageCam,
      buildBackstage
    };
  }

  const iv = setInterval(() => {
    try {
      const X = I();
      if (X && X.Oe && X.Oe.studio) {
        clearInterval(iv);
        setTimeout(boot, 300);
      }
    } catch (e) { }
  }, 200);
})();
