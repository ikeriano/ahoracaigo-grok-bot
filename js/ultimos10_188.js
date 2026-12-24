/* v1.88 · Últimos 10 segundos del reloj.
   Una sola pista continua (audio/sintonias/ultimos_10s.mp3) sustituye
   el par antiguo de avisos «10» y «5». Arranca al entrar en los últimos
   10 s, no se relanza ni se corta al pasar por 5 s, y se corta al
   instante si hay acierto, fallo o se agota el tiempo (stopTag «clock»). */
(function () {
  const W = window;
  const URL_PISTA = 'audio/sintonias/ultimos_10s.mp3';
  const OFFSET_5 = 5.0;

  let buffer = null;
  let carga = null;
  let nodo = null;
  let ganancia = null;
  let motor = null;
  let t0 = 0;
  let offset0 = 0;
  let gen = 0;
  let pedido = false;
  let arranques = 0;
  let cortes = 0;
  let ignorados5 = 0;
  const registro = [];

  function anota(ev, extra) {
    registro.push(Object.assign({ ev, t: Math.round(performance.now()) }, extra || {}));
    if (registro.length > 40) registro.shift();
  }

  function sonando() {
    return !!(nodo && motor && motor.ctx && (motor.ctx.currentTime - t0) < ((buffer && buffer.duration) || 11) - offset0 + 0.05);
  }

  function tiempo() {
    if (!nodo || !motor || !motor.ctx) return 0;
    return Math.max(0, offset0 + (motor.ctx.currentTime - t0));
  }

  function cortar() {
    gen++;
    const habia = pedido || !!nodo;
    pedido = false;
    if (nodo) {
      try { nodo.stop(); } catch (e) { }
      try { nodo.disconnect(); } catch (e) { }
      try { ganancia && ganancia.disconnect(); } catch (e) { }
      nodo = null;
      ganancia = null;
    }
    if (habia) {
      cortes++;
      anota('corte');
    }
  }

  function cargar(k) {
    if (buffer) return Promise.resolve(buffer);
    if (carga) return carga;
    carga = fetch(new URL(URL_PISTA, document.baseURI).href)
      .then((r) => { if (!r.ok) throw new Error('mp3 ' + r.status); return r.arrayBuffer(); })
      .then((ab) => k.ctx.decodeAudioData(ab.slice(0)))
      .then((b) => { buffer = b; return b; })
      .catch((e) => { carga = null; anota('error', { motivo: String(e && e.message || e) }); return null; });
    return carga;
  }

  function lanzar(k, offset, vol) {
    if (pedido || nodo) return;
    pedido = true;
    motor = k;
    const mio = ++gen;
    const off = Math.max(0, offset || 0);
    const v = (vol == null ? 1 : vol);
    cargar(k).then((b) => {
      if (!b || mio !== gen || nodo) { if (mio === gen) pedido = false; return; }
      try { if (k.ctx.state !== 'running') k.ctx.resume(); } catch (e) { }
      const src = k.ctx.createBufferSource();
      src.buffer = b;
      const g = k.ctx.createGain();
      g.gain.value = v;
      src.connect(g);
      g.connect(k.sfx || k.master || k.ctx.destination);
      const startAt = Math.min(off, Math.max(0, b.duration - 0.05));
      src.start(0, startAt);
      nodo = src;
      ganancia = g;
      t0 = k.ctx.currentTime;
      offset0 = startAt;
      arranques++;
      anota('arranque', { offset: startAt });
      src.onended = () => {
        if (nodo === src) { nodo = null; ganancia = null; pedido = false; anota('fin'); }
      };
    });
  }

  // true = el aviso antiguo no debe sonar.
  function intercepta(k, nombre, vol, tag) {
    if (tag !== 'clock') return false;
    const n = String(nombre || '');
    if (n === '10') {
      if (!pedido && !nodo) lanzar(k, 0, vol);
      else anota('sigue', { motivo: '10 repetido' });
      return true;
    }
    if (n === '5') {
      // Si la pista de los últimos 10 s ya arrancó, sigue sonando: no se relanza ni se corta.
      if (pedido || nodo) { ignorados5++; anota('ignora5'); return true; }
      // Reloj que solo avisa a los 5 s: entra por la segunda mitad, sin el aviso antiguo.
      lanzar(k, OFFSET_5, vol);
      return true;
    }
    return false;
  }

  W.__ultimos10 = {
    version: '1.88',
    intercepta,
    cortar,
    sonando,
    tiempo,
    estado: () => ({
      sonando: sonando(),
      tiempo: Math.round(tiempo() * 1000) / 1000,
      arranques,
      cortes,
      ignorados5,
      duracion: buffer ? Math.round(buffer.duration * 1000) / 1000 : null,
      registro: registro.slice(-16)
    })
  };

  // Precarga en cuanto el motor de audio exista.
  const iv = setInterval(() => {
    const k = W.__sintK;
    if (!k || !k.ctx) return;
    clearInterval(iv);
    cargar(k);
  }, 200);
})();
