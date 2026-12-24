/* v1.88 · Mecánica fiel de ¡Ahora Caigo! 2021:
   20 monedas repartidas al azar en 10 atriles de doble huella,
   tope de 300.000 €, frases del presentador según etapa
   y campeón que vuelve al programa siguiente. */
(function () {
  const W = window;
  const TOPE_2021 = 300000;
  const PIRAMIDE_2021 = [
    '+50000',
    '+25000', '+25000',
    '+15000', '+15000', '+15000',
    '+5000', '+5000', '+5000', '+5000',
    '+1000', '+1000', '+1000', '+1000', '+1000',
    'vida', 'mitad', 'cero', 'doble', '+1'
  ];

  const api = () => { try { return W.__ac159 ? W.__ac159() : null; } catch (e) { return null; } };
  const etapaId = () => { try { return localStorage.getItem('ac_etapa') || '2021'; } catch (e) { return '2021'; } };
  const es2021 = () => etapaId() === '2021';
  const tema = () => { try { return localStorage.getItem('ac_theme') || 'normal'; } catch (e) { return 'normal'; } };

  function premioClasico() {
    const t = tema();
    if (/200|prime|aniversario|especial300|famosos/i.test(t)) return 200000;
    try {
      const a = api();
      const b = a && a.Oe && a.Oe.theme && (a.Oe.theme.bote || a.Oe.theme.premio);
      if (b >= 200000) return 200000;
    } catch (e) { }
    return 100000;
  }

  function eur(n) {
    return String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €';
  }

  function baraja(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  let programa = null;

  function valoresPrograma() {
    try {
      if (localStorage.getItem('ac_piramide') === 'nueva') {
        return ['+1000', '+25000', '+15000', '+1000', '+1', '+5000', 'final15', 'vida', '+5000', '+50000',
          '+25000', 'oro', 'vida2', '+15000', '+15000', 'x5', '+5000', '+5000', 'doble', '+100000'];
      }
    } catch (e) { }
    return PIRAMIDE_2021.slice();
  }

  function repartir(forzar) {
    if (programa && !forzar) return programa;
    const vals = baraja(valoresPrograma());
    const atriles = {};
    for (let n = 1; n <= 10; n++) {
      atriles[n] = {
        izquierda: vals[(n - 1) * 2],
        derecha: vals[(n - 1) * 2 + 1],
        abiertaIzq: false,
        abiertaDer: false
      };
    }
    programa = { atriles, salidas: [], placar: 0, quedan: es2021() ? 8 : 10, fase: 'inicio' };
    W.__mec188Programa = programa;
    try { W.__pantalla188 && W.__pantalla188.sync && W.__pantalla188.sync(); } catch (e) { }
    return programa;
  }

  function par(n) {
    if (!es2021()) return null;
    const p = repartir(false);
    return p.atriles[n] || p.atriles[1];
  }

  function marcar(n, lado) {
    const p = repartir(false);
    const a = p.atriles[n];
    if (!a) return;
    if (lado === 'izquierda' || lado === 'negra') a.abiertaIzq = true;
    if (lado === 'derecha' || lado === 'blanca') a.abiertaDer = true;
    const val = (lado === 'derecha' || lado === 'blanca') ? a.derecha : a.izquierda;
    if (val && p.salidas.indexOf(n + ':' + lado) < 0) p.salidas.push({ n, lado, val });
    try { W.__pantalla188 && W.__pantalla188.sync && W.__pantalla188.sync(); } catch (e) { }
  }

  function tope(sess) {
    if (!sess || !es2021()) return;
    if (sess.placar > TOPE_2021) sess.placar = TOPE_2021;
    if (programa) programa.placar = sess.placar || 0;
  }

  function fraseOponentes(quedan) {
    const q = Math.max(0, +quedan || 0);
    if (es2021()) {
      if (q <= 0) return '¡Duelo Final! Diez preguntas en dos minutos.';
      if (q === 1) return 'Falta 1 oponente para el Duelo Final';
      return 'Faltan ' + q + ' oponentes para el Duelo Final';
    }
    const premio = eur(premioClasico());
    if (q === 1) return 'Queda 1 oponente para los ' + premio;
    return 'Quedan ' + q + ' oponentes para los ' + premio;
  }

  function leerCampeon() {
    try { return JSON.parse(localStorage.getItem('ac_central_2021') || '{}') || {}; } catch (e) { return {}; }
  }

  function guardarCampeon(gano, placar) {
    if (!es2021()) return leerCampeon();
    const prev = leerCampeon();
    let nombre = prev.nombre || '';
    try {
      const a = api();
      nombre = (a && a.Pe && a.Pe.central) || nombre || 'Concursante';
    } catch (e) { }
    const dia = gano ? Math.max(0, +placar || 0) : 0;
    const hist = {
      nombre,
      programas: (prev.programas || 0) + 1,
      racha: gano ? (prev.racha || 0) + 1 : (prev.racha || 0),
      dinero: dia,
      boteHistorico: (prev.boteHistorico || 0) + dia,
      ultimoGano: !!gano,
      ultimo: Date.now(),
      vuelve: true
    };
    try { localStorage.setItem('ac_central_2021', JSON.stringify(hist)); } catch (e) { }
    return hist;
  }

  function textoMoneda(v) {
    const t = String(v || '');
    if (v === 'vida' || /comodín extra|vida extra/i.test(t)) return 'COMODÍN\nEXTRA';
    if (v === 'vida2' || /doble comod/i.test(t)) return 'DOBLE\nCOMODÍN';
    if (v === 'mitad' || /mitad|÷\s*2/i.test(t)) return '÷ 2';
    if (v === 'doble' || /×\s*2|\bx2\b/i.test(t)) return '× 2';
    if (v === 'cero' || /pierdes todo/i.test(t)) return 'LO\nPIERDES\nTODO';
    if (v === 'x5' || /×\s*5|x5/i.test(t)) return '× 5';
    if (v === 'oro' || /huella de oro/i.test(t)) return 'HUELLA\nDE ORO';
    if (v === 'final15') return '+15 s';
    if (v === '+1' || v === '1' || /^1\s*€$/.test(t)) return '1 €';
    const n = +t.replace(/[^\d]/g, '');
    if (n) return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return t;
  }

  function esGrande(v) {
    return v === '+50000' || v === '+25000' || v === '+15000' || v === '+100000' || v === 'doble' || v === 'x5';
  }

  W.__mec188 = {
    version: '1.88',
    TOPE_2021,
    PIRAMIDE_2021,
    repartir,
    par,
    marcar,
    tope,
    fraseOponentes,
    premioClasico,
    guardarCampeon,
    leerCampeon,
    textoMoneda,
    esGrande,
    es2021,
    etapaId,
    programa: () => programa || repartir(false),
    eur
  };

  // Al cargar un programa nuevo se reparte otra vez.
  let vistoMenu = true;
  setInterval(() => {
    try {
      const menu = document.getElementById('menu');
      const enMenu = !menu || !menu.classList.contains('hidden');
      if (enMenu) vistoMenu = true;
      else if (vistoMenu) { vistoMenu = false; repartir(true); }
      if (W.__fiel161 && !W.__fiel161.guardarCentral188) {
        W.__fiel161.guardarCentral188 = true;
        const orig = W.__fiel161.guardarCentral;
        W.__fiel161.guardarCentral = function (gano, placar) {
          try { orig && orig(gano, placar); } catch (e) { }
          return guardarCampeon(gano, placar);
        };
      }
    } catch (e) { }
  }, 400);
})();
