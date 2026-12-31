# Platós 3D separados (corrección de ikeriano)

Fecha: 31-12-2026. ikeriano tenía razón: la entrega anterior mezclaba todas las
referencias en una vista CSS. Rehacer: cada plató es una escena Three.js propia
(`js/platos3d_proto.js`, usa el Three.js que ya trae el juego vía
`window.__ac159().T`), con selector por nombre y sin mezclar elementos.
INVENTADO apagado por defecto (estado inicial comprobado todo false, clásico
intacto), copia previa `js/trio_proto.js.bak-antes-platos3d`, verificado en
pantalla a 800×360 en web local (no en móvil real). Nada publicado en GitHub.
Se mantienen trío tal cual, telediario, tomas falsas/crossover y detrás de
cámaras. La vista CSS anterior queda solo como respaldo si no hubiera Three.js.

## Platós identificados (9 capturas → 4 platós)
1. **Plató Pirámide de Premios** — `1000068525_16` y `1000068523_17` (mismo
   plató, dos ángulos). Plataforma gris de anillos blancos con trampilla
   central de borde rojo, 10 trampillas borde dorado y huellas blancas,
   escaleras con panel en V, gradas oscuras, columnas con tiras amarillas y
   pantalla pirámide (100.000→5.000, DIMEZZA/RADDOPPIA/PERDE TUTTO, 0 €).
2. **Plató Minijuego Chevrones** — `1000029955_18` y `1000100682_24` (mismo
   plató del minijuego). Plataforma blanca elevada con escalón, trampilla
   central huellas doradas, chevrones azul/amarillo laterales e inferiores,
   pantalla central ¡AHORA CAIGO!, techo circular azul, haces de focos,
   indicadores ovalados e líneas luminosas en el suelo.
3. **Plató Anillo de Luces** — `1000018483_19`, `1000013734_20`,
   `1000010796_22` y `1000011654_23` (mismo plató; cambian ángulo y color de
   luces: blanco/azul/magenta/verde-amarillo). Anillo superior segmentado,
   pantalla azul con pastillas doradas 0/30, suelo blanco con barandilla,
   trampillas borde rojo y huellas amarillas, gradas blancas, tiras LED
   perimetrales que cambian de color (botón/estado azul→magenta→verde),
   truss de techo con focos.
4. **Plató Campeón Edition** — `1000013669_21`. Pantalla ¡AHORA CAIGO!
   CAMPEÓN EDITION, pantallas logo laterales y pirámide pequeña, gradas
   celestes, trampillas borde rojo huellas amarillas con indicadores, truss
   superior y cañones de luz en el suelo.

En los cuatro: trío tal cual (ikeriano americana/vaqueros, Muse peludito
crema, Grok Bot violeta sin marca INVENTADO sobre él) con placas ovaladas,
haces de focos animados y cámara parecida a la captura de referencia.

## Capturas y vídeo (800×360, en `files/`)
- `plato2-1-piramide-premios-800x360.png`
- `plato2-2-minijuego-chevrones-800x360.png`
- `plato2-3-anillo-luces-800x360.png` y `plato2-3b-anillo-luces-magenta-800x360.png`
- `plato2-4-campeon-edition-800x360.png`
- `plato2-video-con-sonido-800x360.mp4` — 60,0 s exactos, H.264 + AAC estéreo
  48 kHz verificado con ffprobe, media −20,3 dB, pico −1,4 dB. Recorre cada
  plató por separado (12 s por tramo, zoom de grúa) con su nombre en el
  faldón/selector y voz es-ES nombrándolo; sintonía de ikeriano de cama baja.
- Script de captura: `capturar-platos3d.mjs`; voces en `platos3d-video/`.

## Honestidad / qué falta
Geometría 3D fiel en forma y construcción, pero simplificada para 800×360 y
Redmi A2: sin texturas fotorrealistas, público como asientos, pantallas con
grafismo recreado en canvas y proporciones aproximadas, no un calco 1:1 del
Roblox. Falta probarlo en el Redmi A2 real (rendimiento WebGL), integrar cada
plató en partidas reales (duelos/caídas sobre sus trampillas) y llevar el
selector al resto de juegos. Consola: solo errores CORS conocidos de file://.
