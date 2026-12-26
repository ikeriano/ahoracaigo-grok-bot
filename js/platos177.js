/* ¡Ahora Caigo! 1.77 · selector de platós internacionales (APAGADOS por defecto). */
(function () {
  'use strict';
  const LS = 'ac177_platoIntl';
  const I = () => window.__ac159 && window.__ac159();
  function cur() { return (window.AC177Platos && AC177Platos.getSaved()) || ''; }
  function apply(id) {
    const X = I(); if (!X || !X.Oe || !X.Oe.studio) return;
    const T = X.T, st = X.Oe.studio, Pe = X.Pe;
    if (!id) { AC177Platos.restoreStudio(st); try { st.refreshNames && st.refreshNames(); } catch (e) { } return; }
    AC177Platos.applyToStudio(st, T, id, Pe);
    try { X.Oe.resetPositions && X.Oe.resetPositions(); } catch (e) { }
    try { X.Oe.startOrbit && X.Oe.startOrbit(new X.V(0, 0, 0), 10.8, 4.8, .5, .06, 1.2); } catch (e) { }
  }
  function hookTheme() {
    const X = I(); if (!X || !X.Oe || X.Oe.__ac177hook) return;
    const orig = X.Oe.setTheme.bind(X.Oe);
    X.Oe.setTheme = function () {
      const r = orig.apply(this, arguments);
      const id = cur();
      const st = X.Oe && X.Oe.studio;
      if (id && st && !(st.__ac177 && st.__ac177Id === id && st.__ac177.group && st.__ac177.group.parent)) {
        setTimeout(() => apply(id), 0);
      }
      return r;
    };
    X.Oe.__ac177hook = true;
  }
  function injectRow() {
    const row = document.getElementById('rowPlato');
    if (!row || row.dataset.ac177) return;
    row.dataset.ac177 = '1';
    const P = window.AC177Platos; if (!P) return;
    const sel = cur();
    /* If an intl plató is on, deselect the default buttons visually */
    if (sel) row.querySelectorAll('button.tbtn').forEach(b => b.classList.remove('sel'));
    P.IDS.forEach(info => {
      const b = document.createElement('button');
      b.className = 'tbtn' + (sel === info.id ? ' sel' : '');
      b.textContent = info.short;
      b.title = info.name;
      b.dataset.v = 'intl-' + info.id;
      b.onclick = ev => {
        ev.stopPropagation();
        try { I().K.play('Tecla'); } catch (e) { }
        P.setSaved(info.id);
        row.querySelectorAll('button.tbtn').forEach(x => x.classList.toggle('sel', x === b));
        apply(info.id);
        const note = row.parentElement && row.parentElement.querySelector('.onote');
        if (note) note.textContent = info.note + ' Opción nueva, copiada de la foto real. El plató clásico no se modifica.';
      };
      row.appendChild(b);
    });
    /* When user picks a classic option, clear intl */
    row.querySelectorAll('button.tbtn').forEach(b => {
      if ((b.dataset.v || '').startsWith('intl-')) return;
      b.addEventListener('click', () => { P.setSaved(''); }, true);
    });
    if (sel) {
      const note = row.parentElement && row.parentElement.querySelector('.onote');
      const info = P.IDS.find(x => x.id === sel);
      if (note && info) note.textContent = info.note + ' Opción nueva, copiada de la foto real.';
    }
  }
  function boot() {
    hookTheme();
    const id = cur();
    if (id) apply(id);
    let moTO = 0;
    const mo = new MutationObserver(() => {
      if (moTO) return;
      moTO = setTimeout(() => { moTO = 0; injectRow(); badge(); }, 80);
    });
    const menu = document.getElementById('menu') || document.documentElement;
    mo.observe(menu, { childList: true, subtree: true });
    injectRow();
    /* version badge — do not observe the whole document (that retriggered
       on every HUD write and fought the menu renderer). */
    const badge = () => document.querySelectorAll('.mver').forEach(e => { if (e.textContent !== 'v1.90') e.textContent = 'v1.90'; });
    badge();
  }
  const iv = setInterval(() => {
    try { const X = I(); if (X && X.Oe && X.Oe.studio && window.AC177Platos) { clearInterval(iv); setTimeout(boot, 250); } } catch (e) { }
  }, 250);
})();
