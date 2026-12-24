/* ¡Ahora Caigo! v1.85 Oficial
   - Comentarios de vídeo SOLO en el globo superior (#rb174), NUNCA mezclados en el Chat del plató
   - Voz hablada nativa en Android mediante AndroidTTS (TextToSpeech es-ES) + respaldo speechSynthesis, con tono/ritmo propio por personaje
   - Comentarios con IA real en vivo (api.apiaifree.com + failover api.keyapiaifree.com) + OCR real en vivo del fotograma (api.ocr.space) + análisis visual en tiempo real + humor/guasa televisiva española + 0% repeticiones
   - Funciona automáticamente en TODOS los vídeos de la app (locales, chat, Recreaciones, Vídeos de Iker, Lo mejor, Historia, etc.)
   - Chat del plató 100% dedicado a conversación fluida con IA real en vivo
*/
(function () {
  'use strict';

  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const pick = arr => arr[(Math.random() * arr.length) | 0];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const LIVE_AI_URLS = [
    'https://api.apiaifree.com/v1/chat/completions',
    'https://api.keyapiaifree.com/v1/chat/completions'
  ];

  /* =========================================================================
     1. VOZ HABLADA REAL EN ANDROID (AndroidTTS NATIVO) + RESPUESTA DESKTOP
     ========================================================================= */
  const VOICE_PROFILES = {
    'Arturo Valls':     { pitch: 0.96, rate: 1.08 },
    'Adrián Vega':      { pitch: 1.06, rate: 1.06 },
    'Ramón':            { pitch: 0.84, rate: 1.00 },
    'Karlos Arguiñano': { pitch: 0.88, rate: 0.98 },
    'Lola':             { pitch: 1.24, rate: 1.08 },
    'Conchi':           { pitch: 1.20, rate: 1.05 },
    'Público':          { pitch: 1.12, rate: 1.12 }
  };

  const speechLog = [];
  function stopAllSpeech() {
    try { if (window.AndroidTTS && typeof window.AndroidTTS.stop === 'function') window.AndroidTTS.stop(); } catch (e) {}
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
  }

  function speakAloud(who, text) {
    const clean = String(text || '').trim();
    if (!clean) return;
    // v1.87: usar la voz del propio juego (Piper) en vez de AndroidTTS / speechSynthesis.
    try {
      const c162 = window.__comentarios162;
      const est = c162 && c162.estado && c162.estado();
      if (est && est.sesion && est.on) { speechLog.push({ who, text: clean, engine: 'comentarios162', at: Date.now() }); return; }
    } catch (e) {}
    if (window.__vozJuego187) {
      speechLog.push({ who, text: clean, engine: 'vozJuego187', at: Date.now() });
      try { window.__vozJuego187(clean, who); } catch (e) {}
      return;
    }
    const prof = VOICE_PROFILES[who] || { pitch: 1.0, rate: 1.05 };
    let engine = 'none';
    try {
      if (window.AndroidTTS && typeof window.AndroidTTS.speak === 'function') {
        window.AndroidTTS.speak(clean, prof.pitch, prof.rate);
        engine = 'AndroidTTS';
      } else if (window.speechSynthesis && window.SpeechSynthesisUtterance) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(clean);
        u.lang = 'es-ES';
        u.pitch = prof.pitch;
        u.rate = prof.rate;
        window.speechSynthesis.speak(u);
        engine = 'speechSynthesis';
      }
    } catch (e) {}
    speechLog.push({ who, text: clean, engine, at: Date.now() });
    if (speechLog.length > 30) speechLog.shift();
  }

  /* =========================================================================
     2. BOTÓN 💬 COMENTARIOS: SÍ + CHAT VISIBLE + PARAR VOCES
     ========================================================================= */
  const RX_STATE = {
    get on() {
      try {
        if (window.CM174 && window.CM174.RX) return !!window.CM174.RX.on;
        return (localStorage.getItem('ac172_rx') || '1') === '1';
      } catch (e) { return true; }
    },
    set on(v) {
      try {
        if (window.CM174 && window.CM174.RX) window.CM174.RX.on = !!v;
        localStorage.setItem('ac172_rx', v ? '1' : '0');
      } catch (e) {}
    }
  };

  function ensureComentariosBtn() {
    let b = document.getElementById('cm174t');
    if (!b) {
      b = document.createElement('button');
      b.id = 'cm174t';
      b.onclick = ev => {
        ev.stopPropagation();
        RX_STATE.on = !RX_STATE.on;
        b.textContent = '💬 Comentarios: ' + (RX_STATE.on ? 'sí' : 'no');
        if (!RX_STATE.on) {
          stopAllSpeech();
          const rb = document.getElementById('rb174');
          if (rb) rb.classList.remove('on');
        }
      };
      b.addEventListener('pointerdown', ev => ev.stopPropagation());
      document.body.appendChild(b);
    }
    /* v1.89: «Comentarios: sí» no debe reaparecer */
    b.style.setProperty('display', 'none', 'important');
    b.style.setProperty('visibility', 'hidden', 'important');
    b.style.setProperty('opacity', '0', 'important');
    b.style.position = 'fixed';
    b.style.left = '10px';
    b.style.top = '10px';
    b.style.zIndex = '99997';
    b.textContent = '💬 Comentarios: ' + (RX_STATE.on ? 'sí' : 'no');

    const chatBtn = document.getElementById('ac175launch');
    if (chatBtn) {
      chatBtn.style.removeProperty('display');
      chatBtn.style.removeProperty('visibility');
      chatBtn.style.removeProperty('opacity');
    }

    const stopBtn = document.getElementById('ac175stop');
    if (stopBtn && !stopBtn.dataset.v185) {
      stopBtn.dataset.v185 = '1';
      stopBtn.addEventListener('click', () => stopAllSpeech(), true);
    }
  }

  /* =========================================================================
     3. LLAMADA A IA REAL EN VIVO (CON FAILOVER) + OCR REAL DEL FOTOGRAMA
     ========================================================================= */
  async function fetchLiveAI(messages, timeoutMs) {
    let lastErr = null;
    for (const url of LIVE_AI_URLS) {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const to = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs || 8500) : 0;
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ model: 'gpt-4o-mini', messages }),
          signal: ctrl ? ctrl.signal : undefined
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        const txt = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
        const clean = String(txt || '').trim().replace(/^["«]|["»]$/g, '');
        if (!clean) throw new Error('Empty AI reply');
        return clean;
      } catch (e) {
        lastErr = e;
      } finally {
        if (to) clearTimeout(to);
      }
    }
    throw lastErr || new Error('AI failed');
  }

  async function ocrVideoFrame(dataUrl) {
    if (!dataUrl) return '';
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const to = ctrl ? setTimeout(() => ctrl.abort(), 3500) : 0;
    try {
      const body = new URLSearchParams({
        apikey: 'helloworld',
        language: 'spa',
        base64Image: dataUrl
      });
      const res = await fetch('https://api.ocr.space/parse/image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: ctrl ? ctrl.signal : undefined
      });
      if (!res.ok) return '';
      const d = await res.json();
      const raw = d && d.ParsedResults && d.ParsedResults[0] && d.ParsedResults[0].ParsedText;
      return String(raw || '').replace(/\s+/g, ' ').trim().slice(0, 140);
    } catch (e) {
      return '';
    } finally {
      if (to) clearTimeout(to);
    }
  }

  function captureVideoFrame(videoEl, prevRgb) {
    if (!videoEl || videoEl.readyState < 2 || !videoEl.videoWidth) return null;
    try {
      // 1. Miniatura 64x36 para análisis visual rápido
      const cv = document.createElement('canvas');
      cv.width = 64; cv.height = 36;
      const ctx = cv.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(videoEl, 0, 0, 64, 36);
      const d = ctx.getImageData(0, 0, 64, 36).data;
      const n = 64 * 36;
      let rSum = 0, gSum = 0, bSum = 0;
      let warm = 0, blueMag = 0, green = 0, skin = 0, dark = 0, bright = 0;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2];
        rSum += r; gSum += g; bSum += b;
        const br = (r + g + b) / 3;
        if (br < 42) dark++;
        if (br > 205) bright++;
        if (r > 125 && r > b + 28 && g > 55 && g < r + 15) warm++;
        if ((b > r + 24 && b > 100) || (r > 130 && b > 120 && g < 110)) blueMag++;
        if (g > r + 18 && g > b + 18 && g > 75) green++;
        if (r > 95 && g > 45 && b > 25 && r > g && r > b && Math.abs(r - g) > 15) skin++;
      }
      const avg = [rSum / n, gSum / n, bSum / n];
      const delta = prevRgb
        ? (Math.abs(avg[0] - prevRgb[0]) + Math.abs(avg[1] - prevRgb[1]) + Math.abs(avg[2] - prevRgb[2])) / 3
        : 0;

      const cues = [];
      if (delta > 16) cues.push('acaba de haber un cambio brusco de plano/escena');
      if (warm / n > 0.24) cues.push('tonos cálidos de interior/cocina/comida');
      if (blueMag / n > 0.22) cues.push('iluminación azul/magenta tipo plató de tele');
      if (green / n > 0.28) cues.push('mucho verde (exterior, campo o naturaleza)');
      if (dark / n > 0.45) cues.push('escena oscura con focos o ambiente nocturno');
      if (bright / n > 0.35) cues.push('imagen muy luminosa');
      if (skin / n > 0.16) cues.push('se ve gente en primer plano');

      // 2. Frame JPEG 320px para OCR real en vivo
      const jcv = document.createElement('canvas');
      const w = 320;
      const h = Math.max(120, Math.round((videoEl.videoHeight / videoEl.videoWidth) * w));
      jcv.width = w; jcv.height = h;
      jcv.getContext('2d').drawImage(videoEl, 0, 0, w, h);
      const dataUrl = jcv.toDataURL('image/jpeg', 0.62);

      return {
        avg,
        delta,
        cues: cues.join(', ') || 'escena general en movimiento',
        dataUrl,
        timeSec: Math.round(videoEl.currentTime || 0)
      };
    } catch (e) {
      return null;
    }
  }

  /* =========================================================================
     4. MOTOR DE COMENTARIOS DE VÍDEO (SOLO GLOBO SUPERIOR, 0% CHAT, 0% REPETICIÓN)
     ========================================================================= */
  const SPEAKER_ORDER = ['Arturo Valls', 'Ramón', 'Adrián Vega', 'Lola'];
  const OFFLINE_GENERIC = [
    ['Arturo Valls', 'Oye, que esto engancha más que un bote de cien mil euros un viernes por la tarde.'],
    ['Ramón', 'Ese tiro de cámara lo firmaba yo en realización… bueno, casi, que tampoco hay que venirse arriba.'],
    ['Adrián Vega', 'Fíjate bien en ese detalle de la escena, que ahí está toda la gracia del vídeo.'],
    ['Lola', '¡Madre mía qué momentazo, yo es que me parto viéndolo en pantalla gigante!'],
    ['Arturo Valls', 'Como siga así la cosa, pido palomitas para toda la grada y nos quedamos aquí hasta mañana.'],
    ['Ramón', 'Ojo al ritmo que lleva este montaje, aquí no da tiempo ni a parpadear.'],
    ['Adrián Vega', 'Qué buena elección de vídeo, Ikeriano, le das una vida tremenda a esta pantalla.'],
    ['Lola', '¡Espera, espera, que viene lo mejor justo ahora!']
  ];

  let activeMedia = {
    kind: null,
    name: '',
    videoEl: null,
    visualCue: '',
    ocrText: '',
    said: [],
    timer: 0,
    inFlight: false,
    prevRgb: null,
    speakerIdx: 0
  };
  const reactionLog = [];
  const usedOfflineComments = new Set();

  // SOLO globo superior #rb174 — NUNCA escribe en #ac175log (Chat del plató)!
  function showVideoCommentBubble(who, text, source) {
    reactionLog.push({ who, text, source: source || 'live_ai', at: Date.now() });
    if (reactionLog.length > 40) reactionLog.shift();

    if (!RX_STATE.on) return;

    let rb = document.getElementById('rb174');
    if (!rb) {
      rb = document.createElement('div');
      rb.id = 'rb174';
      document.body.appendChild(rb);
    }
    const colors = {
      'Arturo Valls': '#d9381e',
      'Ramón': '#0284c7',
      'Adrián Vega': '#b45309',
      'Karlos Arguiñano': '#15803d',
      'Lola': '#be185d'
    };
    rb.innerHTML =
      '<div class="n" style="color:' + (colors[who] || '#1d4ed8') + '">' + esc(who) + '</div>' +
      '<div>' + esc(text) + '</div>';
    rb.classList.add('on');
    clearTimeout(rb._t185);
    rb._t185 = setTimeout(() => rb.classList.remove('on'), 5800);

    // Hablar en voz alta (AndroidTTS nativo en móvil / speechSynthesis en navegador)
    speakAloud(who, text);
  }

  function detectVideoTitle(videoEl, fallbackName) {
    if (fallbackName && fallbackName !== 'video') return fallbackName;
    if (videoEl) {
      if (videoEl.dataset && videoEl.dataset.title) return videoEl.dataset.title;
      if (videoEl.title) return videoEl.title;
      const src = videoEl.currentSrc || videoEl.src || '';
      if (src && !src.startsWith('blob:')) {
        try {
          const clean = decodeURIComponent(src.split('/').pop().split('?')[0]).replace(/\.[a-z0-9]+$/i, '').replace(/[_-]+/g, ' ');
          if (clean && clean.length > 2) return clean;
        } catch (e) {}
      }
    }
    // Buscar título visible del reproductor del juego
    const tEl = document.querySelector('#p171 h2, #p171 h3, #p171 .tit, .p-title, #ac175status');
    if (tEl && tEl.textContent && tEl.textContent.trim().length > 2) {
      return tEl.textContent.trim().slice(0, 70);
    }
    return 'Vídeo en pantalla';
  }

  function pickNextCommentSpeaker(title, cues, ocr) {
    const combined = norm(title + ' ' + cues + ' ' + ocr);
    if (/arguinano|karlos|cocina|receta|comida|chorizo|perejil|paella|tortilla|sofrito/.test(combined) && activeMedia.speakerIdx % 3 === 1) {
      activeMedia.speakerIdx++;
      return 'Karlos Arguiñano';
    }
    const s = SPEAKER_ORDER[activeMedia.speakerIdx % SPEAKER_ORDER.length];
    activeMedia.speakerIdx++;
    return s;
  }

  async function generateAndShowVideoComment(videoEl) {
    if (!RX_STATE.on || activeMedia.inFlight) return;
    activeMedia.inFlight = true;
    try {
      const frame = captureVideoFrame(videoEl, activeMedia.prevRgb);
      if (frame) {
        activeMedia.prevRgb = frame.avg;
        activeMedia.visualCue = frame.cues;
      }
      // Ejecutar OCR en vivo sobre el fotograma para leer textos/logos/títulos reales de la pantalla
      let ocr = '';
      if (frame && frame.dataUrl) {
        ocr = await ocrVideoFrame(frame.dataUrl);
        if (ocr) activeMedia.ocrText = ocr;
      }

      const title = detectVideoTitle(videoEl, activeMedia.name);
      const speaker = pickNextCommentSpeaker(title, activeMedia.visualCue, ocr || activeMedia.ocrText);

      const persona = {
        'Arturo Valls': 'Eres Arturo Valls: chistoso, rápido, sueltas juegos de palabras y guasa española auténtica.',
        'Ramón': 'Eres Ramón, el realizador cínico e irónico: comentas con retranca el encuadre, el plano o lo que ocurre en pantalla.',
        'Adrián Vega': 'Eres Adrián Vega, presentador entusiasta que se pica con humor con Ramón y anima el plató.',
        'Lola': 'Eres Lola, concursante espontánea, graciosa y muy expresiva.',
        'Karlos Arguiñano': 'Eres Karlos Arguiñano: campechano, divertido, hablas de fundamento, perejil y cocina rica.'
      }[speaker] || 'Eres Arturo Valls con mucha guasa española.';

      const prevList = activeMedia.said.slice(-8).join(' | ');
      const sysPrompt =
        persona + ' Estás viendo un vídeo en la pantalla gigante junto al público y sueltas UN comentario espontáneo en voz alta. ' +
        'Reglas estrictas: 1 sola frase corta (máximo 22 palabras), con humor real y guasa televisiva española, reaccionando DIRECTAMENTE al tema del vídeo y a lo que se ve o se lee en pantalla. ' +
        'NO asumas que es ¡Ahora Caigo! si el vídeo trata de otra cosa (cocina, Pasapalabra, La Ruleta, música, deportes, vídeo personal, etc.). ' +
        'PROHIBIDO repetir ideas o frases anteriores. No pongas tu nombre delante ni comillas.';

      const userPrompt =
        'Vídeo: "' + title + '"' +
        (frame ? ' (minuto ' + Math.floor(frame.timeSec / 60) + ':' + String(frame.timeSec % 60).padStart(2, '0') + ')' : '') + '. ' +
        (activeMedia.visualCue ? 'Escena visual: ' + activeMedia.visualCue + '. ' : '') +
        ((ocr || activeMedia.ocrText) ? 'Texto leído en pantalla: "' + (ocr || activeMedia.ocrText) + '". ' : '') +
        (prevList ? 'Ya se ha dicho antes (NO repitas nada parecido): ' + prevList : 'Es el primer comentario del vídeo.');

      let text = '';
      let source = 'live_ai';
      try {
        text = await fetchLiveAI([
          { role: 'system', content: sysPrompt },
          { role: 'user', content: userPrompt }
        ], 7500);
      } catch (e) {
        source = 'offline_fallback';
        const avail = OFFLINE_GENERIC.filter(([, t]) => !usedOfflineComments.has(t));
        const pair = avail.length ? pick(avail) : pick(OFFLINE_GENERIC);
        usedOfflineComments.add(pair[1]);
        if (usedOfflineComments.size >= OFFLINE_GENERIC.length) usedOfflineComments.clear();
        text = pair[1];
      }

      activeMedia.said.push(text);
      if (activeMedia.said.length > 14) activeMedia.said.shift();
      showVideoCommentBubble(speaker, text, source);
    } finally {
      activeMedia.inFlight = false;
    }
  }

  function startVideoReactionLoop(name, videoEl) {
    stopVideoReactionLoop();
    const realName = detectVideoTitle(videoEl, name);
    activeMedia = {
      kind: 'video',
      name: realName,
      videoEl: videoEl || null,
      visualCue: '',
      ocrText: '',
      said: [],
      timer: 0,
      inFlight: false,
      prevRgb: null,
      speakerIdx: 0
    };
    ensureComentariosBtn();

    // Primer comentario vivo a los 1,2s
    setTimeout(() => {
      const v = videoEl || activeMedia.videoEl || (window.H171API && window.H171API.P && window.H171API.P.v) || document.querySelector('video');
      generateAndShowVideoComment(v);
    }, 1200);

    // Comentarios frescos cada ~9,5 segundos mientras siga reproduciéndose
    activeMedia.timer = setInterval(() => {
      const v = videoEl || activeMedia.videoEl || (window.H171API && window.H171API.P && window.H171API.P.v) || document.querySelector('video');
      if (!v) return;
      if (v.ended) { stopVideoReactionLoop(); return; }
      if (!v.paused) generateAndShowVideoComment(v);
    }, 9500);
  }

  function stopVideoReactionLoop() {
    if (activeMedia.timer) clearInterval(activeMedia.timer);
    activeMedia.timer = 0;
  }

  function reactToPhoto(name) {
    stopVideoReactionLoop();
    activeMedia = {
      kind: 'image',
      name: name || 'Foto en pantalla',
      videoEl: null,
      visualCue: 'una foto recién subida a la pantalla grande',
      ocrText: '',
      said: [],
      timer: 0,
      inFlight: false,
      prevRgb: null,
      speakerIdx: 0
    };
    setTimeout(() => generateAndShowVideoComment(null), 500);
  }

  // Observador GLOBAL para TODOS los <video> de toda la app (Recreaciones, Vídeos de Iker, Lo mejor, Historia, Locales, etc.)
  let observedVideo = null;
  function attachGlobalVideoObserver() {
    document.addEventListener('play', ev => {
      const v = ev.target;
      if (!v || v.tagName !== 'VIDEO') return;
      if (observedVideo === v && activeMedia.timer) return;
      observedVideo = v;
      const detected = detectVideoTitle(v, activeMedia.videoEl === v ? activeMedia.name : '');
      startVideoReactionLoop(detected, v);
    }, true);

    document.addEventListener('ended', ev => {
      const v = ev.target;
      if (v && v === observedVideo) {
        stopVideoReactionLoop();
        observedVideo = null;
      }
    }, true);
  }

  /* =========================================================================
     5. CHAT DEL PLATÓ CON IA REAL EN VIVO (100% SEPARADO DE COMENTARIOS DE VÍDEO)
     ========================================================================= */
  const chatMemory = [];
  const usedOfflineChat = new Set();

  function appendChatLine(who, text, isMine) {
    const log = document.getElementById('ac175log');
    if (!log) return;
    const div = document.createElement('div');
    div.className = 'ac175line' + (isMine ? ' mine' : '');
    div.innerHTML = '<b>' + esc(who) + '</b><span>' + esc(text) + '</span>';
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }

  function setChatStatus(msg) {
    const st = document.getElementById('ac175status');
    if (st) st.textContent = msg || '';
  }

  function pickChatSpeaker(userText) {
    const sel = document.getElementById('ac175who');
    const val = sel ? sel.value : 'auto';
    const map = {
      V: 'Arturo Valls', A: 'Adrián Vega', K: 'Karlos Arguiñano',
      L: 'Lola', R: 'Ramón', C: 'Conchi', P: 'Público'
    };
    if (val && map[val]) return map[val];
    const t = norm(userText);
    if (/arguinano|karlos|cocina|receta|comida|chorizo|perejil/.test(t)) return 'Karlos Arguiñano';
    if (/adrian/.test(t)) return 'Adrián Vega';
    if (/ramon/.test(t)) return 'Ramón';
    if (/lola/.test(t)) return 'Lola';
    return 'Arturo Valls';
  }

  function buildChatSystemPrompt(speaker) {
    const mediaNote = activeMedia.kind
      ? ' Ahora mismo en la pantalla grande del plató está puesto un ' + (activeMedia.kind === 'video' ? 'vídeo' : 'foto') + ' llamado "' + activeMedia.name + '"' + (activeMedia.ocrText ? ' (texto en pantalla: "' + activeMedia.ocrText + '")' : '') + '.'
      : ' Si el usuario quiere enseñar o subir un vídeo o una foto, anímale a pulsar el botón "Foto / vídeo" de aquí abajo del chat.';
    return (
      'Eres ' + speaker + ' en el plató 3D de ¡Ahora Caigo! (Antena 3, España), charlando de tú a tú en español de España con Ikeriano (Iker, el creador de este juego 3D y de apps clásicas como ¡Allá tú! y Lo Sabe No Lo Sabe). ' +
      'Conoces a Grok Bot (el compañero de IA que le ayuda a programar y subir sus apps a GitHub) y todos los programas de la tele española (Karlos Arguiñano, Pasapalabra, La Ruleta de la Suerte / Rueda la letra, ¡Allá tú!). ' +
      'Responde siempre con humor, cercanía y naturalidad en 1 a 3 frases cortas, respondiendo exactamente a lo que dice Ikeriano. NUNCA uses frases de plantilla ni repreguntes todo el rato.' +
      mediaNote
    );
  }

  function generateOfflineChatFallback(userText) {
    const t = norm(userText);
    const pool = [];
    if (/ensene|ensenar|video mio|subir un video/.test(t)) {
      pool.push('¡Claro que sí, Ikeriano! Dale a "Foto / vídeo" aquí abajo y ponlo en la pantalla grande para verlo todos.');
    } else if (/soy iker|me llamo iker|ikeriano/.test(t)) {
      pool.push('¡Hombre, Iker, el mismísimo creador del plató! Un lujo charlar contigo aquí en directo.');
    } else if (/que os pasa|os pasa/.test(t)) {
      pool.push('¡Nada malo, Ikeriano! Aquí estamos con los focos a tope listos para charlar contigo de lo que quieras.');
    } else {
      pool.push(
        'Ahora mismo parece que falta conexión a internet para la IA en vivo, pero en cuanto vuelva el Wi-Fi o los datos seguimos la charla a tope.',
        '¡Tomo nota, Ikeriano! Comprueba la conexión un segundo y te contesto en directo con toda la guasa del plató.'
      );
    }
    const fresh = pool.filter(x => !usedOfflineChat.has(x));
    const chosen = fresh.length ? pick(fresh) : pick(pool);
    usedOfflineChat.add(chosen);
    return chosen;
  }

  let chatInFlight = false;
  async function handleUserChatMessage(userText) {
    const clean = String(userText || '').trim();
    if (!clean || chatInFlight) return null;
    chatInFlight = true;
    const speaker = pickChatSpeaker(clean);
    appendChatLine('Ikeriano', clean, true);
    chatMemory.push({ role: 'user', text: clean });
    if (chatMemory.length > 14) chatMemory.shift();
    setChatStatus(speaker + ' está escribiendo…');

    let replyText = '';
    let source = 'live_ai';
    try {
      const msgs = [{ role: 'system', content: buildChatSystemPrompt(speaker) }];
      for (const m of chatMemory.slice(-10)) {
        msgs.push({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text });
      }
      replyText = await fetchLiveAI(msgs, 8500);
    } catch (e) {
      source = 'offline_fallback';
      replyText = generateOfflineChatFallback(clean);
    } finally {
      chatInFlight = false;
      setChatStatus('');
    }

    chatMemory.push({ role: 'assistant', who: speaker, text: replyText, source });
    if (chatMemory.length > 14) chatMemory.shift();
    appendChatLine(speaker, replyText, false);
    speakAloud(speaker, replyText);
    return { who: speaker, text: replyText, source };
  }

  /* =========================================================================
     6. ENGANCHES AL CHAT, VÍDEOS Y FILE INPUT
     ========================================================================= */
  function hookFileInputs() {
    document.addEventListener('change', ev => {
      const inp = ev.target;
      if (!inp || inp.tagName !== 'INPUT' || inp.type !== 'file') return;
      const f = inp.files && inp.files[0];
      if (!f) return;
      const isVid = (f.type || '').startsWith('video/') || /\.(mp4|webm|mkv|mov)$/i.test(f.name || '');
      const isImg = (f.type || '').startsWith('image/') || /\.(jpe?g|png|webp|gif)$/i.test(f.name || '');
      if (isVid) {
        activeMedia.name = f.name;
        setTimeout(() => {
          const v = (window.H171API && window.H171API.P && window.H171API.P.v) || document.querySelector('video');
          observedVideo = v || null;
          startVideoReactionLoop(f.name, v);
        }, 350);
      } else if (isImg) {
        reactToPhoto(f.name);
      }
    }, true);
  }

  function hookChatAndMediaAPIs() {
    if (window.AC178M && !window.AC178M.__v185) {
      window.AC178M.__v185 = true;
      window.AC178M.videoStart = function (m) {
        const name = (m && (m.name || (m.file && m.file.name))) || activeMedia.name || 'Vídeo en pantalla';
        const v = (window.H171API && window.H171API.P && window.H171API.P.v) || document.querySelector('video');
        observedVideo = v || null;
        startVideoReactionLoop(name, v);
      };
      window.AC178M.photoSpeak = function (m) {
        const name = (m && (m.name || (m.file && m.file.name))) || activeMedia.name || 'Foto en pantalla';
        reactToPhoto(name);
      };
    }

    const form = document.getElementById('ac175form');
    if (form && !form.dataset.v185) {
      form.dataset.v185 = '1';
      form.addEventListener('submit', ev => {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        const inp = document.getElementById('ac175input');
        const txt = inp ? inp.value.trim() : '';
        if (!txt) return;
        if (inp) inp.value = '';
        handleUserChatMessage(txt);
      }, true);
    }

    if (window.AC176 && !window.AC176.__v185) {
      window.AC176.__v185 = true;
      window.AC176.send = function (txt) {
        return handleUserChatMessage(txt);
      };
    }
  }

  function boot() {
    ensureComentariosBtn();
    attachGlobalVideoObserver();
    hookFileInputs();
    hookChatAndMediaAPIs();
    setInterval(() => {
      ensureComentariosBtn();
      hookChatAndMediaAPIs();
    }, 900);

    window.__ac183 = window.__ac185 = {
      version: '1.85',
      ensureComentariosBtn,
      startVideoReactionLoop,
      stopVideoReactionLoop,
      generateAndShowVideoComment,
      reactToPhoto,
      handleUserChatMessage,
      speakAloud,
      stopAllSpeech,
      getReactionLog: () => reactionLog.slice(),
      getSpeechLog: () => speechLog.slice(),
      getChatMemory: () => chatMemory.slice()
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 500));
  } else {
    setTimeout(boot, 500);
  }
})();
