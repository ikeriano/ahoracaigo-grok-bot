/* v1.88 · Humor protagonista de ¡Ahora Caigo!
   Chistes, bromas, pullas amables y remates en español de España.
   Saltan de verdad en partida: oponente, caída, monedas, acierto justo,
   fallo y cambio de ronda. Voz + bocadillo + risa del público.
   Rotación aleatoria sin repetir los últimos 20. */
(function () {
  const W = window;
  const KEY = 'ac_chistes188_usados';
  const MAX_RECIENTES = 20;

  const REP = {
    oponente: [
      'Oponente a la vista. Que alguien le explique que esto no es un spa.',
      'Ahí llega el rival. Viene con cara de saberlo todo… hasta la primera pregunta.',
      'Un aplauso, que el oponente se lo ha currado: ha llegado sin caerse. De momento.',
      'Este duelo promete. Yo ya he apostado… con el mando de la tele, que no es mío.',
      'Mírale bien, que en treinta segundos igual le ves desde abajo.',
      'El oponente sonríe. Normal: todavía no ha visto la trampilla.',
      'Empieza el duelo. Recordad: aquí se gana con letras, no con cara de póquer.',
      'Si el rival acierta, aplaudimos. Si falla, también, que hay que ser elegantes.',
      'Atentos al reloj, que hoy viene con ganas de chafar la siesta.',
      'Dos concursantes, dos relojes y un presentador que no piensa mojarse. ¡Suerte!',
      'Que nadie parpadee, que este duelo se decide en un suspiro… o en una caída.',
      'El rival ha dicho que viene tranquilo. Eso lo dice todo el mundo. Hasta que suena el tic-tac.'
    ],
    caida: [
      '¡Sin paracaídas!',
      'Mándanos una postal desde abajo.',
      'Ha pedido planta baja y se la hemos dado con trampilla.',
      'Eso no ha sido una caída: ha sido un aterrizaje con mucho arte.',
      'Abajo hay sitio de sobra. Y eco, mucho eco.',
      'Se ha ido tan rápido que no le ha dado tiempo ni a decir adiós.',
      'Tranquilos, que abajo hay colchón. Bueno, eso me dijo producción.',
      'Uno menos. A este ritmo vamos a necesitar oponentes de recambio.',
      '¡Qué bajada más limpia! Ni el ascensor del canal baja tan fino.',
      'Ha dejado huella… y un hueco en el plató.',
      'Si esto fuera un concurso de saltos, se llevaba el oro.',
      'No ha caído: ha bajado a por un café. Ahora vuelve. O no.',
      'El sótano ya tiene nuevo inquilino. Que se ponga cómodo.',
      '¡Hasta luego, campeón! El público te despide con cariño… y con un oh.'
    ],
    cero: [
      '¡Lo pierdes todo! El marcador se ha ido de vacaciones sin avisar.',
      'Cero patatero. Hasta la trampilla se ha quedado en silencio.',
      'Lo pierdes todo. Menos el buen humor, que ese no entra en la moneda.',
      'Vaya, la moneda ha dicho que hoy no toca. Mañana será otro programa.',
      'De golpe, el marcador se ha puesto a dieta. Dieta de ceros.'
    ],
    uno: [
      '¡Un euro! Con eso no te da ni para el café del plató, pero hace ilusión.',
      'Un euro. Ya puedes invitar… a una mirada de reojo al camarero.',
      'Ha salido un euro. Poco dinero y mucha dignidad.',
      'Un eurito. El cajero del canal ha dicho que no hace falta ni abrir la caja.',
      'Un euro. Si lo juntas con otro, ya tienes dos. Las mates no fallan.'
    ],
    mitad: [
      'La mitad. Como cuando compartes las palomitas y te toca el vaso vacío.',
      'Mitad y mitad: tú te quedas con una y el susto con la otra.',
      'Dividido por dos. El marcador ha adelgazado en un segundo.',
      'La mitad. Duele, pero por lo menos no es un cero.',
      'Media paga. El resto se lo ha quedado la moneda, que es muy suya.'
    ],
    doble: [
      '¡El doble! Hoy el marcador ha desayunado fuerte.',
      'Por dos. Hasta el público se ha puesto de pie sin que se lo pidiera.',
      'El doble. Eso ya es otra conversación en la cena de esta noche.',
      'Multiplicado por dos. El marcador ha dicho: ahora sí.',
      '¡Doble! Que alguien avise a Hacienda… es broma, es broma.'
    ],
    comodin: [
      '¡Comodín extra! Una vida más para seguir en el alambre con estilo.',
      'Comodín a la vista. El botón de pasar acaba de sonreír.',
      'Vida extra. Como cuando el profesor te deja repetir el examen.',
      'Un comodín más. Úsalo bien, que no crecen en los árboles del plató.',
      'Comodín extra. El rival ya está mirando el reloj con mala cara.',
      'Otro comodín. Hoy el botón de pasar trabaja a turnos.',
      'Vida extra. El marcador ha dicho: todavía no te vas.'
    ],
    justo: [
      '¡Por los pelos! El reloj ya estaba pidiendo la cuenta.',
      'Tres segundos y un milagro. Hasta yo he contenido la respiración.',
      'Ha acertado cuando el cronómetro ya se estaba despidiendo.',
      'Justito, justito. El público ha soltado el aire a la vez.',
      'Eso ha sido un acierto con el corazón en la boca.',
      'Último segundo y dentro. El reloj se ha quedado con cara de tonto.'
    ],
    fallo: [
      'Uy. Esa letra se ha escondido mejor que el mando de la tele.',
      'Casi. El casi, en este programa, también abre trampillas.',
      'No ha salido. Pasa, que el reloj no perdona ni a los simpáticos.',
      'Esa respuesta se ha quedado en la punta de la lengua… y ahí se ha dormido.',
      'Fallo con estilo. El estilo no suma, pero el público lo agradece.',
      'Se ha liado. Tranquilo, que hasta yo me lío con el nombre del programa.',
      'El tiempo ha dicho basta. El reloj es muy mandón.',
      'No ha llegado. A veces la palabra está… y a veces está de vacaciones.'
    ],
    ronda: [
      'Seguimos. El que quede en pie, que no se confíe, que el suelo es traicionero.',
      'Cambio de ronda. Respirad, bebed agua y no miréis la trampilla.',
      'Otra ronda, otra oportunidad de lucirse… o de bajar a saludar al sótano.',
      'El plató sigue en pie. Algunos concursantes, ya veremos.',
      'Vamos con la siguiente. Que nadie se siente, que aquí no hay sillas.',
      'Ronda nueva, nervios nuevos. El presentador, los mismos chistes… o mejores.',
      'Quien siga arriba, que levante la mano. Quien no, que nos escriba desde abajo.',
      'Continuamos. Esto es ¡Ahora Caigo!, no un examen de recuperación.',
      'Siguiente ronda. El que sepa la respuesta, que la diga; el que no, que sonría.',
      'Cambiamos de rival. El plató no se mueve, pero las trampillas sí.',
      'Otra vez a jugar. Recordad: aquí se viene a acertar… y a reírse un poco.'
    ]
  };

  let recientes = [];
  let ocupado = false;
  let ultimo = { oponente: '', caida: 0, moneda: '', ok: 0, fallo: 0, ronda: '' };
  let banner = null;
  const log = [];

  function cargar() {
    try { recientes = JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { recientes = []; }
    if (!Array.isArray(recientes)) recientes = [];
  }
  function guardar() {
    try { localStorage.setItem(KEY, JSON.stringify(recientes.slice(-MAX_RECIENTES))); } catch (e) { }
  }
  cargar();

  function elige(cat) {
    const lista = REP[cat] || REP.ronda;
    const libres = lista.filter((t) => recientes.indexOf(t) < 0);
    const pool = libres.length ? libres : lista;
    const t = pool[Math.floor(Math.random() * pool.length)];
    recientes.push(t);
    if (recientes.length > MAX_RECIENTES) recientes = recientes.slice(-MAX_RECIENTES);
    guardar();
    return t;
  }

  function css() {
    if (document.getElementById('chistes188css')) return;
    const s = document.createElement('style');
    s.id = 'chistes188css';
    s.textContent = `
#chiste188{position:fixed;left:50%;top:11%;transform:translateX(-50%);z-index:19;
  max-width:min(78vw,640px);pointer-events:none;opacity:0;transition:opacity .2s,transform .2s;
  background:linear-gradient(#fff,#f4f7ff);color:#10204a;border-radius:18px;
  padding:10px 16px 12px;box-shadow:0 8px 22px rgba(0,0,0,.45);text-align:center}
#chiste188.on{opacity:1}
#chiste188 b{display:block;font:900 11px Arial,sans-serif;color:#e8890c;letter-spacing:.06em;text-transform:uppercase}
#chiste188 span{display:block;margin-top:3px;font:800 clamp(14px,2.2vw,20px)/1.25 Arial,Roboto,sans-serif}
`;
    document.head.appendChild(s);
  }

  function mostrarBanner(texto, quien) {
    css();
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'chiste188';
      banner.innerHTML = '<b></b><span></span>';
      document.body.appendChild(banner);
    }
    banner.querySelector('b').textContent = quien || 'Arturo Valls';
    banner.querySelector('span').textContent = texto;
    banner.classList.add('on');
    clearTimeout(mostrarBanner._h);
    mostrarBanner._h = setTimeout(() => banner.classList.remove('on'), 2800);
  }

  function nombreHost() {
    try {
      if (W.__presentador162 && W.__presentador162.nombre) return W.__presentador162.nombre();
    } catch (e) { }
    return 'Arturo Valls';
  }

  function hablar(texto) {
    const quien = nombreHost();
    let dicho = false;
    try {
      const hud = W.__hud || (W.__ac159 && W.__ac159() && W.__ac159().St);
      if (hud && hud.say) { hud.say(texto, 2400, null, quien, { tts: true }); dicho = true; }
      else if (W.__voice && W.__voice.say) { W.__voice.say([texto], { tts: true }); dicho = true; }
      else if (W.__presentador162 && W.__presentador162.habla) { W.__presentador162.habla(texto, quien); dicho = true; }
    } catch (e) { }
    if (!dicho) mostrarBanner(texto, quien);
    try {
      if (W.__publico188 && W.__publico188.risa) W.__publico188.risa(3.2);
      else if (W.__fiel161 && W.__fiel161.publico) W.__fiel161.publico('risas', 3.2);
      else if (W.__publico && W.__publico.risas) W.__publico.risas();
    } catch (e) { }
  }

  function chistesOn() {
    try {
      const o = JSON.parse(localStorage.getItem('ac3d_opts') || '{}');
      if (o.chistes === false) return false;
    } catch (e) { }
    return true;
  }

  function disparar(cat, motivo) {
    if (!chistesOn() || ocupado) return null;
    const menu = document.getElementById('menu');
    if (menu && !menu.classList.contains('hidden') && motivo !== 'demo') return null;
    ocupado = true;
    const texto = elige(cat);
    log.push({ cat, texto, t: Date.now(), motivo: motivo || '' });
    if (log.length > 30) log.shift();
    hablar(texto);
    setTimeout(() => { ocupado = false; }, 2600);
    return texto;
  }

  function limpia(t) {
    return String(t || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function tiempoTurno() {
    const on = document.querySelector('#duelBar .dc.on span');
    if (!on) return 99;
    const t = String(on.textContent || '').replace(',', '.');
    const m = /^(\d+)[:.](\d+)$/.exec(t);
    if (!m) return 99;
    return +m[1] + (+m[2]) / 100;
  }

  function vigilar() {
    const menu = document.getElementById('menu');
    if (menu && !menu.classList.contains('hidden')) return;
    const bubble = document.getElementById('bubble');
    const toast = document.getElementById('toast');
    const btxt = bubble && !bubble.classList.contains('hidden') ? limpia(bubble.innerText) : '';
    const ttxt = toast && !toast.classList.contains('hidden') ? limpia(toast.innerText) : '';
    const all = btxt + ' ' + ttxt;

    const op = /oponente número\s*(\d+)/i.exec(all) || /¡Oponente número\s*(\d+)/i.exec(all);
    if (op && ultimo.oponente !== op[1] + btxt.slice(0, 12)) {
      ultimo.oponente = op[1] + btxt.slice(0, 12);
      setTimeout(() => disparar('oponente', 'presenta'), 900);
    }
    if (document.getElementById('duelBar') && ultimo.oponente.indexOf('duel') < 0 && !op) {
      ultimo.oponente = 'duel' + Date.now();
      setTimeout(() => disparar('oponente', 'duelo'), 700);
    }
    if (!document.getElementById('duelBar') && /^duel/.test(ultimo.oponente)) ultimo.oponente = '';

    if (/cae|trampilla|hasta luego|qué lástima|se acabó el tiempo/i.test(all) && Date.now() - ultimo.caida > 5000) {
      if (/cae|trampilla|hasta luego|qué lástima/i.test(all)) {
        ultimo.caida = Date.now();
        setTimeout(() => disparar('caida', 'caida'), 1100);
      }
    }

    if (/lo pierdes todo/i.test(all) && ultimo.moneda !== 'cero' + ttxt) {
      ultimo.moneda = 'cero' + ttxt;
      setTimeout(() => disparar('cero', 'moneda'), 800);
    } else if (/\b1\s*€|\b1 euro\b|has ganado 1/i.test(all) && ultimo.moneda !== 'uno' + ttxt) {
      ultimo.moneda = 'uno' + ttxt;
      setTimeout(() => disparar('uno', 'moneda'), 800);
    } else if (/mitad|÷\s*2/i.test(all) && ultimo.moneda !== 'mitad' + ttxt) {
      ultimo.moneda = 'mitad' + ttxt;
      setTimeout(() => disparar('mitad', 'moneda'), 800);
    } else if (/doble|×\s*2|x2/i.test(all) && !/doble comod/i.test(all) && ultimo.moneda !== 'doble' + ttxt) {
      ultimo.moneda = 'doble' + ttxt;
      setTimeout(() => disparar('doble', 'moneda'), 800);
    } else if (/comodín|vida extra/i.test(all) && ultimo.moneda !== 'comodin' + ttxt) {
      ultimo.moneda = 'comodin' + ttxt;
      setTimeout(() => disparar('comodin', 'moneda'), 800);
    }

    if (/¡correcto!|correcto/i.test(ttxt) && Date.now() - ultimo.ok > 2500) {
      ultimo.ok = Date.now();
      if (tiempoTurno() <= 3.05) setTimeout(() => disparar('justo', 'acierto'), 600);
    }
    if (/oh, no|incorrect|se acabó el tiempo|tiempo/i.test(all) && Date.now() - ultimo.fallo > 4000) {
      if (/oh, no|incorrect|se acabó el tiempo/i.test(all)) {
        ultimo.fallo = Date.now();
        setTimeout(() => disparar('fallo', 'fallo'), 700);
      }
    }

    const ronda = /(\d+)\s+oponentes? para el duelo final/i.exec(all) || /faltan\s+(\d+)\s+oponentes/i.exec(all);
    if (ronda && ultimo.ronda !== ronda[1]) {
      ultimo.ronda = ronda[1];
      setTimeout(() => disparar('ronda', 'ronda'), 1000);
    }
  }

  W.__chistes188 = {
    version: '1.88',
    total: () => Object.keys(REP).reduce((n, k) => n + REP[k].length, 0),
    repertorio: REP,
    recientes: () => recientes.slice(),
    log: () => log.slice(),
    disparar,
    demo: (cat) => disparar(cat || 'caida', 'demo'),
    elige
  };

  setInterval(() => { try { vigilar(); } catch (e) { } }, 380);

  // Atajos de verificación: ?v188=reloj|duelo|chiste|parquimetro|juego|piramide
  function demoQuery() {
    let k = '';
    try { k = new URLSearchParams(location.search).get('v188') || ''; } catch (e) { }
    if (!k) return;
    const espera = () => {
      const load = document.getElementById('loading');
      if (load && !load.classList.contains('hidden') && getComputedStyle(load).display !== 'none') {
        setTimeout(espera, 250); return;
      }
      try {
        if (k === 'reloj' && W.__reloj188) W.__reloj188.demo('normal', '29:28');
        if (k === 'relojrojo' && W.__reloj188) W.__reloj188.demo('rojo', '04:58');
        if (k === 'relojabrir' && W.__reloj188) W.__reloj188.demo('normal', '30:00');
        if (k === 'duelo' && W.__duelo188) W.__duelo188.demo('izq');
        if (k === 'dueloder' && W.__duelo188) W.__duelo188.demo('der');
        if (k === 'chiste') disparar('caida', 'demo');
        if (k === 'parquimetro' && W.__huellas162) {
          W.__huellas162.place && W.__huellas162.place();
          W.__huellas162.revelar(1, 'negra', 'LO PIERDES TODO', '50.000');
        }
        if (k === 'juego' && W.__pantalla188) W.__pantalla188.demo('ronda');
        if (k === 'piramide' && W.__pantalla188) W.__pantalla188.demo('piramide');
        if (k === 'bote' && W.__pantalla188) W.__pantalla188.demo('bote');
      } catch (e) { console.warn('demo v188', e); }
    };
    setTimeout(espera, 1800);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demoQuery);
  else demoQuery();
})();
