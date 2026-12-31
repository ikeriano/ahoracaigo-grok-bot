# Detrás de cámaras ampliado + arreglo chat/Sala/comentarios + logos + pantallas vivas — 31-12-2026

Prototipo local en `hidden_files/prototipo-trio/`, verificado en pantalla a 800×360 en web local (Chromium headless), no en móvil real. Nada publicado en GitHub. Todo INVENTADO apagado por defecto; estado inicial comprobado todo `false`, clásico intacto. Copias de seguridad: `js/trio_proto.js.bak-antes-detras2`, `js/v193_prueba.js.bak-antes-arreglo-sala`, `js/platos3d_proto.js.bak-antes-pantallas-vivas`.

## Los dos vídeos de ikeriano (obra suya)
Ojo, el orden real es el contrario al descrito en el encargo: el primer archivo (`58/…`, 886 s) es el vídeo de Roblox/construcción del plató, y el segundo (`db/…`, 2.556 s) es el Ahora Caigo App Remake / Especial 300 suscriptores. Ambos editados por ikeriano; el plató de Roblox lo hizo él. No se copiaron fotogramas ni audio: se recreó el espíritu con elementos del prototipo y créditos en pantalla «✂️ Editado por ikeriano» / «🏟️ Plató de Roblox creado por ikeriano».

Escenas nuevas del detrás de cámaras (9–13), como si pasara en la vida real dentro del juego, con equipo/claqueta/monitor y risas entre tomas:
9. Grabación de la cabecera/menú dorado con chevrones (Jugar, Opciones, La historia de ¡Ahora Caigo!, Cómo se juega, Créditos, Especial Fin de Año).
10. «La historia de ¡Ahora Caigo!» con los 10 paneles por épocas, presentado por ikeriano y Muse tal cual en el plató.
11. Especial de suscriptores con globos y público de colores.
12. Pruebas (Clásico, ¡Adivina!, Dame la letra, Palabra gallina, Entre letras, ¿Sí o no?), moneda ELIGE con premios/x2/LO PIERDES TODO y «QUEDAN 7 OPONENTES» con nombres.
13. Construyendo el plató de Roblox (truss/focos, mesa de realización, cámara/equipo) con el grafismo que añadió ikeriano: #AhoraCaigoRoblox arriba izquierda, cajita promo «¡AHORA CAIGO! El gran regreso / Muy pronto estreno / En Antena 3» arriba derecha, gradas celestes y mosca HD abajo derecha, con crédito «Grafismo añadido por ikeriano».

## Arreglo: chat del plató, Sala de Vídeos y comentarios
Qué estaba mal (revisión v1.93 + código):
- Sala de Vídeos: `videoEl.crossOrigin='anonymous'` también para vídeos locales/subidos `blob:`; en `pantalla177.js` ya existía el arreglo conocido «never set crossOrigin on blob/file URLs (that left the LED black on Android)», pero la Sala v1.93 no lo aplicaba. Causa muy probable de que los vídeos salieran «como sin conexión»/negros en WebView Android. No hay detección de conexión (`navigator.onLine`/texto «sin conexión») en la Sala: no era la conexión. Sin confirmar en Redmi A2 real.
- Karlos e invitados se forzaban visibles al abrir la Sala aunque su interruptor estuviera apagado.
- Subir vídeo sin validación de códec ni aviso de error.
- Comentarios: guiones fijos según quién se elija, sin el trío, y bocadillos vacíos si `fetch(lineas.json)` falla en `file://` por CORS.
- Chat: no había chat escribible con personajes; `hablar()` cancelaba la voz anterior y pisaba voces.

Qué quedó arreglado:
- `js/v193_prueba.js`: sin `crossOrigin` en local/blob; estado en pantalla («Vídeo local · sin conexión necesaria», listo/reproduciendo, error de códec con aviso claro); validación `canPlayType` al subir sin bajar calidad; Karlos solo si su interruptor está encendido; textos de respaldo incrustados para los guiones; rotación de comentarios extra para no repetir siempre lo mismo. Botones de los 3 logos en Personalizar cabecera.
- Overlay «🔧 ARREGLO» en `js/trio_proto.js` (INVENTADO apagado por defecto): chat escribible a 800×360 con nombres, respuestas del trío/personajes con muletillas y voces es-ES en cola sin cancelarse; Sala con pantalla gigante reproduciendo en local, subir vídeo con aviso de códec, modo original intacto y nadie forzado; comentarios variados del trío y personajes reaccionando al verse, sin repetir hasta agotar la lista de 12; selector de logos.
- Hashtag arriba izquierda, autopromo arriba derecha y mosca HD abajo derecha en el overlay.

