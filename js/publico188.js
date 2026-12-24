/* v1.88 · Público reactivo.
   Tranquilo en menú, carga y preguntas.
   Risas con cada chiste o broma.
   Aplauso solo en la cabecera, la despedida/cierre,
   una caída, un premio gordo o la victoria del Duelo Final. */
(function () {
  const W = window;
  const api = () => { try { return W.__ac159 ? W.__ac159() : null; } catch (e) { return null; } };
  const eng = () => { const a = api(); return (a && a.Oe) || W.Xe || null; };
  const zeOf = () => (api() && api().ze) || null;

  let estado = 'tranquilo';
  let hasta = 0;
  let ultimoAplauso = 0;
  let ultimoEvento = '';
  let cartel = null;
  let rafRisa = 0;

  function menuVisible() {
    const menu = document.getElementById('menu');
    const load = document.getElementById('loading');
    if (load && getComputedStyle(load).display !== 'none' && !load.classList.contains('hidden')) return true;
    return !!(menu && !menu.classList.contains('hidden'));
  }

  function enCabecera() {
    try {
      const st = W.__cabecera162 && W.__cabecera162.estado && W.__cabecera162.estado();
      if (st && st.corriendo) return true;
    } catch (e) { }
    const cab = document.getElementById('cabecera162');
    return !!(cab && cab.offsetParent !== null);
  }

  function enCierre() {
    if (document.body.classList.contains('creditos162-on') || document.body.classList.contains('creditos188-on') || document.body.classList.contains('outro')) return true;
    const cred = document.getElementById('credits');
    if (cred && !cred.classList.contains('hidden')) return true;
    return false;
  }

  function textoVivo() {
    const b = document.getElementById('bubble');
    const t = document.getElementById('toast');
    const bt = b && !b.classList.contains('hidden') ? (b.innerText || '') : '';
    const tt = t && !t.classList.contains('hidden') ? (t.innerText || '') : '';
    // El bocadillo del chiste no cuenta como caída ni como premio.
    if (document.getElementById('chiste188') && document.getElementById('chiste188').classList.contains('on')) {
      return tt.replace(/\s+/g, ' ');
    }
    return (bt + ' ' + tt).replace(/\s+/g, ' ');
  }

  function asegurarCartel() {
    if (cartel) return cartel;
    cartel = document.createElement('div');
    cartel.id = 'publico188';
    cartel.style.cssText = 'position:fixed;right:max(18px,3%);bottom:22%;left:auto;top:auto;transform:none;z-index:22;pointer-events:none;display:none;padding:8px 18px;border-radius:14px;background:#071033d9;border:2px solid #ffd23a;color:#fff;font:900 28px Arial,sans-serif;letter-spacing:.04em;text-shadow:0 2px 0 #000';
    document.body.appendChild(cartel);
    return cartel;
  }

  function mostrarCartel(txt, ms) {
    const el = asegurarCartel();
    if (document.body.classList.contains('creditos188-on')) return;
    el.textContent = txt;
    el.style.display = 'block';
    clearTimeout(mostrarCartel._h);
    mostrarCartel._h = setTimeout(() => { el.style.display = 'none'; }, ms);
  }

  function audiencia() {
    const e = eng();
    return e && e.audience;
  }

  function calma() {
    estado = 'tranquilo';
    hasta = 0;
    try {
      const ze = zeOf();
      if (ze && ze.calma) ze.calma();
    } catch (e) { }
    try {
      const a = audiencia();
      if (a && a.react) a.react('idle', 0);
    } catch (e) { }
    if (cartel) cartel.style.display = 'none';
  }

  function gente() {
    const a = audiencia();
    const out = [];
    if (!a || !a.halves) return out;
    a.halves.forEach((h) => (h.people || []).forEach((p) => out.push(p)));
    return out;
  }

  function animarRisa(dur) {
    const t0 = performance.now();
    const paso = () => {
      rafRisa = 0;
      if (estado !== 'risa' || performance.now() - t0 > dur) return;
      const t = performance.now() / 180;
      gente().forEach((p, i) => {
        const onda = Math.sin(t + i * 0.7);
        p.bob = Math.abs(onda) * 0.07;
        p.lean = 0.12 + onda * 0.1;
      });
      rafRisa = requestAnimationFrame(paso);
    };
    if (!rafRisa) rafRisa = requestAnimationFrame(paso);
  }

  function risa(dur) {
    if (menuVisible()) return;
    if (estado === 'risa' && performance.now() < hasta) return;
    const ms = Math.max(2500, Math.min(4000, (dur || 3.2) * 1000));
    estado = 'risa';
    hasta = performance.now() + ms;
    try {
      const ze = zeOf();
      // El motor convierte la risa en aplauso visual: el estado ya es risa
      // para que ese aplauso se anule y solo suene la carcajada.
      if (ze && ze.risas && ze.risas.__orig) ze.risas.__orig();
      else if (ze && ze.risas) ze.risas();
    } catch (e) { }
    try {
      const a = audiencia();
      // La risa no es un aplauso: el público sigue sentado y se agita.
      if (a && a.react) a.react('idle', 0);
    } catch (e) { }
    mostrarCartel(Math.random() < 0.5 ? 'JAJAJA' : 'JA, JA, JA', ms);
    animarRisa(ms);
    setTimeout(() => { if (estado === 'risa' && performance.now() >= hasta - 30) calma(); }, ms + 40);
  }

  function aplausoPermitido() {
    if (menuVisible()) return false;
    if (enCabecera() || enCierre()) return true;
    return estado === 'aplauso' && performance.now() < hasta;
  }

  function aplaudir(motivo, dur) {
    if (menuVisible()) { calma(); return; }
    if (!enCabecera() && !enCierre() && motivo !== 'caida' && motivo !== 'premio' && motivo !== 'duelo' && motivo !== 'cierre' && motivo !== 'cabecera') return;
    const ahora = Date.now();
    if (motivo === ultimoEvento && ahora - ultimoAplauso < 4500) return;
    ultimoEvento = motivo || 'aplauso';
    ultimoAplauso = ahora;
    const seg = Math.max(2, Math.min(4, dur || 3));
    estado = 'aplauso';
    hasta = performance.now() + seg * 1000;
    try {
      const ze = zeOf();
      if (ze && ze.aplauso && ze.aplauso.__orig) ze.aplauso.__orig(seg, 0.7);
    } catch (e) { }
    try {
      const a = audiencia();
      if (a && a.react) a.react('aplauso', seg);
    } catch (e) { }
    mostrarCartel(motivo === 'cierre' ? '#AhoraCaigo' : '¡VAMOS!', seg * 1000);
    setTimeout(() => {
      if (estado === 'aplauso' && !enCabecera() && !enCierre()) calma();
    }, seg * 1000 + 80);
  }

  function envolver() {
    const ze = zeOf();
    const a = audiencia();
    if (ze && !ze.__pub188) {
      ze.__pub188 = true;
      ['aplauso', 'vitores', 'ovacion', 'risas', 'ritmo'].forEach((k) => {
        if (typeof ze[k] !== 'function') return;
        const orig = ze[k].bind(ze);
        const wrapped = function () {
          if (k === 'risas') { risa(3.2); return; }
          if (k === 'ritmo') return;
          if (enCabecera() || enCierre()) return orig.apply(null, arguments);
          // Cualquier aplauso suelto queda bloqueado: solo lo dispara el detector.
          return;
        };
        wrapped.__orig = orig;
        ze[k] = wrapped;
      });
    }
    if (a && a.react && !a.__pub188) {
      a.__pub188 = true;
      const orig = a.react.bind(a);
      a.react = function (kind, dur, beat) {
        if (kind === 'idle') return orig(kind, dur, beat);
        if (estado === 'risa') return orig('idle', 0);
        if ((kind === 'aplauso' || kind === 'vitores' || kind === 'ovacion' || kind === 'ritmo') && !aplausoPermitido()) {
          return orig('idle', 0);
        }
        return orig(kind, dur, beat);
      };
      a.react.__orig = orig;
      if (typeof a.pose === 'function') {
        const poseOrig = a.pose.bind(a);
        a.pose = function (dt, force) {
          const r = poseOrig(dt, force);
          if (estado === 'risa') {
            const t = performance.now() / 160;
            gente().forEach((p, i) => {
              const onda = Math.sin(t + i * 0.65);
              p.bob = Math.abs(onda) * 0.08;
              if (p.root) p.root.position.y = (p.baseY || p.root.position.y) + Math.abs(onda) * 0.05;
            });
          }
          return r;
        };
      }
    }
  }

  function detectar() {
    envolver();
    if (menuVisible()) {
      if (estado !== 'tranquilo') calma();
      else {
        const a = audiencia();
        if (a && a.reaction && a.reaction !== 'idle') calma();
      }
      return;
    }
    if (enCabecera()) {
      if (estado !== 'aplauso') aplaudir('cabecera', 3.4);
      return;
    }
    if (enCierre()) {
      if (estado !== 'aplauso') aplaudir('cierre', 3.6);
      return;
    }
    const all = textoVivo();
    if (/hasta luego|qué lástima|se ha caído|cae por la trampilla|ha caído/i.test(all)) {
      aplaudir('caida', 3);
    } else if (/(50\.000|25\.000|15\.000|100\.000).{0,24}(€|euros)|premio gordo|ha ganado.{0,20}(×\s*2|el doble)/i.test(all)) {
      aplaudir('premio', 3.2);
    } else if (/enhorabuena|has ganado el duelo|campeón|victoria en el duelo|duelo final ganado/i.test(all)) {
      aplaudir('duelo', 3.5);
    } else if (/os espero|hasta mañana|hasta el próximo|despedida|nos vemos pronto/i.test(all)) {
      aplaudir('cierre', 3.4);
    }
    if (estado !== 'tranquilo' && performance.now() > hasta && !enCabecera() && !enCierre()) calma();
  }

  W.__publico188 = {
    version: '1.88',
    estado: () => estado,
    risa,
    aplaudir,
    calma,
    permitido: aplausoPermitido
  };

  setInterval(() => { try { detectar(); } catch (e) { } }, 280);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', envolver);
  else envolver();
})();
