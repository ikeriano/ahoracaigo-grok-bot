/* ¡Ahora Caigo! v1.89 · Especiales oficiales de Antena 3 + Especiales 🆕 INVENTADO
   - Conserva intactos los 31 botones existentes de Programa especial.
   - Asigna el logo oficial bajo_el_mar.jpg al botón existente «Fondo del Mar» (id: 'mar') sin renombrar ni duplicar.
   - Añade 5 oficiales con logo oficial intacto, 13 oficiales de Antena 3 (emoji + nombre) y 11 🆕 INVENTADO con logo intacto.
   - Proyecta el logo oficial del especial activo en las pantallas LED del plató (ligero para Redmi A2). */
(function () {
  'use strict';
  const W = window;
  const BASE = 'assets/especiales189/';
  const api = () => { try { return W.__ac159 ? W.__ac159() : null; } catch (e) { return null; } };

  const EXISTENTE_LOGOS = {
    mar: BASE + 'bajo_el_mar.jpg'
  };

  const OFICIALES_CON_LOGO = [
    {
      id: 'el_western', name: 'El Western', emoji: '🤠', logoImg: BASE + 'el_western.jpg',
      plato: 'virtual', wallA: '#4a2208', wallB: '#c86a1a', chevA: '#ffe07a', chevB: '#d97714',
      glow: 0xffa62b, accent: 0xffe07a, fog: 0x160a02, bg: 0x0c0501,
      host: { suit: 0x5a3214, shirt: 0xf4e8d1, tie: 0xb82414, hat: 'paja' },
      hashtag: '#AhoraCaigoWestern', decor: 'none', banner: 'ESPECIAL EL WESTERN', festivo: true,
      saludo: '¡Forasteros, bienvenidos al Especial El Western de ¡Ahora Caigo! ¡Desenfundad las respuestas!',
      extra: ['Hoy el plató huele a desierto, cactus y duelos al sol… ¡pero con trampillas!']
    },
    {
      id: 'invasion_alienigena', name: 'Invasión Alienígena', emoji: '🛸', logoImg: BASE + 'invasion_alienigena.jpg',
      plato: 'virtual', wallA: '#082a10', wallB: '#1fa83a', chevA: '#b8ff3a', chevB: '#3ad0ff',
      glow: 0x6dff3a, accent: 0x3ad0ff, fog: 0x031006, bg: 0x010803,
      host: { suit: 0x122620, shirt: 0xeaffea, tie: 0x6dff3a },
      hashtag: '#AhoraCaigoAliens', decor: 'none', banner: 'INVASIÓN ALIENÍGENA', festivo: true,
      saludo: '¡Terrícolas! ¡Bienvenidos al Especial Invasión Alienígena de ¡Ahora Caigo!',
      extra: ['Los platillos volantes rodean las trampillas. ¡A ver quién sobrevive a la abducción!']
    },
    {
      id: 'circo', name: 'Circo', emoji: '🎪', logoImg: BASE + 'circo.jpg',
      plato: 'virtual', wallA: '#7a0a14', wallB: '#e02424', chevA: '#ffffff', chevB: '#ffd23a',
      glow: 0xff3b3b, accent: 0xffd23a, fog: 0x180406, bg: 0x0c0203,
      host: { suit: 0xb8141a, shirt: 0xffffff, tie: 0xffd23a, bowtie: true, hat: 'chistera' },
      hashtag: '#AhoraCaigoCirco', decor: 'carnaval', banner: 'ESPECIAL CIRCO', festivo: true,
      saludo: '¡Pasen y vean! ¡Bienvenidos al mayor espectáculo de las trampillas: el Especial Circo!',
      extra: ['Malabares de letras, redoble de tambores y diez trampillas listas para abrirse.']
    },
    {
      id: 'mitologia', name: 'Mitología', emoji: '🏛️', logoImg: BASE + 'mitologia.jpg',
      plato: 'virtual', wallA: '#26303c', wallB: '#6d8299', chevA: '#f2e8cf', chevB: '#d4af37',
      glow: 0xd4af37, accent: 0xf2e8cf, fog: 0x0b0f14, bg: 0x06080c,
      host: { suit: 0xe8e4dc, shirt: 0xffffff, tie: 0xd4af37 },
      hashtag: '#AhoraCaigoMitología', decor: 'none', banner: 'ESPECIAL MITOLOGÍA', festivo: true,
      saludo: '¡Bienvenidos al Olimpo de las trampillas! Hoy jugamos el Especial Mitología de ¡Ahora Caigo!',
      extra: ['Dioses, héroes y columnas clásicas: hoy cada fallo te manda directo al inframundo.']
    },
    {
      id: 'aniversario10', name: '10º Aniversario / Despedida', emoji: '🎂', logoImg: BASE + '10_anos.jpg',
      plato: 'virtual', gold: true, wallA: '#4a1800', wallB: '#e69814', chevA: '#fff4b8', chevB: '#ff3b3b',
      glow: 0xffd23a, accent: 0xff4b3a, fog: 0x140800, bg: 0x0a0400,
      host: { suit: 0x141418, shirt: 0xffffff, tie: 0xe02424, bowtie: true, hat: 'fiesta' },
      hashtag: '#AhoraCaigo10Años', decor: 'especial300', banner: '10º ANIVERSARIO · DESPEDIDA', festivo: true,
      saludo: '¡Diez años de ¡Ahora Caigo! Bienvenidos al Especial 10º Aniversario y Despedida!',
      extra: ['Una década de risas, chistes y miles de caídas inolvidables. ¡Gracias por estos diez años!']
    }
  ];

  const OFICIALES_SIN_LOGO = [
    {
      id: 'prog1500', name: 'Programa 1.500', emoji: '🎊',
      plato: 'virtual', wallA: '#240a5a', wallB: '#7a2ad8', chevA: '#ffd23a', chevB: '#3ad0ff',
      glow: 0xffd23a, accent: 0x7a2ad8, fog: 0x0a0418, bg: 0x05020c,
      host: { suit: 0x141428, shirt: 0xffffff, tie: 0xffd23a, bowtie: true },
      hashtag: '#AhoraCaigo1500', decor: 'especial300', banner: '¡AHORA CAIGO! 1.500', festivo: true,
      saludo: '¡Llegamos a los mil quinientos programas! ¡Bienvenidos al Especial Programa 1.500!'
    },
    {
      id: 'prog2000_musical', name: 'Programa 2.000 El Musical', emoji: '🎶',
      plato: 'virtual', gold: true, wallA: '#3a0624', wallB: '#c81a6a', chevA: '#ffd23a', chevB: '#ff8ad8',
      glow: 0xffb82e, accent: 0xff4fa8, fog: 0x14020c, bg: 0x0a0106,
      host: { suit: 0x1a0814, shirt: 0xffffff, tie: 0xffd23a, bowtie: true },
      hashtag: '#AhoraCaigo2000', decor: 'especial300', banner: '2.000 EL MUSICAL', festivo: true,
      saludo: '¡Dos mil programas cantando y bailando! ¡Bienvenidos a ¡Ahora Caigo! 2.000 El Musical!'
    },
    {
      id: 'anos80', name: 'Años 80', emoji: '📼',
      plato: 'virtual', wallA: '#2a064a', wallB: '#d81a9a', chevA: '#00f0ff', chevB: '#ffdf3a',
      glow: 0xff2ad0, accent: 0x00f0ff, fog: 0x0c0218, bg: 0x06010c,
      host: { suit: 0x3a126a, shirt: 0x00f0ff, tie: 0xff2ad0, glasses: true },
      hashtag: '#AhoraCaigo80s', decor: 'none', banner: 'ESPECIAL AÑOS 80', festivo: true,
      saludo: '¡Bienvenidos al Especial Años 80! Hombreras, cintas de casete y mucho neón en las trampillas.'
    },
    {
      id: 'superheroes', name: 'Superhéroes', emoji: '🦸',
      plato: 'virtual', wallA: '#0a1c6a', wallB: '#c81a24', chevA: '#ffd23a', chevB: '#2a8aff',
      glow: 0x2a8aff, accent: 0xffd23a, fog: 0x040818, bg: 0x02040c,
      host: { suit: 0x12328a, shirt: 0xffffff, tie: 0xd81a24, cape: 0xd81a24 },
      hashtag: '#AhoraCaigoSuperhéroes', decor: 'none', banner: 'ESPECIAL SUPERHÉROES', festivo: true,
      saludo: '¡A ponerse la capa! ¡Bienvenidos al Especial Superhéroes de ¡Ahora Caigo!'
    },
    {
      id: 'villanos', name: 'Villanos', emoji: '🦹',
      plato: 'virtual', wallA: '#1c0626', wallB: '#5a127a', chevA: '#3aff6a', chevB: '#b83aff',
      glow: 0x9a2aff, accent: 0x3aff6a, fog: 0x08020c, bg: 0x040106,
      host: { suit: 0x14081a, shirt: 0x22222a, tie: 0x3aff6a, cape: 0x4a0e6a },
      hashtag: '#AhoraCaigoVillanos', decor: 'halloween', banner: 'ESPECIAL VILLANOS', festivo: true,
      saludo: '¡Muajajaja! Hoy mandan los malos: ¡bienvenidos al Especial Villanos de ¡Ahora Caigo!'
    },
    {
      id: 'star_wars', name: 'Star Wars', emoji: '🌌',
      plato: 'virtual', wallA: '#040814', wallB: '#12244a', chevA: '#ffe81f', chevB: '#3ac8ff',
      glow: 0x3ac8ff, accent: 0xffe81f, fog: 0x020308, bg: 0x010104,
      host: { suit: 0x121216, shirt: 0xffffff, tie: 0x3ac8ff },
      hashtag: '#AhoraCaigoStarWars', decor: 'none', banner: 'ESPECIAL STAR WARS', festivo: true,
      saludo: '¡Que la Fuerza os acompañe! ¡Bienvenidos al Especial Star Wars de ¡Ahora Caigo!'
    },
    {
      id: 'dibujos_animados', name: 'Dibujos Animados', emoji: '🎨',
      plato: 'virtual', wallA: '#0a5aa8', wallB: '#ff6a1a', chevA: '#ffe03a', chevB: '#3aff8a',
      glow: 0xff8a1a, accent: 0xffe03a, fog: 0x061428, bg: 0x030a14,
      host: { suit: 0x1a6ad8, shirt: 0xfff6a8, tie: 0xff3b3b },
      hashtag: '#AhoraCaigoDibujos', decor: 'ninos', banner: 'ESPECIAL DIBUJOS ANIMADOS', festivo: true,
      saludo: '¡Bienvenidos al Especial Dibujos Animados! Colores, nostalgia y trampillas de película.'
    },
    {
      id: 'tu_cara_me_suena', name: 'Tu cara me suena', emoji: '🎤',
      plato: 'virtual', wallA: '#4a065a', wallB: '#d81a8a', chevA: '#ffd23a', chevB: '#ff6ad8',
      glow: 0xff3ab8, accent: 0xffd23a, fog: 0x120218, bg: 0x08010c,
      host: { suit: 0x24082a, shirt: 0xffffff, tie: 0xff3ab8, bowtie: true },
      hashtag: '#AhoraCaigoTCMS', decor: 'especial300', banner: 'ESPECIAL TU CARA ME SUENA', festivo: true,
      saludo: '¡Pulsador en marcha! ¡Bienvenidos al Especial Tu cara me suena de ¡Ahora Caigo!'
    },
    {
      id: 'top_chef', name: 'Top Chef', emoji: '👨‍🍳',
      plato: 'virtual', wallA: '#2a1008', wallB: '#9a2414', chevA: '#ffffff', chevB: '#ffd23a',
      glow: 0xff6a2a, accent: 0xffffff, fog: 0x100502, bg: 0x080201,
      host: { suit: 0xf4f4f4, shirt: 0xffffff, tie: 0xb81a1a },
      hashtag: '#AhoraCaigoTopChef', decor: 'none', banner: 'ESPECIAL TOP CHEF', festivo: true,
      saludo: '¡A los fogones! ¡Bienvenidos al Especial Top Chef de ¡Ahora Caigo! ¡Que no se os queme el duelo!'
    },
    {
      id: 'me_resbala', name: 'Me resbala', emoji: '🤸',
      plato: 'virtual', wallA: '#083a6a', wallB: '#1aa8e0', chevA: '#ffd23a', chevB: '#ff5a1a',
      glow: 0x1aa8e0, accent: 0xffd23a, fog: 0x041220, bg: 0x020810,
      host: { suit: 0x145a9a, shirt: 0xffffff, tie: 0xff8a1a },
      hashtag: '#AhoraCaigoMeResbala', decor: 'none', banner: 'ESPECIAL ME RESBALA', festivo: true,
      saludo: '¡Cuidado que el plató está inclinado! ¡Bienvenidos al Especial Me resbala de ¡Ahora Caigo!'
    },
    {
      id: 'series', name: 'Series', emoji: '📺',
      plato: 'virtual', wallA: '#10183a', wallB: '#2a4aa8', chevA: '#ffd23a', chevB: '#7ac8ff',
      glow: 0x4a8aff, accent: 0xffd23a, fog: 0x060814, bg: 0x03040a,
      host: { suit: 0x1a2240, shirt: 0xffffff, tie: 0xffd23a },
      hashtag: '#AhoraCaigoSeries', decor: 'none', banner: 'ESPECIAL SERIES', festivo: true,
      saludo: '¡Maratón de televisión! ¡Bienvenidos al Especial Series de ¡Ahora Caigo!'
    },
    {
      id: 'los_cracks', name: 'Mejores jugadores / Los Cracks', emoji: '🏆',
      plato: 'virtual', gold: true, wallA: '#1a1204', wallB: '#a87a14', chevA: '#fff09a', chevB: '#ffd23a',
      glow: 0xffd23a, accent: 0xfff09a, fog: 0x0c0802, bg: 0x060401,
      host: { suit: 0x181818, shirt: 0xffffff, tie: 0xffd23a, bowtie: true },
      hashtag: '#AhoraCaigoCracks', decor: 'especial300', banner: 'MEJORES JUGADORES · LOS CRACKS', festivo: true,
      saludo: '¡Duelo de titanes! ¡Bienvenidos al Especial Mejores jugadores · Los Cracks!'
    },
    {
      id: 'los_frikis', name: 'Los Frikis', emoji: '🤓',
      plato: 'virtual', wallA: '#08244a', wallB: '#247a4a', chevA: '#3affb0', chevB: '#ffd23a',
      glow: 0x3affb0, accent: 0xffd23a, fog: 0x030e14, bg: 0x01070a,
      host: { suit: 0x24344a, shirt: 0xffffff, tie: 0x3affb0, glasses: true },
      hashtag: '#AhoraCaigoFrikis', decor: 'none', banner: 'ESPECIAL LOS FRIKIS', festivo: true,
      saludo: '¡Orgullo friki en el plató! ¡Bienvenidos al Especial Los Frikis de ¡Ahora Caigo!'
    }
  ];

  const INVENTADOS = [
    {
      id: 'inv_the_chase', name: 'Especial The Chase', emoji: '🏃', inventado: true,
      logoImg: BASE + 'especial_the_chase.png',
      plato: 'virtual', wallA: '#06143a', wallB: '#123a9a', chevA: '#ff3b3b', chevB: '#ffd23a',
      glow: 0x2a6aff, accent: 0xff3b3b, fog: 0x020612, bg: 0x010308,
      host: { suit: 0x101424, shirt: 0xffffff, tie: 0xff3b3b },
      hashtag: '#AhoraCaigoTheChase', decor: 'none', banner: 'ESPECIAL THE CHASE · 🆕 INVENTADO', festivo: true,
      saludo: '¡Comienza la persecución! ¡Bienvenidos al Especial The Chase de ¡Ahora Caigo!'
    },
    {
      id: 'inv_la_caza', name: 'Especial La Caza', emoji: '🎯', inventado: true,
      logoImg: BASE + 'especial_la_caza.png',
      plato: 'virtual', wallA: '#081a3a', wallB: '#1a4a8a', chevA: '#ffd23a', chevB: '#ff5a2a',
      glow: 0xff5a2a, accent: 0xffd23a, fog: 0x030814, bg: 0x01040a,
      host: { suit: 0x161a24, shirt: 0xffffff, tie: 0xff5a2a },
      hashtag: '#AhoraCaigoLaCaza', decor: 'none', banner: 'ESPECIAL LA CAZA · 🆕 INVENTADO', festivo: true,
      saludo: '¡Hoy nos vamos de caza! ¡Bienvenidos al Especial La Caza de ¡Ahora Caigo!'
    },
    {
      id: 'inv_el_cazador', name: 'Especial El Cazador', emoji: '🦅', inventado: true,
      logoImg: BASE + 'especial_el_cazador.png',
      plato: 'virtual', wallA: '#100a2a', wallB: '#3a1a7a', chevA: '#3ad0ff', chevB: '#ffd23a',
      glow: 0x3ad0ff, accent: 0xffd23a, fog: 0x060410, bg: 0x030208,
      host: { suit: 0x181428, shirt: 0xffffff, tie: 0x3ad0ff },
      hashtag: '#AhoraCaigoElCazador', decor: 'none', banner: 'ESPECIAL EL CAZADOR · 🆕 INVENTADO', festivo: true,
      saludo: '¡Que tiemble el cazador! ¡Bienvenidos al Especial El Cazador de ¡Ahora Caigo!'
    },
    {
      id: 'inv_caduta_campione', name: '¡Caduta Libera! Campione Edition', emoji: '🇮🇹', inventado: true,
      logoImg: BASE + 'caduta_libera_campione_edition.png',
      plato: 'virtual', wallA: '#0a266a', wallB: '#1a5ae0', chevA: '#3aff7a', chevB: '#ff3b3b',
      glow: 0x2a7aff, accent: 0xffd23a, fog: 0x040c24, bg: 0x020612,
      host: { suit: 0x102050, shirt: 0xffffff, tie: 0xffd23a },
      hashtag: '#CadutaLiberaCampione', decor: 'especial300', banner: 'CADUTA LIBERA CAMPIONE EDITION', festivo: true,
      saludo: '¡Bienvenidos a ¡Caduta Libera! Campione Edition en ¡Ahora Caigo!'
    },
    {
      id: 'inv_campeon_plata', name: 'Campeón Edition (Plata)', emoji: '🥈', inventado: true,
      logoImg: BASE + 'campeon_edition_plata.png',
      plato: 'virtual', wallA: '#1c2430', wallB: '#7a8a9e', chevA: '#ffffff', chevB: '#c8d4e4',
      glow: 0xd0dce8, accent: 0xffffff, fog: 0x0a0d12, bg: 0x050608,
      host: { suit: 0x2a303a, shirt: 0xffffff, tie: 0xc8d4e4, bowtie: true },
      hashtag: '#AhoraCaigoCampeónPlata', decor: 'especial300', banner: 'CAMPEÓN EDITION · PLATA', festivo: true,
      saludo: '¡Brillo metálico en el plató! ¡Bienvenidos a Campeón Edition Plata!'
    },
    {
      id: 'inv_campeon_ikeriano_azul', name: 'Campeón Edition · IKÉRIANO & CHATGPT (Azul)', emoji: '💙', inventado: true,
      logoImg: BASE + 'campeon_edition_ikeriano_azul.png',
      plato: 'virtual', wallA: '#061c5a', wallB: '#1a6aff', chevA: '#7fe0ff', chevB: '#ffd23a',
      glow: 0x2a8aff, accent: 0x7fe0ff, fog: 0x020818, bg: 0x01040c,
      host: { suit: 0x0a2060, shirt: 0xffffff, tie: 0x3ac8ff, bowtie: true },
      hashtag: '#CampeónIkerianoAzul', decor: 'especial300', banner: 'CAMPEÓN EDITION · IKÉRIANO & CHATGPT', festivo: true,
      saludo: '¡Bienvenidos a Campeón Edition de Ikeriano y ChatGPT, edición Azul!'
    },
    {
      id: 'inv_campeon_ikeriano_morado', name: 'Campeón Edition · IKÉRIANO & CHATGPT (Morado)', emoji: '💜', inventado: true,
      logoImg: BASE + 'campeon_edition_ikeriano_morado.png',
      plato: 'virtual', wallA: '#28065a', wallB: '#8a2ae0', chevA: '#e08aff', chevB: '#ffd23a',
      glow: 0xa84aff, accent: 0xffd23a, fog: 0x0c021a, bg: 0x06010e,
      host: { suit: 0x2a0c4a, shirt: 0xffffff, tie: 0xd07aff, bowtie: true },
      hashtag: '#CampeónIkerianoMorado', decor: 'especial300', banner: 'CAMPEÓN EDITION · IKÉRIANO & CHATGPT', festivo: true,
      saludo: '¡Bienvenidos a Campeón Edition de Ikeriano y ChatGPT, edición Morada!'
    },
    {
      id: 'inv_300_plato', name: '300 suscriptores (Plató)', emoji: '🎉', inventado: true,
      logoImg: BASE + '300_suscriptores_plato.png',
      plato: 'virtual', wallA: '#08205a', wallB: '#1a5ae0', chevA: '#ffd23a', chevB: '#ff9a1a',
      glow: 0xffd23a, accent: 0x2a8aff, fog: 0x030a1c, bg: 0x01050e,
      host: { suit: 0x101c3a, shirt: 0xffffff, tie: 0xffd23a, hat: 'fiesta' },
      hashtag: '#AhoraCaigo300Plató', decor: 'especial300', banner: '300 SUSCRIPTORES · PLATÓ', festivo: true,
      saludo: '¡Trescientos suscriptores a lo grande! ¡Bienvenidos al Especial 300 suscriptores Plató!'
    },
    {
      id: 'inv_300_brillo', name: '300 suscriptores (Brillo)', emoji: '✨', inventado: true,
      logoImg: BASE + '300_suscriptores_brillo.png',
      plato: 'virtual', gold: true, wallA: '#3a2204', wallB: '#e6a81a', chevA: '#fff8c8', chevB: '#ffd23a',
      glow: 0xffe066, accent: 0xffffff, fog: 0x120a02, bg: 0x080501,
      host: { suit: 0x1c1408, shirt: 0xffffff, tie: 0xffe066, bowtie: true, hat: 'fiesta' },
      hashtag: '#AhoraCaigo300Brillo', decor: 'especial300', banner: '300 SUSCRIPTORES · BRILLO', festivo: true,
      saludo: '¡Más brillo que nunca! ¡Bienvenidos al Especial 300 suscriptores Brillo!'
    },
    {
      id: 'inv_ahora_caigo_nuevo', name: '¡Ahora Caigo! Nuevo', emoji: '⚡', inventado: true,
      logoImg: BASE + 'ahora_caigo_nuevo.png',
      plato: 'virtual', wallA: '#08247a', wallB: '#1a7aff', chevA: '#ffe03a', chevB: '#00e5ff',
      glow: 0x00d8ff, accent: 0xffe03a, fog: 0x020a20, bg: 0x010510,
      host: { suit: 0x102860, shirt: 0xffffff, tie: 0xffe03a },
      hashtag: '#AhoraCaigoNuevo', decor: 'none', banner: '¡AHORA CAIGO! NUEVO', festivo: true,
      saludo: '¡Estrenamos imagen! ¡Bienvenidos a ¡Ahora Caigo! Nuevo!'
    },
    {
      id: 'inv_ya_caigo', name: '¡Ya Caigo!', emoji: '🌀', inventado: true,
      logoImg: BASE + 'ya_caigo.png',
      plato: 'virtual', wallA: '#063a4a', wallB: '#14b8a8', chevA: '#ffd23a', chevB: '#ff6a3a',
      glow: 0x14d8c8, accent: 0xffd23a, fog: 0x021216, bg: 0x01090b,
      host: { suit: 0x0e3440, shirt: 0xffffff, tie: 0xffd23a },
      hashtag: '#YaCaigo', decor: 'none', banner: '¡YA CAIGO!', festivo: true,
      saludo: '¡Ahora sí que sí: ¡Ya Caigo! ¡Bienvenidos a este especial con mucho ritmo!'
    }
  ];

  const TODOS_NUEVOS = [...OFICIALES_CON_LOGO, ...OFICIALES_SIN_LOGO, ...INVENTADOS];
  const POR_ID = {};
  TODOS_NUEVOS.forEach((t) => { POR_ID[t.id] = t; });

  function inyectarCSS() {
    if (document.getElementById('esp189css')) return;
    const s = document.createElement('style');
    s.id = 'esp189css';
    s.textContent = `
.themes.esp189-inv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:100%;max-width:100%;box-sizing:border-box}
.tbtn.esp189-logo{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:4px;padding:5px 4px 6px;min-width:0;box-sizing:border-box;overflow:hidden}
.tbtn.esp189-logo img.esp189-img{width:100%;height:54px;object-fit:contain;border-radius:6px;background:#040a2099;display:block}
.tbtn.esp189-logo .esp189-lbl{font-size:11px;line-height:1.15;text-align:center;word-break:break-word;max-width:100%}
.tbtn.esp189-logo .esp189-badge{display:inline-block !important;width:auto !important;height:auto !important;font:900 9px/1.2 Arial,sans-serif !important;background:#ff3d7f;color:#fff;border-radius:4px;padding:2px 6px;margin-top:2px;letter-spacing:.02em;white-space:nowrap}
.esp189-sec{margin:12px 0 6px;text-align:center;font:900 clamp(11px,1.6vw,14px) Arial,sans-serif;color:#ffd23a;letter-spacing:.04em;text-transform:uppercase;text-shadow:0 2px 4px #000}
@media (max-height:460px){.tbtn.esp189-logo img.esp189-img{height:38px}}
`;
    document.head.appendChild(s);
  }

  const texCache = {};
  let activeLogoUrl = null;
  function aplicarLogoEnPlato(th) {
    const X = api();
    const T = X && X.T;
    const Oe = X && X.Oe;
    if (!T || !Oe || !Oe.studio || !Oe.studio.screenMats) return;
    const url = th && (th.logoImg || EXISTENTE_LOGOS[th.id]) || null;
    const mats = Oe.studio.screenMats;
    if (!url) {
      if (activeLogoUrl) {
        mats.forEach((m) => {
          if (m && m.__esp189prev !== undefined) {
            m.map = m.__esp189prev;
            m.__esp189prev = undefined;
            m.needsUpdate = true;
          }
        });
        activeLogoUrl = null;
      }
      return;
    }
    activeLogoUrl = url;
    const applyTex = (tex) => {
      if (activeLogoUrl !== url) return;
      mats.forEach((m) => {
        if (!m) return;
        if (m.__esp189prev === undefined) m.__esp189prev = m.map;
        m.map = tex;
        m.needsUpdate = true;
      });
    };
    if (texCache[url]) { applyTex(texCache[url]); return; }
    const im = new Image();
    im.onload = () => {
      try {
        const cv = document.createElement('canvas');
        cv.width = 512; cv.height = 288;
        const g = cv.getContext('2d');
        const gr = g.createLinearGradient(0, 0, 0, cv.height);
        gr.addColorStop(0, (th && th.wallA) || '#06143a');
        gr.addColorStop(1, (th && th.wallB) || '#14328c');
        g.fillStyle = gr; g.fillRect(0, 0, cv.width, cv.height);
        const k = Math.min((cv.width - 24) / im.naturalWidth, (cv.height - 20) / im.naturalHeight);
        const w = im.naturalWidth * k, h = im.naturalHeight * k;
        g.drawImage(im, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
        const tex = new T.CanvasTexture(cv);
        tex.colorSpace = T.SRGBColorSpace;
        tex.needsUpdate = true;
        texCache[url] = tex;
        applyTex(tex);
      } catch (e) { }
    };
    im.src = url;
  }

  function decorarMenu() {
    const X = api();
    if (!X || !X.ma) return;
    const menu = document.getElementById('menu');
    if (!menu || menu.classList.contains('hidden')) return;
    const themes = menu.querySelector('.themes');
    if (!themes || themes.dataset.esp189 === '1') return;
    const btns = [...themes.querySelectorAll('button.tbtn')];
    if (btns.length < 15) return;
    const esEspeciales = btns.some((b) => /Fondo del Mar/i.test(b.textContent || ''));
    if (!esEspeciales) return;

    themes.dataset.esp189 = '1';
    inyectarCSS();

    let invWrap = menu.querySelector('#esp189-inv-wrap');
    if (invWrap) invWrap.remove();
    invWrap = document.createElement('div');
    invWrap.id = 'esp189-inv-wrap';
    const invTitle = document.createElement('div');
    invTitle.className = 'esp189-sec';
    invTitle.textContent = '🆕 INVENTADO · Especiales creados por Ikeriano';
    const invGrid = document.createElement('div');
    invGrid.className = 'themes esp189-inv';
    invWrap.append(invTitle, invGrid);
    themes.after(invWrap);

    const ma = X.ma;
    btns.forEach((btn, idx) => {
      const th = ma[idx];
      if (!th) return;
      const logo = th.logoImg || EXISTENTE_LOGOS[th.id] || null;
      if (logo) {
        btn.classList.add('esp189-logo');
        btn.innerHTML = '';
        const img = document.createElement('img');
        img.className = 'esp189-img';
        img.src = logo;
        img.alt = th.name;
        img.decoding = 'async';
        img.loading = 'eager';
        const lbl = document.createElement('div');
        lbl.className = 'esp189-lbl';
        lbl.textContent = th.name;
        btn.append(img, lbl);
        if (th.inventado) {
          const bd = document.createElement('span');
          bd.className = 'esp189-badge';
          bd.textContent = '🆕 INVENTADO';
          btn.appendChild(bd);
        }
      }
      if (th.inventado) {
        invGrid.appendChild(btn);
      }
    });
  }

  function registrar() {
    const X = api();
    if (!X || !X.ma) return false;
    const ma = X.ma;
    const mar = ma.find((t) => t.id === 'mar');
    if (mar && !mar.logoImg) mar.logoImg = EXISTENTE_LOGOS.mar;

    for (const th of TODOS_NUEVOS) {
      if (!ma.find((t) => t.id === th.id)) ma.push(th);
    }

    if (X.Oe && X.Oe.setTheme && !X.Oe.setTheme.__esp189) {
      const origSet = X.Oe.setTheme.bind(X.Oe);
      X.Oe.setTheme = function (th) {
        const res = origSet(th);
        try { aplicarLogoEnPlato(th); } catch (e) { }
        return res;
      };
      X.Oe.setTheme.__esp189 = 1;
      try {
        const saved = localStorage.getItem('ac_theme');
        if (saved && (POR_ID[saved] || EXISTENTE_LOGOS[saved])) {
          const found = ma.find((t) => t.id === saved);
          if (found) { X.setKt && X.setKt(found.id); X.Oe.setTheme(found); }
        }
      } catch (e) { }
    }

    if (X.Je && X.setJe && !X.Je.__esp189) {
      const origJe = X.Je;
      const wrapped = function (a, ...rest) {
        const r = origJe.call(this, a, ...rest);
        if (a === 'play' || a === 'ar') {
          try { decorarMenu(); } catch (e) { console.warn('esp189 menu', e); }
        }
        return r;
      };
      wrapped.__esp189 = 1;
      X.setJe(wrapped);
    }

    const menu = document.getElementById('menu');
    if (menu && !menu.__esp189obs) {
      menu.__esp189obs = new MutationObserver(() => { try { decorarMenu(); } catch (e) { } });
      menu.__esp189obs.observe(menu, { childList: true, subtree: false });
    }

    setInterval(() => {
      document.querySelectorAll('.mver').forEach((e) => {
        if (e.textContent !== 'v1.90') e.textContent = 'v1.90';
      });
    }, 900);

    W.__especiales189 = {
      oficialesConLogo: OFICIALES_CON_LOGO.length,
      oficialesSinLogo: OFICIALES_SIN_LOGO.length,
      inventados: INVENTADOS.length,
      totalNuevos: TODOS_NUEVOS.length,
      aplicarLogoEnPlato
    };
    return true;
  }

  let tries = 0;
  (function wait() {
    if (registrar()) return;
    if (++tries < 80) setTimeout(wait, 150);
  })();
})();
