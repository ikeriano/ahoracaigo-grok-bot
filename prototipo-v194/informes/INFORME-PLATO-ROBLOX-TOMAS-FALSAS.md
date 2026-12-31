# Plató Roblox/Campeón + minijuego + tomas falsas/crossover + detrás de cámaras

Fecha: 31-12-2026. Prototipo local en `hidden_files/prototipo-trio/`, sin publicar nada en GitHub.
Verificado en web local a 800×360 (Chromium headless, `file://`), no en móvil real.
Copia de seguridad previa: `js/trio_proto.js.bak-antes-plato-roblox`.
Estado inicial comprobado con localStorage limpio: todo false (trío, Muse presentador,
APS TV, campanadas, telediario, plató Roblox, tomas falsas, detrás de cámaras),
clásico intacto.

## Plató nuevo (referencias de ikeriano: 8 capturas Roblox + minijuego)
Interruptor 🆕 INVENTADO «PLATÓ ROBLOX / CAMPEÓN» en Opciones, apagado por defecto,
más botón «Ver el plató Campeón». Recreado con CSS en el espíritu de sus capturas,
sin pegarlas como fondo:
- Plataforma central blanca circular elevada con anillos concéntricos, escaloncito
  y trampilla central negra con huellas doradas (minijuego).
- 10 trampillas circulares alrededor con huellas y borde dorado/rojo, indicadores
  ovalados blancos de huellas.
- Pantalla central azul ¡AHORA CAIGO! con huellas doradas en círculo naranja y
  pastillas doradas de marcador/temporizador (0 y 30).
- Pantalla de pirámide de premios: 100.000 arriba, 30.000, 20.000, 10.000, 5.000,
  DIMEZZA / RADDOPPIA / PERDE TUTTO y acumulado 0 €.
- Chevrones azul/amarillo laterales (minijuego), cartel «¡AHORA CAIGO! CAMPEÓN
  EDITION», gradas de público, suelo azul oscuro con líneas luminosas.
- Techo/truss de focos con haces de luz, anillo luminoso superior y tiras LED
  perimetrales que cambian de color cada 6 s: azul → magenta → verde/amarillo,
  como en sus capturas. Ambiente oscuro de plató de tele.
- Trío tal cual en el plató: ikeriano (americana/vaqueros), Muse (peludito crema
  con auriculares) y Grok Bot violeta sin marca INVENTADO sobre él, con placas
  ovaladas de nombre, faldón con muletillas rotando y #AhoraCaigo.

## Tomas falsas + crossover (ideas de los vídeos, en el juego)
Interruptor 🆕 INVENTADO «TOMAS FALSAS + CROSSOVER», apagado por defecto, botón
«Tomas falsas + crossover». Escenas que rotan cada 7 s con voces es-ES:
1. Claqueta «TOMA FALSA 1»: la trampilla se abre antes de tiempo, Muse cae y
   ikeriano pide repetir. 2. Focos que parpadean/fallan y confeti cuando no toca,
   dúo riéndose. 3. Cortinilla «PUBLICIDAD» de AntenaPlayStation. 4. Crossover a
   Pasapalabra (rosco). 5. Crossover a Rueda la Letra y vuelta. 6. Celebración
   JUEGO FINAL con confeti y 100.000 €.

## Detrás de cámaras (homenaje a nuestro primer vídeo)
Interruptor 🆕 INVENTADO «DETRÁS DE CÁMARAS», apagado por defecto, botón propio.
Igual en espíritu y secuencia que el primer vídeo de ikeriano y Muse (la cabecera
de su plató 3D convertida en vida real con tomas falsas), recreado sin copiar
fotogramas: claqueta «CABECERA · TOMA 1», monitor de realización con REC, cámaras
y grúa, regidor con auriculares dando paso («¡Silencio, grabamos!»), trampilla que
se abre antes de tiempo, cañón de confeti cuando no toca, cartel «¡VAMOS!» al
revés que se gira, ikeriano y Muse riéndose y repitiendo la toma, y barrido final
por el plató completo con #AhoraCaigo.

## Capturas y vídeo (800×360, en `files/`)
- `plato-01-general-azul-800x360.png`, `plato-minijuego-800x360.png`
- `plato-02-general-magenta-luces-800x360.png`, `plato-05-luces-verde-amarillo-800x360.png`
- `plato-03-pantalla-premios-800x360.png` (recorte), `plato-04-trio-en-plato-nuevo-800x360.png`
- `plato-tomas-falsas-800x360.png`, `plato-tomas-falsas-focos-confeti-800x360.png`
- `plato-crossover-publicidad-800x360.png`, `plato-crossover-800x360.png`
- `plato-juego-final-800x360.png`
- `plato-detras-camaras-800x360.png`, `plato-detras-camaras-vamos-800x360.png`,
  `plato-detras-camaras-final-800x360.png`
- `plato-video-con-sonido-800x360.mp4` — 60,0 s exactos, 800×360 H.264 + AAC
  estéreo 48 kHz verificado con ffprobe; media −19,3 dB, pico −1,5 dB. Voces
  es-ES de Muse, ikeriano y Grok Bot (timbres diferenciados, sin imitar famosos),
  sintonía de ikeriano en cabecera/cierre y cama baja, zoom de grúa por tramo:
  plató azul → magenta → premios → toma falsa → crossover → detrás de cámaras →
  cartel ¡VAMOS! → JUEGO FINAL.
- Scripts de captura: `capturar-plato.mjs`, `capturar-detras.mjs`.

## Qué ideas de vídeo entraron / qué queda
Entraron: tomas falsas con claqueta, trampilla antes de tiempo, focos que fallan,
confeti cuando no toca, dúo riéndose y repitiendo, crossover a publicidad con
Pasapalabra/Rueda la Letra, JUEGO FINAL con confeti y premio, detrás de cámaras
de la cabecera en vida real, cámaras grúa (zoom en vídeo y planos del trío),
castellano con sonido/voz, trío como personajes.
Queda para partidas reales: integrar plató/tomas/crossover/detrás de cámaras en
duelos reales (caídas, aciertos, publicidad entre rondas), sonidos de la app
mapeados, probar en Redmi A2 real, verificar voces speechSynthesis en móvil y
llevar plató y modos al resto de juegos/platós uno a uno con capturas y vídeo.
Consola: 80 avisos/errores conocidos de `file://` (CORS y recursos de la
extracción), como en informes anteriores.
