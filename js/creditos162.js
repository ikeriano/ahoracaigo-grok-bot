/* v1.62 · Créditos finales con tres estilos y editor en Opciones.
   mezcla: panel derecho, logo fijo y tarjetas de cierre.
   antena3: panel derecho sin logo, texto a la izquierda y las mismas tarjetas.
   acierta_abismo: pantalla partida 60/40, cierre con círculos y pastilla © 2026. */
(function () {
  const W = window;
  const KEY_STYLE = 'creditosStyle';
  const KEY_DATA = 'creditosDatos';
  const ESTILOS = [
    ['mezcla', 'Mezcla TV + Homenaje'],
    ['antena3', 'Original Antena 3'],
    ['acierta_abismo', 'Estilo Acierta o Abismo']
  ];

  const DEFECTO = {
    roles: [
      'PRESENTADOR',
      'Arturo Valls',
      '',
      'COPRESENTADORA',
      'Mireia',
      '',
      'DIRECCIÓN',
      'Equipo del programa',
      '',
      'REALIZACIÓN',
      'Control de realización',
      '',
      'PRODUCCIÓN',
      'Gestmusic',
      '',
      'MÚSICA',
      'Eran Prion',
      '',
      'AGRADECIMIENTOS',
      'Al público del plató',
      'A los concursantes',
      '',
      'FORMATO ORIGINAL Y LICENCIA',
      'Channel 10 Israel',
      'July August Productions',
      'Armoza Formats',
      '',
      'JUEGO',
      'Creado por Iker'
    ].join('\n'),
    homenaje: 'Homenaje a ¡Ahora Caigo!, el concurso de Antena 3. Juego de fans sin ánimo de lucro, creado por Iker. «¡Ahora Caigo!» es un formato de televisión de sus respectivos dueños; este juego no está afiliado a ninguna cadena.',
    cierre1: 'Es una producción de:\nGESTMUSIC\nPARA ANTENA 3',
    cierre2: '© ANTENA 3 DE TELEVISIÓN S.A.\nantena3.com'
  };

  let root = null, raf = 0, token = 0, reproduciendo = false, origen = '', pausa = false;
  let fase = 'fuera', estiloActual = 'mezcla';
  let menuOculto = null, finOculto = null;

  const espera = (ms) => new Promise((resolve) => {
    let left = ms;
    let last = performance.now();
    const paso = () => {
      const now = performance.now();
      if (!pausa) left -= now - last;
      last = now;
      if (left <= 0) resolve();
      else setTimeout(paso, 40);
    };
    paso();
  });
  const api = () => { try { return W.__ac159 ? W.__ac159() : null; } catch (e) { return null; } };

  function estiloLeido() {
    try {
      const v = localStorage.getItem(KEY_STYLE) || 'mezcla';
      return ESTILOS.some((e) => e[0] === v) ? v : 'mezcla';
    } catch (e) { return 'mezcla'; }
  }

  function datosLeidos() {
    const base = { ...DEFECTO };
    try {
      const raw = JSON.parse(localStorage.getItem(KEY_DATA) || 'null');
      if (raw && typeof raw === 'object') {
        ['roles', 'homenaje', 'cierre1', 'cierre2'].forEach((k) => {
          if (typeof raw[k] === 'string') base[k] = raw[k];
        });
      }
    } catch (e) { }
    return base;
  }

  function guardarEstilo(v) {
    const ok = ESTILOS.some((e) => e[0] === v) ? v : 'mezcla';
    try { localStorage.setItem(KEY_STYLE, ok); } catch (e) { }
    return ok;
  }

  function guardarDatos(datos) {
    const limpio = {
      roles: String(datos.roles == null ? DEFECTO.roles : datos.roles),
      homenaje: String(datos.homenaje == null ? DEFECTO.homenaje : datos.homenaje),
      cierre1: String(datos.cierre1 == null ? DEFECTO.cierre1 : datos.cierre1),
      cierre2: String(datos.cierre2 == null ? DEFECTO.cierre2 : datos.cierre2)
    };
    try { localStorage.setItem(KEY_DATA, JSON.stringify(limpio)); } catch (e) { }
    return limpio;
  }

  function restaurar() {
    try {
      localStorage.removeItem(KEY_DATA);
      localStorage.setItem(KEY_STYLE, 'mezcla');
    } catch (e) { }
    return { estilo: 'mezcla', datos: { ...DEFECTO } };
  }

  function bloques(texto) {
    return String(texto || '').split(/\n\s*\n/).map((b) => b.split('\n').map((s) => s.trim()).filter(Boolean)).filter((b) => b.length);
  }

  function tituloCase(s) {
    const cortas = { de: 1, del: 1, la: 1, las: 1, el: 1, los: 1, y: 1, e: 1 };
    return String(s || '').toLowerCase().split(/(\s+)/).map((parte, i) => {
      if (!parte.trim()) return parte;
      if (i > 0 && cortas[parte]) return parte;
      return parte.charAt(0).toUpperCase() + parte.slice(1);
    }).join('');
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function lineasCierre(texto) {
    return String(texto || '').split('\n').map((s) => s.trim()).filter(Boolean);
  }

  function css() {
    if (document.getElementById('creditos162css')) return;
    const s = document.createElement('style');
    s.id = 'creditos162css';
    s.textContent = `
body.creditos162-on #credits{opacity:0!important;visibility:hidden!important}
body.creditos162-on #mosca162,body.creditos162-on #faldon162,body.creditos162-on #promo162,
body.creditos162-on #lower3,body.creditos162-on #bubble{opacity:0!important;visibility:hidden!important}
#creditos162{position:fixed;inset:0;z-index:46;pointer-events:none;font-family:Arial,Helvetica,sans-serif;color:#fff}
#creditos162 .panel{position:absolute;top:0;bottom:0;right:0;overflow:hidden}
#creditos162 .marca{position:absolute;left:50%;top:46%;width:140%;transform:translate(-50%,-50%) rotate(-28deg);
display:flex;align-items:center;justify-content:center;gap:.06em;
font:900 clamp(28px,4.6vw,64px)/0.86 Arial,Helvetica,sans-serif;letter-spacing:.04em;text-align:center;
color:rgba(255,255,255,.13);text-shadow:0 0 18px rgba(120,190,255,.18);pointer-events:none}
#creditos162 .marca .ex{display:block;font-size:1.85em;line-height:.78;transform:scaleY(1.18);transform-origin:center}
#creditos162 .marca .pal{display:flex;flex-direction:column;align-items:center;line-height:.86}
#creditos162 .logoLock{display:flex;align-items:center;justify-content:center;gap:6px;color:#fff;
font:900 clamp(22px,3.2vw,36px)/0.86 Arial Black,Arial,sans-serif;letter-spacing:.03em}
#creditos162 .logoLock .ex{font-size:1.9em;line-height:.76;transform:scaleY(1.16)}
#creditos162 .logoLock .pal{display:flex;flex-direction:column;align-items:center}
#creditos162 .logoLock .raya{display:flex;align-items:center;gap:6px;width:100%;margin:2px 0}
#creditos162 .logoLock .raya i{flex:1;height:3px;background:#e8eef6;border-radius:2px}
#creditos162 .logoLock .raya b{font-size:.55em;font-weight:900}
#creditos162 .logoFijo{position:absolute;left:0;right:0;top:0;z-index:3;display:flex;justify-content:center;
padding:10px 8px 18px;background:linear-gradient(180deg,rgba(2,8,24,.92) 0%,rgba(2,8,24,.72) 62%,rgba(2,8,24,0) 100%)}
#creditos162 .logoFijo img{display:block;width:min(78%,220px);height:auto;filter:drop-shadow(0 2px 6px rgba(0,0,0,.45))}
#creditos162 .ventana{position:absolute;left:0;right:0;top:0;bottom:0;overflow:hidden}
#creditos162 .rollo{position:absolute;left:0;right:0;top:0;padding:0 18px 40px;will-change:transform}
#creditos162 .bloque{margin:0 0 18px}
#creditos162 .rol{margin:0 0 3px}
#creditos162 .nom{margin:0}
#creditos162 .nota{margin:22px 0 8px;font:500 clamp(11px,1.25vw,14px)/1.45 Arial,Helvetica,sans-serif;color:rgba(255,255,255,.92)}
#creditos162 .tarjetas{position:absolute;left:50%;bottom:max(28px,6vh);transform:translateX(-50%);width:min(72vw,560px);
display:flex;flex-direction:column;align-items:center;gap:8px;z-index:4}
#creditos162 .tarjeta{min-width:min(72vw,420px);padding:12px 22px 13px;border-radius:8px;text-align:center;
background:rgba(4,10,24,.72);border:1px solid rgba(255,255,255,.28);box-shadow:0 8px 22px rgba(0,0,0,.35);
opacity:0;transform:translateY(10px);transition:opacity .45s ease,transform .45s ease}
#creditos162 .tarjeta.on{opacity:1!important;transform:none!important}
#creditos162 .tarjeta .l1{font:600 clamp(12px,1.4vw,16px)/1.25 Arial,Helvetica,sans-serif}
#creditos162 .tarjeta .marcaGest{display:inline-block;margin:6px 0 4px;padding:4px 12px 5px;border-radius:4px;
background:linear-gradient(180deg,#f4f7ff,#c5d4f5);color:#0b2a6a;font:900 clamp(16px,2vw,22px)/1 Arial,Helvetica,sans-serif;letter-spacing:.12em}
#creditos162 .tarjeta .l2{font:800 clamp(13px,1.6vw,18px)/1.25 Arial,Helvetica,sans-serif;letter-spacing:.06em}
#creditos162 .saltar{position:absolute;right:16px;bottom:14px;z-index:6;pointer-events:auto;border:0;cursor:pointer;
padding:6px 12px;border-radius:16px;background:#0008;color:#fff;font:700 14px Arial,sans-serif}
#creditos162 .cierreFijo{display:none;position:absolute;left:8%;right:8%;bottom:8%;text-align:center;z-index:3}
#creditos162 .cierreFijo img{width:min(70%,180px);height:auto;margin-bottom:8px}
#creditos162 .cierreFijo div{font:800 clamp(13px,1.5vw,18px)/1.35 Arial,Helvetica,sans-serif;letter-spacing:.04em;white-space:pre-line}
#creditos162 .circulos{display:none;position:absolute;inset:0;z-index:5;pointer-events:none}
#creditos162 .circulos i{position:absolute;left:50%;top:50%;border-radius:50%;border:10px solid #fff;
transform:translate(-50%,-50%) scale(.05);opacity:0}
#creditos162 .circulos.on i{animation:credCirculo 1.15s cubic-bezier(.2,.7,.2,1) forwards}
#creditos162 .circulos i:nth-child(1){width:42vmax;height:42vmax;border-color:#7ec8ff;animation-delay:0s}
#creditos162 .circulos i:nth-child(2){width:62vmax;height:62vmax;border-color:#fff;animation-delay:.08s}
#creditos162 .circulos i:nth-child(3){width:86vmax;height:86vmax;border-color:#1a6dff;animation-delay:.16s}
#creditos162 .circulos i:nth-child(4){width:120vmax;height:120vmax;border-width:18vmax;border-color:#0a3fbe;animation-delay:.22s}
@keyframes credCirculo{0%{opacity:0;transform:translate(-50%,-50%) scale(.08)}35%{opacity:1}100%{opacity:1;transform:translate(-50%,-50%) scale(1)}}
#creditos162 .pildora{display:none!important;position:absolute;left:50%;top:50%;z-index:6;transform:translate(-50%,-50%) scale(.86);
padding:16px 34px;border-radius:999px;background:#06245f;border:3px solid #fff;color:#fff;
font:800 clamp(22px,3vw,36px)/1 Arial,Helvetica,sans-serif;letter-spacing:.04em;box-shadow:0 10px 28px rgba(0,0,0,.35);
opacity:0;transition:opacity .35s ease,transform .35s ease}
#creditos162 .pildora.on{display:block!important;opacity:1;transform:translate(-50%,-50%) scale(1)}

#creditos162.estilo-mezcla .panel{width:35%;background:linear-gradient(180deg,rgba(3,10,28,.62),rgba(2,8,22,.74));
box-shadow:-12px 0 28px rgba(0,0,0,.18)}
#creditos162.estilo-mezcla .ventana{top:0;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 92px,#000 100%);
mask-image:linear-gradient(180deg,transparent 0,#000 92px,#000 100%)}
#creditos162.estilo-mezcla .rollo{padding-top:108px;text-align:center}
#creditos162.estilo-mezcla .rol{font:800 clamp(12px,1.35vw,16px)/1.2 Arial,Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase}
#creditos162.estilo-mezcla .nom{font:600 clamp(14px,1.55vw,19px)/1.35 Arial,Helvetica,sans-serif}
#creditos162.estilo-mezcla .bloque{margin-bottom:20px}

#creditos162.estilo-antena3 .panel{width:33%;background:linear-gradient(180deg,rgba(4,8,18,.58),rgba(2,6,16,.7))}
#creditos162.estilo-antena3 .logoFijo{display:none}
#creditos162.estilo-antena3 .rollo{padding:28px 16px 36px;text-align:left}
#creditos162.estilo-antena3 .rol{font:500 clamp(12px,1.3vw,15px)/1.25 Arial,Helvetica,sans-serif;color:rgba(255,255,255,.92)}
#creditos162.estilo-antena3 .nom{font:800 clamp(15px,1.7vw,20px)/1.3 Arial,Helvetica,sans-serif}
#creditos162.estilo-antena3 .bloque{margin-bottom:16px}
#creditos162.estilo-antena3 .nota{text-align:left}

#creditos162.estilo-acierta_abismo .panel{width:40%;background:linear-gradient(180deg,#2f86ff 0%,#1460e0 42%,#0a3aa8 100%);
border-left:2px solid rgba(255,255,255,.92);box-shadow:-8px 0 0 rgba(8,30,90,.25)}
#creditos162.estilo-acierta_abismo .marca{display:none}
#creditos162.estilo-acierta_abismo .logoFijo{background:linear-gradient(180deg,rgba(10,58,168,.96) 0%,rgba(16,78,196,.78) 64%,rgba(16,78,196,0) 100%)}
#creditos162 .logoAbismo{display:none}
#creditos162.estilo-acierta_abismo .logoAhora{display:none}
#creditos162.estilo-acierta_abismo .logoAbismo{display:flex}
#creditos162.estilo-acierta_abismo .ventana{-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 96px,#000 100%);
mask-image:linear-gradient(180deg,transparent 0,#000 96px,#000 100%)}
#creditos162.estilo-acierta_abismo .rollo{padding-top:112px;text-align:center}
#creditos162.estilo-acierta_abismo .rol{font:800 clamp(12px,1.35vw,16px)/1.2 Arial,Helvetica,sans-serif;letter-spacing:.1em;text-transform:uppercase}
#creditos162.estilo-acierta_abismo .nom{font:600 clamp(15px,1.7vw,20px)/1.35 Arial,Helvetica,sans-serif}
#creditos162.estilo-acierta_abismo .bloque{margin-bottom:26px}
#creditos162.estilo-acierta_abismo .tarjetas{display:none}
#creditos162.estilo-acierta_abismo.fase-cierre .ventana,#creditos162.estilo-acierta_abismo.fase-cierre .rollo{opacity:0}
#creditos162.estilo-acierta_abismo.fase-cierre .logoFijo{display:none}
#creditos162.estilo-acierta_abismo.fase-cierre .cierreFijo{display:block}
#creditos162.estilo-acierta_abismo.fase-pleno .panel,#creditos162.fase-circulos .panel,#creditos162.fase-pildora .panel{opacity:0;transition:opacity .4s ease}
#creditos162.fase-circulos .circulos,#creditos162.fase-pildora .circulos{display:block}
#creditos162.fase-pildora .circulos{opacity:0;transition:opacity .3s ease}

#creditosEd{display:block;margin:8px 0 4px;padding:10px;border:1px solid #fff3;border-radius:12px;background:#07164ecc;text-align:left}
#creditosEd h3{margin:0 0 8px;font:800 15px Arial,Helvetica,sans-serif}
#creditosEd label{display:block;margin:8px 0 4px;font:700 12px Arial,Helvetica,sans-serif}
#creditosEd select,#creditosEd textarea,#creditosEd input{width:100%;box-sizing:border-box;color:#fff;background:#14328cd9;
border:2px solid #5f8fdf;border-radius:10px;padding:7px 8px;font:600 13px/1.35 Arial,Helvetica,sans-serif;
user-select:text;-webkit-user-select:text;touch-action:manipulation}
#creditosEd textarea{min-height:92px;resize:vertical}
#creditosEd .filaBtn{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
#creditosEd button{cursor:pointer;border:0;border-radius:10px;padding:8px 12px;font:800 13px Arial,Helvetica,sans-serif;color:#06204f;background:#ffd23a}
#creditosEd button.sec{background:#d7e6ff}
#creditosEd .ayuda{margin:6px 0 0;font:600 11px/1.35 Arial,Helvetica,sans-serif;opacity:.82}
@media (max-width:700px){
#creditos162.estilo-mezcla .panel,#creditos162.estilo-antena3 .panel{width:46%}
#creditos162.estilo-acierta_abismo .panel{width:48%}
#creditos162 .rollo{padding-left:10px;padding-right:10px}
}
`;
    document.head.appendChild(s);
  }

  function montar() {
    css();
    if (root) return root;
    root = document.createElement('div');
    root.id = 'creditos162';
    root.hidden = true;
    root.innerHTML = '<div class="panel"><div class="marca"><span class="ex">¡</span><span class="pal"><span>AHORA</span><span>CAIGO</span></span><span class="ex">!</span></div><div class="logoFijo"><img class="logoAhora" src="logo.png" alt="¡Ahora Caigo!"><div class="logoLock logoAbismo" hidden><span class="ex">¡</span><span class="pal"><span>ACIERTA</span><span class="raya"><i></i><b>o</b><i></i></span><span>ABISMO</span></span><span class="ex">!</span></div></div><div class="ventana"><div class="rollo"></div></div><div class="cierreFijo"><img src="logo.png" alt=""><div></div></div></div><div class="tarjetas"><div class="tarjeta t1"></div><div class="tarjeta t2"></div></div><div class="circulos"><i></i><i></i><i></i><i></i></div><div class="pildora">© 2026</div><button type="button" class="saltar">Toca para saltar ⏭</button>';
    root.querySelector('.saltar').onclick = (ev) => { ev.stopPropagation(); saltar(); };
    document.body.appendChild(root);
    return root;
  }

  function pintarTarjeta(el, texto, conMarca) {
    const lineas = lineasCierre(texto);
    if (!lineas.length) { el.innerHTML = ''; return; }
    if (conMarca && lineas.length >= 2) {
      const marca = lineas.find((l) => /gestmusic|endemol/i.test(l)) || lineas[1];
      const resto = lineas.filter((l) => l !== marca);
      el.innerHTML = '<div class="l1">' + esc(resto[0] || lineas[0]) + '</div><div class="marcaGest">' + esc(marca) + '</div>' + resto.slice(1).map((l) => '<div class="l2">' + esc(l) + '</div>').join('');
    } else {
      el.innerHTML = lineas.map((l, i) => '<div class="' + (i ? 'l2' : 'l1') + '">' + esc(l) + '</div>').join('');
    }
  }

  function htmlRollo(estilo, datos) {
    const partes = [];
    bloques(datos.roles).forEach((b) => {
      if (b.length === 1 && /:/.test(b[0]) && estilo === 'antena3') {
        partes.push('<div class="bloque"><p class="nom">' + esc(b[0]) + '</p></div>');
        return;
      }
      const rol = estilo === 'acierta_abismo' ? b[0].toUpperCase() : (estilo === 'mezcla' ? b[0].toUpperCase() : b[0]);
      const nombres = b.slice(1).map((n) => estilo === 'acierta_abismo' ? tituloCase(n) : n);
      partes.push('<div class="bloque"><p class="rol">' + esc(rol) + '</p>' + nombres.map((n) => '<p class="nom">' + esc(n) + '</p>').join('') + '</div>');
    });
    if (estilo !== 'antena3' && datos.homenaje) {
      partes.push('<p class="nota">' + esc(datos.homenaje) + '</p>');
    } else if (estilo === 'antena3' && datos.homenaje) {
      partes.push('<p class="nota">' + esc(datos.homenaje) + '</p>');
    }
    return partes.join('');
  }

  function preparar(estilo, datos) {
    montar();
    estiloActual = estilo;
    root.hidden = false;
    root.className = 'estilo-' + estilo;
    root.querySelector('.rollo').innerHTML = htmlRollo(estilo, datos);
    root.querySelector('.rollo').style.transform = 'translateY(0)';
    pintarTarjeta(root.querySelector('.t1'), datos.cierre1, true);
    pintarTarjeta(root.querySelector('.t2'), datos.cierre2, false);
    root.querySelector('.cierreFijo div').textContent = 'UNA PRODUCCIÓN DE\n' + lineasCierre(datos.cierre1).filter((l) => !/^es una producci/i.test(l)).join('\n');
    root.querySelectorAll('.tarjeta').forEach((t) => mostrarTarjeta(t, false));
    root.querySelector('.circulos').classList.remove('on');
    root.querySelector('.pildora').classList.remove('on');
    root.querySelector('.pildora').style.display = '';
    document.body.classList.add('creditos162-on');
    ocultarMosca(true);
  }

  function mostrarTarjeta(el, visible) {
    if (!el) return;
    el.classList.toggle('on', !!visible);
    el.style.transition = 'none';
    el.style.opacity = visible ? '1' : '0';
    el.style.transform = visible ? 'none' : 'translateY(10px)';
  }

  function ocultarMosca(ocultar) {
    const mosca = document.getElementById('mosca162');
    if (!mosca) return;
    mosca.style.visibility = ocultar ? 'hidden' : '';
    mosca.style.opacity = ocultar ? '0' : '';
  }

  function setFase(nombre) {
    fase = nombre;
    if (!root) return;
    root.classList.remove('fase-rollo', 'fase-cierre', 'fase-cierre1', 'fase-cierre2', 'fase-pleno', 'fase-circulos', 'fase-pildora');
    if (nombre && nombre !== 'fuera') root.classList.add('fase-' + nombre);
  }

  function sostenerEscena() {
    const menu = document.getElementById('menu');
    if (menu && menu.childElementCount && menu.style.visibility !== 'hidden') {
      menuOculto = menu;
      menu.dataset.creditosHold = '1';
      menu.style.visibility = 'hidden';
    }
    const fin = document.getElementById('finCard');
    if (fin && fin.style.visibility !== 'hidden') {
      finOculto = fin;
      fin.style.visibility = 'hidden';
    }
  }

  function soltarEscena() {
    if (menuOculto) {
      menuOculto.style.visibility = '';
      delete menuOculto.dataset.creditosHold;
      menuOculto = null;
    }
    if (finOculto) {
      finOculto.style.visibility = '';
      finOculto = null;
    }
  }

  function limpiar() {
    cancelAnimationFrame(raf);
    raf = 0;
    reproduciendo = false;
    fase = 'fuera';
    document.body.classList.remove('creditos162-on');
    ocultarMosca(false);
    if (root) {
      root.hidden = true;
      root.className = '';
      root.querySelector('.pildora').classList.remove('on');
      root.querySelector('.circulos').classList.remove('on');
    }
    soltarEscena();
  }

  function saltar() {
    token++;
    pausa = false;
    limpiar();
    if (origen === 'vista') volverOpciones();
    origen = '';
  }

  function volverOpciones() {
    try {
      const A = api();
      if (A && typeof A.Je === 'function') A.Je('options');
    } catch (e) { }
  }

  function orbitar() {
    try {
      const A = api();
      const e = A && A.Oe;
      const T = A && A.T;
      if (!e || !e.startOrbit) return;
      const centro = T && T.Vector3 ? new T.Vector3(0, 0, 0) : { x: 0, y: 0, z: 0 };
      e.startOrbit(centro, 10.2, 4.4, 0.15, 0.045, 1);
    } catch (err) { }
  }

  function animarRollo(ms, mio) {
    const rollo = root.querySelector('.rollo');
    const ventana = root.querySelector('.ventana');
    const alto = ventana.clientHeight || innerHeight;
    const recorrido = alto + rollo.scrollHeight;
    let t0 = performance.now();
    let pausaDesde = 0;
    return new Promise((resolve) => {
      const paso = (ahora) => {
        if (mio !== token) { resolve(false); return; }
        if (pausa) {
          if (!pausaDesde) pausaDesde = ahora;
          raf = requestAnimationFrame(paso);
          return;
        }
        if (pausaDesde) {
          t0 += ahora - pausaDesde;
          pausaDesde = 0;
        }
        const k = Math.min(1, (ahora - t0) / ms);
        rollo.style.transform = 'translateY(' + (alto - recorrido * k) + 'px)';
        if (k < 1) raf = requestAnimationFrame(paso);
        else resolve(true);
      };
      raf = requestAnimationFrame(paso);
    });
  }

  async function secuencia(opts) {
    const mio = ++token;
    const estilo = guardarEstilo((opts && opts.estilo) || estiloLeido());
    const datos = (opts && opts.datos) || datosLeidos();
    const rapido = !!(opts && opts.rapido);
    origen = (opts && opts.origen) || 'vista';
    reproduciendo = true;
    preparar(estilo, datos);
    if (origen === 'vista') orbitar();
    sostenerEscena();
    setFase('rollo');

    const rollo = root.querySelector('.rollo');
    const ventana = root.querySelector('.ventana');
    const recorrido = (ventana.clientHeight || innerHeight) + rollo.scrollHeight;
    const velocidad = rapido ? 220 : 46;
    const dur = Math.max(rapido ? 2800 : 9000, Math.round(recorrido / velocidad * 1000));
    const ok = await animarRollo(dur, mio);
    if (!ok || mio !== token) return false;

    if (estilo === 'acierta_abismo') {
      setFase('cierre');
      await espera(rapido ? 2400 : 2200);
      if (mio !== token) return false;
      setFase('pleno');
      root.querySelector('.panel').style.opacity = '';
      await espera(rapido ? 900 : 1400);
      if (mio !== token) return false;
      setFase('circulos');
      root.querySelector('.circulos').classList.add('on');
      await espera(rapido ? 1800 : 1300);
      if (mio !== token) return false;
      setFase('pildora');
      root.querySelector('.pildora').classList.add('on');
      await espera(rapido ? 2600 : 2400);
    } else {
      setFase('cierre1');
      mostrarTarjeta(root.querySelector('.t1'), true);
      await espera(rapido ? 2600 : 2400);
      if (mio !== token) return false;
      mostrarTarjeta(root.querySelector('.t1'), false);
      await espera(rapido ? 280 : 380);
      if (mio !== token) return false;
      setFase('cierre2');
      mostrarTarjeta(root.querySelector('.t2'), true);
      await espera(rapido ? 2600 : 2600);
    }
    if (mio !== token) return false;
    pausa = false;
    const volver = origen === 'vista';
    limpiar();
    origen = '';
    if (volver) volverOpciones();
    return true;
  }

  function play(opts) {
    if (reproduciendo) { token++; limpiar(); }
    return secuencia(opts || {});
  }

  function arrancarPrograma() {
    if (reproduciendo && origen === 'programa') return;
    play({ origen: 'programa', estilo: estiloLeido(), datos: datosLeidos() });
  }

  function engancharHud() {
    const A = api();
    const hud = A && A.St;
    if (!hud || hud.__creditos162 || typeof hud.credits !== 'function') return;
    const orig = hud.credits.bind(hud);
    hud.credits = function () {
      const r = orig.apply(hud, arguments);
      try { arrancarPrograma(); } catch (e) { }
      return r;
    };
    hud.__creditos162 = true;
  }

  function leerFormulario(caja) {
    return {
      roles: caja.querySelector('[name=roles]').value,
      homenaje: caja.querySelector('[name=homenaje]').value,
      cierre1: caja.querySelector('[name=cierre1]').value,
      cierre2: caja.querySelector('[name=cierre2]').value
    };
  }

  function rellenar(caja, estilo, datos) {
    caja.querySelector('[name=estilo]').value = estilo;
    caja.querySelector('[name=roles]').value = datos.roles;
    caja.querySelector('[name=homenaje]').value = datos.homenaje;
    caja.querySelector('[name=cierre1]').value = datos.cierre1;
    caja.querySelector('[name=cierre2]').value = datos.cierre2;
  }

  function ponerEditor() {
    const menu = document.getElementById('menu');
    if (!menu || menu.querySelector('#creditosEd')) return;
    if (!/Opciones/.test(menu.textContent || '')) return;
    const labels = menu.querySelectorAll('label');
    let ancla = null;
    for (const lab of labels) {
      if (/Calidad gráfica/.test(lab.textContent || '')) { ancla = lab.parentElement; break; }
    }
    if (!ancla) {
      for (const lab of labels) {
        if (/Mosca de Antena 3/.test(lab.textContent || '')) { ancla = lab.parentElement; break; }
      }
    }
    if (!ancla || !ancla.parentElement) return;
    css();
    const caja = document.createElement('div');
    caja.id = 'creditosEd';
    caja.innerHTML = '<h3>Créditos finales</h3>'
      + '<label for="creditosEstilo">Estilo</label>'
      + '<select id="creditosEstilo" name="estilo" aria-label="Estilo de créditos"></select>'
      + '<label for="creditosRoles">Cargos y nombres</label>'
      + '<textarea id="creditosRoles" name="roles" spellcheck="false"></textarea>'
      + '<p class="ayuda">Un cargo, debajo los nombres, y una línea en blanco entre bloques.</p>'
      + '<label for="creditosHomenaje">Homenaje y aviso</label>'
      + '<textarea id="creditosHomenaje" name="homenaje" spellcheck="false"></textarea>'
      + '<label for="creditosCierre1">Tarjeta de cierre 1 · producción</label>'
      + '<textarea id="creditosCierre1" name="cierre1" spellcheck="false"></textarea>'
      + '<label for="creditosCierre2">Tarjeta de cierre 2 · copyright y web</label>'
      + '<textarea id="creditosCierre2" name="cierre2" spellcheck="false"></textarea>'
      + '<div class="filaBtn"><button type="button" id="creditosVer">Ver créditos ahora</button><button type="button" class="sec" id="creditosReset">Restaurar por defecto</button></div>';
    const sel = caja.querySelector('[name=estilo]');
    ESTILOS.forEach(([v, txt]) => {
      const o = document.createElement('option');
      o.value = v;
      o.textContent = txt;
      sel.appendChild(o);
    });
    rellenar(caja, estiloLeido(), datosLeidos());
    const parar = (ev) => ev.stopPropagation();
    caja.querySelectorAll('select,textarea,button').forEach((el) => {
      el.addEventListener('pointerdown', parar);
      el.addEventListener('keydown', parar);
      el.addEventListener('click', parar);
    });
    const persistir = () => {
      guardarEstilo(sel.value);
      guardarDatos(leerFormulario(caja));
    };
    caja.addEventListener('input', persistir);
    caja.addEventListener('change', persistir);
    caja.querySelector('#creditosVer').onclick = (ev) => {
      ev.stopPropagation();
      persistir();
      const menuEl = document.getElementById('menu');
      if (menuEl) menuEl.style.visibility = 'hidden';
      play({ origen: 'vista', estilo: sel.value, datos: leerFormulario(caja) });
    };
    caja.querySelector('#creditosReset').onclick = (ev) => {
      ev.stopPropagation();
      const d = restaurar();
      rellenar(caja, d.estilo, d.datos);
    };
    ancla.parentElement.insertBefore(caja, ancla);
  }

  function vigilar() {
    engancharHud();
    ponerEditor();
    if (reproduciendo) sostenerEscena();
    const cred = document.getElementById('credits');
    if (cred && !cred.classList.contains('hidden') && !reproduciendo && document.body.classList.contains('outro')) {
      arrancarPrograma();
    }
  }

  W.__creditos162 = {
    play,
    saltar,
    pausar: (v) => { pausa = v !== false; },
    estilo: estiloLeido,
    setEstilo: guardarEstilo,
    datos: datosLeidos,
    guardar: guardarDatos,
    restaurar,
    estado: () => ({ reproduciendo, fase, estilo: estiloActual, origen }),
    version: '1.62'
  };

  setInterval(() => { try { vigilar(); } catch (e) { } }, 280);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', vigilar);
  else vigilar();
})();
