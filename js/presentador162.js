/* v1.62 · Presentador seleccionable: Arturo Valls (Antena 3, por defecto)
   y Adrián Vega (Showtime TV España / ¡Acierta o Abismo!).
   No toca los perfiles de voz: Arturo sigue con la voz de siempre del presentador;
   Adrián conserva su timbre anterior (ald, un poco más agudo). */
(function () {
  const W = window;
  const KEY = 'ac_host162';
  const ARTURO = { id: 'arturo', nombre: 'Arturo Valls', corto: 'Arturo', rol: 'PRESENTADOR', cadena: 'Antena 3' };
  const ADRIAN = { id: 'adrian', nombre: 'Adrián Vega', corto: 'Adrián', rol: 'PRESENTADOR', cadena: 'Showtime TV España' };

  const api = () => { try { return W.__ac159 ? W.__ac159() : null; } catch (e) { return null; } };
  const three = () => (api() && api().T) || W.THREE || null;
  const eng = () => (api() && api().Oe) || W.Xe || W.__eng || null;

  function eraSegunda() {
    try { return (localStorage.getItem('ac_etapa') || '2021') === '2021'; } catch (e) { return true; }
  }
  function hostId() {
    // La segunda era (2025, ¡Acierta o Abismo!) la presenta Adrián Vega.
    if (eraSegunda()) return 'adrian';
    try {
      const v = localStorage.getItem(KEY);
      if (v === 'adrian' || v === 'adrianvega') return 'adrian';
      return 'arturo';
    } catch (e) { return 'arturo'; }
  }
  function hostInfo() { return hostId() === 'adrian' ? ADRIAN : ARTURO; }
  function esAdrian() { return hostId() === 'adrian'; }
  function setHost(id) {
    try { localStorage.setItem(KEY, id === 'adrian' ? 'adrian' : 'arturo'); } catch (e) { }
    aplicarNombre();
    try { const e = eng(); if (e && e.setTheme && e.theme) e.setTheme(e.theme); } catch (x) { }
    aplicarLook();
    pintarFila();
  }

  function aplicarNombre() {
    try {
      const me = W.__cons;
      if (!me || me.presentadorPropio) return;
      if (!aplicarNombre.orig) {
        const d = Object.getOwnPropertyDescriptor(me, 'presentador');
        aplicarNombre.orig = d && d.get ? d.get.bind(me) : () => 'Arturo Valls';
      }
      Object.defineProperty(me, 'presentador', {
        configurable: true, enumerable: true,
        get() { return esAdrian() ? 'Adrián Vega' : aplicarNombre.orig(); }
      });
    } catch (e) { }
  }

  function mat(T, color) {
    return new T.MeshLambertMaterial({ color });
  }

  function quitaLook(host) {
    if (!host || !host.root) return;
    const viejo = host.root.getObjectByName('look162');
    if (viejo) viejo.parent.remove(viejo);
  }

  function visteAdrian(host) {
    const T = three();
    if (!T || !host || !host.body) return;
    quitaLook(host);
    if (host.head) [...host.head.children].forEach((ch) => { if (ch.userData && ch.userData.look162) host.head.remove(ch); });
    const g = new T.Group();
    g.name = 'look162';
    const negro = new T.MeshBasicMaterial({ color: 0x111111 });
    const blanco = mat(T, 0xf6f6f8);
    // Tirantes negros delante y detrás, por encima de la camisa
    for (const sx of [-1, 1]) {
      for (const sz of [1, -1]) {
        const t = new T.Mesh(new T.BoxGeometry(0.045, 0.54, 0.018), negro);
        t.position.set(sx * 0.09, 1.22, sz * 0.2);
        t.rotation.z = sx * sz * 0.08;
        t.renderOrder = 2;
        g.add(t);
      }
    }
    // Gafas
    if (host.head) {
      for (const sx of [-1, 1]) {
        const aro = new T.Mesh(new T.BoxGeometry(0.05, 0.028, 0.006), new T.MeshBasicMaterial({ color: 0x111111 }));
        aro.position.set(sx * 0.046, 0.01, 0.166);
        host.head.add(aro);
        aro.userData.look162 = true;
        const pat = new T.Mesh(new T.BoxGeometry(0.006, 0.006, 0.12), negro);
        pat.position.set(sx * 0.13, 0.012, 0.1);
        host.head.add(pat);
        pat.userData.look162 = true;
      }
      const puente = new T.Mesh(new T.BoxGeometry(0.022, 0.005, 0.005), negro);
      puente.position.set(0, 0.014, 0.17);
      host.head.add(puente);
      puente.userData.look162 = true;
    }
    host.body.add(g);
    // Camisa blanca, pantalón negro, sin corbata visible
    host.body.traverse((m) => {
      if (!m.isMesh || !m.material || !m.material.color) return;
      if (m.userData.look162) return;
      const c = m.material.color.getHex();
      // oscuros del traje → pantalón negro; claros de camisa se quedan; corbata se oculta
      if (c === 0x1b2a5c || c === 0x1780572 || (c < 0x303050 && c > 0x080810 && m.position.y < 1.05)) {
        m.material = m.material.clone();
        m.material.color.setHex(0x141418);
      }
    });
    // Recolorea el torso a camisa blanca arremangada
    host.body.traverse((m) => {
      if (!m.isMesh || !m.material || !m.material.color || m.userData.look162) return;
      const y = m.position.y;
      // torso / brazos superiores → camisa blanca; piernas → negro
      if (y > 1.05 && y < 1.5) {
        m.material = m.material.clone();
        m.material.color.setHex(0xf6f6f8);
      }
    });
    if (host.legL) host.legL.traverse((m) => { if (m.isMesh && m.material && m.material.color) { m.material = m.material.clone(); m.material.color.setHex(0x141418); } });
    if (host.legR) host.legR.traverse((m) => { if (m.isMesh && m.material && m.material.color) { m.material = m.material.clone(); m.material.color.setHex(0x141418); } });
    // mangas: camisa blanca arriba y antebrazo al aire
    const visteBrazo = (brazo) => {
      if (!brazo) return;
      const piezas = [];
      brazo.traverse((m) => { if (m.isMesh && m.material && m.material.color) piezas.push(m); });
      piezas.forEach((m, i) => {
        m.material = m.material.clone();
        m.material.color.setHex(i === 0 ? 0xf6f6f8 : 0xf0c8a8);
      });
    };
    visteBrazo(host.armL);
    visteBrazo(host.armR);
    host.root.userData.look162 = 'adrian';
  }

  function visteArturo(host) {
    if (!host || !host.root) return;
    quitaLook(host);
    if (host.head) {
      [...host.head.children].forEach((ch) => { if (ch.userData && ch.userData.look162) host.head.remove(ch); });
    }
    host.root.userData.look162 = 'arturo';
  }

  function aplicarLook() {
    const e = eng();
    const host = e && e.host;
    if (!host || !host.root) return;
    const quiero = esAdrian() ? 'adrian' : 'arturo';
    if (host.root.userData.look162 === quiero && (quiero === 'arturo' || host.root.getObjectByName('look162'))) return;
    try {
      if (esAdrian()) visteAdrian(host);
      else visteArturo(host);
    } catch (x) { console.warn('look162', x); }
  }

  function vozDe(quien) {
    const n = String(quien || '');
    if (/adri[aá]n/i.test(n)) return { tts: true, pitch: 1.22, male: true, voz: 'adrian' };
    if (/mireia/i.test(n)) return { tts: true, pitch: 1.28, male: false, voz: 'mireia' };
    if (/p[uú]blico|grada|gur[uú]/i.test(n)) return { tts: true, pitch: 1.05, male: Math.random() < 0.5 };
    if (/arturo/i.test(n)) return { tts: true, pitch: 0.95, male: true };
    return { tts: true, pitch: 1.08, male: true, voz: 'op1' };
  }

  function habla(texto, quien) {
    const v = vozDe(quien);
    const zn = W.__voice;
    try {
      if (zn && zn.enabled === false) return { ms: 900 + String(texto).length * 50, done: Promise.resolve() };
      // Arturo: misma ruta de siempre del presentador (sin clave de voz nueva).
      if (/arturo/i.test(quien || '') && zn && zn.say) return zn.say([texto], { tts: true });
      if (zn && zn.tts) return zn.tts(texto, v.pitch, v.male);
      if (zn && zn.say) return zn.say([texto], { tts: true, voz: v.voz, pitch: v.pitch });
    } catch (e) { }
    return { ms: 900 + String(texto).length * 50, done: Promise.resolve() };
  }

  function fila() {
    let box = document.getElementById('optHost162');
    if (box) return box;
    box = document.createElement('div');
    box.className = 'ocustom';
    box.id = 'optHost162';
    const lb = document.createElement('div');
    lb.className = 'olabel';
    lb.textContent = '🎤 Presentador del programa';
    const row = document.createElement('div');
    row.className = 'orow obtns';
    row.style.flexWrap = 'wrap';
    [['arturo', 'Arturo Valls'], ['adrian', 'Adrián Vega']].forEach(([id, nom]) => {
      const b = document.createElement('button');
      b.className = 'tbtn';
      b.dataset.host = id;
      b.textContent = nom;
      b.onclick = (ev) => { ev.stopPropagation(); setHost(id); };
      row.appendChild(b);
    });
    const nota = document.createElement('p');
    nota.className = 'onote small';
    nota.id = 'optHost162nota';
    box.append(lb, row, nota);
    return box;
  }

  function pintarFila() {
    const box = document.getElementById('optHost162');
    if (!box) return;
    const id = hostId();
    box.querySelectorAll('button[data-host]').forEach((b) => b.classList.toggle('sel', b.dataset.host === id));
    const nota = document.getElementById('optHost162nota');
    if (nota) {
      nota.textContent = eraSegunda()
        ? 'Segunda era (2025): Adrián Vega presenta ¡Acierta o Abismo!, versión virtual emitida en YouTube en el canal Showtime TV España.'
        : (id === 'adrian'
          ? 'Adrián Vega. Camisa blanca arremangada, tirantes, pantalón negro y gafas. Voz de siempre de Adrián.'
          : 'Arturo Valls. Presentador de la versión de televisión, con su voz de siempre.');
    }
  }

  function ponerOpciones() {
    const menu = document.getElementById('menu');
    if (!menu || menu.classList.contains('hidden')) return;
    const col = menu.querySelector('.col');
    if (!col) return;
    const titulo = [...col.querySelectorAll('h2')].some((h) => /Opciones/i.test(h.textContent || ''));
    if (!titulo && !col.querySelector('#optPres126') && !col.querySelector('#optPresentador')) return;
    if (!document.getElementById('optHost162')) {
      const ancla = col.querySelector('#optPres126') || col.querySelector('#optPresentador') || col.querySelector('.ocustom');
      const f = fila();
      if (ancla) ancla.before(f);
      else col.appendChild(f);
    }
    pintarFila();
  }

  function ponerMenuChat() {
    const menu = document.getElementById('menu');
    if (!menu) return;
    const col = menu.querySelector('.col');
    if (!col) return;
    const main = col.querySelector('#rh144') || col.querySelector('#lm144') || [...col.querySelectorAll('h2, .mbtn, button')].some((h) => /Jugar|Opciones|Recreaciones|Ahora Caigo|Caduta/i.test(h.textContent || ''));
    if (!main) return;
    if (document.getElementById('chatFoto162')) return;
    const b = document.createElement('button');
    b.id = 'chatFoto162';
    b.className = 'mbtn';
    b.innerHTML = '<i class="fp"></i><span>Chat · Foto / vídeo<small>Sube una foto o un vídeo y míralo en la pantalla gigante del plató</small></span>';
    b.onclick = (ev) => {
      ev.stopPropagation();
      if (W.__comentarios162 && W.__comentarios162.abrirChat) W.__comentarios162.abrirChat();
    };
    const rh = col.querySelector('#rh144');
    if (rh) rh.after(b);
    else col.appendChild(b);
  }

  // Bocadillos: si Adrián está activo, el nombre del presentador es Adrián Vega.
  function vigilarNombre() {
    const b = document.getElementById('bubble');
    if (!b || b.classList.contains('hidden')) return;
    const nom = hostInfo().nombre;
    const bb = b.querySelector('b');
    if (!bb) return;
    const t = bb.textContent || '';
    if (esAdrian() && /Arturo Valls|Arturo/.test(t) && !/Don Arturo/.test(t)) {
      bb.textContent = t.replace(/Arturo Valls/g, 'Adrián Vega').replace(/\bArturo\b/g, 'Adrián');
    }
    if (!esAdrian() && /Adrián Vega/.test(t)) {
      bb.textContent = t.replace(/Adrián Vega/g, 'Arturo Valls');
    }
  }

  W.__presentador162 = {
    id: hostId,
    info: hostInfo,
    esAdrian,
    set: setHost,
    nombre: () => hostInfo().nombre,
    habla,
    vozDe,
    aplicarLook,
    arturo: ARTURO,
    adrian: ADRIAN,
    version: '1.62'
  };

  aplicarNombre();
  setInterval(() => {
    try { aplicarNombre(); aplicarLook(); ponerOpciones(); ponerMenuChat(); vigilarNombre(); } catch (e) { }
  }, 500);
  document.addEventListener('DOMContentLoaded', () => { aplicarNombre(); ponerOpciones(); ponerMenuChat(); });
})();
