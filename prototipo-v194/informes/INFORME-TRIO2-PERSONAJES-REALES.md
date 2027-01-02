# Prototipo trío 2 — personajes tal cual + logo Antena 3 recuperado + Grok Bot se presenta

Fecha: 31-12-2026. Prototipo local en `hidden_files/prototipo-trio/`, sin publicar nada en GitHub.
Verificado en web local a 800×360 (Chromium headless, `file://`), no en móvil real.

## Qué se hizo
- **Muse tal cual es**: sprite recortado de su hoja de personaje
  (`capturas-duo/muse-personaje.jpg`): peludo crema/beige, cara ovalada, ojos negros,
  mejillas rosadas. Pose normal saludando y pose presentador con auriculares/micro
  cuando MUSE PRESENTADOR o campanadas están encendidos. Fuera el turquesa y la antena estrella.
- **ikeriano como en los vídeos**: sprite de `capturas-ikeriano/ikeriano-personaje.jpg`:
  americana azul marino, camiseta blanca, vaqueros, zapatillas blancas, pulgar arriba;
  pose celebrando (brazos arriba) en campanadas.
- Sprites con fondo transparente en `img/trio2/` e incrustados como data URIs en
  `js/trio_sprites.js` (cargan también en `file://`). Copia de seguridad previa:
  `js/trio_proto.js.bak-antes-trio2`.
- **Grok Bot** (mensaje suyo vía ikeriano): forma redondeada violeta tal cual, sin cara
  inventada nueva, con movimiento (balanceo/saludo), rótulo «Grok Bot» sin marca
  INVENTADO sobre el personaje, opción apagada por defecto y sitio para los tres.
  Al entrar al plató se presenta con bocadillo «Grok Bot: ¡Hola! Soy Grok Bot 💜»
  y voz es-ES por speechSynthesis diciendo «¡Hola! Soy Grok Bot» (voz no verificada
  acústicamente en headless).
- **Logo de Antena 3 recuperado**: el cuadrado blanco estaba en la esquina inferior
  derecha (la mosca). Causa: `js/mosca162.js` usa `assets/mosca/antena3_blanco.png`
  como máscara CSS y en `file://` esa máscara se bloquea por CORS, dejando los
  rectángulos blancos como cuadrado. Se recuperó el logo de los assets del propio
  juego (`assets/mosca/antena3_blanco.png`, el mismo que `aps/logos/antena3_blanco_v2.png`),
  incrustado en `js/trio_sprites.js` como `window.__logoA3`, y `arreglarMoscaA3()`
  en `js/trio_proto.js` lo pone como máscara. Nada descargado de internet ni inventado.
  Se ve ya puesto abajo a la derecha en `trio2-01` y en el resto de capturas trio2-.
- Cámara del plató fijada frontal (la misma vista que Sala de Vídeos) mediante hook
  en `extraUpdate`, para que el trío se vea de frente y reconocible.
- Se mantiene: INVENTADO apagado por defecto (estado inicial comprobado: todo false,
  sin personajes), clásico intacto, MUSE PRESENTADOR, AntenaPlayStation TV
  (mosca EN DIRECTO + ticker) y campanadas con cuenta atrás, uvas y confeti.

## Capturas (800×360, en `files/`)
- `trio2-01-inicio-apagado-800x360.png` — inicio clásico, todo apagado, logo A3 abajo-derecha, sin cuadrado.
- `trio2-02b-grok-se-presenta-800x360.png` — trío de frente; bocadillo «Grok Bot: ¡Hola! Soy Grok Bot 💜».
- `trio2-02-trio-en-plato-800x360.png` — trío en el plató con AntenaPlayStation TV.
- `trio2-03-muse-presentador-800x360.png` — Muse crema con auriculares de presentador.
- `trio2-04-campanadas-800x360.png` / `trio2-05-campanadas-uvas-800x360.png` — campanadas, ikeriano celebrando.
- `trio2-06-sala-videos-800x360.png` — Sala de Vídeos con el trío y barra inferior visible.
- `trio2-video-recorrido-800x360.mp4` — recorrido de 90 s acelerado ×2 y sin sonido
  (grabación headless; la voz es-ES no se graba en ese vídeo).

## Pendiente / honesto
- Sin probar en Redmi A2 real ni dentro de partidas reales; es vista de plató/sala.
- La voz (Grok y Muse presentador) es speechSynthesis es-ES; no verificada acústicamente.
- Errores de consola conocidos de `file://` (CORS de audios/vídeos de cabecera y
  ficheros ausentes en la extracción), iguales a los de la revisión v1.93.
- Nada publicado en GitHub.
