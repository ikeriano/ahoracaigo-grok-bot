/* 1.72: la autopromo queda FIJA durante todo el programa y sólo cambia al empezar un programa nuevo.
¡Ahora Caigo! 1.70 · Emisión de TV real (copiada de Pasapalabra 3D v0.30), ENCENDIDA por defecto.
   Telecinco: hashtag arriba a la izquierda, autopromo rotatoria arriba a la derecha (logo + 3 líneas blancas con sombra, sin caja)
   y mosca del 5 con «MEDIASET infinity» abajo a la derecha.
   Antena 3: «atresplayer» pequeño y semitransparente arriba a la izquierda con el hashtag al lado, autopromo arriba a la derecha
   y la mosca de Antena 3 abajo a la derecha. Las autopromos se filtran por cadena. Los botones no tapan la autopromo. */
(function(){
const LSO='ac170_emision',LSC='ac170_canal',U=n=>'aps/logos/'+n+'.png';
const on0=()=>localStorage.getItem(LSO)!=='0',canal=()=>localStorage.getItem(LSC)||'a3';
const PROMOS=[['ahora_caigo_hd',['Muy pronto estreno','Gran regreso','En Antena 3']],['la_caza',['Esta noche','No te lo pierdas','En Telecinco']],['rueda_la_letra_texto',['Mañana','A las 20:00','En Telecinco']],['reaccion_en_cadena',['Nueva temporada','Muy pronto','En Telecinco']],['la_ruleta_de_la_suerte',['De lunes a viernes','A las 14:00','En Antena 3']],['acierta_o_abismo',['Próximamente','Gran estreno','En Antena 3']],['quien_quiere_ser_millonario',['Vuelve','Muy pronto','En Antena 3']],['alla_tu',['Gran regreso','Esta semana','En Telecinco']],['pasapalabra_texto_blanco_v2',['De lunes a viernes','A las 20:00','En Antena 3']],['the_chase',['Especial','Este domingo','En Cuatro']]];
const css=document.createElement('style');css.textContent=`#emi170{position:fixed;inset:0;pointer-events:none;z-index:31;font-family:Arial,Helvetica,sans-serif;color:#fff;display:none}
#emi170 .hs{position:absolute;left:1.5vw;top:3.2vh;font-weight:bold;font-size:4.2vh;line-height:1;opacity:.9;text-shadow:0 0 3px #000a;white-space:nowrap;animation:e170in .7s ease-out}
#emi170 .te{display:none}
#emi170 .pr{position:absolute;right:1.6vw;top:2.3vh;width:15vw;text-align:center;transition:opacity .6s,transform .6s;text-shadow:0 0 3px #000c,0 1px 2px #000a}
#emi170 .pr img{display:block;margin:0 auto;width:15vw;height:15vh;object-fit:contain;filter:drop-shadow(0 0 3px #0008)}
#emi170 .pr div{white-space:nowrap;font-size:3.1vh;line-height:3.75vh;font-weight:500;letter-spacing:.01em;margin-top:.4vh}
#emi170 .pr.out{opacity:0;transform:translateX(6vw)}
#emi170 .mo{position:absolute;inset:0;opacity:.75}
#emi170 .mo .m1{position:absolute;right:2.6vw;bottom:7.6vh;width:4.4vw;height:7.4vh;object-fit:contain;filter:grayscale(1) brightness(1.5)}
#emi170 .mo .m2{position:absolute;right:1.9vw;bottom:2.4vh;width:6.2vw;height:auto;filter:brightness(0) invert(1)}
#emi170 .ap{position:absolute;left:1.2vw;top:2.4vh;width:5.6vw;height:auto;opacity:.55;filter:brightness(0) invert(1);display:none}
#emi170.a3 .ap{display:block}
#emi170.a3 .mo .m1{right:2.4vw;bottom:3vh;width:5.4vw;height:9vh;filter:none}
#emi170.a3 .mo .m2{display:none}
#emi170.a3 .hs{left:7.6vw;top:2.9vh;font-size:3vh;opacity:.8}
#emi170.a3 .te{left:9.2vw;top:6.6vh}
body.e170 #acTV157,body.e170 #hashtag{display:none!important}
body.e170 #topbar{top:auto!important;bottom:15vh!important;right:auto!important;left:1.2vw!important}
@keyframes e170in{from{opacity:0;transform:translateY(-1vh)}}`;document.head.appendChild(css);
const E=document.createElement('div');E.id='emi170';E.innerHTML='<img class="ap" alt="" src="'+U('atresplayer')+'"><div class="hs"></div><div class="te"></div><div class="pr out"><img alt=""><div></div></div><div class="mo"><img class="m1" alt=""><img class="m2" alt=""></div>';
let pk=-1,ep=+(localStorage.getItem('ac170_ep')||120),was=false,prog=+(localStorage.getItem('ac172_prog')||0);
function nuevoPrograma(){ep++;prog++;try{localStorage.setItem('ac170_ep',ep);localStorage.setItem('ac172_prog',prog);}catch(e){}pk=-1;}
addEventListener('ac172:programa',nuevoPrograma);
/* v1.89: «¡Acierta o Abismo!» (autopromo de arriba a la derecha) solo en la era 2025 (Adrián Vega / Showtime TV España), nunca con Arturo Valls / Antena 3. */
function eraAbismo(){try{const etapa=localStorage.getItem('ac_etapa')||'2021';if(etapa!=='2021')return false;const v=localStorage.getItem('ac_host162');if(!(v==='adrian'||v==='adrianvega'))return false;const t=tema();if(t)return false;return true;}catch(e){return false;}}
function lista(){const a3=canal()==='a3',T5=/Telecinco|Cuatro/,A3=/Antena 3|La 1/,ab=eraAbismo();return PROMOS.filter(p=>{if(p[0]==='acierta_o_abismo'&&!ab)return false;const l=p[1].join(' ');return a3?!T5.test(l):!A3.test(l);});}
function tema(){try{const t=window.__ac159().Oe.studio.theme;return t&&t.id!=='normal'?t:null;}catch(e){return null;}}
function enJuego(){const D=document,m=D.getElementById('menu'),l=D.getElementById('loading');if(!m||(l&&!l.classList.contains('hidden')))return false;if(!(m.classList.contains('hidden')||m.style.display==='none'))return false;
 if(D.getElementById('dfMosca157')||D.getElementById('t10')||D.getElementById('verde144')||D.querySelector('.cred30'))return false;const v=D.querySelector('video');if(v&&v.offsetWidth>innerWidth*.6&&!v.paused)return false;return true;}
let fromMenu=true;
function tick(){try{if(!E.parentNode&&document.body)document.body.appendChild(E);
 {const m=document.getElementById('menu');if(m&&!m.classList.contains('hidden')&&m.style.display!=='none'&&m.offsetParent!==null)fromMenu=true;}
 const on=on0()&&enJuego();if(on&&!was&&fromMenu){fromMenu=false;nuevoPrograma();}was=on;E.style.display=on?'block':'none';document.body.classList.toggle('e170',on);
 if(on){const a3=canal()==='a3',ti=tema();E.classList.toggle('a3',a3);
  E.querySelector('.hs').textContent=ti?(ti.hashtag||'#AhoraCaigo'+String(ti.name).replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ0-9]/g,'')):'#AhoraCaigo'+ep;E.querySelector('.te').textContent=ti?(ti.emoji||''):'';
  const m1=E.querySelector('.m1'),u1=U(a3?'antena3_blanco':'telecinco_circulo_azul');if(m1.getAttribute('src')!==u1)m1.src=u1;const m2=E.querySelector('.m2');if(!a3&&m2.getAttribute('src')!==U('mediaset_infinity_blanco'))m2.src=U('mediaset_infinity_blanco');
  const L=lista(),pr=E.querySelector('.pr'),rep=document.getElementById('reportaje'),repOn=rep&&rep.classList.contains('v');
  if(!L.length||repOn)pr.classList.add('out');else{const k=prog%L.length;const imgP=pr.querySelector('img');if(k!==pk||(!eraAbismo()&&/acierta_o_abismo/.test(imgP.getAttribute('src')||''))){pk=k;const p=L[k];pr.querySelector('img').src=U(p[0]);pr.querySelector('div').innerHTML=p[1].join('<br>');}pr.classList.remove('out');}}
}catch(e){}setTimeout(tick,250);}
tick();
/* Opciones: fila «📡 Emisión de TV» y «Cadena» */
function fila(){const ref=document.getElementById('o_ac_promo157')||document.getElementById('o_ac_logo157');if(!ref||document.getElementById('o_ac170'))return;
 const mk=(id,txt,ops,get,set)=>{const c=document.createElement('div');c.className='orow';c.id=id;const l=document.createElement('label');l.textContent=txt;c.appendChild(l);ops.forEach(x=>{const b=document.createElement('button');b.className='tbtn'+(get()===x[0]?' sel':'');b.textContent=x[1];b.onclick=e=>{e.stopPropagation();set(x[0]);c.querySelectorAll('button').forEach(m=>m.classList.toggle('sel',m===b));};c.appendChild(b);});return c;};
 const a=mk('o_ac170','📡 Emisión de TV real (hashtag, autopromo y mosca)',[['1','Sí'],['0','No']],()=>on0()?'1':'0',v=>localStorage.setItem(LSO,v));
 const b=mk('o_ac170c','📺 Cadena de la emisión',[['a3','Antena 3'],['t5','Telecinco']],canal,v=>localStorage.setItem(LSC,v));ref.parentNode.insertBefore(b,ref);ref.parentNode.insertBefore(a,b);}
setInterval(fila,600);
window.EMI170={PROMOS,lista,canal,eraAbismo,nuevoPrograma,get prog(){return prog;}};
})();
