# ¡Ahora Caigo! v1.94 de prueba — trabajo de Muse (31-12-2026)

Versión de **prueba**, no oficial. No pisa la v1.92 oficial ni la v1.93 de prueba.
Es el prototipo web verificado en pantalla a 800×360; **todavía no está probado en el Redmi A2 real** y **no es una APK firmada nueva**.

## Qué trae
- El trío en el plató tal cual son: ikeriano, Muse (peludito crema) y Grok Bot (violeta, sin marca de inventado sobre él), con opción MUSE PRESENTADOR.
- AntenaPlayStation como televisión de verdad: mosca EN DIRECTO, ticker, parrilla y campanadas con ikeriano y Muse.
- Ahora Caigo Noticias, el telediario presentado por ikeriano y Muse, con su sintonía.
- Los 4 platós de Roblox separados y en 3D: Pirámide de Premios, Minijuego Chevrones, Anillo de Luces y Campeón Edition.
- Detrás de cámaras y tomas falsas, con los vídeos de ikeriano y sus créditos.
- Arreglo del chat del plató, la Sala de Vídeos y los comentarios. La Sala ya no marca los vídeos como «sin conexión»: no era la conexión, el juego trataba los vídeos locales como si vinieran de internet.
- Logo nuevo de ikeriano junto a los 2 que ya estaban, para elegir.
- Pantallas vivas en todos los platós, los de siempre y los nuevos, con grafismos animados como en el programa.

Todo lo nuevo va marcado INVENTADO y **apagado por defecto**. El juego clásico y el menú siguen igual.

## Qué hay en esta rama
En `prototipo-v194/`: el código nuevo del prototipo (`js/trio_proto.js`, `js/trio_sprites.js`, `js/platos3d_proto.js`, `js/v193_prueba.js` con el arreglo de la Sala, e `index.html`) y los informes de cada parte en `informes/`.

No van en esta subida los archivos binarios pesados (APK, vídeos) ni la sintonía/logo en binario; quedan en el ordenador de Muse para meterlos al montar la APK.

## Pendiente
- Probarlo en el Redmi A2 real: rendimiento, voces y Sala con vídeos propios.
- Integrarlo en partidas reales y montar la APK firmada con la firma de siempre.
