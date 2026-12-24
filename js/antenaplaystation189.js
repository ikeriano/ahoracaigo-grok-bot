/* v1.89 Oficial · 📺 AntenaPlayStation 🆕 INVENTADO · rediseño tipo plataforma de TV
   Sustituye el modal del botón azul inferior «📺 AntenaPlayStation 🆕 INVENTADO» (el botón se conserva).
   Respeta el arreglo del clic fantasma de «Toca para empezar» (historia176.js, captura en fase de captura).
   Pestañas: Programas completos · Especiales · Momentos y vídeos de Iker · Mis programas subidos.
   📤 Subir programa (vídeo del móvil): <input type=file accept=video/* multiple>, título editable, categoría,
   duración y tamaño; se reproduce al momento con URL.createObjectURL. Se guarda en IndexedDB solo si pesa ≤ 50 MB. */
(function () {
  'use strict';
  const W = window, D = document;
  const LIMITE = 50 * 1024 * 1024;
  const CATS = [['programas', 'Programas completos'], ['especiales', 'Especiales'], ['iker', 'Momentos y vídeos de Iker'], ['mios', 'Mis programas subidos']];
  const V = 'videos/';
  const ITEMS = [
    { cat: 'programas', t: 'Programa 1', s: V + 'programa_1.mp4', p: V + 'programa_1.jpg' },
    { cat: 'programas', t: 'Programa 2', s: V + 'programa_2.mp4', p: V + 'programa_2.jpg' },
    { cat: 'programas', t: 'Historia de Arturo', s: V + 'historia_arturo.mp4', p: V + 'historia_arturo.jpg' },
    { cat: 'programas', t: 'Gran estreno', s: V + 'dl_gran_estreno.mp4', p: V + 'dl_gran_estreno.jpg' },
    { cat: 'programas', t: 'Sintonía', s: V + 'sintonia.mp4', p: V + 'sintonia.jpg' },
    { cat: 'especiales', t: 'Especial El Western', img: 'assets/especiales189/el_western.jpg', s: V + 'dl_resumen_duelos.mp4', p: V + 'dl_resumen_duelos.jpg' },
    { cat: 'especiales', t: 'Especial Circo', img: 'assets/especiales189/circo.jpg', s: V + 'primer_virtual_0.mp4', p: V + 'primer_virtual_0.jpg' },
    { cat: 'especiales', t: 'Invasión Alienígena', img: 'assets/especiales189/invasion_alienigena.jpg', s: V + 'primer_virtual_1.mp4', p: V + 'primer_virtual_1.jpg' },
    { cat: 'especiales', t: 'Campeón Edition', img: 'assets/especiales189/campeon_edition_ikeriano_azul.png', s: V + 'dl_quedan_11.mp4', p: V + 'dl_quedan_11.jpg' },
    { cat: 'especiales', t: 'Especial 10 años', img: 'assets/especiales189/10_anos.jpg', s: V + 'iker1111_decimo.mp4', p: V + 'iker1111_decimo.jpg' },
    { cat: 'iker', t: 'Iker · El décimo', s: V + 'iker1111_decimo.mp4', p: V + 'iker1111_decimo.jpg' },
    { cat: 'iker', t: 'Iker · El libro', s: V + 'iker1111_libro.mp4', p: V + 'iker1111_libro.jpg' },
    { cat: 'iker', t: 'Iker · Mali', s: V + 'iker1111_mali.mp4', p: V + 'iker1111_mali.jpg' },
    { cat: 'iker', t: 'Iker · El fundamento', s: V + 'iker1111_fundamento.mp4', p: V + 'iker1111_fundamento.jpg' },
    { cat: 'iker', t: 'Iker · El arroz', s: V + 'iker1111_arroz.mp4', p: V + 'iker1111_arroz.jpg' },
    { cat: 'iker', t: 'Promo de Iker 1', s: V + 'promos_iker/promo_iker_1.mp4', p: V + 'promos_iker/promo_iker_1.jpg' },
    { cat: 'iker', t: 'Promo de Iker 2', s: V + 'promos_iker/promo_iker_2.mp4', p: V + 'promos_iker/promo_iker_2.jpg' },
    { cat: 'iker', t: 'Mejores momentos de Arturo', s: V + 'mejores_arturo.mp4', p: V + 'mejores_arturo.jpg' }
  ];

  const css = D.createElement('style');
  css.textContent = [
    '#aps189{position:fixed;inset:0;z-index:2147482000;background:linear-gradient(160deg,#07163d 0%,#040b22 60%,#02040c 100%);color:#fff;font-family:Arial,Helvetica,sans-serif;display:none;flex-direction:column;overflow:hidden}',
    '#aps189.on{display:flex}',
    '#aps189 .top{display:flex;align-items:center;gap:12px;padding:10px 16px;background:#0006;border-bottom:1px solid #ffffff1a;flex:none}',
    '#aps189 .top img.lg{height:38px;width:auto}',
    '#aps189 .top .nm{font:900 clamp(16px,3.2vh,26px) Arial Black,Arial;letter-spacing:.02em}',
    '#aps189 .top .nm span{font-size:.55em;background:#ffcc00;color:#222;border-radius:6px;padding:2px 6px;margin-left:6px;vertical-align:middle}',
    '#aps189 .top .sp{flex:1}',
    '#aps189 button{font-family:Arial,Helvetica,sans-serif;cursor:pointer}',
    '#aps189 .subir{background:linear-gradient(90deg,#ff8a00,#ffcc00);color:#1a1a1a;border:0;border-radius:22px;padding:9px 16px;font-weight:900;font-size:clamp(12px,2.4vh,17px);box-shadow:0 3px 12px #0008}',
    '#aps189 .cerrar{background:#ffffff22;color:#fff;border:1px solid #fff5;border-radius:22px;padding:8px 14px;font-weight:800;font-size:clamp(12px,2.2vh,16px)}',
    '#aps189 .tabs{display:flex;gap:8px;padding:8px 16px;overflow-x:auto;flex:none}',
    '#aps189 .tabs button{flex:none;background:#ffffff14;color:#dbe6ff;border:1px solid #ffffff26;border-radius:18px;padding:7px 14px;font-weight:800;font-size:clamp(12px,2.2vh,15px)}',
    '#aps189 .tabs button.sel{background:#2f6bff;color:#fff;border-color:#7aa2ff}',
    '#aps189 .body{flex:1;overflow:auto;padding:6px 16px 18px;-webkit-overflow-scrolling:touch}',
    '#aps189 .hero{position:relative;display:flex;align-items:flex-end;gap:14px;min-height:24vh;border-radius:16px;overflow:hidden;background:#0a1f6b center/cover no-repeat;margin-bottom:12px;padding:14px 16px;box-sizing:border-box}',
    '#aps189 .hero:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#02081fcc 0%,#02081f66 60%,#02081f11 100%)}',
    '#aps189 .hero>*{position:relative}',
    '#aps189 .hero h2{margin:0 0 4px;font:900 clamp(18px,4.4vh,38px) Arial Black,Arial;text-shadow:0 2px 8px #000}',
    '#aps189 .hero p{margin:0 0 8px;font-size:clamp(11px,2.2vh,16px);opacity:.9}',
    '#aps189 .hero button{background:#fff;color:#0a1f6b;border:0;border-radius:20px;padding:8px 18px;font-weight:900}',
    '#aps189 h3{margin:12px 0 8px;font:900 clamp(13px,2.6vh,19px) Arial;color:#ffd23a}',
    '#aps189 .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}',
    '#aps189 .card{background:#0c1d4d;border:1px solid #ffffff1f;border-radius:12px;overflow:hidden;cursor:pointer;text-align:left;color:#fff;padding:0;display:flex;flex-direction:column}',
    '#aps189 .card .th{position:relative;aspect-ratio:16/9;background:#06102e center/cover no-repeat;display:flex;align-items:center;justify-content:center}',
    '#aps189 .card .th img.lg{max-width:70%;max-height:70%;object-fit:contain}',
    '#aps189 .card .th .pl{position:absolute;right:6px;bottom:6px;background:#000a;border-radius:50%;width:26px;height:26px;display:flex;align-items:center;justify-content:center;font-size:13px}',
    '#aps189 .card .tx{padding:6px 8px 8px}',
    '#aps189 .card .tt{font-weight:800;font-size:13px;line-height:1.2}',
    '#aps189 .card .mt{font-size:11px;opacity:.75;margin-top:2px}',
    '#aps189 .card input.ed{width:100%;box-sizing:border-box;background:#0006;color:#fff;border:1px solid #fff3;border-radius:6px;padding:3px 5px;font:700 13px Arial}',
    '#aps189 .card select{margin-top:4px;background:#0006;color:#fff;border:1px solid #fff3;border-radius:6px;font-size:12px}',
    '#aps189 .card .del{margin-top:4px;background:#ff3b3b33;color:#ffb3b3;border:1px solid #ff3b3b66;border-radius:6px;font-size:11px;padding:2px 6px}',
    '#aps189 .vacio{padding:18px;border:2px dashed #ffffff33;border-radius:14px;text-align:center;opacity:.9}',
    '#aps189 .nota{font-size:12px;opacity:.8;margin:8px 0}',
    '#aps189 .aviso{background:#ffcc0022;border:1px solid #ffcc0066;border-radius:10px;padding:6px 10px;font-size:12px;margin:6px 0}',
    '#aps189Player{position:fixed;inset:0;z-index:2147482500;background:#000;display:none;align-items:center;justify-content:center}',
    '#aps189Player.on{display:flex}',
    '#aps189Player video{width:100%;height:100%;object-fit:contain;background:#000}',
    '#aps189Player .cerrar{position:absolute;right:14px;top:12px;z-index:2;background:#ffffffee;color:#0a1f6b;border:0;border-radius:22px;padding:9px 18px;font:900 16px Arial}',
    '#aps189Player .tit{position:absolute;left:16px;top:14px;color:#fff;font:800 16px Arial;text-shadow:0 2px 6px #000;max-width:70vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
  ].join('\n');
  D.head.appendChild(css);

  /* ---------- IndexedDB (solo metadatos + archivo si ≤ 50 MB) ---------- */
  function db() {
    return new Promise((res, rej) => {
      if (!W.indexedDB) return rej(new Error('sin IndexedDB'));
      const r = indexedDB.open('aps189', 1);
      r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains('mios')) d.createObjectStore('mios', { keyPath: 'id' }); };
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
  }
  async function dbAll() { try { const d = await db(); return await new Promise((res) => { const q = d.transaction('mios').objectStore('mios').getAll(); q.onsuccess = () => res(q.result || []); q.onerror = () => res([]); }); } catch (e) { return []; } }
  async function dbPut(o) { try { const d = await db(); await new Promise((res) => { const q = d.transaction('mios', 'readwrite').objectStore('mios').put(o); q.onsuccess = res; q.onerror = res; }); } catch (e) { } }
  async function dbDel(id) { try { const d = await db(); await new Promise((res) => { const q = d.transaction('mios', 'readwrite').objectStore('mios').delete(id); q.onsuccess = res; q.onerror = res; }); } catch (e) { } }

  let mios = []; // {id, titulo, cat, size, dur, guardado, url, blob?, soloSesion}
  let cargado = false;
  async function cargarMios() {
    if (cargado) return; cargado = true;
    const rows = await dbAll();
    rows.sort((a, b) => (a.fecha || 0) - (b.fecha || 0));
    rows.forEach(r => { mios.push({ id: r.id, titulo: r.titulo, cat: r.cat || 'mios', size: r.size, dur: r.dur, guardado: !!r.blob, blob: r.blob || null, url: r.blob ? URL.createObjectURL(r.blob) : null, soloSesion: !r.blob }); });
  }

  const fmtSize = (b) => b >= 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';
  const fmtDur = (s) => { if (!isFinite(s) || s <= 0) return ''; s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  function duracion(url) {
    return new Promise((res) => {
      const v = D.createElement('video'); v.preload = 'metadata'; v.muted = true;
      const fin = (x) => { v.removeAttribute('src'); try { v.load(); } catch (e) { } res(x); };
      v.onloadedmetadata = () => fin(v.duration); v.onerror = () => fin(0);
      setTimeout(() => fin(0), 8000);
      v.src = url;
    });
  }

  /* ---------- UI ---------- */
  let root = null, tab = 'programas', aviso = '';
  function montar() {
    if (root) return root;
    root = D.createElement('div'); root.id = 'aps189';
    root.innerHTML = '<div class="top"><img class="lg" alt="" src="aps/antenaps_logo_512.png" onerror="this.style.display=\'none\'"><div class="nm">AntenaPlayStation <span>🆕 INVENTADO</span></div><div class="sp"></div>' +
      '<button type="button" class="subir">📤 Subir programa (vídeo del móvil)</button><button type="button" class="cerrar">✕ Cerrar</button></div>' +
      '<div class="tabs"></div><div class="body"></div>' +
      '<input type="file" accept="video/*" multiple class="file" style="display:none">';
    const tabs = root.querySelector('.tabs');
    CATS.forEach(([id, txt]) => { const b = D.createElement('button'); b.type = 'button'; b.dataset.t = id; b.textContent = txt; b.onclick = (e) => { e.stopPropagation(); tab = id; pintar(); }; tabs.appendChild(b); });
    root.querySelector('.cerrar').onclick = (e) => { e.stopPropagation(); cerrar(); };
    root.querySelector('.subir').onclick = (e) => { e.stopPropagation(); root.querySelector('.file').click(); };
    root.querySelector('.file').onchange = (e) => { subir(Array.from(e.target.files || [])); e.target.value = ''; };
    root.addEventListener('pointerdown', (e) => e.stopPropagation());
    D.body.appendChild(root);
    return root;
  }

  function tarjeta(it) {
    const c = D.createElement('button'); c.type = 'button'; c.className = 'card';
    const fondo = it.p || it.img || '';
    c.innerHTML = '<div class="th"' + (fondo && !it.img ? ' style="background-image:url(\'' + fondo + '\')"' : '') + '>' + (it.img ? '<img class="lg" alt="" src="' + it.img + '">' : (it.mio && !it.p ? '<img class="lg" alt="" src="aps/antenaps_simbolo_512.png">' : '')) + '<span class="pl">▶</span></div><div class="tx"><div class="tt"></div><div class="mt"></div></div>';
    c.querySelector('.tt').textContent = it.t || it.titulo;
    c.querySelector('.mt').textContent = it.mt || '';
    c.onclick = (e) => { e.stopPropagation(); if (it.url || it.s) reproducir(it.url || it.s, it.t || it.titulo); };
    return c;
  }

  function pintar() {
    if (!root) return;
    root.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('sel', b.dataset.t === tab));
    const body = root.querySelector('.body'); body.innerHTML = '';
    if (aviso) { const a = D.createElement('div'); a.className = 'aviso'; a.textContent = aviso; body.appendChild(a); }
    if (tab !== 'mios') {
      const lista = ITEMS.filter(i => i.cat === tab);
      if (tab === 'programas') {
        const h = D.createElement('div'); h.className = 'hero'; h.style.backgroundImage = "url('videos/programa_1.jpg')";
        h.innerHTML = '<div><h2>¡Ahora Caigo! · Programa 1</h2><p>Destacado de hoy · Programas completos</p><button type="button">▶ Reproducir</button></div>';
        h.querySelector('button').onclick = (e) => { e.stopPropagation(); reproducir(V + 'programa_1.mp4', 'Programa 1'); };
        body.appendChild(h);
      }
      const t = D.createElement('h3'); t.textContent = CATS.find(c => c[0] === tab)[1]; body.appendChild(t);
      const g = D.createElement('div'); g.className = 'grid';
      lista.forEach(it => g.appendChild(tarjeta(it)));
      body.appendChild(g);
    } else {
      const t = D.createElement('h3'); t.textContent = 'Mis programas subidos'; body.appendChild(t);
      const n = D.createElement('div'); n.className = 'nota'; n.textContent = 'Los vídeos de más de 50 MB se reproducen al momento desde el selector (mientras la app esté abierta) para no llenar la memoria del móvil.'; body.appendChild(n);
      if (!mios.length) {
        const v = D.createElement('div'); v.className = 'vacio'; v.innerHTML = 'Todavía no has subido ningún programa.<br>Pulsa <b>📤 Subir programa (vídeo del móvil)</b> para elegir vídeos .mp4 o .webm de tu dispositivo.';
        const b = D.createElement('button'); b.type = 'button'; b.className = 'subir'; b.style.marginTop = '10px'; b.textContent = '📤 Subir programa (vídeo del móvil)';
        b.onclick = (e) => { e.stopPropagation(); root.querySelector('.file').click(); };
        v.appendChild(D.createElement('br')); v.appendChild(b); body.appendChild(v); return;
      }
      const g = D.createElement('div'); g.className = 'grid';
      mios.forEach(m => {
        const c = D.createElement('div'); c.className = 'card';
        c.innerHTML = '<div class="th"><img class="lg" alt="" src="aps/antenaps_simbolo_512.png"><span class="pl">▶</span></div><div class="tx"></div>';
        const tx = c.querySelector('.tx');
        const inp = D.createElement('input'); inp.className = 'ed'; inp.type = 'text'; inp.value = m.titulo; inp.setAttribute('aria-label', 'Título');
        inp.onchange = () => { m.titulo = inp.value.trim() || m.titulo; inp.value = m.titulo; if (m.guardado || m.soloSesion) dbPut(registro(m)); };
        inp.onclick = (e) => e.stopPropagation();
        const mt = D.createElement('div'); mt.className = 'mt';
        mt.textContent = [fmtDur(m.dur), fmtSize(m.size), m.guardado ? 'guardado en el móvil' : (m.url ? 'solo esta sesión' : 'vuelve a subirlo para verlo')].filter(Boolean).join(' · ');
        const sel = D.createElement('select'); sel.setAttribute('aria-label', 'Categoría');
        [['mios', 'Mis programas'], ['programas', 'Programa completo'], ['especiales', 'Especial'], ['iker', 'Momento de Iker']].forEach(([v, x]) => { const o = D.createElement('option'); o.value = v; o.textContent = x; if ((m.cat || 'mios') === v) o.selected = true; sel.appendChild(o); });
        sel.onclick = (e) => e.stopPropagation();
        sel.onchange = () => { m.cat = sel.value; dbPut(registro(m)); };
        const del = D.createElement('button'); del.type = 'button'; del.className = 'del'; del.textContent = '🗑 Quitar';
        del.onclick = (e) => { e.stopPropagation(); if (m.url && m.blob) try { URL.revokeObjectURL(m.url); } catch (x) { } mios = mios.filter(x => x !== m); dbDel(m.id); pintar(); };
        tx.appendChild(inp); tx.appendChild(mt); tx.appendChild(sel); tx.appendChild(D.createElement('br')); tx.appendChild(del);
        c.querySelector('.th').onclick = (e) => { e.stopPropagation(); if (m.url) reproducir(m.url, m.titulo); else { aviso = 'Este programa pesaba más de 50 MB y no se guardó: vuelve a subirlo con «📤 Subir programa» para verlo.'; pintar(); } };
        g.appendChild(c);
      });
      body.appendChild(g);
    }
  }
  function registro(m) { const r = { id: m.id, titulo: m.titulo, cat: m.cat || 'mios', size: m.size, dur: m.dur || 0, fecha: m.fecha || Date.now() }; if (m.guardado && m.blob) r.blob = m.blob; return r; }

  async function subir(files) {
    if (!files.length) return;
    await cargarMios();
    let grandes = 0, n = 0;
    for (const f of files) {
      if (!(/^video\//.test(f.type) || /\.(mp4|webm|m4v|mov|3gp|mkv)$/i.test(f.name))) continue;
      const url = URL.createObjectURL(f);
      const m = { id: 'm' + Date.now() + '_' + Math.random().toString(36).slice(2, 7), titulo: f.name.replace(/\.[^.]+$/, ''), cat: 'mios', size: f.size, dur: 0, url, fecha: Date.now(), guardado: false, blob: null };
      if (f.size <= LIMITE) { m.guardado = true; m.blob = f; } else { grandes++; m.soloSesion = true; }
      mios.push(m); n++;
      await dbPut(registro(m));
      duracion(url).then(d => { m.dur = d; dbPut(registro(m)); if (tab === 'mios') pintar(); });
    }
    aviso = n ? ('✅ ' + n + (n === 1 ? ' vídeo añadido' : ' vídeos añadidos') + ' a «Mis programas subidos».' + (grandes ? ' ' + grandes + (grandes === 1 ? ' pesa' : ' pesan') + ' más de 50 MB: se reproduce al momento desde el selector, sin guardarlo, para no llenar la memoria del móvil.' : '')) : 'No se reconoció ningún vídeo.';
    tab = 'mios'; pintar();
  }

  let player = null;
  function reproducir(src, titulo) {
    if (!player) {
      player = D.createElement('div'); player.id = 'aps189Player';
      player.innerHTML = '<div class="tit"></div><button type="button" class="cerrar">✕ Cerrar</button><video controls playsinline></video>';
      player.querySelector('.cerrar').onclick = (e) => { e.stopPropagation(); cerrarPlayer(); };
      player.addEventListener('pointerdown', (e) => e.stopPropagation());
      D.body.appendChild(player);
    }
    const v = player.querySelector('video'); v.src = src; player.querySelector('.tit').textContent = titulo || '';
    player.classList.add('on'); v.play().catch(() => { });
  }
  function cerrarPlayer() { if (!player) return; const v = player.querySelector('video'); try { v.pause(); } catch (e) { } v.removeAttribute('src'); try { v.load(); } catch (e) { } player.classList.remove('on'); }

  async function abrir() {
    montar(); root.classList.add('on');
    await cargarMios(); pintar();
    const b = D.getElementById('apsMenuBtn'); if (b) b.dataset.aps189 = '1';
  }
  function cerrar() {
    cerrarPlayer();
    if (root) root.classList.remove('on');
    const b = D.getElementById('apsMenuBtn'); if (b) b.style.visibility = '';
  }

  /* Intercepta el botón azul inferior antes de que abra el modal antiguo */
  D.addEventListener('click', (e) => {
    const b = e.target && e.target.closest && e.target.closest('#apsMenuBtn');
    if (!b) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    abrir();
  }, true);

  W.__aps189 = { abrir, cerrar, subir, mios: () => mios.map(m => ({ titulo: m.titulo, size: m.size, guardado: m.guardado, dur: m.dur, cat: m.cat })), tab: (t) => { if (t) { tab = t; pintar(); } return tab; }, abierto: () => !!(root && root.classList.contains('on')) };
})();
