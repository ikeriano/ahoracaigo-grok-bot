/* v1.62 · Grafismo de la elección del central en las etapas clásicas (2011–feb 2021).
   Retratos, caja de pregunta, crono dorado SS:CC y letras en 3D. La etapa 2021 no lo usa. */
(function () {
  const W = window;
  const COLORES = ['#e94b3c', '#3c8de9', '#3cbf6a', '#f0a020', '#9b59d0', '#e85aa0', '#20b2aa', '#d35400', '#5d6dde', '#c0392b', '#16a085'];
  const etapaId = () => { try { return localStorage.getItem('ac_etapa') || '2021'; } catch (e) { return '2021'; } };
  const esClasica = () => etapaId() !== '2021';

  let root = null, raf = 0, montadoPara = null;
  let flashHasta = {}, vistoBot = {};

  function css() {
    if (document.getElementById('tableta162css')) return;
    const s = document.createElement('style');
    s.id = 'tableta162css';
    s.textContent = `
#elec .ecol,#elec .eclock{display:none!important}
body.tableta162 #panel{visibility:hidden!important}
#tableta162{position:fixed;inset:0;z-index:16;pointer-events:none;font-family:Arial,Helvetica,sans-serif}
#tableta162 .izq{position:absolute;left:max(4px,env(safe-area-inset-left));top:54px;bottom:124px;
display:flex;flex-direction:column;justify-content:space-between;width:108px}
#tableta162 .abajo{position:absolute;left:116px;right:12px;bottom:max(6px,env(safe-area-inset-bottom));
display:flex;justify-content:space-evenly;align-items:flex-end;height:96px}
#tableta162 .retrato{position:relative;width:100px;height:86px;flex:0 0 auto}
#tableta162 .cara{position:absolute;left:50%;top:0;width:62px;height:62px;margin-left:-31px;border-radius:50%;
border:2px solid #ff4ad2;box-shadow:0 0 0 1px #7a1468,0 0 8px rgba(255,70,210,.45);
background:#1a1030 center/cover no-repeat;overflow:hidden}
#tableta162 .cara canvas{display:block;width:100%;height:100%}
#tableta162 .placa{position:absolute;left:2px;right:2px;bottom:0;min-width:0;max-width:none;
padding:2px 4px 3px;background:linear-gradient(#163a86,#07183f);border:1.5px solid #fff;
clip-path:polygon(7px 0,calc(100% - 7px) 0,100% 7px,100% calc(100% - 7px),calc(100% - 7px) 100%,7px 100%,0 calc(100% - 7px),0 7px);
color:#fff;font:800 9px/1.05 Arial,Helvetica,sans-serif;letter-spacing:.03em;text-align:center;
text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#tableta162 .retrato.flash .cara{border-width:4px;border-color:#ff6ae0;
box-shadow:0 0 0 2px #fff,0 0 14px 3px rgba(255,80,220,.95)}
#tableta162 .retrato.fuera{display:none}
#tableta162 .retrato.gana{position:fixed;left:50%;bottom:max(8px,env(safe-area-inset-bottom));
width:108px;height:118px;margin-left:-54px;z-index:3;transform:scale(1.06)}
#tableta162 .retrato.gana .cara{width:84px;height:84px;margin-left:-42px;border-width:5px;border-color:#ff5ad8;
box-shadow:0 0 0 2px #fff,0 0 18px 4px rgba(255,70,210,.95)}
#tableta162 .retrato.gana .placa{left:0;right:0;font-size:11px;padding:3px 8px}
#tableta162 .pregunta{position:absolute;left:50%;bottom:112px;transform:translateX(-50%);
width:min(78vw,760px);min-height:52px;padding:8px 78px 8px 28px;box-sizing:border-box;
background:linear-gradient(#12182a,#070b16);color:#fff;
border-top:4px solid #f0c14a;border-bottom:4px solid #c8921e;
box-shadow:inset 0 1px 0 #ffe7a0,inset 0 -1px 0 #8a6410,0 4px 12px rgba(0,0,0,.45);
font:700 clamp(13px,1.7vw,18px)/1.25 Arial,Helvetica,sans-serif;text-align:center;
text-shadow:0 1px 2px rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center}
#tableta162 .pregunta:before,#tableta162 .pregunta:after{content:"";position:absolute;top:-4px;bottom:-4px;width:22px;
background:linear-gradient(#f6d56a,#b8860b 55%,#f3d27a); }
#tableta162 .pregunta:before{left:-16px;clip-path:polygon(100% 0,100% 100%,0 100%,38% 72%,8% 50%,38% 28%,0 0)}
#tableta162 .pregunta:after{right:-16px;clip-path:polygon(0 0,62% 0,100% 28%,70% 50%,100% 72%,62% 100%,0 100%)}
#tableta162 .crono{position:absolute;right:-6px;top:-28px;width:92px;height:34px;
clip-path:polygon(22% 0,100% 0,100% 100%,0 100%);
background:linear-gradient(180deg,#fff1b0 0%,#f0c14a 38%,#c8921e 72%,#f6dc86 100%);
box-shadow:inset 0 1px 0 #fff6d0,inset 0 -2px 0 #8a6410;
display:flex;align-items:center;justify-content:center;
color:#111;font:900 20px/1 Arial,Helvetica,sans-serif;letter-spacing:.04em}
#tableta162 .letras{position:absolute;left:50%;bottom:172px;transform:translateX(-50%);
display:flex;gap:6px;justify-content:center;align-items:center;min-height:46px}
#tableta162 .teja{width:40px;height:40px;border-radius:4px;display:flex;align-items:center;justify-content:center;
background:linear-gradient(#3d78e8,#163f9a);color:#fff;font:900 22px/1 Arial,Helvetica,sans-serif;
border:3px solid #f0c14a;box-shadow:inset 0 2px 0 rgba(255,255,255,.35),inset 0 -3px 0 rgba(0,0,0,.28),0 3px 0 #8a6410,0 5px 8px rgba(0,0,0,.4);
opacity:0;transform:translateY(8px) scale(.7)}
#tableta162 .teja.on{opacity:1;transform:none;transition:opacity .12s ease,transform .16s cubic-bezier(.2,1.4,.3,1)}
#tableta162 .teja.hueco{visibility:hidden;width:16px;border:0;background:none;box-shadow:none}
#tableta162 .final{display:none;min-width:min(52vw,420px);padding:8px 22px;background:linear-gradient(#163a86,#07183f);
border:4px solid #f0c14a;box-shadow:inset 0 0 0 1px #ffe7a0,0 4px 12px rgba(0,0,0,.45);
color:#fff;font:900 clamp(18px,2.4vw,28px)/1 Arial,Helvetica,sans-serif;letter-spacing:.08em;text-align:center;
text-transform:uppercase;text-shadow:0 1px 2px #000}
#tableta162.revelado .teja{display:none}
#tableta162.revelado .final{display:block}
#tableta162.revelado .pregunta{bottom:148px}
#tableta162.revelado .letras{bottom:210px}
#tableta162.revelado .abajo{visibility:hidden}
#tableta162 .tecleo{position:absolute;left:50%;bottom:228px;transform:translateX(-50%);
color:#fff;font:800 13px/1 Arial,Helvetica,sans-serif;letter-spacing:.12em;text-shadow:0 1px 2px #000;min-height:16px}
@media (max-width:700px){
#tableta162 .izq{width:78px;top:48px;bottom:104px}
#tableta162 .retrato{width:74px;height:72px}
#tableta162 .cara{width:48px;height:48px;margin-left:-24px}
#tableta162 .placa{min-width:58px;max-width:68px;font-size:8px}
#tableta162 .abajo{left:74px;height:78px}
#tableta162 .pregunta{bottom:90px;width:min(86vw,760px);padding-right:70px;font-size:13px}
#tableta162 .letras{bottom:150px}
#tableta162 .teja{width:30px;height:30px;font-size:16px}
#tableta162 .crono{width:78px;height:30px;font-size:16px;top:-24px}
#tableta162 .tecleo{bottom:196px}
}
`;
    document.head.appendChild(s);
  }

  function sscc(seg) {
    const total = Math.max(0, Math.round((Number(seg) || 0) * 100));
    const ss = Math.min(99, Math.floor(total / 100));
    const cs = total % 100;
    return String(ss).padStart(2, '0') + ':' + String(cs).padStart(2, '0');
  }

  function caraCanvas(nombre, color) {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(48, 40, 8, 64, 64, 70);
    grd.addColorStop(0, '#ffe7d2');
    grd.addColorStop(0.45, color);
    grd.addColorStop(1, '#1a1028');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    g.fillStyle = 'rgba(255,255,255,.18)';
    g.beginPath(); g.ellipse(64, 118, 46, 28, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#f3d2b8';
    g.beginPath(); g.arc(64, 58, 28, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#2a1a14';
    g.beginPath(); g.ellipse(64, 36, 30, 16, 0, Math.PI, 0); g.fill();
    g.fillStyle = '#1a120e';
    g.beginPath(); g.arc(54, 56, 3.2, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(74, 56, 3.2, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#8a4a3a'; g.lineWidth = 2;
    g.beginPath(); g.arc(64, 66, 8, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.92)';
    g.font = '900 22px Arial';
    g.textAlign = 'center';
    g.fillText(String(nombre || '?').slice(0, 1).toUpperCase(), 64, 112);
    return c;
  }

  function retrato(i, nombre) {
    const el = document.createElement('div');
    el.className = 'retrato';
    el.dataset.i = String(i);
    const cara = document.createElement('div');
    cara.className = 'cara';
    cara.appendChild(caraCanvas(nombre, COLORES[i % COLORES.length]));
    const placa = document.createElement('div');
    placa.className = 'placa';
    placa.textContent = String(nombre || '').toUpperCase();
    el.appendChild(cara);
    el.appendChild(placa);
    return el;
  }

  function montar(nombres) {
    css();
    if (root) root.remove();
    root = document.createElement('div');
    root.id = 'tableta162';
    const izq = document.createElement('div');
    izq.className = 'izq';
    const abajo = document.createElement('div');
    abajo.className = 'abajo';
    nombres.forEach((nom, i) => {
      (i < 5 ? izq : abajo).appendChild(retrato(i, nom));
    });
    root.innerHTML = '';
    root.appendChild(izq);
    root.appendChild(abajo);
    const letras = document.createElement('div');
    letras.className = 'letras';
    const final = document.createElement('div');
    final.className = 'final';
    letras.appendChild(final);
    const pregunta = document.createElement('div');
    pregunta.className = 'pregunta';
    const texto = document.createElement('span');
    texto.className = 'q';
    const crono = document.createElement('div');
    crono.className = 'crono';
    crono.textContent = '00:00';
    pregunta.appendChild(texto);
    pregunta.appendChild(crono);
    const tecleo = document.createElement('div');
    tecleo.className = 'tecleo';
    root.appendChild(letras);
    root.appendChild(pregunta);
    root.appendChild(tecleo);
    document.body.appendChild(root);
    document.body.classList.add('tableta162');
    flashHasta = {};
    vistoBot = {};
    montadoPara = nombres.join('|');
  }

  function desmontar() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (root) root.remove();
    root = null;
    montadoPara = null;
    document.body.classList.remove('tableta162');
  }

  function estado() {
    return W.__elec162 || null;
  }

  function nombresDe(elec) {
    const st = estado();
    if (st && st.nombres && st.nombres.length === 11) return st.nombres;
    return [...elec.querySelectorAll('.ecard b')].map((b) => b.textContent || '');
  }

  function pintarLetras(respuesta, t, limite) {
    const box = root.querySelector('.letras');
    const final = box.querySelector('.final');
    const palabra = String(respuesta || '').toUpperCase();
    if (final.dataset.w !== palabra) {
      [...box.querySelectorAll('.teja')].forEach((n) => n.remove());
      [...palabra].forEach((ch) => {
        const teja = document.createElement('div');
        teja.className = 'teja' + (ch === ' ' ? ' hueco' : '');
        teja.textContent = ch === ' ' ? '' : ch;
        box.insertBefore(teja, final);
      });
      final.dataset.w = palabra;
      final.textContent = palabra;
    }
    const letras = [...palabra].filter((ch) => ch !== ' ');
    const paso = Math.max(0.18, Math.min(0.42, (limite * 0.55) / Math.max(1, letras.length)));
    let vistas = Math.floor(Math.max(0, t) / paso);
    [...box.querySelectorAll('.teja')].forEach((teja) => {
      if (teja.classList.contains('hueco')) { teja.classList.add('on'); return; }
      if (vistas > 0) { teja.classList.add('on'); vistas--; }
    });
  }

  function tick() {
    raf = 0;
    const elec = document.getElementById('elec');
    if (!elec || !esClasica()) { desmontar(); return; }
    const nombres = nombresDe(elec);
    if (nombres.length !== 11) { raf = requestAnimationFrame(tick); return; }
    if (!root || montadoPara !== nombres.join('|')) montar(nombres);
    const st = estado() || {};
    const fase = st.fase || 'intro';
    const t = Number(st.t) || 0;
    const limite = W.__elecLim || 20;
    root.querySelector('.pregunta .q').textContent = st.pregunta || '';
    root.querySelector('.crono').textContent = sscc(fase === 'intro' ? 0 : t);
    if (st.respuesta) pintarLetras(st.respuesta, fase === 'resultado' ? 99 : t, limite);

    const bots = st.bots || [];
    const ahora = performance.now();
    bots.forEach((tb, i) => {
      if (tb == null || t < tb || vistoBot[i]) return;
      vistoBot[i] = true;
      flashHasta[i] = ahora + 700;
    });
    if (st.tiempoJugador != null && !vistoBot[0]) {
      vistoBot[0] = true;
      flashHasta[0] = ahora + 700;
    }

    const ganador = fase === 'resultado' ? st.ganador : -1;
    root.querySelectorAll('.retrato').forEach((el) => {
      const i = +el.dataset.i;
      el.classList.toggle('flash', !!(flashHasta[i] && ahora < flashHasta[i]) && ganador < 0);
      if (ganador >= 0) {
        el.classList.toggle('fuera', i !== ganador);
        el.classList.toggle('gana', i === ganador);
        el.classList.remove('flash');
      }
    });
    root.classList.toggle('revelado', fase === 'resultado');

    const kb = document.getElementById('kb');
    const tecleo = root.querySelector('.tecleo');
    if (fase === 'pregunta' && kb && kb.value) tecleo.textContent = kb.value.toUpperCase();
    else tecleo.textContent = '';

    raf = requestAnimationFrame(tick);
  }

  function vigilar() {
    const elec = document.getElementById('elec');
    if (elec && esClasica()) {
      if (!raf) raf = requestAnimationFrame(tick);
    } else if (root) desmontar();
  }

  W.__tableta162 = {
    version: '1.62',
    activa: () => !!root,
    estado: () => estado()
  };

  setInterval(() => { try { vigilar(); } catch (e) { } }, 120);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', vigilar);
  else vigilar();
})();
