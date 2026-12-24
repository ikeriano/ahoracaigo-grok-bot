/* v1.61 · Público fiel al programa real y momentos de Arturo Valls.
   Audio: usa ze/Tn del juego (respeta volumen y mute de «👏 Público»).
   Visual: audience.react del plató 3D. Funciona en web y Android WebView. */
(function () {
  const W = window;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const etapaId = () => { try { return localStorage.getItem('ac_etapa') || '2021'; } catch (e) { return '2021'; } };
  const es2021 = () => etapaId() === '2021';
  const api = () => { try { return W.__ac159 ? W.__ac159() : null; } catch (e) { return null; } };
  const engOf = (c) => (c && (c.eng || c.Oe)) || (api() && api().Oe) || W.Xe || null;
  const hudOf = (c) => (c && (c.hud || c.St)) || (api() && api().St) || null;
  const zeOf = () => (api() && api().ze) || W.ze || null;
  const bubble = () => document.getElementById('bubble');

  function publico(tipo, dur) {
    const ze = zeOf();
    const e = engOf();
    try {
      if (tipo === 'ovacion' && ze && ze.ovacion) ze.ovacion(dur || 6);
      else if (tipo === 'vitores' && ze && ze.vitores) ze.vitores(dur || 3.5);
      else if (tipo === 'risas' && ze && ze.risas) ze.risas();
      else if (tipo === 'ooh' && ze && ze.ooh) ze.ooh(dur || 0.9);
      else if (tipo === 'oohSuave' && ze && ze.oohSuave) ze.oohSuave();
      else if (ze && ze.aplauso) ze.aplauso(dur || 2.4, 0.7);
    } catch (x) { }
    try {
      if (tipo === 'risas' && W.__publico188 && W.__publico188.risa) {
        W.__publico188.risa(Math.max(2.5, dur || 3.2));
        return;
      }
      const a = e && e.audience;
      if (a && a.react && tipo !== 'risas') {
        const k = tipo === 'vitores' ? 'vitores' : tipo === 'ovacion' ? 'ovacion' : tipo === 'ooh' || tipo === 'oohSuave' ? tipo : 'aplauso';
        a.react(k, dur || (tipo === 'ovacion' ? 6 : 3));
      }
    } catch (x) { }
  }

  function lower(txt, sub) {
    if (es2021() && W.__faldon162 && W.__faldon162.mostrar) {
      W.__faldon162.mostrar(txt, sub || '');
      return;
    }
    const el = document.getElementById('lower3');
    if (!el) return;
    el.textContent = sub ? (txt + ' · ' + sub) : txt;
    el.classList.remove('hidden');
    setTimeout(() => el.classList.add('hidden'), 3200);
  }

  async function di(c, texto, quien, ms) {
    const hud = hudOf(c);
    const e = engOf(c);
    const nombre = quien || ((window.__presentador162 && window.__presentador162.nombre()) || 'Arturo Valls');
    const pinta = () => {
      const b = bubble();
      if (!b) return;
      b.classList.remove('hidden');
      const bb = b.querySelector('b'); const sp = b.querySelector('span');
      if (bb) bb.textContent = nombre; if (sp) sp.textContent = texto;
    };
    try {
      pinta();
      const adrian = /adri[aá]n/i.test(nombre);
      if (adrian && window.__presentador162 && window.__presentador162.habla) {
        if (hud && hud.say) hud.say(texto, ms || 2800, e && e.host && e.host.head, nombre, { voice: false });
        const r = window.__presentador162.habla(texto, nombre);
        if (r && r.done) await r.done;
        else await wait(ms || 2400);
      } else if (hud && hud.say) await hud.say(texto, ms || 2800, e && e.host && e.host.head, nombre);
      else await wait(ms || 2400);
    } catch (x) { pinta(); await wait(ms || 1800); }
  }

  function camPublico(c) {
    const e = engOf(c);
    if (!e) return;
    try {
      if (e.audience && e.audience.root) {
        const box = e.audience.root;
        e.cut && e.cut(
          (W.__ac159 && api().T ? new (api().T.Vector3)(-6.5, 4.2, 7.5) : { x: -6.5, y: 4.2, z: 7.5 }),
          (W.__ac159 && api().T ? new (api().T.Vector3)(-2, 2.2, -1) : { x: -2, y: 2.2, z: -1 })
        );
      } else if (e.startOrbit) e.startOrbit({ x: 0, y: 0, z: 0 }, 11, 5.2, 0.4, 0.08, 1);
    } catch (x) {
      try { e.startOrbit && e.startOrbit({ x: 0, y: 0, z: 0 }, 10.5, 5, 0.2, 0.06, 1); } catch (y) { }
    }
  }

  function camHost(c) {
    const e = engOf(c);
    if (!e || !e.host) return;
    try {
      const p = e.host.root.position;
      e.cut && e.cut({ x: p.x + 0.9, y: p.y + 1.7, z: p.z + 3.2 }, { x: p.x, y: p.y + 1.3, z: p.z });
      e.face && e.face(e.host, { x: p.x + 1.2, y: 0, z: p.z + 6 });
    } catch (x) { }
  }

  async function apertura(c, sess) {
    if (W.__fiel161Hecho && W.__fiel161Hecho.apertura) return;
    W.__fiel161Hecho = W.__fiel161Hecho || {};
    W.__fiel161Hecho.apertura = true;
    const e = engOf(c);
    try { e && e.setAudienceVisible && e.setAudienceVisible(true); } catch (x) { }
    publico('ovacion', 5.5);
    const hostNom = (window.__presentador162 && window.__presentador162.nombre()) || 'Arturo Valls';
    lower(es2021() ? '¡ACIERTA O ABISMO!' : (hostNom.toUpperCase() + ' · ¡AHORA CAIGO!'), es2021() ? (hostNom + ' · YouTube · Showtime TV España') : '');
    camHost(c);
    await di(c, 'Gracias, gracias, gracias, gracias. Muy bien. Así me gusta.', hostNom, 2800);
    publico('aplauso', 2.2);
    if (es2021()) {
      camPublico(c);
      await di(c, 'Hoy me he metido entre el público. ¡Productos de la mejor calidad! ¿Quién me compra el aguacate de mi huerto?', hostNom, 3400);
      publico('risas', 2);
      await di(c, 'Te lo dejo a cinco. ¡A tope con la fruta! Esto es oro.', hostNom, 2800);
      publico('risas', 1.8);
      await wait(400);
      publico('aplauso', 2.4);
      await di(c, 'Bueno, ya está bien de mercado. ¡Al plató, que empieza el programa!', hostNom, 2800);
    } else {
      camPublico(c);
      await di(c, 'Hoy me he traído a mis haters… para metérmelos en el bolsillo.', hostNom, 3000);
      publico('risas', 2);
      await di(c, '¿Qué dice el de la tercera fila? ¿Que soy un farsante? Ferrán, por favor.', hostNom, 3000);
      publico('risas', 1.8);
      await di(c, 'Si hoy sale bien, os invito a una mariscada. Y si sale muy bien… ¡nos vamos todos al bingo!', hostNom, 3400);
      publico('ovacion', 4.5);
    }
    camHost(c);
    await di(c, 'Ahora sí, amigos… que pasen nuestros concursantes. ¡Vamos!', hostNom, 2800);
    publico('aplauso', 2.6);
    try { W.__mosca162 && W.__mosca162.pulso(); } catch (x) { }
    await di(c, '¡Perri! ¿Nos echas una patita con la cámara? Saluda al público.', hostNom, 2600);
    try { W.__plato162 && W.__plato162.saluda(true); } catch (x) { }
    publico('risas', 1.6);
    await wait(900);
  }

  async function entrevista(c, sess) {
    if (W.__fiel161Hecho && W.__fiel161Hecho.entrevista) return;
    W.__fiel161Hecho = W.__fiel161Hecho || {};
    W.__fiel161Hecho.entrevista = true;
    const central = (api() && api().Pe && api().Pe.central) || 'el concursante central';
    camHost(c);
    publico('aplauso', 2);
    const hostNom = (window.__presentador162 && window.__presentador162.nombre()) || 'Arturo Valls';
    await di(c, 'Mireia, cuando quieras. Preséntanos al concursante del centro.', hostNom, 2600);
    lower('Mireia', es2021() ? 'COPRESENTADORA' : '');
    if (central && central !== 'el concursante central') lower(central, es2021() ? 'CONCURSANTE CENTRAL' : '');
    if (es2021()) {
      let hist = { programas: 1, dinero: 0 };
      try { hist = JSON.parse(localStorage.getItem('ac_central_2021') || '{}') || hist; } catch (x) { }
      const n = Math.max(1, hist.programas || 1);
      await di(c, 'Hola, ' + central + '. Hoy es tu programa número ' + n + ' en el centro. ¿Cómo lo llevas?', 'Mireia', 3200);
      await di(c, n > 1 ? 'Sigo aquí, con ganas. El dinero todavía se resiste, pero hoy no me bajo.' : 'Nervioso, pero con muchas ganas de aguantar en el centro.', central, 3000);
      await di(c, hist.dinero ? ('Llevas ' + hist.dinero + ' euros pendientes. ¡A por ellos!') : 'De momento, cero euros. Hoy puede cambiar la historia.', 'Mireia', 3000);
    } else {
      await di(c, 'Hola, ' + central + '. ¿De dónde eres y a qué te dedicas?', 'Mireia', 2800);
      await di(c, 'Vengo con muchísima ilusión. Quiero el dinero para mi familia y para cumplir un sueño.', central, 3000);
      await di(c, '¿Y alguna afición? ¿Nos enseñas algo?', 'Mireia', 2400);
      publico('aplauso', 2.4);
    }
    await di(c, 'Gracias, Mireia. Hasta ahora.', hostNom, 2200);
    publico('aplauso', 2.8);
    await di(c, 'Mucha suerte. ¡Ahora caigo!', hostNom, 2200);
    publico('aplauso', 2.4);
  }

  async function guru(c) {
    if (!es2021()) return;
    const lado = Math.random() < 0.55 ? 'blanca' : 'negra';
    camPublico(c);
    publico('aplauso', 1.6);
    const hostNom = (window.__presentador162 && window.__presentador162.nombre()) || 'Arturo Valls';
    await di(c, '¿Qué dice la gurú? ¿Huella blanca o huella negra?', hostNom, 2600);
    await di(c, lado === 'blanca' ? '¡Blanca, cien por cien! ¡Blanca!' : '¡Negra! Yo iría a la negra.', 'Gurú del público', 2400);
    publico('risas', 1.4);
    W.__fiel161Guru = lado;
    return lado;
  }

  function guardarCentral(gano, placar) {
    if (!es2021()) return;
    try {
      const prev = JSON.parse(localStorage.getItem('ac_central_2021') || '{}') || {};
      const nom = (api() && api().Pe && api().Pe.central) || prev.nombre || '';
      localStorage.setItem('ac_central_2021', JSON.stringify({
        nombre: nom,
        programas: (prev.programas || 0) + 1,
        dinero: gano ? 0 : (placar || prev.dinero || 0),
        ultimo: Date.now()
      }));
    } catch (x) { }
  }

  // Observa el programa: elección de oponente, caída, moneda, cuenta atrás, cierre.
  let visto = { oponente: '', caida: 0, moneda: 0, cuenta: '', fin: 0 };
  function vigilar() {
    const b = bubble();
    const txt = b && !b.classList.contains('hidden') ? (b.innerText || '') : '';
    const hint = (document.getElementById('hint') || {}).textContent || '';
    const toast = (document.getElementById('toast') || {}).innerText || '';
    const all = txt + ' ' + hint + ' ' + toast;

    const mOp = /oponente número\s*(\d+)/i.exec(all) || /has elegido al oponente número\s*(\d+)/i.exec(all);
    if (mOp && visto.oponente !== mOp[1] + txt.slice(0, 20)) {
      visto.oponente = mOp[1] + txt.slice(0, 20);
      publico('aplauso', 2.8);
      let nomOp = '';
      try { nomOp = (api() && api().Pe && api().Pe.rival) ? api().Pe.rival(+mOp[1]) : ''; } catch (x) { }
      lower(nomOp || ('Oponente ' + mOp[1]), es2021() ? ('OPONENTE N.º ' + mOp[1]) : '');
    }
    if (/un aplauso para/i.test(all)) publico('aplauso', 2.4);
    if (/palabra gallina|palmira/i.test(all)) publico('ovacion', 4);
    if (/entre tres|vaya lío|adivina/i.test(all) && /oh,|llega|esto es/i.test(all)) publico('aplauso', 2);
    if (/colócate|hasta luego|qué lástima|cae/i.test(all) && Date.now() - visto.caida > 4000) {
      visto.caida = Date.now();
      publico('ooh', 1.1);
      setTimeout(() => publico('aplauso', 2.6), 900);
    }
    if (/huella blanca|huella negra|elige un lado|que gire/i.test(all) && Date.now() - visto.moneda > 5000) {
      visto.moneda = Date.now();
      publico('oohSuave', 1.2);
      if (es2021() && !W.__fiel161GuruLock) {
        W.__fiel161GuruLock = true;
        guru().finally(() => { setTimeout(() => { W.__fiel161GuruLock = false; }, 8000); });
      }
    }
    if (/lo pierdes todo|qué mala suerte|1 €|1 euro/i.test(all)) publico('ooh', 1);
    if (/15\.000|25\.000|50\.000|buena cifra/i.test(all)) publico('aplauso', 3);
    const mC = /(\d+)\s+para el duelo final/i.exec(all);
    if (mC && visto.cuenta !== mC[1]) { visto.cuenta = mC[1]; publico('aplauso', 2.2); }
    if (/por fin|enhorabuena|os espero en el próximo/i.test(all) && Date.now() - visto.fin > 6000) {
      visto.fin = Date.now();
      publico('ovacion', 6);
    }
    // El nombre del presentador lo marca la opción de Ajustes (Arturo por defecto, Adrián si se elige).
    const hostNom = (window.__presentador162 && window.__presentador162.nombre()) || 'Arturo Valls';
    if (b && hostNom === 'Arturo Valls' && /Adrián Vega/.test(b.innerText || '')) {
      b.querySelectorAll('b,span').forEach((n) => { n.textContent = n.textContent.replace(/Adrián Vega/g, 'Arturo Valls'); });
    }
    if (b && hostNom === 'Adrián Vega' && /Arturo Valls/.test(b.innerText || '') && !/Don Arturo/.test(b.innerText || '')) {
      b.querySelectorAll('b').forEach((n) => { n.textContent = n.textContent.replace(/Arturo Valls/g, 'Adrián Vega'); });
    }
  }

  W.__fiel161 = {
    apertura, entrevista, guru, publico, guardarCentral,
    version: '1.61',
    demoApertura: async () => { W.__fiel161Hecho = {}; await apertura({ eng: engOf(), hud: hudOf() }); },
    demoPublico: (k) => publico(k || 'ovacion', 5)
  };

  // Arranque: observa DOM; no bloquea el juego.
  const tick = () => { try { vigilar(); } catch (e) { } };
  setInterval(tick, 450);
  document.addEventListener('DOMContentLoaded', tick);

  // Si el menú ya está, marca la versión en el pie cuando aparezca.
  const marca = () => {
    document.querySelectorAll('#menu, #credits, .mtag, title').forEach(() => { });
    if (document.title && /Ahora Caigo/i.test(document.title) && !/1\.89/.test(document.title)) document.title = '¡Ahora Caigo! 1.89';
  };
  setInterval(marca, 2000);
})();
