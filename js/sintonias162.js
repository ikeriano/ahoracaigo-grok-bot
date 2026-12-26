/* v1.62 · Sintonías reales de ¡Ahora Caigo! (sin voz) en los momentos del programa.
   Aprobadas por Ikeriano: cabecera clásica 5 s, cabecera 2021, elección de oponente, inicio de duelo, huellas/Gurú.
   Resto de cortes 2021 (pendientes de su visto bueno; se apagan con localStorage 'ac_sintonias_extra' = '0'):
   caída por la trampilla, huellas/moneda, antes del Duelo Final, inicio del Duelo Final, victoria y cierre, durante el Duelo Final.
   Todo pasa por el bus «music» del motor (respeta 🎵 Música y su volumen). Una sola sintonía real a la vez. */
(function () {
  const W = window;
  const DIR = 'audio/sintonias/';
  const PISTAS = {
    cabClasica: 'cabecera_clasica_5s.mp3',
    cab2021: 'cabecera_2021.mp3',
    introClasica: 'intro_clasica_plana.mp3',
    introTrampilla: 'intro_trampilla_plato.mp3',
    introNeon: 'intro_neon_cenital.mp3',
    introAbismo: 'intro_acierta_abismo.mp3',
    eleccion: 'eleccion_oponente.mp3',
    duelo: 'inicio_duelo.mp3',
    huellasGuru: 'huellas_guru.mp3',
    caida: 'caida_trampilla.mp3',
    huellasMoneda: 'huellas_moneda.mp3',
    antesFinal: 'antes_duelo_final.mp3',
    inicioFinal: 'inicio_duelo_final.mp3',
    victoria: 'victoria_cierre.mp3',
    duranteFinal: 'durante_duelo_final.mp3',
    // Músicas reales de cada prueba (Duelo Clásico, Entre Tres, Adivina, Vaya Lío, Palabra Gallina)
    pClasico: 'prueba_01_duelo_clasico.mp3',
    pEntreTres: 'prueba_02_entre_tres.mp3',
    pAdivina: 'prueba_03_adivina.mp3',
    pVayaLio: 'prueba_04_vaya_lio.mp3',
    pGallina: 'prueba_05_palabra_gallina.mp3'
  };
  const EXTRA = new Set(['caida', 'huellasMoneda', 'antesFinal', 'inicioFinal', 'duranteFinal', 'victoria']);

  const url = (id) => new URL(DIR + PISTAS[id], document.baseURI).href;
  const etapaId = () => { try { return localStorage.getItem('ac_etapa') || '2021'; } catch (e) { return '2021'; } };
  const esClasica = () => etapaId() !== '2021';
  function extraOn() { try { return localStorage.getItem('ac_sintonias_extra') !== '0'; } catch (e) { return true; } }
  function opts() { try { return JSON.parse(localStorage.getItem('ac3d_opts') || '{}'); } catch (e) { return {}; } }

  let K = null;
  const els = {};
  const conectados = new WeakSet();
  let actual = null;      // { id, el, propio }
  let gen = 0;
  let interno = false;    // true mientras paramos la música del motor nosotros mismos
  let caidas = 0;
  let pruebaSonando = '';
  const PRUEBAS = { clasico: 'pClasico', entretres: 'pEntreTres', adivina: 'pAdivina', vayalio: 'pVayaLio', gallina: 'pGallina' };
  function pruebaActual() { try { return PRUEBAS[String(W.__pruebaActual || '')] || ''; } catch (e) { return ''; } }
  const registro = [];

  function motor() {
    if (K) return K;
    if (W.__sintK) K = W.__sintK;
    return K;
  }

  function elemento(id) {
    if (els[id]) return els[id];
    const a = new Audio(url(id));
    a.preload = 'auto';
    els[id] = a;
    return a;
  }

  function conectar(a) {
    const k = motor();
    if (!k || conectados.has(a)) return;
    return; // v1.87: siempre directo por a.volume (WebView Android: MediaElementSource puede quedar mudo si ctx está suspendido)
    try { k.ctx.createMediaElementSource(a).connect(k.music); conectados.add(a); } catch (e) { }
  }

  function volumenSuelto(a) {
    if (conectados.has(a)) { a.volume = 1; return; }
    const o = opts();
    a.volume = o.music === false ? 0 : Math.max(0, Math.min(1, o.musicVol == null ? 0.8 : o.musicVol)) * 0.75;
  }

  function pararReal(fundido) {
    gen++;
    const c = actual;
    actual = null;
    if (!c) return;
    const a = c.el;
    const ms = Math.max(0, (fundido == null ? 0.2 : fundido)) * 1000;
    if (ms < 30 || a.paused) { try { a.pause(); } catch (e) { } return; }
    const v0 = a.volume, t0 = performance.now();
    const iv = setInterval(() => {
      const p = Math.min(1, (performance.now() - t0) / ms);
      try { a.volume = v0 * (1 - p); } catch (e) { }
      if (p >= 1 || (actual && actual.el === a)) { clearInterval(iv); if (!(actual && actual.el === a)) { try { a.pause(); } catch (e) { } } a.volume = v0; }
    }, 30);
  }

  function pararMotor(fundido) {
    const k = motor();
    if (!k) return;
    interno = true;
    try { k.stopMusic(fundido == null ? 0.2 : fundido); } catch (e) { }
    interno = false;
  }

  // Devuelve true si la sintonía real ha empezado a sonar.
  async function sonar(id, op) {
    const o = op || {};
    if (!PISTAS[id]) return false;
    if (EXTRA.has(id) && !extraOn()) return false;
    pararReal(0.15);
    if (!o.mantenerMotor) pararMotor(0.15);
    const mio = gen;
    const a = elemento(id);
    conectar(a);
    volumenSuelto(a);
    a.loop = !!o.loop;
    try { a.currentTime = 0; } catch (e) { }
    try {
      await a.play();
    } catch (e) {
      registro.push({ id, ok: false, motivo: String(e && e.name || e) });
      return false; // autoplay bloqueado u otro fallo: sigue la música de siempre
    }
    if (mio !== gen) { try { a.pause(); } catch (e) { } return true; }
    actual = { id, el: a };
    registro.push({ id, ok: true, t: Math.round(performance.now()) });
    a.onended = () => { if (actual && actual.el === a) actual = null; };
    return true;
  }

  function introId(estilo) {
    if (estilo === 'clasica_plana') return 'introClasica';
    if (estilo === 'trampilla_plato') return 'introTrampilla';
    if (estilo === 'neon_cenital') return 'introNeon';
    if (estilo === 'acierta_abismo') return 'introAbismo';
    return esClasica() ? 'introClasica' : 'introTrampilla';
  }

  // Llamado desde el motor al pedir una música (después de parar la anterior).
  // true = ya suena la sintonía real; string = usar esa música del juego; false = seguir normal.
  async function enMusica(k, nombre) {
    K = k;
    const n = String(nombre || '');
    if (n === 'sint:victoria') {
      if (await sonar('victoria')) return true;
      return 'TrilhaCurta@Stage';
    }
    if (n === 'TrilhaCurta@MenuEscolha2') {
      const pr = pruebaActual();
      if (pr) { if (await sonar(pr, { loop: true })) { pruebaSonando = pr; return true; } }
      pruebaSonando = '';
      return (await sonar('duelo')) ? true : false;
    }
    if (n === 'SuspenseDuelo' && pruebaSonando) {
      if (actual && actual.id === pruebaSonando && !actual.el.paused) return true; // sigue la música de la prueba
      if (await sonar(pruebaSonando, { loop: true })) return true;
    }
    if (n !== 'SuspenseDuelo') pruebaSonando = '';
    if (n === 'AhoraCaigo - Decisão.mp3') { if (await sonar('antesFinal')) return true; return false; }
    if (n === 'sint:duranteFinal') {
      // durante la cuenta atrás del Duelo Final (82 s); si no puede sonar, el suspense de siempre
      if (await sonar('duranteFinal')) return true;
      return 'SuspenseDuelo';
    }
    if (n === 'TemaCurto') { if (await sonar('inicioFinal')) return true; return false; }
    return false;
  }

  // Créditos finales: el motor pide la música de cierre con nC() (custom:cabecera o Trilha) con fundido.
  // Se detecta por estar en el cierre (body.outro).
  const enMusicaOrig = enMusica;
  async function enMusica2(k, nombre) {
    const n = String(nombre || '');
    if (document.body.classList.contains('outro') && (n === 'custom:cabecera' || n === 'Trilha')) {
      if (actual && actual.id === 'victoria' && !actual.el.paused) return true; // sigue la de victoria
      if (await sonar('victoria')) return true;
      if (await sonar('cab2021')) return true; // si el corte extra está apagado, la cabecera 2021 aprobada
      return false;
    }
    return enMusicaOrig(k, nombre);
  }

  function alParar(fundido) {
    if (interno) return;
    if (actual) pararReal(fundido);
  }

  function enEfecto(nombre) {
    const n = String(nombre || '');
    if (n === 'SomPalavra@MenuEscolha') { sonar('eleccion'); return; }
    if (n === 'AhoraCaigo - Moeda.mp3') {
      caidas++;
      // 2021: huellas/Gurú (aprobada); variante moneda en las revelaciones pares. Clásica: giro de la moneda.
      const id = esClasica() ? 'huellasMoneda' : (caidas % 2 === 0 ? 'huellasMoneda' : 'huellasGuru');
      sonar(id).then((ok) => { if (!ok && id === 'huellasMoneda') sonar('huellasGuru'); });
      return;
    }
    if (n === 'sint:caida') {
      if (document.body.classList.contains('outro')) return;
      sonar('caida');
    }
  }

  // Elección del concursante central (tableta / #elec)
  let elecVista = false;
  setInterval(() => {
    try {
      const e = document.getElementById('elec');
      if (e && !elecVista) { elecVista = true; sonar('eleccion'); }
      else if (!e && elecVista) { elecVista = false; if (actual && actual.id === 'eleccion') pararReal(0.4); }
      // si cambian volumen/mute y el audio no pasa por el bus, ajustarlo
      if (actual && !conectados.has(actual.el) && !actual.el.paused) volumenSuelto(actual.el);
    } catch (e) { }
  }, 150);

  // precarga suave
  function antesDeIntro() { pararReal(0.1); pararMotor(0.1); }

  W.addEventListener('load', () => { try { Object.keys(PISTAS).forEach((id) => elemento(id)); } catch (e) { } });

  W.__sintonias = {
    enMusica: enMusica2,
    alParar,
    enEfecto,
    sonar,
    parar: pararReal,
    antesDeIntro,
    introId,
    introUrl: (estilo) => url(introId(estilo)),
    pistas: () => Object.assign({}, PISTAS),
    estado: () => ({ actual: actual && actual.id, sonando: !!(actual && !actual.el.paused), tiempo: actual ? actual.el.currentTime : 0, conectado: !!(actual && conectados.has(actual.el)), registro: registro.slice(-20), extra: extraOn() }),
    version: '1.62'
  };
})();
