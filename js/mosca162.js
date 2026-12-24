/* v1.62 · Moscas de Antena 3 en la esquina inferior derecha.
   Tres estilos en CSS/SVG, sin tocar el plató 3D:
   origami (2013-14), tricolor con destello (2014) y blanca con etiquetas (2017-25).
   Auto: origami en las etapas clásicas y blanca en 2021. */
(function () {
  const W = window;
  const KEY = 'ac_mosca';
  const CICLO_MS = 22000;
  const ESTILOS = [
    ['auto', 'Auto (por etapa)'],
    ['origami', '2013–2014 Origami + Cristal HD'],
    ['tricolor', '2014 Tricolor con destello'],
    ['blanca', '2017–2025 Blanca + etiquetas'],
    ['clasica_apk', 'Clásica APK (Antena 3 + HD)']
  ];

  let root = null, fase = 'fuera', timer = 0, ciclo = 0, ultimoPulso = 0;
  let estiloPedido = leer(), estiloVisto = '';

  function leer() {
    try {
      const v = localStorage.getItem(KEY) || 'auto';
      return ESTILOS.some((e) => e[0] === v) ? v : 'auto';
    } catch (e) { return 'auto'; }
  }

  function guardar(v) {
    estiloPedido = v;
    try { localStorage.setItem(KEY, v); } catch (e) { }
    aplicarEstilo(true);
  }

  function etapaId() {
    try { return localStorage.getItem('ac_etapa') || '2021'; } catch (e) { return '2021'; }
  }

  function estiloEfectivo() {
    if (estiloPedido === 'clasica_apk') return 'clasica_apk';
    if (estiloPedido !== 'auto') return estiloPedido;
    return etapaId() === '2021' ? 'blanca' : 'origami';
  }

  // Logo real de Antena 3 (3 pétalos curvados): el mismo PNG blanco que ya trae el APK (aps/logos/antena3_blanco_v2.png).
  const LOGO_A3 = 'assets/mosca/antena3_blanco.png';
  function logoPaths(fill) {
    const f = fill || ['#fff', '#fff', '#fff'];
    const url = new URL(LOGO_A3, document.baseURI).href;
    const m = 'style="mask-image:url(\'' + url + '\');-webkit-mask-image:url(\'' + url + '\');mask-size:100% 100%;-webkit-mask-size:100% 100%;mask-repeat:no-repeat;-webkit-mask-repeat:no-repeat"';
    return '<g ' + m + '>' +
      '<rect x="-5" y="-5" width="55" height="68" fill="' + f[0] + '"/>' +
      '<rect x="50" y="-5" width="55" height="68" fill="' + f[1] + '"/>' +
      '<rect x="-5" y="63" width="110" height="30" fill="' + f[2] + '"/>' +
      '</g>';
  }

  function logoUrl() { return new URL(LOGO_A3, document.baseURI).href; }

  function css() {
    if (document.getElementById('mosca162css')) return;
    const s = document.createElement('style');
    s.id = 'mosca162css';
    s.textContent = `
#mosca162{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));
z-index:26;pointer-events:none;opacity:0;transition:opacity .45s ease}
#mosca162.on{opacity:1}
#mosca162 .pieza{display:none;position:relative}
#mosca162.estilo-origami .pieza-origami,
#mosca162.estilo-tricolor .pieza-tricolor,
#mosca162.estilo-blanca .pieza-blanca{display:block}
#mosca162 svg{display:block;overflow:visible}

/* 2014 tricolor */
#mosca162 .pieza-tricolor{width:54px;height:48px;opacity:0;filter:none;transition:opacity .5s ease, filter .5s ease}
#mosca162.estilo-tricolor.color .pieza-tricolor{opacity:1;filter:none}
#mosca162.estilo-tricolor.agua .pieza-tricolor{opacity:.5;filter:grayscale(1) brightness(1.65) contrast(.72)}
#mosca162 .pieza-tricolor .brillo{opacity:0}
#mosca162.estilo-tricolor.shine .pieza-tricolor .brillo{opacity:1}
#mosca162.estilo-tricolor.shine .pieza-tricolor .barra{animation:moscaBarridoX .7s linear forwards}
#mosca162.estilo-tricolor.shine .pieza-tricolor{filter:drop-shadow(0 0 3px rgba(255,220,140,.8))}
#mosca162.estilo-tricolor.shine.entra .pieza-tricolor .barra{animation-duration:.6s}
@keyframes moscaBarridoX{from{transform:translateX(-10px) skewX(-18deg)}to{transform:translateX(120px) skewX(-18deg)}}

/* 2013-14 origami + cristal HD */
#mosca162 .pieza-origami{width:156px;height:66px}
#mosca162 .origami-escena{position:absolute;right:26px;bottom:0;width:68px;height:60px;perspective:220px}
#mosca162 .cinta-svg{position:absolute;inset:0;width:68px;height:60px;overflow:visible}
#mosca162 .pliegue{opacity:0;transform-box:fill-box;transform-origin:50% 50%}
#mosca162.estilo-origami.arma .pliegue{animation:moscaPliegue 1.45s ease forwards}
#mosca162.estilo-origami.arma .p2{animation-delay:.08s}
#mosca162.estilo-origami.arma .p3{animation-delay:.16s}
@keyframes moscaPliegue{
0%{opacity:0;transform:translate(-8px,-18px) rotate(-42deg) scale(.45)}
28%{opacity:1;transform:translate(-2px,-6px) rotate(-16deg) scale(1)}
62%{opacity:1;transform:translate(3px,4px) rotate(14deg) scale(1.04)}
100%{opacity:0;transform:translate(6px,12px) rotate(0) scale(.72)}}
#mosca162 .cristal{position:absolute;right:0;bottom:0;width:60px;height:54px;opacity:0;transform:scale(.86);
filter:drop-shadow(0 0 5px rgba(255,196,90,.55))}
#mosca162.estilo-origami.cristal .cristal{opacity:1;transform:scale(1);transition:opacity .45s ease, transform .45s ease}
#mosca162 .cristal .vidrio{opacity:.82}
#mosca162 .oreja,#mosca162 .hd{position:absolute;bottom:12px;opacity:0;transition:opacity .6s ease}
#mosca162 .oreja{right:96px;width:22px;height:22px;color:rgba(255,255,255,.9)}
#mosca162 .hd{right:0;bottom:16px;font:800 13px/1 Arial,sans-serif;letter-spacing:.04em;color:rgba(255,255,255,.7);
text-shadow:0 0 4px rgba(255,255,255,.3)}
#mosca162.estilo-origami .hd{right:1px}
#mosca162.estilo-origami.cristal .hd{opacity:.78}
#mosca162.estilo-origami.orejaon .oreja{opacity:.82}
#mosca162 .cristal .brillo{opacity:0}
#mosca162.estilo-origami.shine .cristal .brillo{opacity:1}
#mosca162.estilo-origami.shine .cristal .barra{animation:moscaBarridoDiag 1.05s ease-in-out forwards}
@keyframes moscaBarridoDiag{from{transform:translate(-34px,-28px) rotate(32deg)}to{transform:translate(48px,42px) rotate(32deg)}}

/* 2017-25 blanca + etiquetas */
#mosca162 .pieza-blanca{width:176px;height:58px}
#mosca162 .blanca-logo{position:absolute;right:0;bottom:0;width:52px;height:48px;opacity:0;transform:translateY(4px);z-index:2;
transition:opacity .55s ease, transform .55s ease;filter:drop-shadow(0 1px 1px rgba(0,0,0,.45))}
#mosca162.estilo-blanca.dentro .blanca-logo{opacity:1;transform:none}
#mosca162 .pista{position:absolute;right:50px;bottom:8px;width:122px;height:30px;overflow:hidden;z-index:1}
#mosca162 .badges{position:absolute;right:0;top:1px;height:28px;display:flex;align-items:center;gap:4px;
transform:translateX(112%);transition:transform .58s cubic-bezier(.2,.75,.2,1)}
#mosca162.estilo-blanca.fuera .badges{transform:translateX(0)}
#mosca162.estilo-blanca.mini .pista{opacity:0;transition:opacity .28s ease}
#mosca162 .badge{height:26px;min-width:26px;border-radius:4px;display:flex;align-items:center;justify-content:center;
font:800 12px/1 Arial,sans-serif;color:#fff;box-shadow:0 1px 2px #0006}
#mosca162 .badge.tp{background:#1f9d3a;border-radius:7px;min-width:28px}
#mosca162 .badge.oido,#mosca162 .badge.dual{background:#111;padding:0 6px}
#mosca162 .badge.oido svg{width:16px;height:16px;color:#fff}
#mosca162 .badge.dual{letter-spacing:.04em;font-size:11px}
#mosca162 .edad-mini{position:absolute;right:-1px;bottom:-1px;width:16px;height:16px;border-radius:4px;background:#1f9d3a;
color:#fff;font:800 8px/16px Arial,sans-serif;text-align:center;opacity:0;transform:scale(.35);
transition:opacity .35s ease, transform .35s ease;z-index:3}
#mosca162.estilo-blanca.mini .edad-mini{opacity:1;transform:scale(1)}

#moscaSel{flex-wrap:wrap}
#moscaSel select{flex:1;min-width:220px;max-width:100%;font:800 12px Arial,Roboto,sans-serif;color:#fff;background:#14328cd9;
border:2px solid #5f8fdf;border-radius:12px;padding:7px 8px}
@media (max-width:700px){
#mosca162 .pieza-tricolor{width:42px;height:38px}
#mosca162 .pieza-origami{width:128px;height:54px}
#mosca162 .pieza-blanca{width:150px;height:52px}
#mosca162 .pista{width:104px;right:44px}
}
`;
    document.head.appendChild(s);
  }

  function orejaSvg() {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.2 3.2c-3.3 0-6 2.6-6 5.9v1.4c0 .7-.5 1.3-1.2 1.5A2.4 2.4 0 0 0 6.6 16c.2 1.7 1.6 3 3.4 3h.6v1.3c0 .8.6 1.4 1.4 1.4h.7v-1.6h-.5a.4.4 0 0 1-.4-.4V16h-1.8A1.6 1.6 0 0 1 8.4 14.4c0-.7.4-1.2 1-1.5.8-.4 1.3-1.2 1.3-2.1V9.1a3.5 3.5 0 0 1 7 0v.7h1.7V9.1c0-3.3-2.7-5.9-6.2-5.9z"/><path fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" d="M16.2 13.2c1.6.7 1.7 3.4.1 4.3"/></svg>`;
  }

  function html() {
    const tri = logoPaths(['url(#a3izq)', 'url(#a3der)', 'url(#a3baj)']);
    const cristal = logoPaths(['rgba(255,232,160,.92)', 'rgba(255,186,78,.88)', 'rgba(240,128,42,.9)']);
    const blanca = logoPaths(['#fff', '#fff', '#fff']);
    return `
      <div class="pieza pieza-tricolor">
        <svg viewBox="0 0 100 87" aria-hidden="true">
          <defs>
            <linearGradient id="a3izq" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd24a"/><stop offset="1" stop-color="#ffb000"/></linearGradient>
            <linearGradient id="a3der" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a1a"/><stop offset="1" stop-color="#f07800"/></linearGradient>
            <linearGradient id="a3baj" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef6a12"/><stop offset="1" stop-color="#d44500"/></linearGradient>
            <mask id="a3clipTri" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="87"><image href="${logoUrl()}" x="0" y="0" width="100" height="87" preserveAspectRatio="none"/></mask>
            <linearGradient id="a3shine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="rgba(255,255,255,0)"/><stop offset=".42" stop-color="rgba(255,255,255,.2)"/><stop offset=".5" stop-color="#fff"/><stop offset=".58" stop-color="rgba(255,255,255,.2)"/><stop offset="1" stop-color="rgba(255,255,255,0)"/></linearGradient>
          </defs>
          ${tri}
          <g mask="url(#a3clipTri)" class="brillo"><rect class="barra" x="-36" y="-8" width="18" height="110" fill="url(#a3shine)"/></g>
        </svg>
      </div>
      <div class="pieza pieza-origami">
        <div class="oreja">${orejaSvg()}</div>
        <div class="hd">HD</div>
        <div class="origami-escena">
          <svg class="cinta-svg" viewBox="0 0 80 70" aria-hidden="true">
            <polygon class="pliegue p1" points="6,10 38,4 34,24 4,28" fill="#ffe08a"/>
            <polygon class="pliegue p2" points="38,4 74,12 68,30 34,24" fill="#ff9a18"/>
            <polygon class="pliegue p3" points="4,28 34,24 68,30 40,52 10,46" fill="#ef6a00"/>
          </svg>
          <svg class="cristal" viewBox="0 0 100 87" aria-hidden="true">
            <defs>
              <mask id="a3clipCri" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="87"><image href="${logoUrl()}" x="0" y="0" width="100" height="87" preserveAspectRatio="none"/></mask>
              <linearGradient id="a3shine2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="rgba(255,255,255,0)"/><stop offset=".5" stop-color="rgba(255,255,255,.92)"/><stop offset="1" stop-color="rgba(255,255,255,0)"/></linearGradient>
              <linearGradient id="a3hielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(255,255,255,.55)"/><stop offset="1" stop-color="rgba(255,255,255,0)"/></linearGradient>
            </defs>
            <g class="vidrio">${cristal}</g>
            <g mask="url(#a3clipCri)" class="brillo"><rect class="barra" x="10" y="-20" width="16" height="140" fill="url(#a3shine2)"/></g>
          </svg>
        </div>
      </div>
      <div class="pieza pieza-blanca">
        <div class="pista">
          <div class="badges">
            <div class="badge tp">TP</div>
            <div class="badge oido">${orejaSvg()}</div>
            <div class="badge dual">DUAL</div>
          </div>
        </div>
        <div class="blanca-logo">
          <svg viewBox="0 0 100 87" aria-hidden="true">${blanca}</svg>
          <div class="edad-mini">TP</div>
        </div>
      </div>`;
  }

  function montar() {
    if (root) return root;
    css();
    root = document.createElement('div');
    root.id = 'mosca162';
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = html();
    document.body.appendChild(root);
    aplicarEstilo(false);
    return root;
  }

  function clasesAnim() {
    return ['color', 'agua', 'shine', 'entra', 'arma', 'cristal', 'orejaon', 'dentro', 'fuera', 'mini'];
  }

  function aplicarEstilo(reiniciar) {
    montar();
    const est = estiloEfectivo();
    const vieja = est === 'clasica_apk';
    document.body.classList.toggle('mosca-vieja', vieja);
    if (vieja) { estiloVisto = est; root.classList.remove('on'); return; }
    if (!reiniciar && est === estiloVisto) return;
    estiloVisto = est;
    root.classList.remove('estilo-origami', 'estilo-tricolor', 'estilo-blanca', ...clasesAnim());
    root.classList.add('estilo-' + est, 'on');
    ciclo++;
    if (est === 'tricolor') golpeTricolor(true);
    else if (est === 'origami') golpeOrigami(true);
    else golpeBlanca(true);
  }

  function esperar(ms) { return new Promise((r) => { timer = setTimeout(r, ms); }); }

  function setTri(nombre) {
    fase = nombre;
    if (!root) return;
    root.classList.remove('color', 'agua', 'shine', 'entra');
    if (nombre === 'color' || nombre === 'shine' || nombre === 'entra') root.classList.add('color');
    if (nombre === 'shine' || nombre === 'entra') root.classList.add('shine');
    if (nombre === 'entra') root.classList.add('entra');
    if (nombre === 'agua') root.classList.add('agua');
  }

  async function golpeTricolor(entra) {
    const token = ++ciclo;
    root.classList.add('on');
    setTri('color');
    if (entra) {
      await esperar(280);
      if (token !== ciclo) return;
      setTri('shine');
      root.classList.add('entra');
      await esperar(600);
    } else {
      await esperar(500);
      if (token !== ciclo) return;
      setTri('shine');
      await esperar(700);
    }
    if (token !== ciclo) return;
    setTri('color');
    await esperar(entra ? 180 : 1200);
    if (token !== ciclo) return;
    setTri('agua');
  }

  async function golpeOrigami(entra) {
    const token = ++ciclo;
    fase = 'origami';
    root.classList.remove('arma', 'cristal', 'shine', 'orejaon');
    root.classList.add('on');
    if (entra) {
      root.classList.add('arma');
      await esperar(1450);
      if (token !== ciclo) return;
    }
    root.classList.add('cristal');
    await esperar(280);
    if (token !== ciclo) return;
    root.classList.add('shine');
    await esperar(1400);
    if (token !== ciclo) return;
    root.classList.remove('shine');
    root.classList.add('orejaon');
    await esperar(2200);
    if (token !== ciclo) return;
    root.classList.remove('orejaon');
  }

  async function golpeBlanca(entra) {
    const token = ++ciclo;
    fase = 'blanca';
    root.classList.remove('dentro', 'fuera', 'mini');
    root.classList.add('on');
    await esperar(entra ? 40 : 200);
    if (token !== ciclo) return;
    root.classList.add('dentro');
    await esperar(700);
    if (token !== ciclo) return;
    root.classList.add('fuera');
    await esperar(2800);
    if (token !== ciclo) return;
    root.classList.remove('fuera');
    await esperar(480);
    if (token !== ciclo) return;
    root.classList.add('mini');
  }

  let enPartida = false, animInicioHecha = false, animFinHecha = false, momento = '';
  let corteVisto = '', ultimoCorte = 0;
  function pulso(opts) {
    const forzado = !!(opts && opts.forzar === true);
    if (!forzado && momento !== 'inicio' && momento !== 'fin' && momento !== 'publi') return;
    const ahora = Date.now();
    if (ahora - ultimoPulso < 2500) return;
    ultimoPulso = ahora;
    const est = estiloEfectivo();
    if (est === 'tricolor') golpeTricolor(false);
    else if (est === 'origami') golpeOrigami(false);
    else golpeBlanca(false);
  }

  let visto = { txt: '', revela: '' };
  function vigilar() {
    const loading = document.getElementById('loading');
    if (loading && !loading.classList.contains('hidden')) return;
    montar();
    estiloPedido = leer();
    aplicarEstilo(false);
    const menu = document.getElementById('menu');
    const enMenu = !menu || !(menu.classList.contains('hidden') || menu.style.display === 'none');
    if (enMenu) {
      if (enPartida) { enPartida = false; animInicioHecha = false; animFinHecha = false; corteVisto = ''; }
    } else if (!enPartida) {
      enPartida = true;
      if (!animInicioHecha) { animInicioHecha = true; momento = 'inicio'; fase = 'arranque'; pulso({ forzar: true }); momento = ''; }
    }
    if (enPartida) {
      const cred = document.getElementById('credits');
      const credOn = !!((cred && !cred.classList.contains('hidden')) || /creditos1(62|88)-on/.test(document.body.className));
      const tb = (((document.getElementById('toast') || {}).innerText || '') + ' ' + ((document.getElementById('bubble') || {}).innerText || ''));
      if (!animFinHecha && (credOn || /Has ganado|fin del programa|despedida/i.test(tb))) {
        animFinHecha = true; momento = 'fin'; pulso({ forzar: true }); momento = '';
      }
      // v1.89: publicidad (ida o vuelta de anuncios): un pulso por corte, con enfriamiento de 8 s
      let corte = '';
      const RE_PUB = /nos vamos a publicidad|pausa publicitaria|\bpublicidad\b|volvemos en|ya estamos de vuelta/i;
      if (RE_PUB.test(tb)) corte = 'txt:' + tb.trim().slice(0, 60);
      if (!corte) {
        const divs = document.querySelectorAll('body div');
        for (let k = 0; k < divs.length; k++) {
          const d = divs[k];
          if (d.children.length > 3 || d.closest('#menu')) continue;
          const t = (d.textContent || '').trim();
          if (t.length > 60 || !RE_PUB.test(t)) continue;
          if (d.offsetParent === null && getComputedStyle(d).position !== 'fixed') continue;
          corte = 'div:' + t; break;
        }
      }
      if (!corte) {
        try { const X = W.__ac159 && W.__ac159(); const scr = X && (X.screen || (X.Oe && X.Oe.screen)); if (scr === 'publicidad') corte = 'pantalla:publicidad'; } catch (x) { }
      }
      if (corte) {
        if (corte !== corteVisto && Date.now() - ultimoCorte > 8000) {
          corteVisto = corte; ultimoCorte = Date.now();
          momento = 'publi'; pulso({ forzar: true }); momento = '';
        }
      } else corteVisto = '';
    }
    ponerSelector();
    const bubble = document.getElementById('bubble');
    const hint = (document.getElementById('hint') || {}).textContent || '';
    const toastEl = document.getElementById('toast');
    const toast = toastEl && !toastEl.classList.contains('hidden') ? (toastEl.innerText || '') : '';
    const txt = ((bubble && !bubble.classList.contains('hidden') ? bubble.innerText : '') + ' ' + hint).trim();
    if (txt && txt !== visto.txt) {
      visto.txt = txt;
      /* v1.89: sin pulso a mitad de programa */
    }
    if (toast && toast !== visto.revela) {
      visto.revela = toast;
      /* v1.89: sin pulso a mitad de programa (el final lo gestiona vigilar) */
    }
  }

  function ponerSelector() {
    const menu = document.getElementById('menu');
    if (!menu || menu.querySelector('#moscaSel')) return;
    const labels = menu.querySelectorAll('label');
    let calidad = null;
    for (const lab of labels) {
      if (/Calidad gráfica/.test(lab.textContent || '')) { calidad = lab.parentElement; break; }
    }
    if (!calidad) {
      for (const lab of labels) {
        if (/Pantalla completa/.test(lab.textContent || '')) { calidad = lab.parentElement; break; }
      }
    }
    if (!calidad || !calidad.parentElement) return;
    const row = document.createElement('div');
    row.className = 'orow';
    row.id = 'moscaSel';
    const lab = document.createElement('label');
    lab.textContent = '📺 Mosca de Antena 3';
    const sel = document.createElement('select');
    sel.setAttribute('aria-label', 'Mosca de Antena 3');
    ESTILOS.forEach(([v, txt]) => {
      const o = document.createElement('option');
      o.value = v;
      o.textContent = txt;
      if (v === estiloPedido) o.selected = true;
      sel.appendChild(o);
    });
    sel.onclick = (ev) => ev.stopPropagation();
    sel.onchange = (ev) => {
      ev.stopPropagation();
      guardar(sel.value);
    };
    row.appendChild(lab);
    row.appendChild(sel);
    calidad.parentElement.insertBefore(row, calidad);
  }

  W.__mosca162 = {
    pulso,
    estado: () => fase,
    estilo: () => estiloEfectivo(),
    pedido: () => estiloPedido,
    setEstilo: guardar,
    version: '1.62'
  };

  setInterval(() => { try { vigilar(); } catch (e) { } }, 280);
  // v1.89: sin repetición cíclica; la mosca se anima solo al inicio y al final de cada programa.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', vigilar);
  else vigilar();
})();
