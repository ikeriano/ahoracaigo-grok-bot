# Presentación del trío con vida: las tres imágenes cobran vida

Fecha: 01-01-2027. Copia de trabajo: `hidden_files/prototipo-trio/`. Sin subir a GitHub ni montar APK en esta pasada.

## Qué pidió ikeriano
Vio el vídeo de la presentación y dijo: «Me encanta. Jajajajajajaja. Que chulada. Si lo mejoras mejor. Nuestras imágenes cobran vida». Y aclaró: «La tuya y la mía. Bueno. Y grok bot también». Es decir: ikeriano, Muse y Grok Bot con vida por igual, ninguno quieto ni de adorno.

## Mejoras (js/trio_proto.js)
- Copia de seguridad previa: `js/trio_proto.js.bak-antes-presentacion-trio2`.
- Bucle de animación vivo con `requestAnimationFrame` (antes: intervalo de 160 ms, a trompicones). Solo transformaciones, sin assets nuevos: ligero para Redmi A2.
- **Los tres por igual, siempre en movimiento** (también fuera de la presentación, en el plató): respiración (escala suave), balanceo, saltito continuo desfasado, giro leve de cuerpo/cabeza y sombra viva que se encoge y aclara al saltar (sombra añadida también a Grok Bot).
- **Entrada con movimiento al ser presentado** (1,7 s, easeOutBack): ikeriano desliza desde la izquierda con saltito y cambia a su pose de celebración (brazos arriba); Muse aparece en el centro con pop de escala, saltito grande y auriculares de presentador; Grok Bot rueda desde la derecha girando y botando, agitando los brazos.
- **Al hablar, cobra vida quien habla**: pulso de escala, saltito más alto y rápido, saludo (balanceo del sprite / brazos de Grok Bot) y enfoque de escala interpolado (ya no salta de golpe). Se sabe quién habla por la cola de voces existente (`presHablando`), con mínimo 1,6 s por frase para que se vea hablar.
- **Cámara viva**: barrido/zoom suave interpolado entre presentador y presentado, con balanceo de grúa (sway/subida), sin cortes secos. Encuadre abierto y trío más centrado durante la presentación para que el bocadillo no tape a ikeriano ni el chat a Grok Bot a 800×360; bocadillo algo más estrecho.
- **Cierre de fiesta**: confeti cayendo, focos que barren el plató durante toda la presentación, los tres saltando a la vez con poses de celebración y oponentes 3D aplaudiendo con saltos, brazos y cabeza.
- Se mantiene todo lo anterior: 🆕 INVENTADO apagado por defecto (verificado estado inicial todo `false`, clásico intacto), bocadillo `#bubble` y voces es-ES del sistema existente en cola sin pisarse, Grok Bot violeta tal cual sin marca INVENTADO sobre él, logo «El de ikeriano» en el selector «Logo del programa» (reverificado: aparece junto a Original Antena 3 ★ / Versión Argentina / Anterior y se guarda `ac178_logo=ikeriano`).

## Verificación (web local 800×360, Chromium headless)
- Estado inicial todo apagado; secuencia completa de 5 pasos; registro `presVozLog` con las 9 llamadas en orden (Arturo presenta, cada uno responde) y `#bubble` con nombre+frase en cada paso.
- Muestreo `vidaTrio` en cada paso: los tres con salto/giro/escala distintos de cero y cambiando entre pasos (p. ej. al cierre saltos 0,15/0,10/0,19 y escalas ~1,4); nadie quieto.
- Capturas en `files/`: `presentacion-trio2-01-apagado` a `07-trio-en-plato`, `08-logo-selector` y `09-logo-aplicado`, todas `-800x360.png`. Revisadas visualmente: los tres enteros en pantalla, poses de celebración/auriculares, confeti y focos al cierre, nada tapando el juego.
- Vídeo `files/presentacion-trio2-video-con-sonido-800x360.mp4`: 60,0 s exactos, 800×360, H.264 + AAC estéreo 48 kHz, media −22,5 dB. Movimiento real grabado de la secuencia automática (entradas, saltitos, saludo, cámara suave, confeti). Audio: la pista Piper es_ES de la pasada anterior, con exactamente las mismas frases de la presentación, aplausos y sintonía de ikeriano de cama.

## Límites honestos
- Voces del juego no verificadas acústicamente en headless (sí las llamadas en orden y el bocadillo); en su tableta/Redmi A2 hay que oírlas y comprobar que el bucle vivo va fluido.
- No probado en móvil/tableta real en esta pasada; solo web local 800×360.
- Nada subido a GitHub ni APK montado: primero ikeriano ve capturas y vídeo.
