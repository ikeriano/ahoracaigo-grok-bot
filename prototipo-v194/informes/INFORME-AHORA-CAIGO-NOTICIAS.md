# Ahora Caigo Noticias + grafismos/planos/sonidos + muletillas

Fecha: 31-12-2026. Prototipo local en `hidden_files/prototipo-trio/`, sin publicar nada en GitHub.
Verificado en web local a 800×360 (Chromium headless, `file://`), no en móvil real.
Copia de seguridad previa: `js/trio_proto.js.bak-antes-telediario`.

## Ahora Caigo Noticias (telediario de AntenaPlayStation)
- Interruptor 🆕 INVENTADO «AHORA CAIGO NOTICIAS» en Opciones, apagado por defecto
  (estado inicial comprobado: todo false), clásico intacto. Botón «Ver Ahora Caigo Noticias».
- Cabecera animada con bola/mapa y título, plató de informativos con mesa,
  ikeriano tal cual (americana azul marino/vaqueros) y Muse tal cual (peludito crema
  con auriculares/micro), rótulos «ikeriano · Presentador» y «Muse · Copresentador»,
  barra EN DIRECTO con reloj/fecha, pantalla de titular, faldón de titular y ticker.
- Titulares en castellano que rotan cada 7 s con voces es-ES alternando
  (speechSynthesis, timbres por pitch; no verificadas acústicamente en headless):
  el trío entra en Ahora Caigo, AntenaPlayStation televisión de verdad/lo soso fuera,
  Pasapalabra Rueda y Rueda la Letra a continuación, campanadas con ikeriano y Muse,
  premios hasta 400.000 €, conexión en directo con Grok Bot violeta presentándose
  (sin marca INVENTADO sobre él), tonterías/muletillas y despedida.
- Sintonía: la que aportó ikeriano (vídeo con logo esRadio, 131,4 s). Extraído el
  tramo 0:00–0:09 con fundido de salida a `audio/sintonia-ahora-caigo-noticias.mp3`
  (constante `SINTONIA_NOTICIAS` en `js/trio_proto.js`, sustituible); suena al abrir.
  El logo esRadio NO sale en pantalla: es Ahora Caigo Noticias de AntenaPlayStation.

## Grafismos con vida (criterio para repetir juego a juego)
Estilo del programa real en espíritu (captura de ikeriano): azules/dorados/naranjas
brillantes, formas redondeadas con brillo, logo arriba y mosca A3 abajo a la derecha
(la mosca A3 recuperada ya estaba). Nada de cajas planas sosas:
degradado azul/violeta del plató + borde dorado/naranja, brillo superior, sombra
profunda, entrada suave (fade/deslizamiento sin tapar), tipografía con fuerza y
jerarquía clara. Aplicado con cuidado a botones del menú/acciones, faldón inferior,
bocadillo del presentador, toast/hint, premios (dorado), reloj/temporizador
(circular azul con borde dorado), nombres/rótulos, paneles de opciones, mosca,
ticker y todo el telediario. Legibilidad mantenida a 800×360.

## Planos de cámara
En la vista del trío, realización en bucle de 26 s con interpolación suave:
general del plató circular → grúa subiendo con barrido → plano del trío/presentador
→ plano de oponentes → grúa bajando con acercamiento → general. En el vídeo,
zoompan de acercamiento/alejamiento y paneo por tramo.

## Sonidos
- Sintonía aportada por ikeriano en cabecera/cierre del vídeo y cama baja bajo titulares.
- Voces TTS es-ES en el vídeo (ikeriano/Muse/Grok con timbres diferenciados por pitch,
  sin imitar a famosos). En el prototipo, speechSynthesis es-ES.
- No se localizaron por nombre sonidos de acierto/fallo/caída/aplausos en los assets
  extraídos; queda pendiente mapearlos desde la app para partidas reales.

## Muletillas y tonterías
Lista ampliable `MULETILLAS` en `js/trio_proto.js` (10 frases inventadas por nosotros
en el espíritu del programa), en los bocadillos del trío y un titular del telediario
con voz en el vídeo. ikeriano pondrá más programas de referencia para sacar más.
Ejemplos: «¡Que no caiga, que no caiga…! ¡Ay, que cae!», «Yo no he sido, la trampilla
se ha abierto sola», «Si caigo yo, me agarras, ¿eh? ¡Que somos dúo!»,
«Yo de aquí no me muevo, que soy redondo y ruedo» (Grok).

## Capturas y vídeo (800×360, en `files/`)
- `telediario-01-cabecera-800x360.png` — cabecera Ahora Caigo Noticias.
- `telediario-02-mesa-ikeriano-muse-800x360.png` — mesa con ikeriano y Muse, titular y ticker.
- `telediario-03-titular-ticker-800x360.png`, `telediario-04-campanadas-800x360.png`.
- `telediario-05-conexion-grok-800x360.png` — conexión en directo con Grok Bot.
- `grafismos-01-inicio-800x360.png`, `grafismos-02-opciones-800x360.png`,
  `grafismos-03-noticias-mesa-800x360.png`.
- `telediario-video-con-sonido-800x360.mp4` — 60,0 s exactos, H.264 + AAC estéreo
  verificado con ffprobe; niveles: media −22,6 dB, pico −2,0 dB; tramos muestreados
  con audio audible. Sintonía de ikeriano en cabecera (0–6 s), cama baja bajo
  titulares y subida al cierre; voces en cada tramo y guiño de muletillas al final.

## Lista de comprobación «perfecto»
Hecho en prototipo: telediario con cabecera/mesa/titulares/ticker/reloj/conexión,
sintonía real de ikeriano, grafismos con vida en botones/faldones/premios/reloj/
nombres/paneles/mosca/ticker, planos de cámara con grúa, muletillas ampliables,
INVENTADO apagado por defecto y clásico intacto.
Falta: probar en Redmi A2 real; integrar grafismos/planos/sonidos en partidas reales
(acierto/fallo/caída con sonidos de la app mapeados); llevar telediario, grafismos,
planos y muletillas al resto de juegos uno a uno con capturas/vídeo; más muletillas
de los programas que ponga ikeriano; verificar voces acústicamente en móvil.

## Referencia del programa real (aportada por ikeriano)
«Ahora Caigo Programa completo - Primer programa del canal»,
https://www.youtube.com/watch?v=4AoKsE7YiO4 (1:03:58, canal de ikeriano).
Sin descargar el programa ni copiar fotogramas; estilo recreado en espíritu:
plató azul eléctrico/morado/magenta/rosa con acentos amarillo/naranja/rojo,
anillos concéntricos tipo trampilla, logo blanco grueso con volumen, #AhoraCaigo
arriba izquierda, mosca A3 HD abajo derecha, banda de pregunta azul
semitransparente con extremos negro-amarillo, temporizador pastilla amarilla con
cifras negras, nombres en placa ovalada blanca, premios metálicos plateados.
Planos: general grúa → medio presentador → medio central → medio oponente →
dividida de pistas → reacción público → general caída/premio.
Sonidos a recrear en partidas: aplausos, risas, tensión de cuenta atrás,
despedida antes de la caída, anuncio de importe, acierto luminoso, fallo grave,
trampilla+caída descendente y fanfarria al revelar dinero (timbre exacto no
certificado; pendiente mapear los sonidos de la app).