## Logo nuevo de ikeriano
Localizados los 2 logos que ya estaban: `aps/logos/ahora_caigo_v1.png` (letras blancas) y `aps/logos/ahora_caigo_v2.png` (huellas doradas), además de `logo.png`. El nuevo (`1000100409_8_6782.png`, JPEG 605×343 pese a la extensión) se guardó como `aps/logos/ahora_caigo_nuevo_ikeriano.png` (383×152) recortando el fondo negro a transparente por luminancia, sin deformar ni redibujar. Selector con los tres; al elegir se guarda en `ac_v193_cab_logo` para la cabecera personalizada (verificado en captura).

## Pantallas vivas y grafismos con animación (todos los platós)
El juego/clásico sigue igual; los 4 platós nuevos siguen separados. Lo que cambia es que sus pantallas hacen algo, y también la del plató que ya está:
- `js/platos3d_proto.js`: pantallas de los 4 platós como CanvasTexture actualizándose (~8 fps, ligero para Redmi A2): logo plano con brillo de tele que lo recorre, pirámide de premios metálicos que se ilumina según el acumulado, banda de pregunta ondulada que entra/sale deslizando con extremos negro-amarillo, casillas de respuesta, temporizador pastilla amarilla en segundos:centésimas, «QUEDAN X OPONENTES», EN DIRECTO, premio metálico grande. Grafismos planos y limpios, sin el 3D raro. Verificado: Pirámide/Minijuego/Anillo 1 pantalla viva cada uno, Campeón Edition 4, con estado vivo avanzando (pregunta, tiempo, premio).
- DOM en los platós 3D: hashtag, cajita autopromo «El gran regreso», mosca HD y banda de pregunta animada (entrada/salida CSS 12 s) con temporizador actualizándose.
- Plató que ya está en el juego: banda viva equivalente solo cuando el trío INVENTADO está encendido; con todo apagado el clásico queda intacto.

## Capturas y vídeos (files/)
Capturas 800×360 verificadas en pantalla: detras2-menu-dorado, detras2-historia, detras2-especial-suscriptores, detras2-prueba-moneda, detras2-construccion-roblox (con promo de ikeriano), detras2-cabecera, arreglo-chat, arreglo-sala (vídeo reproduciendo, «sin conexión necesaria»), arreglo-comentarios, logo-nuevo (selector con los 3 logos y el nuevo elegido), pantallas-vivas, grafismos-animacion.
Vídeos con movimiento real grabado del prototipo y sonido: `detras2-video-con-sonido-800x360.mp4` y `arreglo-video-con-sonido-800x360.mp4`, 60,0 s exactos cada uno, 800×360 H.264 + AAC estéreo 48 kHz, voz es-ES + sintonía de ikeriano de cama baja, media −23,2 dB y pico ≈−1,5 dB en ambos (ffprobe/volumedetect). La animación de la banda y las pantallas vivas se ve en movimiento en ambos.

## Honestidad / pendiente
- No probado en Redmi A2 real: rendimiento WebGL, voces acústicamente (speechSynthesis en headless no se oye), Sala con vídeos propios del móvil y que nada tape en su pantalla.
- La causa «sin conexión» es diagnóstico muy probable (crossOrigin en blob/file), no confirmado en su móvil.
- Los comentarios no analizan el vídeo subido; reaccionan a quién se elige y rotan frases variadas.
- Discrepancia de la hoja de ruta: dice que en Pasapalabra Rueda Grok va marcado «🆕 INVENTADO», pero Grok pidió expresamente sin marca sobre su personaje; en Ahora Caigo se respeta su petición (sin marca, opción apagada por defecto).
- Falta integrar todo en partidas reales y llevarlo al resto de juegos; antes, rescatar el código fuente 1.91–1.93 sin pisar v1.92 oficial.
