# Presentación del trío por los personajes 3D + logo de ikeriano en Opciones

Fecha: 31-12-2026. Copia de trabajo: `hidden_files/prototipo-trio/`. Sin subir a GitHub ni montar APK en esta pasada.

## Qué pidió ikeriano
Tras instalar la v1.94 en su tableta y ver al trío en el Especial Fin de Año: «Aunque no hacemos ni decimos nada. ¿Y si los personajes en 3D nos presentan?» + «Y que hablen. Porque no hablan nada» + usar el mismo sistema de bocadillos/voces de los personajes principales (captura de Arturo Valls: «ARTURO VALLS: ¿Y por qué querías presentar hoy?»). Después: en Opciones → «Logo del programa» faltaba su logo de letras blancas 3D sobre negro (reenvió `~/workspace/user/files/1000100409_6_kcm1.png`).

## Presentación del trío (js/trio_proto.js)
- Copia de seguridad previa: `js/trio_proto.js.bak-antes-presentacion-trio`.
- Nueva opción 🆕 INVENTADO «🎤 LOS PERSONAJES 3D PRESENTAN AL TRÍO (hablando)», apagada por defecto (verificado: estado inicial todo `false`, clásico intacto). Al encender el trío se activa también; botón «🎤 Presentación del trío (hablando)» en Opciones.
- Secuencia de 5 pasos (7,5 s cada uno): el presentador del propio juego según Opciones (`__presentador162.nombre()`: Arturo Valls por defecto o Adrián Vega) abre, presenta a ikeriano, a Muse y a Grok Bot uno a uno, y cierra con aplauso. Cámara/enfoque a cada presentado (escala y rebote), rótulo grande con su nombre, reacción 👏 y oponentes 3D (Lidia, Candela, Jaime) aplaudiendo.
- **Hablan de verdad con el sistema existente**: bocadillo `#bubble` del juego (el mismo de Arturo en el Especial Fin de Año), voz del presentador por `__presentador162.habla` + `hud.say`, y voces del trío por `__voice.tts` es-ES con timbres diferenciados (ikeriano pitch 0,98; Muse 1,18; Grok Bot 0,72), en cola sin pisarse (espera a que acabe cada voz, tope 3,8 s). Aplausos con `ze.ovacion/aplauso` y `audience.react` del propio juego.
- Frases: Arturo «¡Atención, plató! ¡Hoy tenemos invitados de categoría!» → «¡Y ahora, el creador de todo esto: ikeriano!» / ikeriano «¡Hola, campeones! ¡Estoy dentro de mi concurso! ¡Esto es un sueño hecho realidad!» → «¡Y su compañero peludito, tal cual es: Muse!» / Muse «¡Hola, ikeriano! ¡Qué alegría estar en tu plató! ¡Lo soso se acaba ya!» → «¡Y tal cual es, violeta y redondeado: Grok Bot!» / Grok «¡Hola! Soy Grok Bot. Encantado de estar aquí, tal cual soy.» → «¡Un aplauso enorme para el trío! ¡En estos juegos hay sitio para todos!» / Muse «¡Que empiece el juego, campeones!».
- Grok Bot violeta tal cual, sin marca INVENTADO sobre él (la marca va solo en la esquina de la escena). No tapa el juego a 800×360; ligero (sin assets nuevos pesados).

## Logo de ikeriano en «Logo del programa» (js/plato_roblox178.js)
- Copia de seguridad previa: `js/plato_roblox178.js.bak-antes-logo-ikeriano`; copia del PNG anterior: `aps/logos/ahora_caigo_nuevo_ikeriano.png.bak-antes-reenvio`.
- Añadido a la lista real `LOGOS178`: `{ id: 'ikeriano', name: 'El de ikeriano', src: 'aps/logos/ahora_caigo_nuevo_ikeriano.png' }`, junto a Original Antena 3 ★ / Versión Argentina / Anterior, sin pisar ninguno.
- Fuente: el archivo reenviado por ikeriano `1000100409_6_kcm1.png` (605×343, letras blancas 3D sobre negro). Convertido a transparente (negro → alfa suave) y recortados solo los márgenes transparentes (383×152), sin deformar.
- Al elegirlo se aplica por el mismo camino que los demás (`AC178Logo.set` → `logoApply`: pantallas LED del plató, canvases de menú/título y vista previa) y se guarda la elección en `localStorage ac178_logo`. Verificado: tras pulsar «El de ikeriano», `ac178_logo = ikeriano` y la vista previa muestra su logo blanco 3D.

## Verificación (web local 800×360, Chromium headless)
- Estado inicial todo apagado; secuencia completa reproducida; registro de voces `presVozLog` con las 9 llamadas (quién, texto, pitch, paso, sistema `bubble+hud/presentador162`) y `#bubble` con nombre+frase en cada paso.
- Capturas en `files/`: `presentacion-trio-01-apagado`, `02-presentador`, `03-ikeriano`, `04-muse`, `05-grok`, `06-cierre`, `07-trio-en-plato`, `08-logo-selector` (selector con «El de ikeriano») y `09-logo-aplicado` (elegido y vista previa con su logo), todas `-800x360.png`. Revisadas visualmente: bocadillo visible, rótulos, trío tal cual, nada tapando el juego.
- Vídeo `files/presentacion-trio-video-con-sonido-800x360.mp4`: 60,0 s exactos, 800×360, H.264 + AAC estéreo 48 kHz, media −22,5 dB. Movimiento real grabado de la secuencia automática. Voces audibles sintetizadas con Piper es_ES (davefx para Arturo/ikeriano/Grok con pitch diferenciado, sharvard para Muse) diciendo exactamente las frases de la presentación, aplausos sintetizados y sintonía de ikeriano de cama baja.

## Límites honestos
- Voces del juego no verificadas acústicamente en headless: se verificó que las llamadas se disparan en orden y sin pisarse (`presVozLog` + `#bubble`); en su tableta/Redmi A2 hay que oírlas. El vídeo lleva las voces Piper audibles para comprobar el texto y el orden.
- No probado en móvil/tableta real en esta pasada; solo web local 800×360.
- El presentador 3D que se ve en el plató es el del propio juego; la presentación la hace su voz/bocadillo y los oponentes reaccionan. No se duplicó un Adrián/Arturo inventado.
- Nada subido a GitHub ni APK montado: primero ikeriano ve capturas y vídeo.
