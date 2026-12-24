/* v1.62 · Rótulo de la trampilla y faldón de promo de la etapa 2021.
   El círculo se parte: la mitad izquierda se queda y la derecha se abre
   para descubrir la banda azul. Al cerrar, las dos mitades vuelven a juntarse.
   Las promos de casting y público suben desde abajo, centradas. */
(function () {
  const W = window;
  const HOLD_MS = 3000;
  const etapaId = () => { try { return localStorage.getItem('ac_etapa') || '2021'; } catch (e) { return '2021'; } };
  const es2021 = () => etapaId() === '2021';
  const api = () => { try { return W.__ac159 ? W.__ac159() : null; } catch (e) { return null; } };

  let root = null, tituloEl = null, subEl = null, barraEl = null;
  let promoEl = null;
  let cola = [], ocupado = false, token = 0;
  let ultimoRival = 0, ultimaPromo = 0, promoTurno = 0;
  let vistoPill = '', vistoOp = '', vistoCentral = '';

  const PROMOS = [
    {
      cab: 'Si quieres venir de público',
      url: 'antena3.com/ahora-caigo',
      tel: '905 446 303',
      legal: 'Plazas limitadas. Consulta las condiciones en antena3.com'
    },
    {
      cab: 'Para venir a concursar',
      url: 'antena3.com/ahora-caigo/casting',
      tel: '905 446 303',
      legal: 'Mayores de 18 años. Bases del casting en antena3.com/ahora-caigo/casting'
    }
  ];

  function css() {
    if (document.getElementById('faldon162css')) return;
    const s = document.createElement('style');
    s.id = 'faldon162css';
    s.textContent = `
#faldon162{position:fixed;left:max(18px,env(safe-area-inset-left));bottom:max(78px,14%);
z-index:18;pointer-events:none;height:62px}
#faldon162 .fila{display:flex;align-items:center;height:58px;opacity:0;transform:scale(.42);
transform-origin:29px 50%}
#faldon162 .fila,#faldon162 .barra,#faldon162 .txt,#faldon162 .costura{transition:none}
#faldon162 .mitad{position:relative;width:29px;height:58px;overflow:hidden;flex:0 0 29px;z-index:2;
filter:drop-shadow(0 3px 6px rgba(0,16,40,.35))}
#faldon162 .mitad i{position:absolute;top:0;width:58px;height:58px;border-radius:50%;
background:
  radial-gradient(circle at 30% 24%,#ffffff 0 8%,#f7fdff 16%,#d4f6ff 32%,#7ad4f4 50%,#2a96cc 70%,#0d4f86 86%,#08325c 100%);
box-shadow:inset 0 2px 4px rgba(255,255,255,.98),inset 0 -7px 10px rgba(0,28,64,.42),
inset 0 0 0 1.5px rgba(255,255,255,.92),0 0 0 1px rgba(180,230,255,.35)}
#faldon162 .izq i{left:0}
#faldon162 .der i{right:0;left:auto}
#faldon162 .izq:after,#faldon162 .der:after{content:"";position:absolute;top:9px;width:14px;height:8px;border-radius:50%;
background:rgba(255,255,255,.92);z-index:1;pointer-events:none}
#faldon162 .izq:after{left:12px}
#faldon162 .der:after{right:8px;left:auto;width:10px;height:6px;opacity:.75}
#faldon162 .costura{position:absolute;top:5px;bottom:5px;width:2px;z-index:3;pointer-events:none;
background:linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,.98) 18%,rgba(12,58,104,.72) 50%,rgba(230,248,255,.95) 82%,rgba(255,255,255,0))}
#faldon162 .izq .costura{right:-1px}
#faldon162 .der .costura{left:-1px}
#faldon162.abre .costura,#faldon162.cierra .costura{opacity:0}
#faldon162 .barra{height:46px;width:0;overflow:hidden;flex:0 0 auto;margin:0 -2px;
background:
  linear-gradient(180deg,rgba(255,255,255,.46) 0%,rgba(255,255,255,.12) 24%,rgba(255,255,255,0) 46%,rgba(4,24,64,.18) 100%),
  linear-gradient(180deg,rgba(14,78,162,.52) 0%,rgba(36,138,208,.40) 50%,rgba(10,64,148,.54) 100%);
border-top:1.5px solid rgba(255,255,255,.98);border-bottom:1.5px solid rgba(255,255,255,.96);
box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 -1px 0 rgba(190,236,255,.28);z-index:1}
#faldon162 .txt{display:flex;flex-direction:column;justify-content:center;height:100%;padding:0 16px;
opacity:0;white-space:nowrap;clip-path:inset(0 100% 0 0)}
#faldon162 .txt b{font:800 clamp(15px,1.8vw,21px)/1.05 Arial,Helvetica,sans-serif;color:#fff;
text-shadow:0 1px 2px rgba(0,10,30,.7)}
#faldon162 .txt span{font:600 clamp(9px,1.15vw,12px)/1.15 Arial,Helvetica,sans-serif;color:#fff;
letter-spacing:.12em;text-transform:uppercase;opacity:.92;text-shadow:0 1px 2px rgba(0,10,30,.65)}
#faldon162 .txt span:empty{display:none}
#promo162{position:fixed;left:50%;bottom:0;z-index:19;pointer-events:none;width:min(78vw,640px);
transform:translate(-50%,110%);transition:transform .42s cubic-bezier(.2,.8,.2,1)}
#promo162.on{transform:translate(-50%,0)}
#promo162 .caja{position:relative;margin:0 0 max(10px,env(safe-area-inset-bottom));border-radius:16px;overflow:hidden;
box-shadow:0 8px 22px rgba(0,0,0,.4)}
#promo162 .cab{background:linear-gradient(#0d3f96,#082864);color:#fff;text-align:center;
font:700 clamp(13px,1.6vw,17px)/1.2 Arial,Helvetica,sans-serif;padding:7px 18px 6px}
#promo162 .cuerpo{background:linear-gradient(#7fe7ff,#3ec4f0);color:#fff;text-align:center;padding:8px 18px 7px}
#promo162 .cuerpo b{display:block;font:800 clamp(16px,2vw,22px)/1.15 Arial,Helvetica,sans-serif;
text-shadow:0 1px 2px rgba(0,40,80,.35)}
#promo162 .cuerpo span{display:block;margin-top:2px;font:800 clamp(14px,1.7vw,18px)/1.1 Arial,Helvetica,sans-serif}
#promo162 .legal{background:#e8f7ff;color:#1a3a66;text-align:center;font:600 9px/1.2 Arial,Helvetica,sans-serif;padding:3px 10px 4px}
#promo162 .bola{position:absolute;left:-8px;top:50%;width:46px;height:46px;margin-top:-23px;border-radius:50%;
background:radial-gradient(circle at 32% 28%,#fff 0 8%,#c8f8ff 22%,#4ec8f2 58%,#1478b4 100%);
box-shadow:inset 0 2px 3px #fff,0 0 0 1.5px rgba(255,255,255,.85),0 0 10px rgba(90,210,255,.5)}
#promo162 .bola:after{content:"";position:absolute;left:10px;top:8px;width:15px;height:8px;border-radius:50%;background:rgba(255,255,255,.85)}
@media (max-width:700px){
#faldon162{bottom:max(64px,12%)}
#faldon162 .fila{height:50px;transform-origin:25px 50%}
#faldon162 .mitad{width:25px;height:50px;flex-basis:25px}
#faldon162 .mitad i{width:50px;height:50px}
#faldon162 .barra{height:40px}
#promo162{width:min(92vw,640px)}
}
`;
    document.head.appendChild(s);
  }

  function montar() {
    if (root) return root;
    css();
    root = document.createElement('div');
    root.id = 'faldon162';
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = '<div class="fila"><div class="mitad izq"><i></i><b class="costura"></b></div><div class="barra"><div class="txt"><b></b><span></span></div></div><div class="mitad der"><i></i><b class="costura"></b></div></div>';
    document.body.appendChild(root);
    tituloEl = root.querySelector('.txt b');
    subEl = root.querySelector('.txt span');
    barraEl = root.querySelector('.barra');
    return root;
  }

  function montarPromo() {
    if (promoEl) return promoEl;
    css();
    promoEl = document.createElement('div');
    promoEl.id = 'promo162';
    promoEl.setAttribute('aria-hidden', 'true');
    promoEl.innerHTML = '<div class="caja"><div class="bola"></div><div class="cab"></div><div class="cuerpo"><b></b><span></span></div><div class="legal"></div></div>';
    document.body.appendChild(promoEl);
    return promoEl;
  }

  function tituloCase(txt) {
    return String(txt || '').replace(/\s+/g, ' ').trim().replace(/(^|[\s/'-])(\S)/g, (_, a, b) => a + b.toUpperCase());
  }

  function menuVisible() {
    const menu = document.getElementById('menu');
    if (!menu || menu.classList.contains('hidden')) return false;
    return getComputedStyle(menu).display !== 'none' && menu.childElementCount > 0;
  }

  function espera(ms) { return new Promise((r) => setTimeout(r, ms)); }

  function easeOut(k) { return 1 - Math.pow(1 - k, 3); }
  function easeIn(k) { return k * k * (3 - 2 * k); }

  function animar(ms, paso) {
    return new Promise((resolve) => {
      const t0 = performance.now();
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / ms);
        paso(k);
        if (k < 1) requestAnimationFrame(tick);
        else resolve();
      };
      requestAnimationFrame(tick);
    });
  }

  function filaEl() { return root.querySelector('.fila'); }
  function txtEl() { return root.querySelector('.txt'); }

  function ponerFila(op, sc) {
    const fila = filaEl();
    fila.style.opacity = String(op);
    fila.style.transform = 'scale(' + sc + ')';
  }

  function ponerTexto(op, corte) {
    const txt = txtEl();
    txt.style.opacity = String(op);
    txt.style.clipPath = 'inset(0 ' + corte + '% 0 0)';
  }

  function anchoBarra() {
    const txt = root.querySelector('.txt');
    const previo = txt.style.cssText;
    txt.style.opacity = '1';
    txt.style.clipPath = 'none';
    barraEl.style.width = 'max-content';
    const w = Math.ceil(txt.getBoundingClientRect().width + 8);
    barraEl.style.width = '0px';
    txt.style.cssText = previo;
    return Math.max(168, Math.min(w, Math.floor(innerWidth * 0.72)));
  }

  function reposo() {
    if (!root) return;
    root.classList.remove('pop', 'abre', 'texto', 'cierra', 'clic', 'fuera');
    barraEl.style.width = '0px';
    ponerFila(0, 0.42);
    ponerTexto(0, 100);
    root.querySelectorAll('.costura').forEach((c) => { c.style.opacity = '1'; });
  }

  async function ciclo(item) {
    const mio = ++token;
    montar();
    tituloEl.textContent = tituloCase(item.titulo);
    subEl.textContent = item.sub || '';
    reposo();
    const ancho = anchoBarra();
    root.classList.add('pop');
    await animar(240, (k) => {
      const e = easeOut(k);
      ponerFila(e, 0.42 + 0.58 * e + Math.sin(k * Math.PI) * 0.06);
    });
    if (mio !== token) return;
    ponerFila(1, 1);
    await espera(340);
    if (mio !== token) return;
    root.classList.add('abre');
    root.querySelectorAll('.costura').forEach((c) => { c.style.opacity = '0'; });
    await animar(420, (k) => { barraEl.style.width = Math.round(ancho * easeOut(k)) + 'px'; });
    if (mio !== token) return;
    barraEl.style.width = ancho + 'px';
    root.classList.add('texto');
    await animar(280, (k) => {
      const e = easeOut(k);
      ponerTexto(e, Math.round(100 * (1 - e)));
    });
    if (mio !== token) return;
    ponerTexto(1, 0);
    await espera(item.hold || HOLD_MS);
    if (mio !== token) return;
    await animar(140, (k) => { ponerTexto(1 - k, 0); });
    if (mio !== token) return;
    root.classList.remove('texto');
    root.classList.add('cierra');
    root.classList.remove('abre');
    await animar(340, (k) => { barraEl.style.width = Math.round(ancho * (1 - easeIn(k))) + 'px'; });
    if (mio !== token) return;
    barraEl.style.width = '0px';
    root.querySelectorAll('.costura').forEach((c) => { c.style.opacity = '1'; });
    root.classList.add('clic');
    await animar(180, (k) => { ponerFila(1, 1 + Math.sin(k * Math.PI) * 0.06); });
    if (mio !== token) return;
    ponerFila(1, 1);
    root.classList.add('fuera');
    await animar(200, (k) => { ponerFila(1 - k, 1 - 0.55 * k); });
    if (mio !== token) return;
    reposo();
  }

  async function cicloPromo(item) {
    const mio = ++token;
    montarPromo();
    promoEl.querySelector('.cab').textContent = item.cab;
    promoEl.querySelector('.cuerpo b').textContent = item.url;
    promoEl.querySelector('.cuerpo span').textContent = item.tel;
    promoEl.querySelector('.legal').textContent = item.legal;
    promoEl.classList.remove('on');
    void promoEl.offsetWidth;
    promoEl.classList.add('on');
    await espera(item.hold || 6000);
    if (mio !== token) return;
    promoEl.classList.remove('on');
    await espera(440);
  }

  async function bombear() {
    if (ocupado) return;
    ocupado = true;
    while (cola.length) {
      const item = cola.shift();
      try {
        if (item.promo) await cicloPromo(item);
        else await ciclo(item);
      } catch (e) { }
    }
    ocupado = false;
  }

  function puede() {
    if (!es2021()) return false;
    const loading = document.getElementById('loading');
    if (loading && !loading.classList.contains('hidden')) return false;
    if (menuVisible()) return false;
    return true;
  }

  function mostrar(titulo, sub, hold) {
    if (!puede()) return;
    const t = String(titulo || '').trim();
    if (!t) return;
    const item = { titulo: t, sub: String(sub || '').trim(), hold: hold || HOLD_MS };
    const clave = item.titulo + '|' + item.sub;
    if (cola.some((x) => !x.promo && x.titulo + '|' + x.sub === clave)) return;
    cola.push(item);
    bombear();
  }

  function mostrarPromo(i, hold) {
    if (!puede()) return;
    const p = PROMOS[(i == null ? promoTurno : i) % PROMOS.length];
    if (i == null) promoTurno++;
    cola.push({ promo: true, cab: p.cab, url: p.url, tel: p.tel, legal: p.legal, hold: hold || 6000 });
    bombear();
  }

  function ocultarPills() {
    const low = document.getElementById('lower3');
    if (!low) return;
    low.querySelectorAll('.pill').forEach((p) => { p.style.visibility = 'hidden'; });
  }

  function nombreDePill(txt) {
    const t = String(txt || '').replace(/\s+/g, ' ').trim();
    if (!t) return '';
    return t.split('·')[0].trim();
  }

  function rivalNombre(n) {
    try {
      const Pe = api() && api().Pe;
      if (Pe && Pe.rival) return Pe.rival(n) || '';
    } catch (e) { }
    return '';
  }

  function centralNombre() {
    try {
      const Pe = api() && api().Pe;
      if (Pe && Pe.central) return Pe.central || '';
    } catch (e) { }
    return '';
  }

  function promoEntreRondas() {
    const ahora = Date.now();
    if (ahora - ultimaPromo < 28000) return;
    ultimaPromo = ahora;
    mostrarPromo();
  }

  function vigilar() {
    if (!es2021()) return;
    if (menuVisible()) {
      if (root) reposo();
      if (promoEl) promoEl.classList.remove('on');
      cola.length = 0;
      token++;
      ocupado = false;
      return;
    }
    const loading = document.getElementById('loading');
    if (loading && !loading.classList.contains('hidden')) return;
    montar();

    const low = document.getElementById('lower3');
    const pill = low && low.querySelector('.pill span');
    const pillTxt = pill ? (pill.textContent || '').trim() : '';
    if (pillTxt && pillTxt !== vistoPill) {
      vistoPill = pillTxt;
      ocultarPills();
      const nom = nombreDePill(pillTxt);
      const central = centralNombre();
      const bubble = document.getElementById('bubble');
      const hint = (document.getElementById('hint') || {}).textContent || '';
      const ahora = ((bubble && !bubble.classList.contains('hidden') ? bubble.innerText : '') + ' ' + hint);
      const mAhora = /oponente número\s*(\d+)/i.exec(ahora);
      if (mAhora) ultimoRival = +mAhora[1];
      if (central && nom && nom.toLowerCase() === String(central).toLowerCase()) {
        mostrar(nom, 'CONCURSANTE CENTRAL');
      } else if (ultimoRival) {
        mostrar(nom || rivalNombre(ultimoRival), 'OPONENTE N.º ' + ultimoRival);
      } else if (nom) {
        mostrar(nom, '');
      }
    }
    if (!pillTxt) vistoPill = '';

    const bubble = document.getElementById('bubble');
    const hint = (document.getElementById('hint') || {}).textContent || '';
    const txt = ((bubble && !bubble.classList.contains('hidden') ? bubble.innerText : '') + ' ' + hint).trim();

    const mOp = /oponente número\s*(\d+)/i.exec(txt);
    if (mOp && vistoOp !== mOp[1]) {
      vistoOp = mOp[1];
      ultimoRival = +mOp[1];
      const nom = rivalNombre(ultimoRival);
      if (nom) mostrar(nom, 'OPONENTE N.º ' + ultimoRival);
    }

    const central = centralNombre();
    if (central && /concursante del centro|programa número|concursante central/i.test(txt) && vistoCentral !== central) {
      vistoCentral = central;
      mostrar(central, 'CONCURSANTE CENTRAL');
    }

    if (/hasta luego|qué lástima|se despide|cae a|ha caído|siguiente ronda|cambiamos de ronda/i.test(txt)) promoEntreRondas();
    if (/elige (una )?huella|a quién retas|siguiente oponente|elige (a )?un oponente/i.test(txt)) promoEntreRondas();
  }

  W.__faldon162 = {
    mostrar,
    promo: promoEntreRondas,
    mostrarPromo,
    version: '1.62',
    estado: () => ({
      on: !!(root && (root.classList.contains('pop') || root.classList.contains('abre'))),
      titulo: tituloEl ? tituloEl.textContent : '',
      sub: subEl ? subEl.textContent : '',
      cola: cola.length,
      promo: !!(promoEl && promoEl.classList.contains('on'))
    })
  };

  setInterval(() => { try { vigilar(); } catch (e) { } }, 280);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', vigilar);
  else vigilar();
})();
