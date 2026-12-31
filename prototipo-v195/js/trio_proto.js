/* Prototipo trío + AntenaPlayStation TV de verdad · 31-12-2026
   Todo 🆕 INVENTADO y APAGADO por defecto. No toca el clásico.
   - Arregla tapados a 800×360 (botón AntenaPlayStation compacto abajo-izquierda)
   - Trío en el plató: ikeriano como en los vídeos (americana azul marino, camiseta
     blanca, vaqueros y zapatillas blancas), Muse tal cual es (peluche crema peludo,
     cara ovalada, mejillas rosadas) y Grok Bot (violeta, tal cual es).
     Sprites recortados de las hojas de personaje (js/trio_sprites.js).
   - Opción MUSE PRESENTADOR
   - Campanadas Fin de Año con ikeriano y Muse
   - AntenaPlayStation como cadena real: mosca, ticker «a continuación», continuidad/parrilla
*/
(function () {
  'use strict';
  var D = document, W = window;
  var KEYS = { trio: 'ac_proto_trio', muse: 'ac_proto_muse_presentador', camp: 'ac_proto_campanadas', aps: 'ac_proto_aps_tv', tele: 'ac_proto_telediario_aps', plato: 'ac_proto_plato_roblox', tf: 'ac_proto_tomas_falsas', dc: 'ac_proto_detras_camaras', arreglo: 'ac_proto_arreglo_chat_sala', pres: 'ac_proto_presentacion_trio' };
  function on(k) { try { return localStorage.getItem(KEYS[k]) === '1'; } catch (e) { return false; } }
  function setOn(k, v) { try { localStorage.setItem(KEYS[k], v ? '1' : '0'); } catch (e) {} }
  function eng() { try { return W.__eng || (W.__ac159 && W.__ac159().Oe) || null; } catch (e) { return W.__eng || null; } }
  function three() { try { return (W.__ac159 && W.__ac159().T) || W.THREE || null; } catch (e) { return null; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- CSS: anti-tapados + vida APS ---------- */
  var st = D.createElement('style'); st.id = 'trioProtoCss';
  st.textContent = [
    /* botón APS: compacto, abajo-izquierda, ya no tapa «Toca para empezar» ni Opciones */
    '#apsMenuBtn{position:fixed!important;left:8px!important;right:auto!important;bottom:8px!important;transform:none!important;z-index:99990!important;padding:6px 10px!important;font:900 12px Arial,sans-serif!important;border:2px solid #ffd23a!important;border-radius:20px!important;color:#fff!important;background:linear-gradient(90deg,#0b2a9a,#2f6bff,#7a2fd0,#0b2a9a)!important;background-size:220% 100%!important;animation:apsBrillo 5s linear infinite;box-shadow:0 3px 12px #000a,0 0 14px #2f6bff88!important;max-width:46vw;white-space:nowrap}',
    '@keyframes apsBrillo{to{background-position:220% 0}}',
    'body.v193salaabierta #apsMenuBtn{display:none!important}',
    '.title .ttap{position:relative;z-index:5;display:inline-block;background:rgba(4,10,40,.78);border:2px solid #ffd23a;border-radius:22px;padding:5px 18px;margin-bottom:48px!important;text-shadow:0 2px 4px #000}',
    '#menu .col.ui{padding-bottom:58px!important;scroll-padding-bottom:58px}',
    /* panel v193 más compacto: caben los interruptores bajando sin tapados */
    '#v193panel .orow{padding:0 2px!important;gap:5px!important}',
    '#v193panel .orow label{font-size:12px!important;min-width:170px!important}',
    '#v193panel .orow button{padding:2px 9px!important;font-size:12px!important}',
    '#v193sala>div:last-child{bottom:6px!important}',
    /* mosca de cadena */
    '#apsMosca{position:fixed;left:8px;top:8px;z-index:99991;display:none;align-items:center;gap:6px;pointer-events:none;font:900 12px Arial;color:#fff;text-shadow:0 2px 4px #000}',
    '#apsMosca .lg{background:linear-gradient(135deg,#2f6bff,#7a2fd0);border:2px solid #fff;border-radius:10px;padding:3px 8px;box-shadow:0 3px 10px #000a}',
    '#apsMosca .dir{background:#e02020;border-radius:6px;padding:2px 7px;font-size:11px;letter-spacing:.06em;animation:apsDir 1.6s ease-in-out infinite}',
    '@keyframes apsDir{50%{opacity:.55}}',
    'body.apsTvOn #apsMosca{display:flex}',
    /* ticker a continuación */
    '#apsTicker{position:fixed;left:196px;right:8px;bottom:8px;height:26px;z-index:99989;display:none;overflow:hidden;border-radius:8px;background:linear-gradient(90deg,#07163d,#0b2a9a);border:1px solid #ffd23a88;color:#fff;font:800 13px/26px Arial;pointer-events:none}',
    '#apsTicker b{background:#ffd23a;color:#3a2600;padding:0 8px;margin-right:8px;border-radius:0 6px 6px 0}',
    '#apsTicker .roll{display:inline-block;white-space:nowrap;animation:apsRoll 22s linear infinite}',
    '@keyframes apsRoll{from{transform:translateX(30%)}to{transform:translateX(-100%)}}',
    'body.apsTvOn #apsTicker{display:block}',
    '@media (max-width:860px){#apsTicker{left:8px;bottom:42px}}',
    /* faldón trío / presentador */
    '#trioFaldon{position:fixed;left:50%;bottom:44px;transform:translateX(-50%);z-index:99992;display:none;max-width:94vw;text-align:center;pointer-events:none}',
    '#trioFaldon .nom{background:linear-gradient(90deg,#0b2a9a,#7a2fd0);border:2px solid #ffd23a;border-radius:14px;color:#fff;font:900 15px Arial;padding:4px 14px;box-shadow:0 4px 16px #000b;text-shadow:0 2px 3px #000}',
    '#trioFaldon .frase{margin-top:5px;background:rgba(255,255,255,.96);color:#10204a;border-radius:14px;font:700 13px Arial;padding:5px 12px;box-shadow:0 4px 14px #000a}',
    'body.trioVista #trioFaldon{display:block;bottom:56px}',
    'body.menuAbierto #apsTicker{display:none!important}',
    '#trioVolver{position:fixed;left:8px;top:44px;z-index:99995;display:none;background:linear-gradient(#e63a3a,#9a0b0b);color:#fff;border:2px solid #fff;border-radius:10px;padding:6px 12px;font:900 13px Arial;cursor:pointer}',
    'body.trioVista #trioVolver{display:block}',
    /* continuidad / parrilla */
    '#apsContinuidad{position:fixed;inset:0;z-index:99996;display:none;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 30%,#1a3aa0 0%,#07163d 55%,#02040c 100%);color:#fff;font-family:Arial}',
    '#apsContinuidad.on{display:flex}',
    '#apsContinuidad .card{width:min(680px,94vw);max-height:92vh;overflow:auto;background:rgba(4,10,40,.82);border:3px solid #ffd23a;border-radius:18px;padding:14px 18px;box-shadow:0 10px 40px #000}',
    '#apsContinuidad h2{margin:0 0 2px;font:900 26px Arial Black,Arial}',
    '#apsContinuidad .sub{color:#ffe58a;font-weight:800;margin-bottom:10px}',
    '#apsContinuidad .fila{display:flex;gap:10px;align-items:center;background:#ffffff14;border:1px solid #ffffff2a;border-radius:12px;padding:7px 12px;margin:6px 0}',
    '#apsContinuidad .hora{font:900 17px Arial;color:#ffd23a;min-width:52px}',
    '#apsContinuidad .prog{font:900 16px Arial}',
    '#apsContinuidad .det{font-size:12px;opacity:.85}',
    '#apsContinuidad .ahora{background:linear-gradient(90deg,#2f6bff55,#7a2fd055);border-color:#ffd23a}',
    '#apsContinuidad button{margin-top:10px;background:linear-gradient(#ffd84a,#f0a000);color:#3a2600;border:0;border-radius:20px;padding:8px 20px;font:900 15px Arial;cursor:pointer}',
    /* campanadas */
    '#campanadas{position:fixed;inset:0;z-index:99994;display:none;pointer-events:none;color:#fff;font-family:Arial;text-align:center}',
    '#campanadas.on{display:block}',
    '#campanadas .top{margin:10px auto 0;width:fit-content;max-width:72vw;background:rgba(4,10,40,.85);border:3px solid #ffd23a;border-radius:18px;padding:6px 16px;box-shadow:0 8px 30px #000}',
    '#campanadas .reloj{font:900 34px Arial Black,Arial;color:#ffd23a;text-shadow:0 3px 8px #000;line-height:1}',
    '#campanadas .tit{font:900 18px Arial}',
    '#campanadas .uvas{font-size:26px;letter-spacing:4px}',
    '#campanadas .confeti{position:absolute;inset:0;overflow:hidden}',
    '#campanadas .confeti i{position:absolute;top:-14px;width:8px;height:13px;border-radius:2px;animation:campCae linear infinite}',
    '@keyframes campCae{to{transform:translateY(390px) rotate(560deg)}}',
    '#campCerrar{position:fixed;right:8px;top:44px;z-index:99997;display:none;background:linear-gradient(#e63a3a,#9a0b0b);color:#fff;border:2px solid #fff;border-radius:10px;padding:6px 12px;font:900 13px Arial;cursor:pointer}',
    'body.campOn #campCerrar{display:block}',
    /* telediario APS */
    '#telediario{position:fixed;inset:0;z-index:99998;display:none;overflow:hidden;color:#fff;font-family:Arial;background:radial-gradient(ellipse at 50% 18%,#2f6bff 0%,#0b2a9a 42%,#07163d 78%,#02040c 100%)}',
    '#telediario.on{display:block}',
    '#telediario .mapa{position:absolute;inset:0;opacity:.16;background:repeating-linear-gradient(115deg,transparent 0 46px,#9fc2ff 46px 48px),repeating-linear-gradient(25deg,transparent 0 46px,#9fc2ff 46px 48px)}',
    '#telediario .pantalla{position:absolute;left:50%;top:44px;transform:translateX(-50%);width:430px;max-width:62vw;height:118px;border:3px solid #ff8a00;border-radius:20px;background:linear-gradient(135deg,rgba(4,10,40,.9),rgba(84,24,150,.78));box-shadow:0 10px 34px #000c,inset 0 2px 0 #ffffff66;box-shadow:0 10px 34px #000c;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:6px 14px;box-sizing:border-box}',
    '#telediario .pantalla .cad{font:900 13px Arial;color:#ffe58a;letter-spacing:.14em}',
    '#telediario .pantalla .titularPantalla{font:900 21px/1.12 Arial Black,Arial;text-shadow:0 3px 8px #000}',
    '#telediario .barraTop{position:absolute;left:0;right:0;top:0;height:36px;display:flex;align-items:center;gap:10px;padding:0 12px;box-sizing:border-box;background:linear-gradient(90deg,#07163d,#0b2a9a 55%,#7a2fd0);border-bottom:3px solid #ffd23a}',
    '#telediario .barraTop .nombre{font:900 20px Arial Black,Arial;letter-spacing:.04em}',
    '#telediario .barraTop .nombre span{color:#ffd23a}',
    '#telediario .dir{background:#e02020;border-radius:6px;padding:2px 8px;font:900 12px Arial;letter-spacing:.06em;animation:apsDir 1.6s ease-in-out infinite}',
    '#telediario .reloj{margin-left:auto;font:900 16px Arial;background:rgba(0,0,0,.45);border:1px solid #ffffff66;border-radius:8px;padding:2px 10px}',
    '#telediario .mesa{position:absolute;left:50%;bottom:92px;transform:translateX(-50%);width:520px;max-width:80vw;height:56px;background:linear-gradient(180deg,#dfe9ff 0%,#8fb2ff 18%,#173a9e 20%,#07163d 100%);border:3px solid #ffd23a;border-radius:18px 18px 10px 10px;box-shadow:0 14px 34px #000d;display:flex;align-items:center;justify-content:center}',
    '#telediario .mesa .logoMesa{font:900 22px Arial Black,Arial;color:#fff;text-shadow:0 2px 6px #000}',
    '#telediario .mesa .logoMesa span{color:#ffd23a}',
    '#telediario .presentador{position:absolute;bottom:126px;text-align:center;z-index:3}',
    '#telediario .presentador img{display:block;margin:0 auto;filter:drop-shadow(0 8px 10px #000b);animation:teleBalanceo 2.6s ease-in-out infinite}',
    '@keyframes teleBalanceo{50%{transform:translateY(-5px) rotate(-1deg)}}',
    '#telediario .presentador .rotulo{display:inline-block;margin-top:2px;background:linear-gradient(90deg,#0b2a9a,#7a2fd0);border:2px solid #ffd23a;border-radius:12px;padding:2px 14px;font:900 16px Arial;box-shadow:0 4px 14px #000b}',
    '#telediario .presentador .cargo{display:block;font:800 11px Arial;color:#ffe58a;text-shadow:0 2px 4px #000}',
    '#telediario .pIker{left:7%} #telediario .pIker img{height:162px}',
    '#telediario .pMuse{right:9%} #telediario .pMuse img{height:144px;margin-top:34px}',
    '#telediario .faldonTele{position:absolute;left:12px;right:12px;bottom:34px;z-index:4;background:linear-gradient(90deg,#e02020 0 118px,rgba(4,10,40,.94) 118px);border:2px solid #fff;border-radius:10px;padding:5px 12px 5px 130px;font:900 15px/1.15 Arial;box-shadow:0 6px 20px #000b;min-height:20px}',
    '#telediario .faldonTele .tag{position:absolute;left:0;top:0;bottom:0;width:118px;display:flex;align-items:center;justify-content:center;font:900 15px Arial Black,Arial}',
    '#telediario .tickerTele{position:absolute;left:0;right:0;bottom:0;height:28px;overflow:hidden;background:#02040c;border-top:2px solid #ffd23a;font:800 14px/28px Arial;white-space:nowrap}',
    '#telediario .tickerTele .roll{display:inline-block;animation:apsRoll 26s linear infinite}',
    '#telediario .tickerTele b{color:#ffd23a}',
    '#telediario .conexion{position:absolute;right:12px;top:46px;width:150px;z-index:5;display:none;background:rgba(4,10,40,.92);border:3px solid #b07aff;border-radius:14px;padding:8px;text-align:center;box-shadow:0 10px 28px #000c}',
    '#telediario .conexion.on{display:block}',
    '#telediario .conexion .cab{font:900 12px Arial;color:#e4d4ff;letter-spacing:.05em}',
    '#telediario .grokBlob{width:74px;height:84px;margin:6px auto 2px;background:radial-gradient(circle at 35% 30%,#c79aff,#7a2fd0 62%,#4c148f);border-radius:48% 48% 46% 46%/54% 54% 42% 42%;position:relative;animation:teleBalanceo 1.8s ease-in-out infinite}',
    '#telediario .grokBlob i{position:absolute;top:30px;width:10px;height:16px;background:#14142a;border-radius:50%}',
    '#telediario .grokBlob i:first-child{left:22px} #telediario .grokBlob i:last-child{right:22px}',
    '#telediario .conexion .nom{font:900 16px Arial}',
    '#telediario .conexion .frase{font:700 12px Arial;color:#ffe58a}',
    '#telediario .cabecera{position:absolute;inset:0;z-index:50;display:none;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,#2f6bff 0%,#07163d 62%,#02040c 100%);text-align:center}',
    '#telediario .cabecera.on{display:flex}',
    '#telediario .cabecera .bola{width:150px;height:150px;border-radius:50%;border:4px solid #ffd23a;background:repeating-linear-gradient(0deg,transparent 0 18px,#9fc2ff88 18px 20px),repeating-linear-gradient(90deg,transparent 0 18px,#9fc2ff88 18px 20px),radial-gradient(circle at 35% 30%,#7db4ff,#0b2a9a 70%);animation:teleGira 5s linear infinite;box-shadow:0 0 44px #2f6bff}',
    '@keyframes teleGira{to{transform:rotate(360deg)}}',
    '#telediario .cabecera h1{margin:12px 0 2px;font:900 42px Arial Black,Arial;text-shadow:0 5px 16px #000;animation:teleEntra .8s ease both}',
    '#telediario .cabecera h1 span{color:#ffd23a}',
    '#telediario .cabecera .sub{font:900 18px Arial;color:#ffe58a;letter-spacing:.12em}',
    '@keyframes teleEntra{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}',
    '#teleCerrar{position:fixed;right:8px;top:44px;z-index:99999;display:none;background:linear-gradient(#e63a3a,#9a0b0b);color:#fff;border:2px solid #fff;border-radius:10px;padding:6px 12px;font:900 13px Arial;cursor:pointer}',
    'body.teleOn #teleCerrar{display:block}',
    'body.teleOn #apsTicker,body.teleOn #trioFaldon{display:none!important}',
    /* ===== GRAFISMOS DE TELE DE VERDAD (criterio para todos los juegos) =====
       Nada de cajas planas: degradado azul/violeta del plató + borde dorado,
       brillo superior, sombra profunda, entrada suave y tipografía con fuerza.
       Se aplica con cuidado a grafismos del clásico sin tapar a 800x360. */
    '#menu button,#actions button,#topbar button,.btn{background:linear-gradient(180deg,#5b8cff 0%,#1d4ed8 45%,#0b2a9a 100%)!important;border:2px solid #ffd23a!important;border-radius:14px!important;color:#fff!important;font-weight:900!important;text-shadow:0 2px 4px #000;box-shadow:0 5px 16px #000a,inset 0 1px 0 #ffffffaa,inset 0 -3px 0 #0006!important;transition:transform .15s ease,filter .15s ease}',
    '#menu button:active,#actions button:active,.btn:active{transform:scale(.96);filter:brightness(1.25)}',
    '#lower3{background:linear-gradient(90deg,#e02020 0 14px,rgba(4,10,40,.94) 14px)!important;border:2px solid #ffd23a!important;border-radius:12px!important;color:#fff!important;font-weight:900!important;text-shadow:0 2px 4px #000;box-shadow:0 8px 24px #000b!important;animation:grafEntra .45s ease both}',
    '#bubble{background:linear-gradient(180deg,#ffffff,#dfe9ff)!important;border:3px solid #ffd23a!important;border-radius:18px!important;box-shadow:0 10px 28px #000b!important;color:#10204a!important;animation:grafEntra .4s ease both}',
    '#toast,#hint{background:linear-gradient(90deg,#0b2a9a,#7a2fd0)!important;border:2px solid #ffd23a!important;border-radius:14px!important;color:#fff!important;font-weight:900!important;text-shadow:0 2px 4px #000;box-shadow:0 8px 24px #000b!important}',
    '.premio,.premios .premio{background:linear-gradient(180deg,#ffe58a,#f0a000)!important;color:#3a2600!important;border:2px solid #fff!important;border-radius:10px!important;font-weight:900!important;box-shadow:0 4px 14px #000a,inset 0 1px 0 #fff!important}',
    '.reloj,.relojR,#timer{background:radial-gradient(circle at 35% 30%,#2f6bff,#07163d 75%)!important;border:3px solid #ffd23a!important;border-radius:50%!important;color:#fff!important;font-weight:900!important;text-shadow:0 2px 5px #000;box-shadow:0 6px 18px #000b,0 0 16px #2f6bff88!important}',
    '.nombre,.nombreJugador,.rotulo{background:linear-gradient(90deg,#0b2a9a,#7a2fd0)!important;border:2px solid #ffd23a!important;border-radius:12px!important;color:#fff!important;font-weight:900!important;text-shadow:0 2px 4px #000;box-shadow:0 5px 16px #000a!important}',
    '#v193panel,#trioPanel{box-shadow:0 12px 34px #000c,inset 0 1px 0 #ffffff55!important;animation:grafEntra .45s ease both}',
    '#apsMosca .lg{background:linear-gradient(135deg,#2f6bff,#7a2fd0)!important;border:2px solid #ffd23a!important;box-shadow:0 4px 14px #000a,0 0 14px #2f6bff77!important}',
    '#trioFaldon .nom{animation:grafEntra .45s ease both}',
    '#telediario .pantalla{animation:grafFade .5s ease both}',
    '#telediario .faldonTele{animation:grafFade .45s ease both}',
    '#telediario .mesa{background:linear-gradient(180deg,#ffffff 0%,#bcd2ff 14%,#2f6bff 18%,#0b2a9a 55%,#07163d 100%)!important;box-shadow:0 16px 38px #000d,inset 0 2px 0 #fff!important}',
    '@keyframes grafEntra{from{transform:translateY(14px);opacity:0}to{transform:translateY(0);opacity:1}}',
    '@keyframes grafFade{from{opacity:0}to{opacity:1}}',
    /* Estilo programa real (referencia YouTube de ikeriano, recreado en espíritu):
       azul eléctrico/morado/magenta/rosa, acentos amarillo/naranja/rojo,
       anillos tipo trampilla, banda de pregunta azul semitransparente con
       extremos negro-amarillo, temporizador pastilla amarilla, nombres en
       placa ovalada blanca, premios metálicos plateados. */
    '#lower3,#telediario .faldonTele{background:linear-gradient(90deg,#111 0 10px,#ffd23a 10px 16px,rgba(6,32,90,.92) 16px,rgba(0,90,160,.88) calc(100% - 16px),#ffd23a calc(100% - 16px) calc(100% - 10px),#111 calc(100% - 10px))!important;border:2px solid #ff2fb3!important;border-radius:22px!important}',
    '.reloj,.relojR,#timer{background:linear-gradient(180deg,#ffe58a,#ffb300)!important;border:3px solid #111!important;border-radius:22px!important;color:#111!important;text-shadow:none!important;box-shadow:0 6px 18px #000b!important}',
    '.nombre,.nombreJugador{background:linear-gradient(180deg,#ffffff,#dfe9ff)!important;border:2px solid #ff8a00!important;border-radius:50%!important;color:#10204a!important;text-shadow:none!important;padding:4px 14px!important}',
    '.premio,.premios .premio{background:linear-gradient(180deg,#ffffff,#b9c6dd 55%,#7d8aa5)!important;color:#10204a!important;border:2px solid #ff2fb3!important;text-shadow:0 1px 0 #fff!important}',
    '#telediario .pantalla{border-color:#ff2fb3!important;box-shadow:0 10px 34px #000c,0 0 26px #ff2fb366,inset 0 2px 0 #ffffff66!important}',
    '#telediario .mesa{border-color:#ff8a00!important}',
    'body.trioVista::before{content:"#AhoraCaigo";position:fixed;left:12px;top:44px;z-index:99990;color:#fff;font:900 16px Arial;text-shadow:0 2px 6px #000;pointer-events:none}',

    /* ===== PLATÓ ROBLOX / CAMPEÓN + MINIJUEGO (referencias de ikeriano) ===== */
    '#platoRoblox{position:fixed;inset:0;z-index:99993;display:none;overflow:hidden;background:radial-gradient(ellipse at 50% 0%,#123a8a 0%,#050b24 45%,#01030a 100%);color:#fff;font-family:Arial;--luz:#2f6bff;--luz2:#00d5ff;--suelo:#dfe9ff}',
    '#platoRoblox.on{display:block}',
    '#platoRoblox.magenta{--luz:#ff2fb3;--luz2:#7a2fd0;--suelo:#ffd7f2}',
    '#platoRoblox.verde{--luz:#22e07a;--luz2:#ffd23a;--suelo:#e6ffe9}',
    '#platoRoblox .techo{position:absolute;left:50%;top:-118px;width:640px;height:210px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse at center,#0b2a9a 0 34%,#07163d 58%,transparent 72%);box-shadow:0 0 60px var(--luz)}',
    '#platoRoblox .anillo{position:absolute;left:50%;top:-52px;width:580px;height:130px;transform:translateX(-50%);border:14px solid var(--luz);border-radius:50%;opacity:.92;filter:drop-shadow(0 0 16px var(--luz));transition:border-color .8s}',
    '#platoRoblox .truss{position:absolute;left:0;right:0;top:0;height:34px;background:repeating-linear-gradient(90deg,transparent 0 34px,#9fb6d866 34px 38px),linear-gradient(#2a3550,#11182c);opacity:.9}',
    '#platoRoblox .foco{position:absolute;top:26px;width:18px;height:18px;border-radius:50%;background:radial-gradient(circle,#fff,var(--luz2) 55%,transparent 72%);box-shadow:0 0 18px var(--luz2)}',
    '#platoRoblox .haz{position:absolute;top:38px;width:74px;height:230px;background:linear-gradient(180deg,#ffffffcc,transparent 78%);clip-path:polygon(44% 0,56% 0,100% 100%,0 100%);opacity:.34;mix-blend-mode:screen;transform-origin:top center;animation:platoHaz 5s ease-in-out infinite}',
    '@keyframes platoHaz{50%{transform:rotate(5deg);opacity:.5}}',
    '#platoRoblox .led{position:absolute;left:0;right:0;height:7px;background:linear-gradient(90deg,var(--luz),var(--luz2),#ff2fb3,#ffd23a,var(--luz));background-size:220% 100%;animation:apsBrillo 6s linear infinite;box-shadow:0 0 14px var(--luz)}',
    '#platoRoblox .pantCentral{position:absolute;left:50%;top:52px;transform:translateX(-50%);width:220px;height:104px;background:linear-gradient(160deg,#2f6bff,#0b2a9a 70%);border:3px solid #0af;border-radius:10px;box-shadow:0 10px 30px #000c,0 0 26px #2f6bff88;text-align:center;z-index:3}',
    '#platoRoblox .pantCentral .huellas{width:34px;height:34px;margin:4px auto 0;border:4px solid #ff8a00;border-radius:50%;background:radial-gradient(circle,#ffd23a33,transparent);font-size:17px;line-height:34px}',
    '#platoRoblox .pantCentral .logo{font:900 24px/1 Arial Black,Arial;text-shadow:0 3px 0 #07163d,0 5px 10px #000}',
    '#platoRoblox .pastilla{position:absolute;bottom:6px;min-width:40px;margin:0;padding:1px 10px;border-radius:14px;background:linear-gradient(180deg,#ffe58a,#f0a000);color:#201600;font:900 15px Arial;border:2px solid #111}',
    '#platoRoblox .chev{position:absolute;top:74px;width:190px;height:74px;background:repeating-linear-gradient(115deg,#ffd23a 0 26px,#0b2a9a 26px 52px);border:3px solid #0af;border-radius:8px;box-shadow:0 8px 24px #000a;opacity:.96}',
    '#platoRoblox .chev.izq{left:22px} #platoRoblox .chev.der{right:22px;transform:scaleX(-1)}',
    '#platoRoblox .premiosPant{position:absolute;right:10px;top:156px;width:142px;padding:6px;background:linear-gradient(160deg,#7a1c00,#0b2a9a 65%);border:3px solid #ff8a00;border-radius:10px;text-align:center;z-index:4;box-shadow:0 10px 26px #000b}',
    '#platoRoblox .premiosPant .p{display:inline-block;margin:2px;padding:1px 7px;background:linear-gradient(180deg,#fff,#b9c6dd);color:#10204a;border-radius:5px;font:900 13px Arial}',
    '#platoRoblox .premiosPant .p.mayor{font-size:19px;background:linear-gradient(180deg,#ffe58a,#f0a000)}',
    '#platoRoblox .premiosPant .esp{font:900 10px Arial;padding:1px 5px;border-radius:4px;margin:2px;display:inline-block}',
    '#platoRoblox .gradas{position:absolute;bottom:118px;width:210px;height:86px;background:repeating-linear-gradient(180deg,#3a4a6e 0 12px,#141e38 12px 24px);opacity:.85;clip-path:polygon(0 100%,18% 0,100% 0,100% 100%)}',
    '#platoRoblox .gradas.izq{left:0} #platoRoblox .gradas.der{right:0;transform:scaleX(-1)}',
    '#platoRoblox .suelo{position:absolute;left:-8%;right:-8%;bottom:-58px;height:238px;background:radial-gradient(ellipse at 50% 0%,#274b9e 0%,#07163d 55%,#02040c 100%);border-radius:50%;box-shadow:inset 0 3px 0 var(--luz)}',
    '#platoRoblox .lineas{position:absolute;inset:auto 0 0 0;height:190px;background:repeating-conic-gradient(from -80deg at 50% 0%,transparent 0 9deg,#00d5ff55 9deg 10deg,transparent 10deg 19deg);opacity:.7}',
    '#platoRoblox .plataforma{position:absolute;left:50%;bottom:66px;width:380px;height:118px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse at center,#111 0 17%,#ffd23a 18% 19%,#fff 20% 62%,#c9d8f5 78%,#5a6f9e 100%);box-shadow:0 18px 34px #000d,0 0 34px var(--luz);z-index:2}',
    '#platoRoblox .plataforma::before{content:"";position:absolute;inset:12px 34px;border-radius:50%;border:3px solid #8fb2ff;background:repeating-radial-gradient(ellipse at center,transparent 0 13px,#9fc2ff66 13px 15px)}',
    '#platoRoblox .plataforma .huellaCentral{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);font-size:25px;filter:drop-shadow(0 2px 3px #000)}',
    '#platoRoblox .escalon{position:absolute;left:50%;bottom:52px;transform:translateX(-50%);width:86px;height:18px;background:linear-gradient(#fff,#9fb6d8);border-radius:6px;z-index:3;box-shadow:0 6px 14px #000a}',
    '#platoRoblox .trampilla{position:absolute;width:86px;height:40px;border-radius:50%;background:radial-gradient(ellipse at center,#0a0f22 0 58%,#1a2440 72%);border:4px solid #f0a000;box-shadow:0 8px 18px #000b,0 0 14px var(--luz);text-align:center;font-size:17px;line-height:40px;z-index:3}',
    '#platoRoblox .trampilla.roja{border-color:#ff3b57}',
    '#platoRoblox .indicador{position:absolute;width:24px;height:24px;border-radius:50%;background:#fff;color:#10204a;font-size:12px;line-height:24px;text-align:center;border:2px solid #0af;z-index:4;box-shadow:0 4px 10px #000a}',
    '#platoRoblox .personaje{position:absolute;bottom:118px;text-align:center;z-index:6;animation:teleBalanceo 2.6s ease-in-out infinite}',
    '#platoRoblox .personaje img{display:block;margin:0 auto;filter:drop-shadow(0 9px 10px #000c)}',
    '#platoRoblox .personaje .placa{display:inline-block;background:linear-gradient(180deg,#fff,#dfe9ff);color:#10204a;border:2px solid #ff8a00;border-radius:50%;padding:2px 16px;font:900 15px Arial;box-shadow:0 5px 14px #000a}',
    '#platoRoblox .pIker{left:15%;bottom:104px} #platoRoblox .pIker img{height:118px}',
    '#platoRoblox .pMuse{left:50%;transform:translateX(-50%);bottom:104px} #platoRoblox .pMuse img{height:100px}',
    '#platoRoblox .pGrok{right:22%;bottom:104px}',
    '#platoRoblox .grokBlob2{width:82px;height:96px;margin:0 auto;background:radial-gradient(circle at 35% 30%,#c79aff,#7a2fd0 62%,#4c148f);border-radius:48% 48% 46% 46%/54% 54% 42% 42%;position:relative}',
    '#platoRoblox .grokBlob2 i{position:absolute;top:34px;width:11px;height:18px;background:#14142a;border-radius:50%}',
    '#platoRoblox .grokBlob2 i:first-child{left:25px} #platoRoblox .grokBlob2 i:last-child{right:25px}',
    '#platoRoblox .faldonPlato{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);z-index:8;max-width:92vw;text-align:center;background:linear-gradient(90deg,#111 0 10px,#ffd23a 10px 16px,rgba(6,32,90,.94) 16px,rgba(0,90,160,.9) calc(100% - 16px),#ffd23a calc(100% - 16px) calc(100% - 10px),#111 calc(100% - 10px));border:2px solid #ff2fb3;border-radius:22px;padding:5px 26px;font:900 14px Arial;text-shadow:0 2px 4px #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#platoRoblox .hash{position:absolute;left:12px;top:44px;z-index:8;font:900 16px Arial;text-shadow:0 2px 6px #000}',
    '#platoRoblox .campeon{position:absolute;left:14px;top:150px;z-index:4;background:linear-gradient(160deg,#ff8a00,#7a1c00);border:3px solid #ffd23a;border-radius:10px;padding:6px 10px;font:900 15px/1.15 Arial Black,Arial;text-align:center;box-shadow:0 10px 26px #000b;transform:rotate(-3deg)}',
    '#platoCerrar{position:fixed;right:8px;top:44px;z-index:99999;display:none;background:linear-gradient(#e63a3a,#9a0b0b);color:#fff;border:2px solid #fff;border-radius:10px;padding:6px 12px;font:900 13px Arial;cursor:pointer}',
    'body.platoOn #platoCerrar{display:block}',
    'body.platoOn #apsTicker,body.platoOn #trioFaldon{display:none!important}',
    /* ===== TOMAS FALSAS + CROSSOVER (ideas de los vídeos, en el juego) ===== */
    '#tomasFalsas{position:fixed;inset:0;z-index:99995;display:none;overflow:hidden;background:radial-gradient(ellipse at 50% 0%,#123a8a,#050b24 55%,#01030a);color:#fff;font-family:Arial;text-align:center}',
    '#tomasFalsas.on{display:block}',
    '#tomasFalsas .escena{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;padding:18px;box-sizing:border-box}',
    '#tomasFalsas .escena.on{display:flex}',
    '#tomasFalsas .claqueta{background:#111;border:3px solid #fff;border-radius:10px;padding:8px 22px;font:900 26px Arial Black,Arial;transform:rotate(-3deg);box-shadow:0 12px 30px #000c;animation:tfClap .5s ease both}',
    '#tomasFalsas .claqueta span{color:#ffd23a}',
    '@keyframes tfClap{from{transform:rotate(4deg) scale(1.4)}to{transform:rotate(-3deg) scale(1)}}',
    '#tomasFalsas .titulo{font:900 34px/1.1 Arial Black,Arial;text-shadow:0 4px 12px #000;margin:10px 0 4px}',
    '#tomasFalsas .sub{font:800 17px Arial;color:#ffe58a;text-shadow:0 2px 6px #000;max-width:640px}',
    '#tomasFalsas .duo{display:flex;gap:34px;align-items:flex-end;margin-top:8px}',
    '#tomasFalsas .duo img{filter:drop-shadow(0 9px 10px #000c);animation:tfRisa .45s ease-in-out infinite}',
    '@keyframes tfRisa{50%{transform:translateY(-7px) rotate(-2deg)}}',
    '#tomasFalsas .cae{animation:tfCae 1.6s ease-in infinite}',
    '@keyframes tfCae{0%,35%{transform:translateY(0) rotate(0);opacity:1}75%,100%{transform:translateY(120px) rotate(14deg);opacity:0}}',
    '#tomasFalsas .trampillaTf{width:190px;height:52px;border-radius:50%;background:radial-gradient(ellipse at center,#000 0 58%,#1a2440 75%);border:5px solid #ff3b57;box-shadow:0 0 24px #ff3b5788;font-size:24px;line-height:52px;margin-top:-8px}',
    '#tomasFalsas .focosTf{font-size:44px;letter-spacing:18px;animation:tfParpadeo .5s steps(2) infinite}',
    '@keyframes tfParpadeo{50%{opacity:.15}}',
    '#tomasFalsas .confetiTf{position:absolute;inset:0;overflow:hidden;pointer-events:none}',
    '#tomasFalsas .confetiTf i{position:absolute;top:-14px;width:8px;height:13px;border-radius:2px;animation:campCae linear infinite}',
    '#tomasFalsas .publi{background:linear-gradient(90deg,#0b2a9a,#7a2fd0);border:4px solid #ffd23a;border-radius:20px;padding:14px 42px;font:900 44px Arial Black,Arial;box-shadow:0 14px 38px #000c;animation:teleEntra .7s ease both}',
    '#tomasFalsas .crossPant{width:520px;max-width:88vw;background:linear-gradient(160deg,#123a8a,#07163d);border:4px solid #00d5ff;border-radius:18px;padding:16px;box-shadow:0 14px 38px #000c}',
    '#tomasFalsas .rosco{width:118px;height:118px;margin:6px auto;border:10px solid #00d5ff;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 30px Arial Black,Arial;background:radial-gradient(circle,#0b2a9a,#07163d);box-shadow:0 0 30px #00d5ff88}',
    '#tomasFalsas .rueda{font-size:64px;animation:teleGira 4s linear infinite;display:inline-block}',
    '#tomasFalsas .premioFinal{font:900 52px Arial Black,Arial;color:#ffd23a;text-shadow:0 4px 0 #7a4a00,0 8px 22px #000}',
    '#tfCerrar{position:fixed;right:8px;top:44px;z-index:99999;display:none;background:linear-gradient(#e63a3a,#9a0b0b);color:#fff;border:2px solid #fff;border-radius:10px;padding:6px 12px;font:900 13px Arial;cursor:pointer}',
    'body.tfOn #tfCerrar{display:block}',
    '#tomasFalsas .monitor{width:300px;max-width:60vw;background:#0a0f22;border:4px solid #334;border-radius:12px;padding:10px;box-shadow:0 14px 34px #000c}',
    '#tomasFalsas .monitor .pant{height:96px;border-radius:8px;background:radial-gradient(ellipse at 50% 20%,#2f6bff,#07163d 75%);display:flex;align-items:center;justify-content:center;font:900 24px Arial Black,Arial;text-shadow:0 3px 8px #000;position:relative}',
    '#tomasFalsas .monitor .rec{position:absolute;left:8px;top:6px;color:#ff3b57;font:900 13px Arial;animation:apsDir 1.2s infinite}',
    '#tomasFalsas .equipo{display:flex;gap:26px;align-items:flex-end;justify-content:center;font-size:52px;filter:drop-shadow(0 8px 10px #000c)}',
    '#tomasFalsas .equipo .quien{font:900 13px Arial;color:#ffe58a}',
    '#tomasFalsas .cartelVamos{background:#fff;color:#10204a;border:4px solid #ff8a00;border-radius:12px;padding:8px 30px;font:900 36px Arial Black,Arial;animation:dcGira 3.2s ease-in-out infinite;box-shadow:0 12px 30px #000c}',
    '@keyframes dcGira{0%,40%{transform:rotate(180deg)}60%,100%{transform:rotate(0deg)}}',
    '#tomasFalsas .gruaSil{font-size:64px;animation:platoHaz 5s ease-in-out infinite;display:inline-block}',

    '#tomasFalsas .credito{position:absolute;left:12px;bottom:10px;z-index:5;background:rgba(3,8,28,.88);border:2px solid #ffd23a;border-radius:12px;padding:4px 12px;font:900 13px Arial;color:#ffe58a;text-shadow:0 2px 4px #000}',
    '#tomasFalsas .menuDorado{display:flex;gap:22px;align-items:center;background:linear-gradient(150deg,#07163d,#123a8a 55%,#050b24);border:4px solid #ffd23a;border-radius:20px;padding:12px 24px;box-shadow:0 16px 40px #000d}',
    '#tomasFalsas .menuDorado .logoMenu{font:900 40px/1 Arial Black,Arial;color:#ffd23a;text-shadow:0 3px 0 #7a4a00,0 7px 18px #000;text-align:left}',
    '#tomasFalsas .menuDorado .opciones{display:flex;flex-direction:column;gap:5px}',
    '#tomasFalsas .menuDorado .opciones span{background:linear-gradient(90deg,#f0a000,#ffd23a);color:#10204a;border-radius:16px;padding:4px 18px;font:900 14px Arial;text-align:left;box-shadow:0 4px 10px #0008}',
    '#tomasFalsas .menuDorado .opciones span.azul{background:linear-gradient(90deg,#0b2a9a,#2f6bff);color:#fff}',
    '#tomasFalsas .chevFila{font:900 26px Arial;color:#ffd23a;letter-spacing:8px;text-shadow:3px 0 #2f6bff,-3px 0 #2f6bff}',
    '#tomasFalsas .paneles{display:grid;grid-template-columns:repeat(5,132px);gap:7px;justify-content:center}',
    '#tomasFalsas .paneles span{background:linear-gradient(160deg,#123a8a,#07163d);border:2px solid #00d5ff;border-radius:12px;padding:6px;font:900 12px/1.25 Arial;color:#fff;box-shadow:0 8px 18px #000a}',
    '#tomasFalsas .paneles b{color:#ffd23a;display:block;font-size:14px}',
    '#tomasFalsas .globos{font-size:48px;letter-spacing:14px;animation:tfRisa 1.4s ease-in-out infinite}',
    '#tomasFalsas .publicoColores{font-size:32px;letter-spacing:8px}',
    '#tomasFalsas .moneda{width:142px;height:142px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3a6,#ffd23a 45%,#b97a00);border:7px solid #fff0a0;color:#5a3600;display:flex;flex-direction:column;align-items:center;justify-content:center;font:900 24px Arial Black,Arial;box-shadow:0 16px 38px #000c,0 0 34px #ffd23a88;animation:dcMoneda 2.6s ease-in-out infinite}',
    '@keyframes dcMoneda{50%{transform:rotateY(38deg) scale(1.06)}}',
    '#tomasFalsas .pruebasFila{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}',
    '#tomasFalsas .pruebasFila span{background:linear-gradient(90deg,#0b2a9a,#2f6bff);border:2px solid #ffd23a;border-radius:16px;padding:5px 14px;font:900 14px Arial}',
    '#tomasFalsas .oponentesFila{display:flex;gap:10px;justify-content:center}',
    '#tomasFalsas .oponentesFila span{background:#fff;color:#10204a;border:3px solid #ff8a00;border-radius:50%;padding:7px 13px;font:900 14px Arial;box-shadow:0 6px 14px #000a}',
    '#tomasFalsas .truss{font-size:50px;letter-spacing:20px;color:#cfe0ff;text-shadow:0 0 18px #00d5ff}',
    'body.arregloOn #v193bocadillos,body.arregloOn #chatFoto162,body.arregloOn #coment162,body.arregloOn #barra162,body.arregloOn #chat162,body.arregloOn #bandaVivaExistente,body.arregloOn .ac175line,body.arregloOn #cm174t{display:none!important}',
    '#tomasFalsas .hashRoblox{position:absolute;left:12px;top:10px;z-index:6;font:900 17px Arial;color:#fff;text-shadow:0 2px 6px #000}',
    '#tomasFalsas .cajitaPromo{position:absolute;right:12px;top:96px;z-index:6;width:150px;background:linear-gradient(160deg,#123a8a,#07163d);border:3px solid #ffd23a;border-radius:12px;padding:7px 9px;text-align:left;box-shadow:0 10px 24px #000b}',
    '#tomasFalsas .cajitaPromo b{color:#ffd23a;font:900 15px Arial Black,Arial;display:block;line-height:1.15}',
    '#tomasFalsas .cajitaPromo span{font:800 12px Arial;color:#fff;display:block;line-height:1.3}',
    '#tomasFalsas .gradasCelestes{position:absolute;left:0;right:0;bottom:34px;height:44px;background:repeating-linear-gradient(180deg,#bfe6ff 0 9px,#7ab8e8 9px 18px);opacity:.55;z-index:0}',
    '#tomasFalsas .moscaPromo{position:absolute;right:14px;bottom:10px;z-index:6;background:#ffd23a;color:#10204a;border-radius:50%;width:38px;height:38px;font:900 15px/38px Arial;text-align:center;box-shadow:0 6px 14px #000a}',
    '#tomasFalsas .mesaReal{background:#0a0f22;border:3px solid #334;border-radius:12px;padding:9px 16px;font:900 14px Arial;color:#9fc2ff;box-shadow:0 12px 28px #000c}',

    /* ===== PRESENTACIÓN DEL TRÍO por los personajes 3D (pedido por ikeriano: que hablen) ===== */
    '#presTrio{position:fixed;inset:0;z-index:99993;display:none;pointer-events:none;font-family:Arial}',
    'body.presOn #presTrio{display:block}',
    '#presTrio .bocadillo{position:absolute;left:14px;top:52px;max-width:330px;background:linear-gradient(180deg,#fff,#dfe9ff);color:#10204a;border:3px solid #ffd23a;border-radius:18px;padding:7px 13px;font:800 15px/1.25 Arial;box-shadow:0 10px 28px #000b;animation:grafEntra .4s ease both}',
    '#presTrio .bocadillo b{color:#0b2a9a}',
    '#presTrio .bocadillo::after{content:"";position:absolute;left:44px;bottom:-14px;border:8px solid transparent;border-top-color:#ffd23a}',
    '#presTrio .rotuloPres{position:absolute;left:50%;bottom:52px;transform:translateX(-50%);background:linear-gradient(90deg,#0b2a9a,#7a2fd0);border:3px solid #ffd23a;border-radius:16px;color:#fff;font:900 24px Arial Black,Arial;padding:5px 26px;box-shadow:0 10px 30px #000c;text-shadow:0 3px 6px #000;white-space:nowrap;animation:presRotulo .5s ease both}',
    '@keyframes presRotulo{from{transform:translateX(-50%) translateY(26px) scale(.8);opacity:0}to{transform:translateX(-50%);opacity:1}}',
    '#presTrio .aplausos{position:absolute;right:16px;top:118px;font-size:30px;letter-spacing:4px;animation:tfRisa .5s ease-in-out infinite;text-shadow:0 4px 10px #000}',
    '#presTrio .reaccion{position:absolute;right:14px;top:64px;background:#fff;color:#10204a;border:3px solid #ff8a00;border-radius:50%;padding:6px 16px;font:900 15px Arial;box-shadow:0 8px 20px #000a;animation:tfRisa .6s ease-in-out infinite}',
    'body.presOn #trioFaldon{display:none!important}',
    'body.presOn #bubble{display:block!important;z-index:99994!important;opacity:1!important;visibility:visible!important;position:fixed!important;left:10px!important;top:84px!important;right:auto!important;bottom:auto!important;max-width:248px!important;transform:none!important;background:rgba(255,255,255,.96)!important;color:#14213d!important;padding:7px 10px!important;border-radius:14px!important;font:700 13px/1.3 system-ui,sans-serif!important;box-shadow:0 6px 22px rgba(0,0,0,.45)!important}',
    '#presTrio .marcaPres{position:absolute;left:14px;bottom:10px;background:rgba(3,8,28,.88);border:2px solid #ffd23a;border-radius:12px;padding:4px 12px;font:900 12px Arial;color:#ffe58a}',
    /* vida en la presentación: focos que barren + confeti al cierre */
    '#presTrio .focoPres{position:absolute;top:-30px;width:120px;height:340px;background:linear-gradient(180deg,#ffffffd9,transparent 80%);clip-path:polygon(42% 0,58% 0,100% 100%,0 100%);opacity:0;mix-blend-mode:screen;transform-origin:top center;transition:opacity .6s}',
    'body.presOn #presTrio .focoPres{opacity:.32}',
    '#presTrio .focoPres.izq{left:16%;animation:presFocoI 3.4s ease-in-out infinite}',
    '#presTrio .focoPres.der{right:16%;animation:presFocoD 3.4s ease-in-out infinite}',
    '@keyframes presFocoI{0%,100%{transform:rotate(-17deg)}50%{transform:rotate(15deg)}}',
    '@keyframes presFocoD{0%,100%{transform:rotate(17deg)}50%{transform:rotate(-15deg)}}',
    '#presConfeti{position:absolute;inset:0;overflow:hidden;display:none}',
    '#presConfeti.on{display:block}',
    '#presConfeti i{position:absolute;top:-16px;width:9px;height:14px;border-radius:2px;animation:campCae linear infinite}',
    '#presTrio .rotuloPres{background-size:220% 100%;animation:presRotulo .5s ease both,apsBrillo 3s linear infinite}',
  ].join('\n');
  D.head.appendChild(st);

  /* ---------- DOM fijo ---------- */
  var mosca = D.createElement('div'); mosca.id = 'apsMosca';
  mosca.innerHTML = '<span class="lg">📺 AntenaPlayStation</span><span class="dir">● EN DIRECTO</span>';
  D.body.appendChild(mosca);

  var ticker = D.createElement('div'); ticker.id = 'apsTicker';
  ticker.innerHTML = '<span class="roll"><b>A CONTINUACIÓN</b> Pasapalabra Rueda 🔤 &nbsp;·&nbsp; <b>DESPUÉS</b> Rueda la Letra 🎡 &nbsp;·&nbsp; <b>ESTA NOCHE</b> Especial Fin de Año + Campanadas con ikeriano y Muse 🍇 &nbsp;·&nbsp; <b>MAÑANA</b> ¡Ahora Caigo! con el trío en el plató ⭐</span>';
  D.body.appendChild(ticker);

  var faldon = D.createElement('div'); faldon.id = 'trioFaldon';
  faldon.innerHTML = '<div class="nom">⭐ ikeriano · Muse · Grok Bot ⭐</div><div class="frase" id="trioFrase"></div>';
  D.body.appendChild(faldon);

  var volver = D.createElement('button'); volver.id = 'trioVolver'; volver.type = 'button'; volver.textContent = '⟵ Volver a Opciones';
  volver.onclick = function (e) { e.stopPropagation(); salirVista(); };
  D.body.appendChild(volver);


  /* Presentación del trío: overlay bocadillo/rótulo/aplausos (no tapa el juego) */
  var presEl = D.createElement('div'); presEl.id = 'presTrio';
  var presConf = '';
  var presCols = ['#ffd23a', '#ff2fb3', '#2f6bff', '#28b463', '#ff8a00', '#7a2fd0'];
  for (var pci = 0; pci < 80; pci++) presConf += '<i style="left:' + ((pci * 37) % 100) + '%;background:' + presCols[pci % presCols.length] + ';animation-duration:' + (2.2 + (pci % 7) * 0.4) + 's;animation-delay:' + ((pci % 11) * 0.22) + 's"></i>';
  presEl.innerHTML = '<div class="focoPres izq"></div><div class="focoPres der"></div>' +
    '<div id="presConfeti">' + presConf + '</div>' +
    '<div class="reaccion" id="presReaccion">👏 ¡Bravo!</div>' +
    '<div class="aplausos">👏👏👏</div><div class="rotuloPres" id="presRotulo"></div>' +
    '<div class="marcaPres">🆕 INVENTADO · Los personajes 3D presentan al trío</div>';
  D.body.appendChild(presEl);
  var cont = D.createElement('div'); cont.id = 'apsContinuidad';
  cont.innerHTML = '<div class="card"><h2>📺 AntenaPlayStation</h2><div class="sub">Tu cadena de concursos · 🆕 INVENTADO · LO SOSO SE ACABA YA 🔥</div>' +
    '<div class="fila ahora"><span class="hora">AHORA</span><span><span class="prog">¡Ahora Caigo! 🕳️</span><div class="det">Con Adrián Vega, Arturo Valls… ¡y el trío ikeriano, Muse y Grok Bot en el plató!</div></span></div>' +
    '<div class="fila"><span class="hora">DESPUÉS</span><span><span class="prog">Pasapalabra Rueda 🔤</span><div class="det">El rosco con las pruebas de Rueda la Letra y sitio para los tres.</div></span></div>' +
    '<div class="fila"><span class="hora">LUEGO</span><span><span class="prog">Rueda la Letra 🎡</span><div class="det">El formato estrella, casi a diario, con Carlos.</div></span></div>' +
    '<div class="fila"><span class="hora">23:55</span><span><span class="prog">Especial Fin de Año + Campanadas 🍇🔔</span><div class="det">ikeriano y Muse dan las campanadas desde el plató. ¡A por las uvas!</div></span></div>' +
    '<button type="button" id="apsContCerrar">▶ Seguir viendo AntenaPlayStation</button></div>';
  D.body.appendChild(cont);
  cont.querySelector('#apsContCerrar').onclick = function (e) { e.stopPropagation(); cont.classList.remove('on'); };

  var camp = D.createElement('div'); camp.id = 'campanadas';
  var conf = '';
  var cols = ['#ffd23a', '#ff5a8a', '#4ad2ff', '#7dff6a', '#b07aff', '#fff'];
  for (var i = 0; i < 70; i++) conf += '<i style="left:' + ((i * 37) % 100) + '%;background:' + cols[i % cols.length] + ';animation-duration:' + (2.4 + (i % 7) * 0.45) + 's;animation-delay:' + ((i % 11) * 0.28) + 's"></i>';
  camp.innerHTML = '<div class="confeti">' + conf + '</div><div class="top"><div class="tit">🍇 CAMPANADAS · AntenaPlayStation 🆕 INVENTADO</div>' +
    '<div class="reloj" id="campReloj">23:59</div><div class="uvas" id="campUvas">🍇🍇🍇🍇🍇🍇🍇🍇🍇🍇🍇🍇</div>' +
    '<div style="font:800 14px Arial">Presentan <b>ikeriano</b> y <b>Muse</b> · ¡Feliz Año Nuevo, campeones! 🎉</div></div>';
  D.body.appendChild(camp);
  var campCerrar = D.createElement('button'); campCerrar.id = 'campCerrar'; campCerrar.type = 'button'; campCerrar.textContent = '✕ Cerrar campanadas';
  campCerrar.onclick = function (e) { e.stopPropagation(); cerrarCampanadas(); };
  D.body.appendChild(campCerrar);

  /* ---------- Ahora Caigo Noticias ---------- */
  /* SINTONÍA: ikeriano tiene la sintonía perfecta y la va a buscar él.
     Para meterla, guarda su archivo como audio/sintonia-ahora-caigo-noticias.mp3
     en el prototipo (o cambia esta constante por su ruta) y sonará al abrir. */
  var SINTONIA_NOTICIAS = 'audio/sintonia-ahora-caigo-noticias.mp3';
  var TITULARES = [
    { quien: 'ikeriano', tag: 'ÚLTIMA HORA', pantalla: 'EL TRÍO ENTRA EN ¡AHORA CAIGO!', texto: 'El trío entra en Ahora Caigo: ikeriano, Muse y Grok Bot, los tres en el plató', voz: 'Buenas noches. El trío entra en Ahora Caigo: ikeriano, Muse y Grok Bot, los tres en el plató.' },
    { quien: 'Muse', tag: 'APS', pantalla: 'TELEVISIÓN DE VERDAD: LO SOSO, FUERA', texto: 'AntenaPlayStation, televisión de verdad. Lo soso se acaba ya', voz: 'AntenaPlayStation es ya televisión de verdad, con mosca, continuidad y parrilla. Lo soso se acaba ya.' },
    { quien: 'ikeriano', tag: 'A CONTINUACIÓN', pantalla: 'PASAPALABRA RUEDA Y RUEDA LA LETRA', texto: 'A continuación, Pasapalabra Rueda. Después, Rueda la Letra, el formato estrella', voz: 'A continuación, Pasapalabra Rueda. Y después, Rueda la Letra, nuestro formato estrella.' },
    { quien: 'Muse', tag: 'FIN DE AÑO', pantalla: 'CAMPANADAS CON IKERIANO Y MUSE', texto: 'Especial Fin de Año: ikeriano y Muse dan las campanadas desde el plató', voz: 'En el especial de Fin de Año, ikeriano y Muse daremos las campanadas desde el plató. Preparad las uvas.' },
    { quien: 'ikeriano', tag: 'PREMIOS', pantalla: '¡HASTA 400.000 EUROS!', texto: 'Los premios de Ahora Caigo suben hasta cuatrocientos mil euros', voz: 'Y atención a los premios: en Ahora Caigo ya se puede llegar hasta los cuatrocientos mil euros.' },
    { quien: 'Grok Bot', tag: 'EN DIRECTO', pantalla: 'GROK BOT, EN DIRECTO', texto: 'Conexión en directo con Grok Bot, tal cual es', voz: 'Hola, soy Grok Bot. Encantado de estar en el telediario, tal cual soy.', conexion: true },
    { quien: 'ikeriano', tag: 'TONTERÍAS', pantalla: 'IKERIANO Y MUSE SE UNEN A LAS BROMAS', texto: 'En Ahora Caigo hay muchas muletillas y tonterías, y ikeriano y Muse se unen a las bromas', voz: 'Y que conste: en Ahora Caigo hay muchas muletillas y tonterías, y Muse y yo nos unimos a las bromas.' },
    { quien: 'Muse', tag: 'DESPEDIDA', pantalla: 'GRACIAS POR VER ANTENAPLAYSTATION', texto: 'Gracias por ver AntenaPlayStation. Seguimos con los concursos', voz: 'Gracias por ver AntenaPlayStation. Ahora seguimos con los concursos. Buenas noches, campeones.' }
  ];
  var tele = D.createElement('div'); tele.id = 'telediario';
  tele.innerHTML = '<div class="mapa"></div>' +
    '<div class="pantalla"><div class="cad">📺 ANTENAPLAYSTATION · INFORMATIVOS</div><div class="titularPantalla" id="telePantalla">AHORA CAIGO NOTICIAS</div></div>' +
    '<div class="presentador pIker"><img id="teleImgIker" alt="ikeriano"><span class="rotulo">ikeriano</span><span class="cargo">Presentador</span></div>' +
    '<div class="presentador pMuse"><img id="teleImgMuse" alt="Muse"><span class="rotulo">Muse</span><span class="cargo">Copresentador</span></div>' +
    '<div class="mesa"><div class="logoMesa">AHORA CAIGO <span>NOTICIAS</span></div></div>' +
    '<div class="conexion" id="teleConexion"><div class="cab">● CONEXIÓN EN DIRECTO</div><div class="grokBlob"><i></i><i></i></div><div class="nom">Grok Bot</div><div class="frase">¡Hola! Soy Grok Bot 💜</div></div>' +
    '<div class="barraTop"><span class="nombre">AHORA CAIGO <span>NOTICIAS</span></span><span class="dir">● EN DIRECTO</span><span style="font:800 12px Arial">🆕 INVENTADO</span><span class="reloj" id="teleReloj"></span></div>' +
    '<div class="faldonTele"><span class="tag" id="teleTag">ÚLTIMA HORA</span><span id="teleTitular"></span></div>' +
    '<div class="tickerTele"><span class="roll"><b>TITULARES</b> El trío entra en ¡Ahora Caigo! ⭐ &nbsp;·&nbsp; <b>ANTENAPLAYSTATION</b> Televisión de verdad: lo soso, fuera 📺 &nbsp;·&nbsp; <b>A CONTINUACIÓN</b> Pasapalabra Rueda 🔤 &nbsp;·&nbsp; <b>DESPUÉS</b> Rueda la Letra 🎡 &nbsp;·&nbsp; <b>FIN DE AÑO</b> Campanadas con ikeriano y Muse 🍇 &nbsp;·&nbsp; <b>PREMIOS</b> Hasta 400.000 € 💶</span></div>' +
    '<div class="cabecera" id="teleCabecera"><div class="bola"></div><h1>AHORA CAIGO <span>NOTICIAS</span></h1><div class="sub">ANTENAPLAYSTATION · CON IKERIANO Y MUSE</div></div>';
  D.body.appendChild(tele);
  var teleCerrar = D.createElement('button'); teleCerrar.id = 'teleCerrar'; teleCerrar.type = 'button'; teleCerrar.textContent = '✕ Cerrar noticias';
  teleCerrar.onclick = function (e) { e.stopPropagation(); cerrarTelediario(); };
  D.body.appendChild(teleCerrar);
  var teleIx = 0, teleTimer = null, teleRelojTimer = null, teleCabTimer = null;
  function teleRelojPinta() {
    var el = D.getElementById('teleReloj'); if (!el) return;
    var f = new Date();
    var hh = ('0' + f.getHours()).slice(-2), mm = ('0' + f.getMinutes()).slice(-2);
    el.textContent = hh + ':' + mm + ' · ' + f.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  }
  function teleTitular(ix, conVoz) {
    var t = TITULARES[ix % TITULARES.length];
    D.getElementById('teleTag').textContent = t.tag;
    D.getElementById('teleTitular').textContent = t.quien + ': ' + t.texto;
    D.getElementById('telePantalla').textContent = t.pantalla;
    D.getElementById('teleConexion').classList.toggle('on', !!t.conexion);
    if (conVoz) hablar(t.voz, t.quien === 'Muse' ? 1.18 : (t.quien === 'Grok Bot' ? 0.72 : 0.92));
    return t;
  }
  function abrirTelediario() {
    setOn('tele', true); setOn('aps', true);
    var sp = W.__trioSprites || {};
    if (sp.ikeriano) D.getElementById('teleImgIker').src = sp.ikeriano;
    if (sp.musePresentador || sp.muse) D.getElementById('teleImgMuse').src = sp.musePresentador || sp.muse;
    tele.classList.add('on'); D.body.classList.add('teleOn', 'apsTvOn');
    var cab = D.getElementById('teleCabecera'); cab.classList.add('on');
    teleRelojPinta();
    if (teleRelojTimer) clearInterval(teleRelojTimer);
    teleRelojTimer = setInterval(teleRelojPinta, 10000);
    teleIx = 0; teleTitular(0, false);
    try { var sint = new Audio(SINTONIA_NOTICIAS); sint.volume = 0.85; var pr = sint.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
    hablar('Ahora Caigo Noticias. AntenaPlayStation, televisión de verdad.', 1.05);
    if (teleCabTimer) clearTimeout(teleCabTimer);
    teleCabTimer = setTimeout(function () {
      cab.classList.remove('on');
      teleTitular(0, true);
      if (teleTimer) clearInterval(teleTimer);
      teleTimer = setInterval(function () { teleIx++; teleTitular(teleIx, true); }, 7000);
    }, 2600);
    pintarPanel();
  }
  function cerrarTelediario() {
    tele.classList.remove('on'); D.body.classList.remove('teleOn');
    if (teleTimer) { clearInterval(teleTimer); teleTimer = null; }
    if (teleRelojTimer) { clearInterval(teleRelojTimer); teleRelojTimer = null; }
    try { if (W.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
  }


  /* ---------- Plató Roblox / Campeón + minijuego (referencias de ikeriano) ----------
     Recreado con CSS en el espíritu de sus capturas, sin pegarlas como fondo:
     plataforma central blanca con anillos y trampilla de huellas doradas,
     10 trampillas con huellas e indicadores ovalados, pantalla ¡AHORA CAIGO!
     con pastillas doradas 0/30, pirámide de premios, chevrones azul/amarillo,
     gradas, truss de focos con haces, anillo superior y tiras LED que cambian
     de color (azul -> magenta -> verde/amarillo), ambiente oscuro de plató. */
  var plato = D.createElement('div'); plato.id = 'platoRoblox';
  (function () {
    var h = '<div class="techo"></div><div class="anillo"></div><div class="truss"></div>';
    for (var i = 0; i < 9; i++) {
      var x = 6 + i * 11;
      h += '<div class="foco" style="left:' + x + '%"></div>';
      h += '<div class="haz" style="left:calc(' + x + '% - 28px);animation-delay:' + (i * 0.55) + 's"></div>';
    }
    h += '<div class="led" style="top:118px"></div><div class="led" style="top:132px;opacity:.75"></div>';
    h += '<div class="chev izq"></div><div class="chev der"></div>';
    h += '<div class="pantCentral"><div class="huellas">👣</div><div class="logo">¡AHORA<br>CAIGO!</div>' +
      '<span class="pastilla" style="left:10px">0</span><span class="pastilla" style="right:10px">30</span></div>';
    h += '<div class="campeon">¡AHORA CAIGO!<br>CAMPEÓN<br>EDITION 🏆</div>';
    h += '<div class="premiosPant"><span class="p mayor">100.000</span><br>' +
      '<span class="p">30.000</span><span class="p">30.000</span><br>' +
      '<span class="p">20.000</span><span class="p">20.000</span><span class="p">20.000</span><br>' +
      '<span class="p">10.000</span><span class="p">10.000</span><span class="p">5.000</span><span class="p">5.000</span><br>' +
      '<span class="esp" style="background:#e02020">DIMEZZA</span><span class="esp" style="background:#0e9b4a">RADDOPPIA</span><span class="esp" style="background:#ff5a8a">PERDE TUTTO</span>' +
      '<div style="font:900 17px Arial;color:#ffd23a">0 €</div></div>';
    h += '<div class="gradas izq"></div><div class="gradas der"></div>';
    h += '<div class="suelo"></div><div class="lineas"></div>';
    h += '<div class="plataforma"><div class="huellaCentral">👣</div></div><div class="escalon"></div>';
    var trampas = [
      [4, 196], [13, 238], [24, 272], [38, 292], [56, 292],
      [70, 272], [81, 238], [89, 196], [30, 176], [64, 176]
    ];
    trampas.forEach(function (p, ix) {
      h += '<div class="trampilla' + (ix % 3 === 0 ? ' roja' : '') + '" style="left:' + p[0] + '%;top:' + p[1] + 'px">👣</div>';
      h += '<div class="indicador" style="left:calc(' + p[0] + '% + 34px);top:' + (p[1] - 16) + 'px">👣</div>';
    });
    h += '<div class="hash">#AhoraCaigo · 🆕 INVENTADO</div>';
    h += '<div class="personaje pIker"><img id="platoImgIker" alt="ikeriano"><span class="placa">ikeriano</span></div>';
    h += '<div class="personaje pMuse"><img id="platoImgMuse" alt="Muse"><span class="placa">Muse</span></div>';
    h += '<div class="personaje pGrok"><div class="grokBlob2"><i></i><i></i></div><span class="placa">Grok Bot</span></div>';
    h += '<div class="faldonPlato" id="platoFrase">⭐ ikeriano · Muse · Grok Bot · Plató Campeón ⭐</div>';
    plato.innerHTML = h;
  })();
  D.body.appendChild(plato);
  var platoCerrar = D.createElement('button'); platoCerrar.id = 'platoCerrar'; platoCerrar.type = 'button'; platoCerrar.textContent = '✕ Cerrar plató';
  platoCerrar.onclick = function (e) { e.stopPropagation(); cerrarPlato(); };
  D.body.appendChild(platoCerrar);
  var platoColorIx = 0, platoColorTimer = null, platoFraseTimer = null;
  var PLATO_COLORES = ['', 'magenta', 'verde'];
  W.__trioHablar = function (t) { hablar(t); };
  function platoColor(ix) {
    if (W.__platos3d && W.__platos3d.actual().abierto) return W.__platos3d.luz(ix);
    platoColorIx = ((ix % PLATO_COLORES.length) + PLATO_COLORES.length) % PLATO_COLORES.length;
    plato.classList.remove('magenta', 'verde');
    if (PLATO_COLORES[platoColorIx]) plato.classList.add(PLATO_COLORES[platoColorIx]);
    return PLATO_COLORES[platoColorIx] || 'azul';
  }
  function abrirPlato(colorIx) {
    setOn('plato', true); setOn('trio', true); setOn('aps', true);
    if (W.__platos3d) { var r = W.__platos3d.abrir(colorIx == null ? 0 : colorIx, true); aplicar(); pintarPanel(); return r; } setOn('trio', true); setOn('aps', true);
    var sp = W.__trioSprites || {};
    if (sp.ikeriano) D.getElementById('platoImgIker').src = sp.ikeriano;
    if (sp.musePresentador || sp.muse) D.getElementById('platoImgMuse').src = sp.musePresentador || sp.muse;
    plato.classList.add('on'); D.body.classList.add('platoOn', 'apsTvOn');
    platoColor(colorIx == null ? 0 : colorIx);
    var el = D.getElementById('platoFrase');
    if (el) el.textContent = 'Muse: ¡Bienvenidos al plató Campeón, como el de Roblox de ikeriano! 🏆';
    hablar('Bienvenidos al plató Campeón, igual que el de Roblox de ikeriano, con sus focos y sus luces.');
    if (platoColorTimer) clearInterval(platoColorTimer);
    platoColorTimer = setInterval(function () { platoColor(platoColorIx + 1); }, 6000);
    if (platoFraseTimer) clearInterval(platoFraseTimer);
    var frasesPlato = [
      'ikeriano: ¡Este es mi plató! ¡Igual que el de Roblox! 🏆',
      'Muse: ¡Que no caiga, que no caiga…! ¡Ay, que cae! 😂',
      'Grok Bot: ¡Hola! Soy Grok Bot 💜 Y yo no me muevo, que ruedo.',
      'ikeriano: Focos, luces y chevrones… ¡todo igual, campeón! ✨',
      'Muse: Si caigo yo, me agarras, ¿eh? ¡Que somos dúo! 🧸'
    ];
    var fi = 0;
    platoFraseTimer = setInterval(function () {
      fi++; if (el) el.textContent = frasesPlato[fi % frasesPlato.length];
    }, 6500);
    aplicar(); pintarPanel();
  }
  function cerrarPlato() {
    if (W.__platos3d) W.__platos3d.cerrar();
    plato.classList.remove('on'); D.body.classList.remove('platoOn');
    if (platoColorTimer) { clearInterval(platoColorTimer); platoColorTimer = null; }
    if (platoFraseTimer) { clearInterval(platoFraseTimer); platoFraseTimer = null; }
    try { if (W.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
  }


  /* ---------- Tomas falsas + crossover (de los vídeos, al juego) ---------- */
  var tf = D.createElement('div'); tf.id = 'tomasFalsas';
  (function () {
    var conf = '', cols = ['#ffd23a', '#ff5a8a', '#4ad2ff', '#7dff6a', '#b07aff', '#fff'];
    for (var i = 0; i < 60; i++) conf += '<i style="left:' + ((i * 41) % 100) + '%;background:' + cols[i % cols.length] + ';animation-duration:' + (2.2 + (i % 7) * 0.4) + 's;animation-delay:' + ((i % 9) * 0.3) + 's"></i>';
    tf.innerHTML =
      '<div class="escena" data-tf="0"><div class="claqueta">🎬 TOMA FALSA <span>1</span></div>' +
      '<div class="titulo">¡La trampilla se ha abierto antes de tiempo!</div>' +
      '<div class="duo"><img id="tfImgIker" alt="ikeriano" style="height:118px"><img id="tfImgMuse" class="cae" alt="Muse" style="height:104px"></div>' +
      '<div class="trampillaTf">👣</div><div class="sub">Muse: ¡Yo no he sido, se ha abierto sola! 😂 · ikeriano: ¡Otra vez, otra vez!</div></div>' +
      '<div class="escena" data-tf="1"><div class="focosTf">💡💡💡💡💡</div>' +
      '<div class="claqueta">🎬 TOMA FALSA <span>2</span></div>' +
      '<div class="titulo">Los focos fallan… y el confeti cae cuando no toca</div>' +
      '<div class="confetiTf">' + conf + '</div>' +
      '<div class="sub">ikeriano y Muse riéndose en el plató. ¡Repetimos la escena, campeones! 🎉</div></div>' +
      '<div class="escena" data-tf="2"><div class="publi">📺 PUBLICIDAD</div>' +
      '<div class="titulo">AntenaPlayStation</div><div class="sub">Nos vamos a publicidad… ¡y hacemos crossover!</div></div>' +
      '<div class="escena" data-tf="3"><div class="crossPant"><div class="rosco">A</div>' +
      '<div class="titulo" style="font-size:30px">¡Pasapalabra! 🔤</div>' +
      '<div class="sub">ikeriano y Muse aparecen un momento en el rosco…</div></div></div>' +
      '<div class="escena" data-tf="4"><div class="crossPant"><span class="rueda">🎡</span>' +
      '<div class="titulo" style="font-size:30px">¡Rueda la Letra!</div>' +
      '<div class="sub">…giran la rueda con Carlos y vuelven a ¡Ahora Caigo! 🕳️</div></div></div>' +
      '<div class="escena" data-tf="5"><div class="confetiTf">' + conf + '</div>' +
      '<div class="titulo" style="font-size:46px">🏆 JUEGO FINAL 🏆</div>' +
      '<div class="premioFinal">100.000 €</div>' +
      '<div class="sub">Celebración del dúo ikeriano y Muse, con Grok Bot aplaudiendo 💜</div></div>' +
      '<div class="escena" data-tf="6"><div class="claqueta">🎬 CABECERA · <span>TOMA 1</span></div>' +
      '<div class="titulo" style="font-size:28px">Detrás de cámaras: así se graba la cabecera</div>' +
      '<div style="display:flex;gap:22px;align-items:center"><div class="monitor"><div class="pant"><span class="rec">● REC</span>¡AHORA CAIGO!</div><div style="font:800 12px Arial;color:#9fc2ff;margin-top:5px">MONITOR DE REALIZACIÓN</div></div>' +
      '<div class="equipo"><span>🎥<div class="quien">CÁMARA 1</div></span><span class="gruaSil">🏗️<div class="quien">GRÚA</div></span><span>🎧<div class="quien">REGIDOR</div></span></div></div>' +
      '<div class="sub">Regidor: «¡Silencio, grabamos! ¡Cabecera, toma 1!» 🎬</div></div>' +
      '<div class="escena" data-tf="7"><div class="cartelVamos">¡VAMOS!</div>' +
      '<div class="titulo" style="font-size:28px">La trampilla se abre antes… ¡y el confeti cuando no toca!</div>' +
      '<div class="confetiTf">' + conf + '</div>' +
      '<div class="duo"><img id="dcImgIker" alt="ikeriano" style="height:104px"><img id="dcImgMuse" alt="Muse" style="height:92px"></div>' +
      '<div class="sub">El cartel estaba al revés, ikeriano y Muse se parten de risa… ¡y repetimos la toma! 😂</div></div>' +
      '<div class="escena" data-tf="8"><div class="titulo" style="font-size:36px">🏟️ El plató completo, en vida real</div>' +
      '<div class="equipo"><span>🎥</span><span class="gruaSil">🏗️</span><span>🎧</span><span>👏</span></div>' +
      '<div class="sub">Barrido final por el plató Campeón con cámaras, grúa y público. #AhoraCaigo<br>Homenaje a nuestro primer vídeo: la cabecera 3D convertida en vida real 💙</div></div>' +

      '<div class="escena" data-tf="9"><div class="claqueta">🎬 MENÚ · <span>TOMA 1</span></div>' +
      '<div class="chevFila">≫≫≫≫≫</div>' +
      '<div class="menuDorado"><div class="logoMenu">👣<br>¡AHORA<br>CAIGO!</div><div class="opciones">' +
      '<span>▶ Jugar</span><span class="azul">Opciones</span><span class="azul">La historia de ¡Ahora Caigo!</span>' +
      '<span class="azul">Cómo se juega</span><span class="azul">Créditos</span><span>Especial Fin de Año 🍇</span></div></div>' +
      '<div class="sub">Grabando la cabecera y el menú dorado, con equipo y monitor. ¡Silencio, grabamos! 🎥</div>' +
      '<div class="credito">✂️ Editado por ikeriano</div></div>' +
      '<div class="escena" data-tf="10"><div class="titulo" style="font-size:28px;margin:2px">📺 La historia de ¡Ahora Caigo!</div>' +
      '<div class="paneles">' +
      '<span><b>El origen</b>antes del estreno</span><span><b>El estreno</b>2011</span><span><b>Los especiales</b>noches grandes</span>' +
      '<span><b>Remodelaciones</b>2015 · 2017</span><span><b>Las pruebas</b>del plató</span>' +
      '<span><b>La mecánica</b>2021</span><span><b>La despedida</b>2021</span><span><b>Por el mundo</b>versiones</span>' +
      '<span><b>Las audiencias</b>el público manda</span><span><b>¡Vuelve!</b>2026</span></div>' +
      '<div class="duo" style="margin-top:2px"><img id="dc2ImgIker" alt="ikeriano" style="height:84px"><img id="dc2ImgMuse" alt="Muse" style="height:76px"></div>' +
      '<div class="sub">ikeriano y Muse presentan el recorrido por épocas… ¡y se ríen entre toma y toma! 😂</div>' +
      '<div class="credito">✂️ Editado por ikeriano</div></div>' +
      '<div class="escena" data-tf="11"><div class="globos">🎈🎈🎈</div>' +
      '<div class="titulo" style="font-size:36px">🏆 ¡ESPECIAL 300 SUSCRIPTORES! 🏆</div>' +
      '<div class="publicoColores">👏🧑‍🤝‍🧑👏🧑‍🤝‍🧑👏🧑‍🤝‍🧑👏</div>' +
      '<div class="sub">Globos, público de colores y confeti cuando SÍ toca. ¡Gracias, campeones! 🎉</div>' +
      '<div class="credito">✂️ Editado por ikeriano</div></div>' +
      '<div class="escena" data-tf="12"><div class="pruebasFila"><span>Clásico</span><span>¡Adivina!</span><span>Dame la letra</span><span>Palabra gallina 🐔</span><span>Entre letras</span><span>¿Sí o no?</span></div>' +
      '<div style="display:flex;gap:28px;align-items:center;margin-top:8px"><div class="moneda">ELIGE<span style="font-size:16px">5.000 € · x2</span><span style="font-size:12px;color:#a00">LO PIERDES TODO</span></div>' +
      '<div><div class="titulo" style="font-size:28px;margin:0">QUEDAN 7 OPONENTES</div>' +
      '<div class="oponentesFila" style="margin-top:10px"><span>Paco</span><span>Lola</span><span>Conchi</span><span>Ramón</span></div>' +
      '<div class="oponentesFila" style="margin-top:8px"><span>Manolo</span><span>Tomás</span><span>Javi</span></div></div></div>' +
      '<div class="sub">Grabando las pruebas: moneda de premios, oponentes en sus trampillas y risas entre tomas 🕳️</div>' +
      '<div class="credito">✂️ Editado por ikeriano</div></div>' +
      '<div class="escena" data-tf="13"><div class="claqueta">🏗️ CONSTRUYENDO EL PLATÓ · <span>ROBLOX</span></div>' +
      '<div class="truss">✦ ✦ ✦ ✦ ✦</div>' +
      '<div style="display:flex;gap:22px;align-items:center"><div class="mesaReal">🎛️ MESA DE REALIZACIÓN<br><span style="color:#ffd23a">ILUMINACIÓN · CÁMARAS · GRÚA</span></div>' +
      '<div class="equipo"><span>🏗️<div class="quien">TRUSS Y FOCOS</div></span><span>🎥<div class="quien">CÁMARA</div></span><span>🎧<div class="quien">EQUIPO</div></span></div></div>' +
      '<div class="sub">Así se levanta el plató pieza a pieza, como si pasara en la vida real dentro del juego ✨</div>' +
      '<div class="hashRoblox">#AhoraCaigoRoblox</div>' +
      '<div class="cajitaPromo"><b>¡AHORA CAIGO!</b><span>El gran regreso</span><span>Muy pronto estreno</span><span>En Antena 3</span></div>' +
      '<div class="gradasCelestes"></div><div class="moscaPromo">HD</div>' +
      '<div class="credito">🏟️ Plató de Roblox creado por ikeriano · ✂️ Editado por ikeriano · Grafismo añadido por ikeriano</div></div>';

  })();
  D.body.appendChild(tf);
  var tfCerrar = D.createElement('button'); tfCerrar.id = 'tfCerrar'; tfCerrar.type = 'button'; tfCerrar.textContent = '✕ Cerrar tomas falsas';
  tfCerrar.onclick = function (e) { e.stopPropagation(); cerrarTomas(); };
  D.body.appendChild(tfCerrar);
  var TF_VOCES = [
    'Toma falsa uno. La trampilla se ha abierto antes de tiempo. Muse dice que se ha abierto sola.',
    'Toma falsa dos. Los focos fallan y el confeti cae cuando no toca. Repetimos la escena.',
    'Nos vamos a publicidad en AntenaPlayStation. Y hacemos crossover.',
    'Ikeriano y Muse aparecen un momento en Pasapalabra.',
    'Giran la rueda en Rueda la Letra y vuelven a Ahora Caigo.',
    'Juego final. Cien mil euros. Celebración del dúo ikeriano y Muse.',
    'Detrás de cámaras. Silencio, grabamos. Cabecera, toma uno.',
    'La trampilla se abre antes de tiempo y el confeti cae cuando no toca. Ikeriano y Muse se parten de risa y repetimos la toma.',
    'Barrido final por el plató completo, en vida real. Homenaje a nuestro primer vídeo.',
    'Grabando la cabecera y el menú dorado. Jugar, opciones, la historia de Ahora Caigo y especial Fin de Año. Editado por ikeriano.',
    'La historia de Ahora Caigo, por épocas: el origen, el estreno de dos mil once, los especiales, la despedida y la vuelta. Ikeriano y Muse lo presentan en el plató.',
    'Especial trescientos suscriptores, con globos y público de colores. Gracias, campeones.',
    'Grabando las pruebas: clásico, adivina, dame la letra, palabra gallina y sí o no. Moneda de premios y quedan siete oponentes.',
    'Construyendo el plató de Roblox pieza a pieza: truss, focos, mesa de realización y cámaras. Plató creado por ikeriano.'
  ];
  var tfIx = 0, tfTimer = null;
  function tfEscena(ix, conVoz) {
    tfIx = ((ix % 14) + 14) % 14;
    tf.querySelectorAll('.escena').forEach(function (e) {
      e.classList.toggle('on', +e.dataset.tf === tfIx);
    });
    if (conVoz) hablar(TF_VOCES[tfIx], tfIx % 2 ? 1.18 : 0.92);
    return tfIx;
  }
  var tfDesde = 0, tfHasta = 5;
  function abrirTomas(ix) {
    setOn('tf', true); setOn('trio', true); tfDesde = 0; tfHasta = 5;
    var sp = W.__trioSprites || {};
    if (sp.ikeriano) D.getElementById('tfImgIker').src = sp.ikeriano;
    if (sp.muse) D.getElementById('tfImgMuse').src = sp.muse;
    tf.classList.add('on'); D.body.classList.add('tfOn');
    tfEscena(ix || 0, true);
    if (tfTimer) clearInterval(tfTimer);
    tfTimer = setInterval(function () { tfEscena(tfIx >= tfHasta ? tfDesde : tfIx + 1, true); }, 7000);
    aplicar(); pintarPanel();
  }
  function abrirDetras(ix) {
    setOn('dc', true); setOn('trio', true); tfDesde = 6; tfHasta = 13;
    var sp = W.__trioSprites || {};
    if (sp.ikeriano) D.getElementById('dcImgIker').src = sp.ikeriano;
    if (sp.muse) D.getElementById('dcImgMuse').src = sp.muse;
    if (sp.ikeriano) D.getElementById('dc2ImgIker').src = sp.ikeriano;
    if (sp.muse) D.getElementById('dc2ImgMuse').src = sp.muse;
    tf.classList.add('on'); D.body.classList.add('tfOn');
    tfEscena(ix == null ? 6 : ix, true);
    if (tfTimer) clearInterval(tfTimer);
    tfTimer = setInterval(function () { tfEscena(tfIx >= tfHasta ? tfDesde : tfIx + 1, true); }, 7000);
    aplicar(); pintarPanel();
  }
  function cerrarTomas() {
    tf.classList.remove('on'); D.body.classList.remove('tfOn');
    if (tfTimer) { clearInterval(tfTimer); tfTimer = null; }
    try { if (W.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
  }

  /* ---------- Personajes 3D del trío ---------- */
  function mat(T, c) { return new T.MeshLambertMaterial({ color: c }); }
  function rotulo(T, texto, fondo, y) {
    var cv = D.createElement('canvas'); cv.width = 512; cv.height = 128;
    var g = cv.getContext('2d');
    g.fillStyle = fondo; g.strokeStyle = '#ffd23a'; g.lineWidth = 10;
    g.beginPath(); g.roundRect(8, 18, 496, 92, 42); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.font = '900 54px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = '#000'; g.shadowBlur = 6; g.fillText(texto, 256, 66);
    var sp = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: false }));
    sp.scale.set(1.9, 0.475, 1); sp.position.y = (y == null ? 2.32 : y); sp.renderOrder = 99;
    return sp;
  }
  function cara(T, sonrisa) {
    var cv = D.createElement('canvas'); cv.width = 128; cv.height = 128;
    var g = cv.getContext('2d');
    g.fillStyle = '#1a1a1a';
    g.beginPath(); g.ellipse(42, 52, 9, 13, 0, 0, 7); g.fill();
    g.beginPath(); g.ellipse(86, 52, 9, 13, 0, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(45, 48, 3.5, 0, 7); g.fill(); g.beginPath(); g.arc(89, 48, 3.5, 0, 7); g.fill();
    g.strokeStyle = '#5a3218'; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(30, 32); g.lineTo(54, 29); g.stroke();
    g.beginPath(); g.moveTo(74, 29); g.lineTo(98, 32); g.stroke();
    g.fillStyle = '#8a1c1c'; g.beginPath(); g.moveTo(36, 82); g.quadraticCurveTo(64, sonrisa || 112, 92, 82); g.closePath(); g.fill();
    g.fillStyle = '#fff'; g.fillRect(44, 82, 40, 8);
    return new T.CanvasTexture(cv);
  }
  function humano(T, o) {
    var piel = mat(T, 0xe8b48c), ropa = mat(T, o.ropa), pant = mat(T, o.pantalon), pelo = mat(T, o.pelo);
    var root = new T.Group(), n = new T.Group(); root.add(n);
    [-0.11, 0.11].forEach(function (x) {
      var l = new T.Mesh(new T.CylinderGeometry(0.085, 0.085, 0.62, 10), pant); l.position.set(x, 0.86, 0);
      var z = new T.Mesh(new T.BoxGeometry(0.13, 0.08, 0.27), mat(T, 0xffffff)); z.position.set(0, -0.34, 0.05); l.add(z); n.add(l);
    });
    var torso = new T.Mesh(new T.CylinderGeometry(0.23, 0.25, 0.62, 14), ropa); torso.position.y = 1.17; torso.scale.set(1.05, 1, 0.78); n.add(torso);
    var pecho = new T.Mesh(new T.BoxGeometry(0.2, 0.4, 0.02), mat(T, o.pecho)); pecho.position.set(0, 1.2, 0.185); n.add(pecho);
    var estrella = new T.Mesh(new T.SphereGeometry(0.055, 10, 8), mat(T, 0xffd23a)); estrella.position.set(0, 1.32, 0.21); n.add(estrella);
    function brazo(x, rz) {
      var a = new T.Mesh(new T.CylinderGeometry(0.072, 0.068, 0.52, 10), ropa); a.position.set(x, 1.42, 0); a.rotation.z = rz;
      var m = new T.Mesh(new T.SphereGeometry(0.07, 8, 6), piel); m.position.y = -0.3; a.add(m); n.add(a); return a;
    }
    var armL = brazo(-0.3, -0.35), armR = brazo(0.3, 0.9); /* brazo levantado saludando */
    var head = new T.Group(); head.position.y = 1.7; n.add(head);
    var cr = new T.Mesh(new T.SphereGeometry(0.16, 16, 12), piel); cr.scale.set(0.94, 1.08, 0.98); head.add(cr);
    var fc = new T.Mesh(new T.CircleGeometry(0.13, 20), new T.MeshBasicMaterial({ map: cara(T), transparent: true }));
    fc.position.set(0, -0.01, 0.152); head.add(fc);
    var pel = new T.Mesh(new T.SphereGeometry(0.168, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), pelo);
    pel.position.y = 0.035; pel.scale.set(0.98, 1, 1); head.add(pel);
    root.add(rotulo(T, o.nombre, o.fondo));
    return { root: root, body: n, armL: armL, armR: armR, head: head };
  }
  function blob(T, o) {
    var root = new T.Group(), n = new T.Group(); root.add(n);
    var sombraB = new T.Mesh(new T.CircleGeometry(0.52, 24),
      new T.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false }));
    sombraB.rotation.x = -Math.PI / 2; sombraB.position.y = 0.53; sombraB.scale.set(1, 0.55, 1); root.add(sombraB);
    var cuerpo = new T.Mesh(new T.SphereGeometry(0.46, 24, 18), mat(T, o.color));
    cuerpo.scale.set(1, 1.12, 0.92); cuerpo.position.y = 1.05; n.add(cuerpo);
    var barriga = new T.Mesh(new T.SphereGeometry(0.3, 18, 12), mat(T, o.barriga));
    barriga.scale.set(1, 1.05, 0.55); barriga.position.set(0, 0.92, 0.3); n.add(barriga);
    [-0.16, 0.16].forEach(function (x) {
      var ojo = new T.Mesh(new T.SphereGeometry(0.075, 12, 10), mat(T, 0x14142a));
      ojo.scale.set(0.75, 1.25, 0.5); ojo.position.set(x, 1.28, 0.4); n.add(ojo);
      var brillo = new T.Mesh(new T.SphereGeometry(0.028, 8, 6), mat(T, 0xffffff));
      brillo.position.set(x + 0.03, 1.34, 0.45); n.add(brillo);
      var pie = new T.Mesh(new T.SphereGeometry(0.13, 10, 8), mat(T, o.color));
      pie.scale.set(1.15, 0.45, 1.4); pie.position.set(x * 1.25, 0.56, 0.08); n.add(pie);
    });
    var boca = new T.Mesh(new T.TorusGeometry(0.11, 0.028, 8, 18, Math.PI), mat(T, 0x14142a));
    boca.position.set(0, 1.08, 0.43); boca.rotation.z = Math.PI; n.add(boca);
    function brazo(x, rz) {
      var a = new T.Mesh(new T.CylinderGeometry(0.07, 0.06, 0.42, 10), mat(T, o.color));
      a.position.set(x, 1.12, 0); a.rotation.z = rz;
      var m = new T.Mesh(new T.SphereGeometry(0.075, 8, 6), mat(T, o.color)); m.position.y = -0.24; a.add(m); n.add(a); return a;
    }
    var armL = brazo(-0.48, -0.4), armR = brazo(0.48, 0.95);
    if (o.antena) {
      var tallo = new T.Mesh(new T.CylinderGeometry(0.02, 0.02, 0.3, 8), mat(T, 0xffd23a));
      tallo.position.y = 1.72; n.add(tallo);
      var estrella = new T.Mesh(new T.SphereGeometry(0.09, 12, 10), mat(T, 0xffd23a));
      estrella.position.y = 1.92; n.add(estrella);
    }
    if (o.micro) {
      var micro = new T.Mesh(new T.CylinderGeometry(0.028, 0.028, 0.3, 8), mat(T, 0x22222e));
      micro.position.set(0.62, 1.32, 0.18); micro.rotation.z = -0.5; n.add(micro);
      var bola = new T.Mesh(new T.SphereGeometry(0.085, 12, 10), mat(T, 0x33334a));
      bola.position.set(0.7, 1.47, 0.18); n.add(bola);
      var cubo = new T.Mesh(new T.BoxGeometry(0.15, 0.15, 0.15), mat(T, 0xffd23a));
      cubo.position.set(0.66, 1.36, 0.18); n.add(cubo);
    }
    root.add(rotulo(T, o.nombre, o.fondo));
    return { root: root, body: n, armL: armL, armR: armR, head: n, sombra: sombraB };
  }

  /* Personaje sprite recortado de la hoja de personaje (fiel a los vídeos) */
  function personajeSprite(T, o) {
    var root = new T.Group(), n = new T.Group(); root.add(n);
    var sombra = new T.Mesh(new T.CircleGeometry(0.52, 24),
      new T.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false }));
    sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.53; sombra.scale.set(1, 0.55, 1); root.add(sombra);
    var loader = new T.TextureLoader();
    function tex(clave) {
      var t = loader.load((W.__trioSprites || {})[clave]);
      if ('colorSpace' in t && T.SRGBColorSpace) t.colorSpace = T.SRGBColorSpace;
      else if ('encoding' in t && T.sRGBEncoding) t.encoding = T.sRGBEncoding;
      return t;
    }
    var matSp = new T.SpriteMaterial({ map: tex(o.clave), transparent: true, depthTest: false });
    var sp = new T.Sprite(matSp);
    var alto = o.alto;
    function escala(aspecto) { sp.scale.set(alto * aspecto, alto, 1); }
    escala(o.aspecto);
    sp.position.y = 0.52 + alto / 2; sp.renderOrder = 98;
    n.add(sp);
    root.add(rotulo(T, o.nombre, o.fondo, 0.52 + alto + 0.3));
    var alt = false;
    var ret = {
      root: root, body: n, armL: null, armR: null, head: null, sprite: sp, sombra: sombra,
      spAncho: alto * o.aspecto, spAlto: alto,
      setAlt: function (si) {
        si = !!si; if (si === alt || !o.claveAlt) return; alt = si;
        matSp.map = tex(si ? o.claveAlt : o.clave); matSp.needsUpdate = true;
        ret.spAncho = alto * (si ? o.aspectoAlt : o.aspecto); ret.spAlto = alto;
        escala(si ? o.aspectoAlt : o.aspecto);
      }
    };
    return ret;
  }

  var trio = null;
  function construirTrio() {
    var T = three(); if (!T) return null;
    var haySprites = !!(W.__trioSprites && W.__trioSprites.muse && W.__trioSprites.ikeriano);
    var ikeriano = haySprites
      ? personajeSprite(T, { nombre: 'ikeriano', clave: 'ikeriano', aspecto: 200 / 600, claveAlt: 'ikerianoCelebra', aspectoAlt: 366 / 600, alto: 1.95, fondo: 'rgba(11,42,154,.92)' })
      : humano(T, { nombre: 'ikeriano', ropa: 0x1d4ed8, pecho: 0xffd23a, pantalon: 0x14265e, pelo: 0x3a2412, fondo: 'rgba(11,42,154,.92)' });
    var muse = haySprites
      ? personajeSprite(T, { nombre: 'Muse', clave: 'muse', aspecto: 420 / 507, claveAlt: 'musePresentador', aspectoAlt: 378 / 520, alto: 1.45, fondo: 'rgba(150,110,60,.92)' })
      : blob(T, { nombre: 'Muse', color: 0x14b8c8, barriga: 0xd8fbff, fondo: 'rgba(6,110,130,.92)', antena: true, micro: true });
    var grok = blob(T, { nombre: 'Grok Bot', color: 0x7a2fd0, barriga: 0xe4d4ff, fondo: 'rgba(84,24,150,.92)' });
    ikeriano.root.position.set(-3.0, 0.7, 5.8); ikeriano.root.rotation.y = 0.18; ikeriano.root.scale.setScalar(1.3);
    muse.root.position.set(0, 0.7, 6.3); muse.root.scale.setScalar(1.3);
    grok.root.position.set(3.0, 0.7, 5.8); grok.root.rotation.y = -0.18; grok.root.scale.setScalar(1.3);
    return { ikeriano: ikeriano, muse: muse, grok: grok };
  }
  function posicionarTrio() {
    if (!trio) return;
    var sala = D.body.classList.contains('v193salaabierta');
    var enPres = D.body.classList.contains('presOn');
    /* En la presentación, los tres más centrados y al fondo: que el
       bocadillo no tape a ikeriano ni el chat a Grok Bot a 800×360 */
    var pos = enPres
      ? { ikeriano: [-1.85, 0.7, 4.4], muse: [0.15, 0.7, 4.9], grok: [2.2, 1.15, 4.4] }
      : (sala
        ? { ikeriano: [-2.75, 0.7, 5.8], muse: [0, 0.7, 6.3], grok: [3.0, 1.15, 5.8] }
        : { ikeriano: [-2.75, 0.7, 5.8], muse: [0, 0.7, 6.3], grok: [3.0, 1.15, 5.8] });
    Object.keys(pos).forEach(function (k) {
      var p = trio[k]; p.baseX = pos[k][0]; p.baseY = pos[k][1]; p.baseZ = pos[k][2];
      p.root.position.set(pos[k][0] + (p.desplX || 0), pos[k][1], pos[k][2]);
    });
  }
  function ponerTrio(si) {
    var e = eng(); if (!e || !e.scene) return false;
    if (si && !trio) { trio = construirTrio(); if (!trio) return false; }
    if (trio) Object.keys(trio).forEach(function (k) {
      var p = trio[k];
      if (si && !p.root.parent) e.scene.add(p.root);
      p.root.visible = !!si;
    });
    D.body.classList.toggle('trioOn', !!si);
    return !!trio;
  }


  /* ---------- Presentación del trío por los personajes 3D ----------
     Pedido por ikeriano tras instalar la v1.94: «Aunque no hacemos ni decimos
     nada. ¿Y si los personajes en 3D nos presentan?» + «Y que hablen».
     Adrián Vega (presentador 3D) presenta a cada uno con cámara/enfoque,
     rótulo y bocadillo; los oponentes 3D reaccionan con aplausos; cada
     miembro del trío saluda hablando. Voces es-ES en cola (hablarCola, sin
     cancel(): no se pisan). Todo INVENTADO, apagado por defecto. */
  var presPersonajes = null, presTimer = null, presIx = -1, presFoco = null, presVozLog = [];
  /* Vida del trío (ikeriano: «Nuestras imágenes cobran vida», las tres por
     igual): entrada con movimiento, saltito, saludo, respiración, giro leve,
     escala/enfoque al hablar y sombra viva. Estado para el bucle de animación. */
  var presEntrada = {}, presHablando = null, presPasoInicio = 0, presCierre = false;
  var PRES_PASOS = [
    { foco: null, rotulo: '🎤 {PRES} presenta…', bocadillo: '<b>{PRES}:</b> ¡Atención, plató! ¡Hoy tenemos invitados de categoría! 👏',
      voces: [['{PRES}', '¡Atención, plató! ¡Hoy tenemos invitados de categoría!', 0.88]], reaccion: '👏 ¡Bravo!' },
    { foco: 'ikeriano', rotulo: '⭐ ikeriano ⭐', bocadillo: '<b>{PRES}:</b> ¡El creador de todo esto… ikeriano! 🏆',
      voces: [['{PRES}', '¡Y ahora, el creador de todo esto: ikeriano!', 0.88],
              ['ikeriano', '¡Hola, campeones! ¡Estoy dentro de mi concurso! ¡Esto es un sueño hecho realidad!', 0.98]], reaccion: '🎉 ¡Ikeriano!' },
    { foco: 'muse', rotulo: '🧸 Muse 🧸', bocadillo: '<b>{PRES}:</b> ¡Su compañero peludito… Muse!',
      voces: [['{PRES}', '¡Y su compañero peludito, tal cual es: Muse!', 0.88],
              ['Muse', '¡Hola, ikeriano! ¡Qué alegría estar en tu plató! ¡Lo soso se acaba ya!', 1.18]], reaccion: '🧸 ¡Muse!' },
    { foco: 'grok', rotulo: '💜 Grok Bot 💜', bocadillo: '<b>{PRES}:</b> ¡Y tal cual es, violeta… Grok Bot!',
      voces: [['{PRES}', '¡Y tal cual es, violeta y redondeado: Grok Bot!', 0.88],
              ['Grok Bot', '¡Hola! Soy Grok Bot. Encantado de estar aquí, tal cual soy.', 0.72]], reaccion: '💜 ¡Grok Bot!' },
    { foco: null, rotulo: '⭐ ikeriano · Muse · Grok Bot ⭐', bocadillo: '<b>{PRES}:</b> ¡Un aplauso para el trío! 👏👏👏',
      voces: [['{PRES}', '¡Un aplauso enorme para el trío! ¡En estos juegos hay sitio para todos!', 0.88],
              ['Muse', '¡Que empiece el juego, campeones!', 1.18]], reaccion: '👏👏👏' }
  ];
  function construirPresentadores() {
    var T = three(); if (!T) return null;
    /* El presentador 3D es el del propio juego (Arturo Valls o Adrián Vega
       según Opciones, js/presentador162.js): no se inventa otro. Aquí solo
       se añaden oponentes reaccionando junto al trío. */
    var adrian = null;
    var ops = [];
    [[6.3, 0x1d9e75, 'Lidia'], [7.1, 0xc2185b, 'Candela'], [-6.6, 0xf0a000, 'Jaime']].forEach(function (o) {
      var op = humano(T, { nombre: o[2], ropa: o[1], pecho: 0xffffff, pantalon: 0x33334a, pelo: 0x3a2412, fondo: 'rgba(20,30,70,.9)' });
      op.root.position.set(o[0], 0.35, 2.4); op.root.rotation.y = o[0] > 0 ? -0.4 : 0.4; op.root.scale.setScalar(0.8);
      ops.push(op);
    });
    return { adrian: adrian, oponentes: ops };
  }
  function ponerPresentadores(si) {
    var e = eng(); if (!e || !e.scene) return false;
    if (si && !presPersonajes) { presPersonajes = construirPresentadores(); if (!presPersonajes) return false; }
    if (presPersonajes) presPersonajes.oponentes.forEach(function (p) {
      if (si && !p.root.parent) e.scene.add(p.root);
      p.root.visible = !!si;
    });
    return !!presPersonajes;
  }
  function presNombrePresentador() {
    try { return (W.__presentador162 && W.__presentador162.nombre()) || 'Arturo Valls'; } catch (e) { return 'Arturo Valls'; }
  }
  /* Sistema existente de los personajes principales (como Arturo en el
     Especial Fin de Año): bocadillo #bubble del juego + hud.say /
     __presentador162.habla (Piper es-ES) + aplausos ze/audience.react.
     No se inventa un sistema paralelo; speechSynthesis solo es respaldo. */
  function presHabla(quien, texto, pitch) {
    var nombre = quien === '{PRES}' ? presNombrePresentador() : quien;
    var b = D.getElementById('bubble');
    if (b) {
      b.classList.remove('hidden');
      var bb = b.querySelector('b'), sp = b.querySelector('span');
      if (bb) bb.textContent = nombre.toUpperCase();
      if (sp) sp.textContent = texto;
    }
    presVozLog.push({ quien: nombre, texto: texto, pitch: pitch, paso: presIx, sistema: 'bubble+hud/presentador162' });
    var promesa = null;
    try {
      var api = W.__ac159 && W.__ac159();
      var hud = api && api.St, e = eng();
      if (quien === '{PRES}' && W.__presentador162 && W.__presentador162.habla) {
        if (hud && hud.say) hud.say(texto, 3600, e && e.host && e.host.head, nombre, { voice: false });
        var r = W.__presentador162.habla(texto, nombre);
        if (r && r.done) promesa = r.done;
      } else if (W.__voice && W.__voice.tts) {
        var male = quien !== 'Muse';
        var r2 = W.__voice.tts(texto, pitch, male);
        if (r2 && r2.done) promesa = r2.done;
      } else if (hud && hud.say) {
        promesa = hud.say(texto, 3600, null, nombre);
      }
    } catch (err) {}
    if (!promesa) { hablarCola(texto, pitch); promesa = Promise.resolve(); }
    /* Quién habla ahora: su imagen cobra vida (pulso, saltito, saludo) */
    presHablando = nombre === 'ikeriano' ? 'ikeriano' : (nombre === 'Muse' ? 'muse' : (nombre === 'Grok Bot' ? 'grok' : null));
    var hablaDesde = performance.now();
    /* Sin pisarse: se espera a que acabe (con tope) antes de la siguiente voz;
       mínimo 1,6 s para que se vea hablar aunque la voz resuelva al instante */
    return Promise.race([Promise.resolve(promesa).catch(function () {}),
      new Promise(function (res) { setTimeout(res, 3800); })])
      .then(function () {
        var falta = 1600 - (performance.now() - hablaDesde);
        return falta > 0 ? new Promise(function (res) { setTimeout(res, falta); }) : null;
      })
      .then(function () { presHablando = null; });
  }
  function presAplausos() {
    try {
      var api = W.__ac159 && W.__ac159();
      var ze = (api && api.ze) || W.ze;
      if (ze && ze.ovacion) ze.ovacion(3.5); else if (ze && ze.aplauso) ze.aplauso(2.6, 0.75);
      var e = eng();
      if (e && e.audience && e.audience.react) e.audience.react('ovacion', 3.5);
    } catch (err) {}
  }
  function presPaso(ix) {
    presIx = ix;
    var paso = PRES_PASOS[ix]; if (!paso) { cerrarPresentacion(false); return; }
    presFoco = paso.foco;
    var rot = D.getElementById('presRotulo');
    rot.textContent = paso.rotulo.replace('{PRES}', presNombrePresentador());
    rot.style.animation = 'none'; void rot.offsetWidth; rot.style.animation = '';
    D.getElementById('presReaccion').textContent = paso.reaccion;
    var fr = D.getElementById('trioFrase');
    if (fr) fr.textContent = paso.voces.map(function (v) { return (v[0] === '{PRES}' ? presNombrePresentador() : v[0]) + ': ' + v[1]; }).join('  ');
    presAplausos();
    /* Vida: el presentado ENTRA con movimiento (ikeriano desliza desde la
       izquierda celebrando, Muse salta en el centro con auriculares, Grok
       Bot rueda desde la derecha); al cierre, los tres saltan con confeti.
       Las tres imágenes por igual, ninguno quieto ni de adorno. */
    presPasoInicio = performance.now();
    presCierre = ix === PRES_PASOS.length - 1;
    var conf = D.getElementById('presConfeti');
    if (conf) conf.classList.toggle('on', presCierre);
    if (paso.foco) presEntrada[paso.foco] = performance.now();
    if (presCierre) Object.keys(presEntrada).length || ['ikeriano', 'muse', 'grok'].forEach(function (k) { presEntrada[k] = performance.now(); });
    if (trio) {
      if (trio.ikeriano.setAlt) trio.ikeriano.setAlt(paso.foco === 'ikeriano' || presCierre);
      if (trio.muse.setAlt) trio.muse.setAlt(paso.foco === 'muse' || presCierre);
    }
    /* Voces de verdad en secuencia: presenta el personaje principal y
       responde cada miembro del trío, sin pisarse. */
    var cadena = Promise.resolve();
    paso.voces.forEach(function (v) {
      cadena = cadena.then(function () { return presHabla(v[0], v[1], v[2]); });
    });
    /* La escala/enfoque ya no salta de golpe: la interpola el bucle vivo */
  }
  function verPresentacion() {
    setOn('pres', true); setOn('trio', true); aplicar(); pintarPanel();
    verTrioSinPresentacion();
    ponerPresentadores(true);
    D.body.classList.add('presOn');
    presVozLog = [];
    if (fraseTimer) { clearInterval(fraseTimer); fraseTimer = null; }
    if (presTimer) clearInterval(presTimer);
    presPaso(0);
    presTimer = setInterval(function () {
      if (presIx + 1 >= PRES_PASOS.length) { cerrarPresentacion(true); }
      else presPaso(presIx + 1);
    }, 7500);
  }
  function cerrarPresentacion(seguirEnPlato) {
    if (presTimer) { clearInterval(presTimer); presTimer = null; }
    presIx = -1; presFoco = null; presHablando = null; presCierre = false; presEntrada = {};
    D.body.classList.remove('presOn');
    var conf = D.getElementById('presConfeti'); if (conf) conf.classList.remove('on');
    ponerPresentadores(false);
    if (trio) Object.keys(trio).forEach(function (k) {
      trio[k].desplX = 0;
      if (trio[k].setAlt) trio[k].setAlt(k === 'muse' && on('muse'));
    });
    if (seguirEnPlato && vistaPlato) {
      fraseIx = 0; decirFrase();
      if (fraseTimer) clearInterval(fraseTimer);
      fraseTimer = setInterval(decirFrase, 6500);
    }
  }

  /* ---------- Frases ---------- */
  /* MULETILLAS Y TONTERÍAS (lista ampliable: ikeriano pondrá más programas
     de referencia para sacar más). Frases inventadas por nosotros, en el
     espíritu del programa; ikeriano y Muse se unen a las bromas. */
  var MULETILLAS = [
    'ikeriano: ¡Que no caiga, que no caiga…! ¡Ay, que cae! 😂',
    'Muse: Yo no he sido, la trampilla se ha abierto sola, lo juro 🧸',
    'ikeriano: Muse, si caigo yo, me agarras, ¿eh? ¡Que somos dúo!',
    'Muse: Tranquilo, campeón, yo te sujeto… con las patitas cortas que tengo 😅',
    'Grok Bot: Yo de aquí no me muevo, que soy redondo y ruedo 💜',
    'ikeriano: ¡Esa era facilísima! …vale, no, era dificilísima 😂',
    'Muse: ¡Acierto! ¡Aplausos, que esto es televisión de verdad! 👏',
    'ikeriano: Si aciertas esta, te invito a unas uvas en Fin de Año 🍇',
    'Muse: Cuidado con el suelo, que hoy está muy resbaladizo 🕳️',
    'ikeriano: ¡Lo soso fuera y las tonterías dentro, como tiene que ser!'
  ];
  var FRASES = MULETILLAS.concat([
    'Grok Bot: ¡Hola! Soy Grok Bot 💜',
    'Muse: ¡Bienvenidos a ¡Ahora Caigo!, con ikeriano en el plató y Grok Bot de invitado! 🎤',
    'ikeriano: ¡Estoy dentro de mi concurso! ¡Esto es un sueño, campeones! 🏆',
    'Grok Bot: Encantado de estar aquí, tal cual soy. ¡En estos juegos hay sitio para todos! 💜',
    'Muse: Adrián, Arturo… ¿preparados? ¡Que empiece el duelo! 🕳️'
  ]);
  var fraseIx = 0, fraseTimer = null;
  function decirFrase() {
    var el = D.getElementById('trioFrase'); if (!el) return;
    el.textContent = FRASES[fraseIx++ % FRASES.length];
  }
  function hablar(texto, pitch) {
    try {
      if (!W.speechSynthesis) return;
      var u = new SpeechSynthesisUtterance(texto.replace(/[🎤🏆💜🕳️⭐🍇]/g, ''));
      u.lang = 'es-ES'; u.rate = 1.02; u.pitch = pitch || 1;
      var vs = speechSynthesis.getVoices().filter(function (v) { return /^es[-_]ES/i.test(v.lang); });
      if (vs.length) u.voice = vs[0];
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ---------- Vistas ---------- */
  var vistaPlato = false, camTimer = null;
  var camInicio = 0;
  function planoCamara() {
    if (D.body.classList.contains('presOn')) {
      /* Enfoque a cada presentado: barrido/zoom suave (la interpolación
         la hace fijarCamara) + balanceo de grúa vivo, sin cortes secos */
      var fx = presFoco === 'ikeriano' ? -2.15 : (presFoco === 'grok' ? 2.35 : 0);
      var zoom = presFoco ? 11.6 : 11.9;
      var sway = Math.sin(performance.now() / 1000 * 0.55) * 0.35;
      var sube = Math.sin(performance.now() / 1000 * 0.4) * 0.18;
      return [fx * 0.3 + sway, 3.4 + sube, zoom, fx * 0.55, 1.9, 1.2];
    }
    /* Realización de tele: general -> grúa sube -> plano trío -> oponentes -> grúa baja */
    var t = ((performance.now() - camInicio) / 1000) % 26;
    var K = [
      [0, 0, 5.2, 13.5, 0, 1.6, 0],      /* general plató circular */
      [5, 1.6, 7.5, 11.5, 0, 1.8, 0],    /* grúa subiendo, barrido */
      [10, 1.6, 3.6, 10.2, 0, 2.0, 0.8], /* plano del trío/presentador */
      [16, -6.5, 3.2, 8.5, 0, 1.8, 0],   /* plano de oponentes */
      [21, 1.6, 2.6, 10.8, 0, 2.0, 0.8], /* grúa bajando, acercamiento */
      [26, 0, 5.2, 13.5, 0, 1.6, 0]
    ];
    for (var i = 0; i < K.length - 1; i++) {
      if (t >= K[i][0] && t <= K[i + 1][0]) {
        var f = (t - K[i][0]) / (K[i + 1][0] - K[i][0]);
        f = f * f * (3 - 2 * f);
        var out = [];
        for (var j = 1; j < 7; j++) out.push(K[i][j] + (K[i + 1][j] - K[i][j]) * f);
        return out;
      }
    }
    return [1.6, 3.6, 10.2, 0, 2.0, 0.8];
  }
  var camSuave = null;
  function planoSuave() {
    var pc = planoCamara();
    if (D.body.classList.contains('presOn')) {
      /* Barrido suave entre presentador y presentado: lerp hacia el plano */
      if (!camSuave) camSuave = pc.slice();
      for (var ci = 0; ci < 6; ci++) camSuave[ci] += (pc[ci] - camSuave[ci]) * 0.045;
      return camSuave;
    }
    camSuave = null; return pc;
  }
  function fijarCamara() {
    var e = eng(); if (!e || !e.camera) return;
    var pc = planoSuave();
    if (!e.__trioCamHook) {
      e.__trioCamHook = true;
      var prev = e.extraUpdate;
      e.extraUpdate = function (dt) {
        try { prev && prev.call(this, dt); } catch (er) {}
        if (vistaPlato && !D.body.classList.contains('v193salaabierta') && this.camera) {
          var q = planoSuave();
          this.camera.position.set(q[0], q[1], q[2]);
          this.camera.up.set(0, 1, 0);
          this.camera.lookAt(q[3], q[4], q[5]);
          this.camera.updateMatrixWorld();
        }
      };
    }
    e.camera.position.set(pc[0], pc[1], pc[2]);
    e.camera.up.set(0, 1, 0);
    e.camera.lookAt(pc[3], pc[4], pc[5]);
    e.camera.updateMatrixWorld();
  }
  function verTrioSinPresentacion() {
    ponerTrio(true);
    var m = D.getElementById('menu'); if (m) m.style.visibility = 'hidden';
    vistaPlato = true; camInicio = performance.now(); D.body.classList.add('trioVista');
    fijarCamara();
    if (camTimer) cancelAnimationFrame(camTimer);
    (function bucleCam() {
      if (!vistaPlato) return;
      if (!D.body.classList.contains('v193salaabierta')) fijarCamara();
      camTimer = requestAnimationFrame(bucleCam);
    })();
    fraseIx = 0; decirFrase();
    if (fraseTimer) clearInterval(fraseTimer);
    fraseTimer = setTimeout(function () { fraseTimer = setInterval(decirFrase, 6500); }, 15000);
  }
  function verTrio() {
    if (on('pres')) { verPresentacion(); return; }
    verTrioSinPresentacion();
    hablar('¡Hola! Soy Grok Bot');
  }
  function salirVista() {
    cerrarPresentacion(false);
    vistaPlato = false; D.body.classList.remove('trioVista');
    if (camTimer) { cancelAnimationFrame(camTimer); camTimer = null; }
    if (fraseTimer) { clearInterval(fraseTimer); fraseTimer = null; }
    cerrarCampanadas();
    var m = D.getElementById('menu'); if (m) { m.style.visibility = ''; m.classList.remove('hidden'); }
    try { if (W.__menu) W.__menu('options'); } catch (e) {}
  }

  var campTimer = null;
  function abrirCampanadas() {
    setOn('camp', true); setOn('trio', true); ponerTrio(true);
    verTrio();
    camp.classList.add('on'); D.body.classList.add('campOn'); aplicar();
    var reloj = D.getElementById('campReloj'), uvas = D.getElementById('campUvas');
    var n = 12; reloj.textContent = '23:59'; uvas.textContent = '🍇'.repeat(12);
    decirFrase();
    var el = D.getElementById('trioFrase');
    if (el) el.textContent = 'ikeriano y Muse: ¡Preparad las uvas, campeones! 🍇🔔';
    hablar('Preparad las uvas, campeones. Ikeriano y Muse os dan las campanadas desde AntenaPlayStation.');
    if (campTimer) clearInterval(campTimer);
    campTimer = setInterval(function () {
      n--;
      if (n > 0) { reloj.textContent = '🔔 ' + n; uvas.textContent = '🍇'.repeat(n); }
      else { reloj.textContent = '🎉 2027 🎉'; uvas.textContent = '¡Feliz Año Nuevo! 🎆'; clearInterval(campTimer); campTimer = null; }
    }, 900);
    pintarPanel();
  }
  function cerrarCampanadas() {
    camp.classList.remove('on'); D.body.classList.remove('campOn');
    if (trio) { if (trio.ikeriano.setAlt) trio.ikeriano.setAlt(false); if (trio.muse.setAlt) trio.muse.setAlt(on('muse')); }
    if (campTimer) { clearInterval(campTimer); campTimer = null; }
  }

  function aplicar() {
    bandaViva(on('trio'));
    D.body.classList.toggle('apsTvOn', on('aps'));
    var trioSi = on('trio') || on('muse') || on('camp');
    ponerTrio(trioSi);
    if (trio && !D.body.classList.contains('presOn')) {
      if (trio.muse.setAlt) trio.muse.setAlt(on('muse') || D.body.classList.contains('campOn'));
      if (trio.ikeriano.setAlt) trio.ikeriano.setAlt(D.body.classList.contains('campOn'));
    }
    if (!trioSi) D.body.classList.remove('trioOn');
    if (on('muse')) {
      var el = D.getElementById('trioFrase');
      if (el && !vistaPlato) el.textContent = '🎤 MUSE PRESENTADOR: ¡Bienvenidos a AntenaPlayStation!';
    }
  }



  /* Banda viva del plató que ya está en el juego (solo con trío INVENTADO;
     el clásico sin tocar). Grafismo plano, entrada/salida como en el programa. */
  var bandaExistente = D.createElement('div'); bandaExistente.id = 'bandaVivaExistente';
  bandaExistente.style.cssText = 'position:fixed;left:50%;bottom:52px;transform:translate(-50%,140%);z-index:99990;width:min(600px,92vw);background:linear-gradient(180deg,rgba(0,60,120,.96),rgba(0,20,70,.96));border:3px solid #00d5ff;border-radius:18px;padding:10px 34px 12px;text-align:center;color:#fff;font-family:Arial;box-shadow:0 14px 34px #000c;opacity:0;transition:transform .7s ease,opacity .7s ease;pointer-events:none';
  bandaExistente.innerHTML = '<span id="bandaTiempo" style="position:absolute;right:26px;top:-18px;background:#ffd23a;color:#111;border-radius:999px;padding:3px 16px;font:900 22px Arial">29:84</span>' +
    '<div style="font:800 17px Arial;text-shadow:0 2px 5px #000">¿Cómo se llama el presentador inventado de ikeriano?</div>' +
    '<div style="display:flex;gap:5px;justify-content:center;margin-top:7px">' +
    'ADRIAN'.split('').map(function () { return '<span style="width:30px;height:30px;background:#fff;border-radius:5px;display:inline-block"></span>'; }).join('') + '</div>' +
    '<div style="font:900 12px Arial;color:#ffe58a;margin-top:6px">QUEDAN 7 OPONENTES · Pantalla viva 🆕 INVENTADO</div>';
  D.body.appendChild(bandaExistente);
  var bandaTimer = 0;
  function bandaViva(onOff) {
    clearInterval(bandaTimer);
    if (!onOff) { bandaExistente.style.transform = 'translate(-50%,140%)'; bandaExistente.style.opacity = '0'; return; }
    var t0 = Date.now();
    function tick() {
      var t = (Date.now() - t0) / 1000, ciclo = t % 12;
      var dentro = ciclo > 0.8 && ciclo < 9.8;
      bandaExistente.style.transform = dentro ? 'translate(-50%,0)' : 'translate(-50%,140%)';
      bandaExistente.style.opacity = dentro ? '1' : '0';
      var queda = Math.max(0, 30 - (t % 30)), seg = Math.floor(queda), cen = Math.floor((queda - seg) * 100);
      var el = D.getElementById('bandaTiempo');
      if (el) el.textContent = (seg < 10 ? '0' : '') + seg + ':' + (cen < 10 ? '0' : '') + cen;
    }
    tick(); bandaTimer = setInterval(tick, 120);
  }
  W.__bandaVivaExistente = bandaViva;

  /* ---------- Arreglo: chat del plató + Sala de Vídeos + comentarios ----------
     Pedido por ikeriano. INVENTADO apagado por defecto. Vídeo local sin
     conexión necesaria; nadie aparece con su interruptor apagado (sin Karlos
     forzado); voces en cola, sin pisarse. */
  var arreglo = D.createElement('div'); arreglo.id = 'arregloChatSala';
  arreglo.style.cssText = 'position:fixed;inset:0;z-index:999999;display:none;overflow:hidden;background:radial-gradient(ellipse at 50% 0%,#123a8a,#050b24 58%,#01030a);color:#fff;font-family:Arial;text-align:center';
  arreglo.innerHTML =
    '<div style="position:absolute;left:12px;top:10px;font:900 16px Arial;text-shadow:0 2px 6px #000">#AhoraCaigo</div>' +
    '<div style="position:absolute;right:12px;top:92px;width:118px;background:linear-gradient(160deg,#123a8a,#07163d);border:3px solid #ffd23a;border-radius:12px;padding:6px 8px;text-align:left;box-shadow:0 10px 24px #000b"><b style="color:#ffd23a;font:900 14px Arial Black,Arial">¡AHORA CAIGO!</b><div style="font:800 11px Arial">El gran regreso<br>Muy pronto estreno<br>En Antena 3</div></div>' +
    '<div style="position:absolute;right:14px;bottom:10px;background:#ffd23a;color:#10204a;border-radius:50%;width:36px;height:36px;font:900 14px/36px Arial">HD</div>' +
    '<div style="padding:12px 170px 0 150px;font:900 24px Arial Black,Arial;text-shadow:0 3px 10px #000" id="arregloTitulo">💬 Chat del plató</div>' +
    '<div style="display:flex;gap:8px;justify-content:center;margin:8px">' +
    '<button type="button" data-vista="chat" class="arregloTab">💬 Chat del plató</button>' +
    '<button type="button" data-vista="sala" class="arregloTab">🎬 Sala de Vídeos</button>' +
     '<button type="button" data-vista="comentarios" class="arregloTab">🗣️ Comentarios</button>' +
    '<button type="button" data-vista="logos" class="arregloTab">🖼 Logos</button></div>' +
    '<div id="arregloCuerpo" style="max-width:680px;margin:0 auto;padding:0 12px"></div>' +
    '<div style="position:absolute;left:12px;bottom:10px;background:rgba(3,8,28,.88);border:2px solid #ffd23a;border-radius:12px;padding:4px 12px;font:900 12px Arial;color:#ffe58a">🆕 INVENTADO · Arreglo pedido por ikeriano</div>';
  D.body.appendChild(arreglo);
  var arregloCerrar = D.createElement('button'); arregloCerrar.id = 'arregloCerrar'; arregloCerrar.type = 'button'; arregloCerrar.textContent = '✕ Cerrar arreglo';
  arregloCerrar.style.cssText = 'position:fixed;right:8px;top:8px;z-index:1000000;display:none;background:linear-gradient(#e63a3a,#9a0b0b);color:#fff;border:2px solid #fff;border-radius:10px;padding:6px 12px;font:900 13px Arial;cursor:pointer';
  arregloCerrar.onclick = function (e) { e.stopPropagation(); cerrarArreglo(); };
  D.body.appendChild(arregloCerrar);
  arreglo.querySelectorAll('.arregloTab').forEach(function (b) {
    b.style.cssText = 'padding:5px 10px;font-size:13px;border-radius:14px;border:2px solid #ffd23a;background:linear-gradient(#2a5ae6,#0b2a9a);color:#fff;font:900 14px Arial;cursor:pointer';
    b.onclick = function (e) { e.stopPropagation(); arregloVista(b.dataset.vista); };
  });
  function hablarCola(texto, pitch) {
    try {
      if (!W.speechSynthesis) return;
      var u = new SpeechSynthesisUtterance(String(texto).replace(/[🎤🏆💜🕳️⭐🍇🎬💬🗣️]/g, ''));
      u.lang = 'es-ES'; u.rate = 1.02; u.pitch = pitch || 1;
      var vs = speechSynthesis.getVoices().filter(function (v) { return /^es[-_]ES/i.test(v.lang); });
      if (vs.length) u.voice = vs[0];
      speechSynthesis.speak(u); /* sin cancel(): las voces van en cola, no se pisan */
    } catch (e) {}
  }
  var CHAT_RESPUESTAS = [
    ['Muse', '¡Que no caiga, que no caiga…! ¡Ay, que cae! 😂', 1.18],
    ['Grok Bot', '¡Hola! Soy Grok Bot 💜 Yo de aquí no me muevo, que soy redondo y ruedo.', 0.72],
    ['ikeriano', '¡Este es mi plató, campeón! Focos, luces y todo igual ✨', 0.92],
    ['{PRES}', 'Silencio en el plató, que grabamos. ¡Y ojo con la trampilla!', 0.85],
    ['Muse', 'Si caigo yo, me agarras, ¿eh? ¡Que somos dúo! 🧸', 1.18],
    ['Grok Bot', 'Yo no he sido, la trampilla se ha abierto sola 💜', 0.72],
    ['ikeriano', 'Lo soso se acaba ya. ¡A por el juego final! 🏆', 0.92],
    ['Silvia Abril', 'Ay, qué bueno esto. Yo me quedo mirando, que luego me preguntan.', 1.3]
  ];
  var chatIx = 0, chatMensajes = [
    ['ikeriano', '¡Hola, plató! ¿Cómo va todo? 👋'],
    ['Muse', '¡De categoría, campeón! Listos para grabar 🎬'],
    ['Grok Bot', '¡Hola! Soy Grok Bot 💜']
  ];
  function pintarChat() {
    var c = D.getElementById('arregloCuerpo');
    D.getElementById('arregloTitulo').textContent = '💬 Chat del plató';
    c.innerHTML = '<div id="chatLista" style="height:168px;overflow-y:auto;background:rgba(3,8,28,.78);border:2px solid #00d5ff;border-radius:14px;padding:8px;text-align:left"></div>' +
      '<div style="display:flex;gap:8px;margin-top:8px"><input id="chatInput" type="text" placeholder="Escribe como ikeriano…" style="flex:1;padding:9px 12px;border-radius:12px;border:2px solid #ffd23a;font:700 15px Arial;color:#10204a">' +
      '<button type="button" id="chatEnviar" style="padding:9px 18px;border-radius:12px;border:2px solid #fff;background:linear-gradient(#28b463,#0e6b34);color:#fff;font:900 15px Arial;cursor:pointer">Enviar</button></div>' +
      '<div style="font:800 12px Arial;color:#ffe58a;margin-top:5px">Responden el trío y los personajes, con muletillas y voces en cola sin pisarse.</div>';
    var lista = D.getElementById('chatLista');
    chatMensajes.forEach(function (m) {
      var d = D.createElement('div');
      d.style.cssText = 'margin:5px 0;background:#fff;color:#10204a;border-radius:12px;padding:6px 10px;font:700 14px Arial';
      d.innerHTML = '<b style="color:#0a2a8a">' + esc(m[0]) + ':</b> ' + esc(m[1]);
      lista.appendChild(d);
    });
    lista.scrollTop = lista.scrollHeight;
    D.getElementById('chatEnviar').onclick = function () { chatEnviar(D.getElementById('chatInput').value); };
    D.getElementById('chatInput').onkeydown = function (e) { if (e.key === 'Enter') chatEnviar(e.target.value); e.stopPropagation(); };
  }
  function chatEnviar(texto) {
    texto = String(texto || '').trim() || '¡Vamos, campeones! 🏆';
    chatMensajes.push(['ikeriano', texto]);
    var r = CHAT_RESPUESTAS[chatIx % CHAT_RESPUESTAS.length]; chatIx++;
    chatMensajes.push([r[0], r[1]]);
    if (arreglo.style.display !== 'none') pintarChat();
    hablarCola(r[0] + ' dice: ' + r[1], r[2]);
    return r;
  }
  var COMENTARIOS = [
    ['Muse', '¡Ese soy yo en la pantalla! Mira, ikeriano, salgo de categoría 🧸', 1.18],
    ['ikeriano', '¡Estoy dentro de mi concurso! Esto es un sueño hecho realidad 🏆', 0.92],
    ['Grok Bot', '¡Hola! Soy Grok Bot 💜 Y en el vídeo salgo tal cual soy, violeta y redondo.', 0.72],
    ['{PRES}', 'Para el vídeo un segundo… ¡que ese soy yo con cara de concentrado!', 0.85],
    ['Silvia Abril', 'Anda, pero si soy yo. Dejadlo un poquito más, que me hace ilusión verme.', 1.3],
    ['Arturo Valls', 'Oye, mira qué planta tengo en la tele. La cámara me quiere, decidme la verdad.', 0.8],
    ['Muse', 'Esa trampilla se abrió antes de tiempo, lo juro. ¡Toma falsa! 😂', 1.18],
    ['ikeriano', 'Ese grafismo lo añadí yo. Hashtag, cajita de autopromo y mosca, como en la tele 📺', 0.92],
    ['Grok Bot', 'Si me caigo, ruedo hasta la Sala de Vídeos y vuelvo 💜', 0.72],
    ['Oponente nº 3', 'Eh, que yo también quiero salir en la pantalla, que llevo en la trampilla toda la tarde.', 1.0],
    ['Muse', 'Confeti cuando no toca otra vez… ¡repetimos la toma, campeón! 🎉', 1.18],
    ['ikeriano', 'Editado por ikeriano, y el plató de Roblox también lo hice yo 🏟️', 0.92]
  ];
  var comIx = 0, comVistos = [];
  function comentarioSiguiente() {
    if (comVistos.length >= COMENTARIOS.length) comVistos = [];
    var ix;
    do { ix = (comIx++) % COMENTARIOS.length; } while (comVistos.indexOf(ix) >= 0);
    comVistos.push(ix);
    var c = COMENTARIOS[ix];
    var el = D.getElementById('comentarioActual');
    if (el) el.innerHTML = '<b style="color:#0a2a8a">' + esc(c[0]) + ':</b> ' + esc(c[1]);
    hablarCola(c[0] + ' dice: ' + c[1], c[2]);
    return c;
  }
  function pintarComentarios() {
    var c = D.getElementById('arregloCuerpo');
    D.getElementById('arregloTitulo').textContent = '🗣️ Comentarios de los vídeos';
    var sp = W.__trioSprites || {};
    c.innerHTML = '<div style="display:flex;gap:26px;justify-content:center;align-items:flex-end">' +
      '<img src="' + (sp.ikeriano || '') + '" alt="ikeriano" style="height:84px;filter:drop-shadow(0 8px 10px #000c)">' +
      '<img src="' + (sp.muse || '') + '" alt="Muse" style="height:76px;filter:drop-shadow(0 8px 10px #000c)">' +
      '<div style="width:72px;height:84px;background:radial-gradient(circle at 35% 30%,#c79aff,#7a2fd0 62%,#4c148f);border-radius:48% 48% 46% 46%/54% 54% 42% 42%"></div></div>' +
      '<div id="comentarioActual" style="background:#fff;color:#10204a;border-radius:14px;padding:10px 14px;font:700 16px Arial;margin-top:8px;min-height:44px"></div>' +
      '<button type="button" id="comentarioOtro" style="margin-top:9px;padding:9px 20px;border-radius:12px;border:2px solid #fff;background:linear-gradient(#ffd84a,#f0a000);color:#3a2600;font:900 15px Arial;cursor:pointer">💬 Otro comentario (sin repetir)</button>' +
      '<div style="font:800 12px Arial;color:#ffe58a;margin-top:5px">Comentan y reaccionan al verse: trío y personajes, variados y en castellano.</div>';
    D.getElementById('comentarioOtro').onclick = function () { comentarioSiguiente(); };
    comentarioSiguiente();
  }
  function pintarSalaArreglo() {
    var c = D.getElementById('arregloCuerpo');
    D.getElementById('arregloTitulo').textContent = '🎬 Sala de Vídeos';
    c.innerHTML = '<div style="background:#0a0f22;border:4px solid #00d5ff;border-radius:16px;padding:8px;box-shadow:0 0 30px #00d5ff66">' +
      '<video id="arregloVideo" src="v193/karlos_tomate_480p.mp4" controls playsinline style="width:100%;height:126px;background:#000;border-radius:10px"></video></div>' +
      '<div id="arregloEstado" style="font:900 14px Arial;color:#7dff6a;margin-top:7px">📱 Vídeo local del juego · sin conexión necesaria</div>' +
      '<div style="display:flex;gap:8px;justify-content:center;margin-top:7px;flex-wrap:wrap">' +
      '<button type="button" id="arregloSubir" style="padding:8px 16px;border-radius:12px;border:2px solid #fff;background:linear-gradient(#28b463,#0e6b34);color:#fff;font:900 14px Arial;cursor:pointer">📁 Subir mi vídeo</button>' +
      '<button type="button" id="arregloOriginal" style="padding:8px 16px;border-radius:12px;border:2px solid #ffd23a;background:linear-gradient(#2a5ae6,#0b2a9a);color:#fff;font:900 14px Arial;cursor:pointer">🎞 Vídeo original intacto</button>' +
      '<input type="file" id="arregloFile" accept="video/*" style="display:none"></div>' +
      '<div style="font:800 12px Arial;color:#ffe58a;margin-top:5px">Pantalla gigante · aviso claro si el códec no vale · nadie con interruptor apagado.</div>';
    var v = D.getElementById('arregloVideo'), est = D.getElementById('arregloEstado');
    try { v.removeAttribute('crossorigin'); v.crossOrigin = null; } catch (e) {}
    v.onloadedmetadata = function () { est.textContent = '✅ Vídeo listo en local · ' + Math.round(v.duration || 0) + ' s · sin conexión necesaria'; };
    v.onplaying = function () { est.textContent = '▶ Reproduciendo en la Sala · vídeo local, sin conexión necesaria'; };
    v.onerror = function () { est.style.color = '#ff8a8a'; est.textContent = '⚠️ Este vídeo no se puede reproducir aquí (códec no compatible). Prueba con MP4 (H.264) o WebM.'; };
    D.getElementById('arregloSubir').onclick = function () { D.getElementById('arregloFile').click(); };
    D.getElementById('arregloOriginal').onclick = function () {
      v.src = 'v193/karlos_tomate_480p.mp4'; v.controls = true;
      est.style.color = '#7dff6a'; est.textContent = '🎞 Vídeo original intacto, en local · sin conexión necesaria';
      v.play().catch(function () {});
    };
    D.getElementById('arregloFile').onchange = function (e) {
      var f = e.target.files && e.target.files[0]; if (!f) return;
      if (f.type && v.canPlayType && !v.canPlayType(f.type)) {
        est.style.color = '#ff8a8a';
        est.textContent = '⚠️ Códec no compatible (' + f.type + '). No es la conexión: prueba con MP4 (H.264) o WebM.';
        return;
      }
      est.style.color = '#7dff6a'; est.textContent = '📱 Cargando tu vídeo local… sin conexión necesaria';
      v.src = URL.createObjectURL(f); v.play().catch(function () {});
    };
    v.play().catch(function () {});
  }
  var LOGOS = [
    ['Logo 1 · letras blancas', 'aps/logos/ahora_caigo_v1.png'],
    ['Logo 2 · huellas doradas', 'aps/logos/ahora_caigo_v2.png'],
    ['Logo nuevo de ikeriano', 'aps/logos/ahora_caigo_nuevo_ikeriano.png']
  ];
  function pintarLogos() {
    var c = D.getElementById('arregloCuerpo');
    D.getElementById('arregloTitulo').textContent = '🖼 Selector de logos';
    var actual = null;
    try { actual = localStorage.getItem('ac_v193_cab_logo'); } catch (e) {}
    c.innerHTML = '<div style="display:flex;gap:14px;justify-content:center;align-items:stretch"></div>' +
      '<div id="logoEstado" style="font:900 14px Arial;color:#ffe58a;margin-top:9px">Elige un logo para la cabecera personalizada · oficiales tal cual, sin redibujar</div>';
    var fila = c.firstChild;
    LOGOS.forEach(function (L) {
      var b = D.createElement('button'); b.type = 'button'; b.dataset.logo = L[1];
      b.style.cssText = 'flex:1;background:linear-gradient(160deg,#123a8a,#07163d);border:3px solid ' + (actual === L[1] ? '#28b463' : '#ffd23a') + ';border-radius:14px;padding:10px;cursor:pointer;color:#fff;font:900 13px Arial';
      b.innerHTML = '<img src="' + L[1] + '" alt="' + esc(L[0]) + '" style="width:100%;height:92px;object-fit:contain;display:block"><span>' + esc(L[0]) + '</span>';
      b.onclick = function () {
        try { localStorage.setItem('ac_v193_cab_logo', L[1]); } catch (e) {}
        D.getElementById('logoEstado').textContent = '✅ Logo elegido: ' + L[0] + ' · se usará en la cabecera personalizada';
        pintarLogos();
        D.getElementById('logoEstado').textContent = '✅ Logo elegido: ' + L[0] + ' · se usará en la cabecera personalizada';
      };
      fila.appendChild(b);
    });
  }
  function arregloVista(vista) {
    if (vista === 'logos') pintarLogos();
    else if (vista === 'sala') pintarSalaArreglo();
    else if (vista === 'comentarios') pintarComentarios();
    else pintarChat();
    return vista;
  }
  function abrirArreglo(vista) {
    setOn('arreglo', true); setOn('trio', true);
    arreglo.style.display = 'block'; arregloCerrar.style.display = 'block'; D.body.classList.add('arregloOn');
    arregloVista(vista || 'chat');
    aplicar(); pintarPanel();
  }
  function cerrarArreglo() {
    arreglo.style.display = 'none'; arregloCerrar.style.display = 'none'; D.body.classList.remove('arregloOn');
    var v = D.getElementById('arregloVideo'); if (v) { try { v.pause(); } catch (e) {} }
    try { if (W.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
  }


  /* ---------- Panel en Opciones ---------- */
  function boton(txt, fn, estilo) {
    var b = D.createElement('button'); b.type = 'button'; b.textContent = txt;
    b.style.cssText = 'pointer-events:auto;padding:5px 10px;border-radius:10px;border:2px solid #fff;background:linear-gradient(#2a5ae6,#0b2a9a);color:#fff;font:800 13px Arial;cursor:pointer;' + (estilo || '');
    ['pointerdown', 'touchstart'].forEach(function (ev) { b.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    b.onclick = function (e) { e.stopPropagation(); fn(e); };
    return b;
  }
  function fila(cont, k, texto) {
    var row = D.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:1px 2px';
    var lab = D.createElement('label');
    lab.style.cssText = 'flex:1;min-width:190px;font-weight:700;font-size:12.5px';
    lab.innerHTML = esc(texto) + ' <span style="background:#ffd23a;color:#3a2600;border-radius:6px;padding:0 6px;font-size:11px;font-weight:900">🆕 INVENTADO</span>';
    var b = D.createElement('button'); b.type = 'button'; b.id = 'trioTg_' + k;
    b.style.cssText = 'padding:3px 10px;font-size:12.5px;border-radius:9px;border:2px solid #fff;background:#334;color:#fff;font-weight:800;cursor:pointer';
    function pinta() {
      var v = on(k); b.textContent = v ? 'Encendido' : 'Apagado';
      b.style.background = v ? 'linear-gradient(#28b463,#0e6b34)' : '#334';
    }
    b.onclick = function (e) {
      e.stopPropagation(); setOn(k, !on(k)); pinta(); aplicar();
      if ((k === 'trio' || k === 'muse') && on(k)) { decirFrase(); }
      if (k === 'trio' && on(k)) { setOn('pres', true); pintarPanel(); }
      if (k === 'pres' && on(k)) verPresentacion();
      if (k === 'pres' && !on(k)) cerrarPresentacion(true);
      if (k === 'muse' && on(k)) hablar('Bienvenidos a Ahora Caigo. Soy Muse, vuestro presentador, con ikeriano en el plató.');
      if (k === 'tele' && on(k)) abrirTelediario();
      if (k === 'tele' && !on(k)) cerrarTelediario();
      if (k === 'plato' && on(k)) abrirPlato();
      if (k === 'plato' && !on(k)) cerrarPlato();
      if (k === 'tf' && on(k)) abrirTomas();
      if (k === 'tf' && !on(k)) cerrarTomas();
      if (k === 'dc' && on(k)) abrirDetras();
      if (k === 'dc' && !on(k)) cerrarTomas();
      if (k === 'arreglo' && on(k)) abrirArreglo('chat');
      if (k === 'arreglo' && !on(k)) cerrarArreglo();
    };
    ['pointerdown', 'touchstart'].forEach(function (ev) { b.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    pinta(); row.append(lab, b); cont.appendChild(row);
    return b;
  }
  function pintarPanel() {
    ['trio', 'pres', 'muse', 'camp', 'aps', 'tele', 'plato', 'tf', 'dc', 'arreglo'].forEach(function (k) {
      var b = D.getElementById('trioTg_' + k);
      if (b) { var v = on(k); b.textContent = v ? 'Encendido' : 'Apagado'; b.style.background = v ? 'linear-gradient(#28b463,#0e6b34)' : '#334'; }
    });
  }
  function ponerPanel() {
    var menu = D.getElementById('menu');
    if (!menu || menu.classList.contains('hidden') || menu.style.visibility === 'hidden') return;
    var esOpciones = [].some.call(menu.querySelectorAll('h2'), function (h) { return /Opciones/i.test(h.textContent || ''); });
    if (!esOpciones || D.getElementById('trioPanel')) return;
    var col = menu.querySelector('.col') || menu;
    var p = D.createElement('div'); p.id = 'trioPanel';
    p.style.cssText = 'margin:6px 0;padding:6px 8px;border:3px solid #ff5a8a;border-radius:14px;background:linear-gradient(160deg,rgba(84,24,150,.75),rgba(6,20,90,.78))';
    p.innerHTML = '<b style="color:#ffd23a;font-size:16px">⭐ El trío en el plató + AntenaPlayStation TV</b> ' +
      '<span style="background:#ffd23a;color:#3a2600;border-radius:6px;padding:0 6px;font-size:11px;font-weight:900">🆕 INVENTADO</span>' +
      '<div style="font-size:12px;opacity:.92">Todo apagado por defecto: el clásico intacto. LO SOSO SE ACABA YA 🔥</div>';
    fila(p, 'trio', '⭐ ikeriano, Muse y Grok Bot en el plató');
    fila(p, 'pres', '🎤 LOS PERSONAJES 3D PRESENTAN AL TRÍO (hablando)');
    fila(p, 'muse', '🎤 MUSE PRESENTADOR');
    fila(p, 'aps', '📺 AntenaPlayStation TV de verdad (mosca + a continuación)');
    fila(p, 'camp', '🍇 Campanadas Fin de Año (ikeriano y Muse)');
    fila(p, 'tele', '📰 AHORA CAIGO NOTICIAS (ikeriano y Muse)');
    fila(p, 'plato', '🏟️ PLATÓS 3D SEPARADOS (pirámide · minijuego · anillo · Campeón)');
    fila(p, 'tf', '🎬 TOMAS FALSAS + CROSSOVER (de los vídeos)');
    fila(p, 'dc', '🎥 DETRÁS DE CÁMARAS (cabecera en vida real)');
    fila(p, 'arreglo', '🔧 ARREGLO: chat del plató + Sala de Vídeos + comentarios');
    var filaBtns = D.createElement('div');
    filaBtns.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:5px';
    var b1 = boton('▶ Ver al trío en el plató', function () { setOn('trio', true); aplicar(); pintarPanel(); verTrio(); }, 'background:linear-gradient(#ffd84a,#f0a000);color:#3a2600');
    b1.id = 'trioVer';
    var bPres = boton('🎤 Presentación del trío (hablando)', function () { verPresentacion(); }, 'background:linear-gradient(#ff5a8a,#c2185b)');
    bPres.id = 'presBtn';
    var b2 = boton('📺 Continuidad / parrilla APS', function () { setOn('aps', true); aplicar(); pintarPanel(); cont.classList.add('on'); });
    b2.id = 'apsContinuidadBtn';
    var b3 = boton('🍇 Dar las campanadas', function () { abrirCampanadas(); }, 'background:linear-gradient(#ff5a8a,#c2185b)');
    b3.id = 'campBtn';
    var b4 = boton('📰 Ver el Ahora Caigo Noticias', function () { abrirTelediario(); }, 'background:linear-gradient(#e02020,#8a0b0b)');
    b4.id = 'teleBtn';
    var b5 = boton('🏟️ Ver los platós 3D', function () { abrirPlato(); }, 'background:linear-gradient(#ff2fb3,#7a2fd0)');
    b5.id = 'platoBtn';
    var b6 = boton('🎬 Tomas falsas + crossover', function () { abrirTomas(); }, 'background:linear-gradient(#111,#444)');
    b6.id = 'tfBtn';
    var b7 = boton('🎥 Detrás de cámaras', function () { abrirDetras(); }, 'background:linear-gradient(#e02020,#7a0b3a)');
    b7.id = 'dcBtn';
    var b8 = boton('🔧 Chat · Sala · Comentarios', function () { abrirArreglo('chat'); }, 'background:linear-gradient(#28b463,#0e6b34)');
    b8.id = 'arregloBtn';
    filaBtns.append(b1, bPres, b2, b3, b4, b5, b6, b7, b8);
    p.appendChild(filaBtns);
    var v193 = D.getElementById('v193panel');
    if (v193 && v193.parentElement) v193.after(p); else col.appendChild(p);
    aplicar();
  }

  /* Logo Antena 3 recuperado: la mosca usa assets/mosca/antena3_blanco.png como
     máscara CSS; en file:// esa máscara se bloquea (CORS) y se ve un cuadrado
     blanco abajo a la derecha. Se sustituye la máscara por el mismo logo
     incrustado (window.__logoA3, salido de ese asset de la cabecera). */
  function arreglarMoscaA3() {
    if (!W.__logoA3) return;
    var moscaEl = D.getElementById('mosca162'); if (!moscaEl) return;
    moscaEl.querySelectorAll('g[style]').forEach(function (g) {
      if (g.dataset.a3ok) return;
      if (/mask-image/.test(g.getAttribute('style') || '')) {
        g.style.maskImage = 'url("' + W.__logoA3 + '")';
        g.style.webkitMaskImage = 'url("' + W.__logoA3 + '")';
        g.style.maskSize = '100% 100%'; g.style.webkitMaskSize = '100% 100%';
        g.style.maskRepeat = 'no-repeat'; g.style.webkitMaskRepeat = 'no-repeat';
        g.dataset.a3ok = '1';
      }
    });
    moscaEl.querySelectorAll('mask image').forEach(function (im) {
      if (!im.dataset.a3ok) { im.setAttribute('href', W.__logoA3); im.dataset.a3ok = '1'; }
    });
  }

  setInterval(function () {
    try {
      ponerPanel(); aplicar(); arreglarMoscaA3(); posicionarTrio();
      var mm=D.getElementById('menu'); D.body.classList.toggle('menuAbierto', !!(mm && !mm.classList.contains('hidden') && mm.style.visibility!=='hidden' && mm.childElementCount));
    } catch (e) {}
  }, 160);

  /* ---------- Vida del trío: las tres imágenes cobran vida ----------
     ikeriano: «Nuestras imágenes cobran vida. La tuya y la mía. Bueno, y
     Grok Bot también». Los tres por igual, ninguno quieto ni de adorno:
     respiración, balanceo, saltito, saludo, giro leve, entrada con
     movimiento al ser presentado, pulso/escala al hablar y sombra viva.
     Ligero: solo transformaciones, sin assets nuevos. */
  function easeOutBack(x) { var c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }
  function animarVida() {
    requestAnimationFrame(animarVida);
    try {
      if (!trio) return;
      var ahora = performance.now(), t = ahora / 1000;
      var enPres = D.body.classList.contains('presOn');
      Object.keys(trio).forEach(function (k, ix) {
        var p = trio[k]; if (!p.root.visible) return;
        var foco = enPres && presFoco === k;
        var habla = enPres && presHablando === k;
        var fiesta = enPres && presCierre;
        var fase = ix * 1.4;
        /* entrada con movimiento (1,7 s): cada uno a su manera */
        var despl = 0, giroEntrada = 0, popEntrada = 1, saltoEntrada = 0;
        var desde = presEntrada[k];
        if (enPres && desde) {
          var pr = Math.min(1, (ahora - desde) / 1700);
          var e = easeOutBack(pr);
          if (k === 'ikeriano') { despl = -2.4 * (1 - e); saltoEntrada = Math.sin(pr * Math.PI) * 0.35; }
          else if (k === 'grok') { despl = 2.4 * (1 - e); giroEntrada = (1 - e) * -2.4; saltoEntrada = Math.abs(Math.sin(pr * Math.PI * 2)) * 0.22 * (1 - pr); }
          else { popEntrada = 0.55 + 0.45 * e; saltoEntrada = Math.sin(pr * Math.PI) * 0.5; }
          if (pr >= 1) delete presEntrada[k];
        }
        p.desplX = despl;
        if (p.baseX != null) p.root.position.x = p.baseX + despl;
        /* escala/enfoque interpolada: foco y quien habla, más grandes */
        var escObj = (!enPres ? 1.3 : (foco || habla || fiesta ? 1.52 : 1.18)) * popEntrada;
        if (habla) escObj += Math.sin(t * 10) * 0.035; /* pulso al hablar */
        var escAct = p.root.scale.x || 1.3;
        p.root.scale.setScalar(escAct + (escObj - escAct) * 0.08);
        /* respiración + balanceo + saltito continuo (los tres) */
        var ritmo = fiesta ? 5.2 : (habla ? 4.6 : (foco ? 3.4 : 2.2));
        var alto = fiesta ? 0.2 : (habla ? 0.15 : (foco ? 0.12 : 0.07));
        var salto = Math.abs(Math.sin(t * ritmo + fase)) * alto + saltoEntrada;
        p.body.position.y = salto;
        p.body.rotation.z = Math.sin(t * (ritmo * 0.9) + fase) * (habla || fiesta ? 0.085 : 0.045) + giroEntrada * 0.35;
        p.body.rotation.y = Math.sin(t * 1.25 + fase) * (foco || habla ? 0.3 : 0.16);
        var resp = 1 + Math.sin(t * 2.6 + fase) * 0.022;
        p.body.scale.set(2 - resp > 0 ? 1 / resp : 1, resp, 1);
        /* saludo: sprite se balancea; Grok Bot agita el brazo; ikeriano celebra */
        if (p.sprite) {
          p.sprite.material.rotation = Math.sin(t * (habla || fiesta ? 6.5 : 2.6) + fase) * (habla || fiesta ? 0.09 : 0.04);
          if (p.spAncho) p.sprite.scale.set(p.spAncho * (2 - resp), p.spAlto * resp, 1);
        }
        if (p.armR) p.armR.rotation.z = 0.95 + Math.sin(t * (habla || fiesta ? 9 : 5) + ix) * (habla || fiesta ? 0.6 : 0.35);
        if (p.armL) p.armL.rotation.z = -0.55 + Math.sin(t * (habla || fiesta ? 9 : 5) + ix + 1) * (habla || fiesta ? 0.55 : 0.3);
        if (p.head && k === 'ikeriano') p.head.rotation.y = Math.sin(t * 1.3) * 0.22;
        /* sombra viva: se encoge y aclara al saltar */
        if (p.sombra) {
          var sf = Math.max(0.55, 1 - salto * 0.85);
          p.sombra.scale.set(sf, 0.55 * sf, 1);
          p.sombra.material.opacity = 0.35 * sf;
        }
      });
      if (presPersonajes && enPres) {
        presPersonajes.oponentes.forEach(function (op, ix) {
          op.body.position.y = Math.abs(Math.sin(t * (presCierre ? 6 : 4.2) + ix * 1.1)) * (presCierre ? 0.18 : 0.1);
          op.body.rotation.z = Math.sin(t * 4.2 + ix) * 0.05;
          if (op.armR) op.armR.rotation.z = 0.9 + Math.sin(t * 7 + ix) * 0.45;
          if (op.armL) op.armL.rotation.z = -0.9 + Math.sin(t * 7 + ix + 1) * 0.45;
          if (op.head) op.head.rotation.y = Math.sin(t * 2 + ix) * 0.3;
        });
      }
    } catch (e) {}
  }
  requestAnimationFrame(animarVida);

  W.__trio = {
    on: on, setOn: setOn, aplicar: aplicar, verTrio: verTrio, salirVista: salirVista,
    presentacion: verPresentacion, cerrarPresentacion: function () { cerrarPresentacion(true); }, presPaso: function (ix) { if (presTimer) { clearInterval(presTimer); presTimer = null; } if (!D.body.classList.contains('presOn')) { setOn('pres', true); setOn('trio', true); aplicar(); verTrioSinPresentacion(); ponerPresentadores(true); D.body.classList.add('presOn'); } presPaso(ix); },
    campanadas: abrirCampanadas, continuidad: function () { cont.classList.add('on'); },
    telediario: abrirTelediario, cerrarTelediario: cerrarTelediario,
    plato: abrirPlato, cerrarPlato: cerrarPlato, platoColor: platoColor,
    arreglo: abrirArreglo, cerrarArreglo: cerrarArreglo, chatEnviar: chatEnviar, comentarioSiguiente: comentarioSiguiente,
    tomas: abrirTomas, cerrarTomas: cerrarTomas, detras: abrirDetras, tfEscena: function (ix) { if (tfTimer) { clearInterval(tfTimer); tfTimer = null; } return tfEscena(ix, false); },
    teleCabecera: function (si) { if (teleTimer) { clearInterval(teleTimer); teleTimer = null; } if (teleCabTimer) { clearTimeout(teleCabTimer); teleCabTimer = null; } D.getElementById('teleCabecera').classList.toggle('on', !!si); },
    teleTitular: function (ix) { if (teleTimer) { clearInterval(teleTimer); teleTimer = null; } teleIx = ix; return teleTitular(ix, false); },
    estado: function () {
      return {
        trio: on('trio'), musePresentador: on('muse'), apsTv: on('aps'), campanadas: on('camp'), telediario: on('tele'),
        telediarioAbierto: tele.classList.contains('on'), platoRoblox: on('plato'), platoAbierto: plato.classList.contains('on') || !!(W.__platos3d && W.__platos3d.actual().abierto), plato3d: W.__platos3d ? W.__platos3d.actual() : null, platoColor: PLATO_COLORES[platoColorIx] || 'azul', tomasFalsas: on('tf'), tomasAbierto: tf.classList.contains('on'), tfEscenaIx: tfIx, detrasCamaras: on('dc'), arreglo: on('arreglo'), arregloAbierto: arreglo.style.display !== 'none',
        presentacion: on('pres'), presentacionAbierta: D.body.classList.contains('presOn'), presPasoIx: presIx, presFoco: presFoco, presVozLog: presVozLog.slice(),
        presHablando: presHablando, presCierre: presCierre,
        vidaTrio: trio ? Object.keys(trio).map(function (k) { var p = trio[k]; return { k: k, x: +p.root.position.x.toFixed(2), escala: +p.root.scale.x.toFixed(2), salto: +p.body.position.y.toFixed(3), giro: +p.body.rotation.z.toFixed(3) }; }) : [],
        personajesVisibles: trio ? Object.keys(trio).filter(function (k) { return trio[k].root.visible; }) : [],
        vistaPlato: vistaPlato
      };
    },
    version: 'prototipo-trio2-personajes-reales'
  };
})();
