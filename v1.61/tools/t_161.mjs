// Prueba visual y de reglas de Ahora Caigo 1.61
import puppeteer from 'puppeteer-core';
import fs from 'fs';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const OUT = '/opt/cursor/artifacts';
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync('/workspace/v1.61/shots', { recursive: true });

const errs = [];
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  protocolTimeout: 300000,
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--mute-audio', '--window-size=1280,720']
});
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 720 });
page.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
page.on('console', (m) => {
  if (m.type() === 'error' && !/404|Failed to load resource|Manifest|bad HTTP|favicon|net::ERR/.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 220));
});

await page.evaluateOnNewDocument(() => {
  localStorage.setItem('ac3d_opts', JSON.stringify({ quality: 'baja', gradas: true, publico: true, publicoVol: 0.8, monologo: true }));
  localStorage.setItem('ac_estreno_visto', '1');
  localStorage.setItem('ac_etapa', '2021');
  localStorage.setItem('ac_copro', '0');
  window.__noCabVideo = true;
  window.__noAviso = true;
  window.__noEstreno = true;
  window.__copreForce = false;
  window.__noEleccion = false;
});

await page.goto('http://127.0.0.1:8161/index.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
await page.waitForFunction('document.getElementById("loading") && document.getElementById("loading").classList.contains("hidden")', { timeout: 180000 });
await wait(2000);
await page.mouse.click(640, 400);
await wait(1500);

const menuTxt = await page.evaluate(() => (document.getElementById('menu') || {}).innerText || document.body.innerText);
const hasAdrian = /Adrián/.test(menuTxt + (await page.content()));
const hasArturo = /Arturo/.test(menuTxt);
console.log('MENU Arturo', hasArturo, 'Adrian', hasAdrian);
await page.screenshot({ path: OUT + '/menu_arturo_valls.png' });
await page.screenshot({ path: '/workspace/v1.61/shots/menu_arturo_valls.png' });

// Opciones: etapa y reglas
const openedOpt = await page.evaluate(() => {
  const b = [...document.querySelectorAll('#menu button, #menu .tbtn, button')].find((x) => /Opciones/i.test(x.innerText || ''));
  if (b) { b.click(); return true; }
  try { window.__ac159 && window.__ac159().Je('options'); return true; } catch (e) { return false; }
});
await wait(1200);
const optTxt = await page.evaluate(() => (document.getElementById('menu') || {}).innerText || '');
console.log('OPTIONS snippet', optTxt.slice(0, 400).replace(/\n/g, ' | '));
await page.screenshot({ path: OUT + '/opciones_etapa_2021.png' });

// Volver y jugar programa 2021
await page.evaluate(() => {
  const back = [...document.querySelectorAll('#menu button, button')].find((x) => /Menú|Volver|Atrás/i.test(x.innerText || ''));
  if (back) back.click();
});
await wait(800);
await page.evaluate(() => {
  const jugar = [...document.querySelectorAll('#menu button, button')].find((x) => /^Jugar/i.test((x.innerText || '').trim()) || /Programa completo/i.test(x.innerText || ''));
  if (jugar) jugar.click();
});
await wait(800);
await page.evaluate(() => {
  const p = [...document.querySelectorAll('#menu button, button')].find((x) => /Programa completo/i.test(x.innerText || ''));
  if (p) p.click();
});

// Esperar apertura de Arturo / público
let apertura = false, entrevista = false, bubbleSeen = [];
const t0 = Date.now();
while (Date.now() - t0 < 90000) {
  await wait(700);
  const st = await page.evaluate(() => {
    const b = document.getElementById('bubble');
    const low = document.getElementById('lower3');
    const aud = window.__ac159 && window.__ac159().Oe && window.__ac159().Oe.audience;
    return {
      bub: b && !b.classList.contains('hidden') ? b.innerText : '',
      low: low && !low.classList.contains('hidden') ? low.innerText : '',
      fiel: !!(window.__fiel161Hecho && window.__fiel161Hecho.apertura),
      reac: aud && aud.reaction,
      stats: aud && aud.stats ? aud.stats() : null,
      skip: !document.getElementById('btnSkip').classList.contains('hidden')
    };
  });
  if (st.bub) bubbleSeen.push(st.bub.slice(0, 80));
  if (!apertura && (st.fiel || /Gracias, gracias|haters|aguacate|Arturo/i.test(st.bub + st.low))) {
    apertura = true;
    await wait(600);
    await page.screenshot({ path: OUT + '/arturo_apertura_publico.png' });
    await page.screenshot({ path: '/workspace/v1.61/shots/arturo_apertura_publico.png' });
    console.log('SHOT apertura', st.bub, st.reac, st.stats);
  }
  if (apertura && /Mireia|Hasta ahora|programa número/i.test(st.bub)) {
    entrevista = true;
    await page.screenshot({ path: OUT + '/entrevista_mireia.png' });
    console.log('SHOT entrevista', st.bub);
  }
  if (apertura && Date.now() - t0 > 25000) break;
}

// Forzar reacciones de público para captura si el programa aún no llegó
await page.evaluate(() => {
  try { window.__fiel161 && window.__fiel161.demoPublico('ovacion'); } catch (e) { }
  try {
    const A = window.__ac159 && window.__ac159();
    if (A && A.Oe && A.Oe.audience) A.Oe.audience.react('ovacion', 6);
    if (A && A.Oe && A.Oe.startOrbit) A.Oe.startOrbit({ x: 0, y: 0, z: 0 }, 11, 5.4, 0.3, 0.05, 1);
  } catch (e) { }
});
await wait(900);
await page.screenshot({ path: OUT + '/publico_3d_ovacion.png' });
await page.screenshot({ path: '/workspace/v1.61/shots/publico_3d_ovacion.png' });

await page.evaluate(() => {
  try { window.__fiel161 && window.__fiel161.demoPublico('aplauso'); } catch (e) { }
  try { const A = window.__ac159 && window.__ac159(); A && A.Oe && A.Oe.audience && A.Oe.audience.react('aplauso', 4); } catch (e) { }
});
await wait(700);
await page.screenshot({ path: OUT + '/publico_3d_aplauso_oponente.png' });

await page.evaluate(() => {
  try { window.__fiel161 && window.__fiel161.demoPublico('ooh'); } catch (e) { }
  try { const A = window.__ac159 && window.__ac159(); A && A.Oe && A.Oe.audience && A.Oe.audience.react('ooh', 3); } catch (e) { }
});
await wait(700);
await page.screenshot({ path: OUT + '/publico_3d_caida_ooh.png' });

// Comprobar reglas en el bundle cargado
const rules = await page.evaluate(() => {
  const s = document.querySelector('script[src*="app.js"]');
  return {
    fiel: !!window.__fiel161,
    etapa: localStorage.getItem('ac_etapa'),
    adrianDom: /Adrián/.test(document.body.innerText),
    title: document.title
  };
});
console.log('RULES', rules);
console.log('BURBUJAS', [...new Set(bubbleSeen)].slice(0, 12));
console.log('APERTURA', apertura, 'ENTREVISTA', entrevista);
const realErrs = errs.filter((e) => !/play\(\)|NotAllowed|AbortError|AudioContext/.test(e));
console.log('ERRS', realErrs);
fs.writeFileSync('/workspace/v1.61/t_161.log', JSON.stringify({ apertura, entrevista, rules, errs: realErrs, bubbles: bubbleSeen.slice(0, 20) }, null, 2));
await browser.close();
if (realErrs.length) process.exit(2);
if (!apertura) process.exit(3);
console.log('OK');
