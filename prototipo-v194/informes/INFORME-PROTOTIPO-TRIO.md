# Prototipo trío + AntenaPlayStation TV (31-12-2026)

Prototipo local web, no APK oficial. No se publicó ni subió nada a GitHub.
Copia de trabajo separada en `hidden_files/prototipo-trio/` (la extracción de la revisión no se tocó).
Cambios: `index.html` carga `js/trio_proto.js` (nuevo). Todo 🆕 INVENTADO y apagado por defecto.

## Hecho y verificado en pantalla a 800×360
- Inicio sin tapados: botón AntenaPlayStation compacto abajo-izquierda; «Toca para empezar» entero en pastilla.
- Opciones: panel v1.93 compacto (6 interruptores visibles, el 7º bajando con scroll, sin que el botón APS tape el panel) + panel nuevo «El trío en el plató + AntenaPlayStation TV» con 4 interruptores apagados por defecto.
- Trío en el plató: ikeriano (humano azul/dorado con rótulo), Muse (redondeado turquesa, antena estrella, micro, rótulo) y Grok Bot (redondeado violeta tal cual es, rótulo), saludando, con faldón «ikeriano · Muse · Grok Bot» y frases en bocadillo en castellano. En Sala de Vídeos se ven los tres de cuerpo entero junto a Karlos.
- MUSE PRESENTADOR: interruptor propio; Muse copresenta con micro y frases; voz es-ES por speechSynthesis al encenderlo en un navegador/móvil real (no verificada acústicamente en la captura).
- AntenaPlayStation TV de verdad: mosca «AntenaPlayStation · EN DIRECTO», ticker inferior «A CONTINUACIÓN Pasapalabra Rueda · DESPUÉS Rueda la Letra · ESTA NOCHE Especial Fin de Año + Campanadas…», botón APS con degradado animado y pantalla de continuidad/parrilla (AHORA Ahora Caigo, DESPUÉS Pasapalabra Rueda, LUEGO Rueda la Letra, 23:55 Campanadas). Ticker/faldón se ocultan en menús para no tapar.
- Campanadas Fin de Año: extra INVENTADO con reloj/cuenta atrás de campanadas, uvas que bajan, confeti y «Presentan ikeriano y Muse» sobre el plató con el trío.
- Sala de Vídeos: barra inferior visible sin que el botón APS la tape (se oculta en la Sala).

## Capturas y vídeo
En `~/workspace/goals/ahora-caigo-v1-93-desde-grok-bot/files/`: trio-01..trio-10 (800×360) y trio-video-recorrido-800x360.mp4 (73 s acelerado, SIN sonido: la grabación de pantalla no captura audio).

## Consola
57 avisos/errores, los ya conocidos de ejecutar como file:// (CORS de voces/vídeos, recursos ausentes de la extracción selectiva, varias instancias de Three.js). Sin errores nuevos del módulo trío. En la APK (origen https virtual) esos CORS no deberían darse; queda por confirmar en móvil real.

## Pendiente / siguiente paso
1. Probar en el Redmi A2 real (rendimiento, voces es-ES, Sala de Vídeos con vídeo en pantalla).
2. Integrar el trío en partidas reales (duelos, presentador) y no solo vista de plató; llevarlo al resto de juegos.
3. Decidir con ikeriano si esto entra en una v1.94 de prueba; antes, rescatar código fuente y copia de seguridad. Nada subido a GitHub.
