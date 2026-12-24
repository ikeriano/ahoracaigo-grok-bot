/* ¡Ahora Caigo! 1.74 (basado en 1.73)
   - 1.74: el vídeo NUNCA se pausa con los comentarios: presentación sobre un AVANCE (vídeo en marcha y en silencio), comentarios durante el clip
     con el audio del vídeo bajado, y comentarios finales sobre la REPETICIÓN. Vigilante anti-parones que reanuda solo.
   - 1.74: comentarios 🆕 INVENTADOS también en La historia y en Promos y regreso, con CAMEOS: los personajes se teletransportan DENTRO del vídeo.
   - 1.74: nuevo momento: «La cocina nueva» de Karlos Arguiñano.
   - 1.72: en «Los mejores momentos», Adrián, el público y los concursantes REACCIONAN y COMENTAN cada clip (antes, durante y después), con voces Piper es_ES distintas. Todo marcado 🆕 INVENTADO.
   - 1.72: nuevo momento: el fragmento de Karlos Arguiñano del vídeo de la historia de Iker.
   - 1.72: al reproducir en la pantalla LED se ocultan también los haces de luz y las tiras de luz que la tapaban.
   - 1.72: el modo con humor tiene su propio rótulo (sin «MEJORES MOMENTOS · RECREACIÓN» ni la ventanita de reportaje).
   - Arreglo: al tocar «Toca para empezar» el mismo toque abría AntenaPlayStation (clic fantasma). Ahora se ignora ese clic.
   - 📜 La historia de ¡Ahora Caigo! con 2 modos: 1) vídeo original de Iker con su audio, en GRANDE en la pantalla LED del plató 3D;
     2) 🆕 INVENTADO: Adrián la cuenta con humor (voz Piper es_ES), risas del público y cambios de cámara.
   - 📣 Promos y regreso: los vídeos de Iker en la pantalla del plató.
   - 🎬 Los mejores momentos: clips reales del programa en la pantalla del plató. */
(function(){
'use strict';
if(typeof window.__ac159!=='function'||!window.H171)return;
const I=()=>window.__ac159(),D=window.H171;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ---------- 1. clic fantasma de la portada ---------- */
let ghostUntil=0;
addEventListener('pointerup',e=>{if(document.querySelector('.ttap'))ghostUntil=performance.now()+650;},true);
addEventListener('click',e=>{if(performance.now()<ghostUntil){const b=e.target&&e.target.closest&&e.target.closest('#apsMenuBtn,.mbtn,button');if(b){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();}ghostUntil=0;}},true);
/* ---------- 2. pantalla LED grande ---------- */
const LED={g:null,scr:null,side:[],vid:null,tex:null,img:{},timer:0,cams:true,shot:0};
function ledOn(){const X=I(),T=X.T,O=X.Oe;if(LED.g)return;const g=new T.Group();g.name='led171';
 const mk=(w,h,c)=>new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:c,toneMapped:false}));
 const bez=mk(8.6,4.9,0x040814);bez.position.set(0,3.78,-11.36);
 const glow=mk(8.9,5.2,0x2a5cff);glow.material.transparent=true;glow.material.opacity=.55;glow.position.set(0,3.78,-11.37);
 const scr=mk(8.24,4.635,0xffffff);scr.position.set(0,3.78,-11.33);g.add(glow,bez,scr);
 const side=[];O.scene.traverse(m=>{if(m.isMesh&&m.geometry&&m.geometry.type==='PlaneGeometry'&&m.geometry.parameters.width>3.3&&m.geometry.parameters.width<3.5&&Math.abs(m.geometry.parameters.height-3)<.1){const p=new T.Vector3(),q=new T.Quaternion();m.getWorldPosition(p);m.getWorldQuaternion(q);const s=mk(3.3,1.86,0xffffff);s.quaternion.copy(q);const n=new T.Vector3(0,0,1).applyQuaternion(q);s.position.copy(p).addScaledVector(n,.04);side.push(s);}});
 side.forEach(s=>g.add(s));O.scene.add(g);LED.g=g;LED.scr=scr;LED.side=side;
 LED.hid=[];try{const rc=new T.Raycaster(),own=new Set();rc.camera=O.camera;g.traverse(m=>own.add(m));const cams=[[0,3.78,-5.4],[0,3.78,-5.0],[3.6,3.2,-2.6]];for(const cp of cams){const o=new T.Vector3(...cp);for(let ix=-8;ix<=8;ix++)for(let iy=-4;iy<=4;iy++){const t=new T.Vector3(ix*.5,3.78+iy*.55,-11.33),d=t.clone().sub(o),L=d.length();rc.set(o,d.normalize());rc.far=L-.05;for(const h of rc.intersectObjects(O.scene.children,true)){let m=h.object;if(own.has(m)||!m.visible||m.isSprite||m.isPoints)continue;if(m.isSkinnedMesh||!m.material||h.distance<.6)continue;let par=m;let isPerson=false;while(par){if(par.isSkinnedMesh||/person|opp|host|pub/i.test(par.name||''))isPerson=true;par=par.parent;}if(isPerson)continue;if(!LED.hid.includes(m)){LED.hid.push(m);m.visible=false;}}}}}catch(e){console.warn('h171 occl',e);}
}
function ledTex(t){const m=[LED.scr,...LED.side];m.forEach(x=>{x.material.map=t;x.material.needsUpdate=true;});}
function ledImg(url){if(!LED.g)return;const T=I().T;if(!LED.img[url]){const t=new T.TextureLoader().load(url);t.colorSpace=T.SRGBColorSpace;LED.img[url]=t;}ledTex(LED.img[url]);}
function ledOff(){const O=I().Oe;if(LED.comp){LED.comp.dispose();LED.comp=null;}if(LED.stage){LED.stage.clear();}if(LED.vid){try{LED.vid.pause();LED.vid.removeAttribute('src');LED.vid.load();}catch(e){}LED.vid.remove();LED.vid=null;}
 if(LED.tex){LED.tex.dispose();LED.tex=null;}clearInterval(LED.timer);
 (LED.hid||[]).forEach(m=>m.visible=true);LED.hid=[];if(LED.g){O.scene.remove(LED.g);LED.g.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose();}});LED.g=null;}
 for(const k in LED.img)LED.img[k].dispose();LED.img={};}
/* cámaras: casi siempre de frente a la pantalla para que el vídeo se vea grande */
const SHOTS=[{p:[0,3.78,-5.6],l:[0,3.78,-11.33],d:22},{p:[3.6,3.2,-2.6],l:[0,3.7,-11.3],d:7},{p:[0,3.78,-5.2],l:[0,3.78,-11.33],d:18},{p:[-7.5,4.6,3.5],l:[0,3.6,-11.3],d:7},{p:[0,6.4,9.5],l:[0,3.2,-9],d:6}];
function cam(i,dur){const X=I(),V=X.V;const s=SHOTS[i%SHOTS.length];try{X.Oe.glide(new V(...s.p),new V(...s.l),dur==null?1.6:dur);}catch(e){}}
function camLoop(){clearInterval(LED.timer);let t=0;LED.shot=0;cam(0,1.2);LED.timer=setInterval(()=>{if(!LED.cams||LED.react)return;t++;const s=SHOTS[LED.shot%SHOTS.length];if(t>=s.d){t=0;LED.shot++;cam(LED.shot);if(LED.shot%SHOTS.length===3)try{I().ze.aplauso(2,.35);}catch(e){}}},1000);}
/* ---------- 3. reproductor en el plató ---------- */
let P=null;
function hideMenu(h){['menu','topbar'].forEach(id=>{const e=document.getElementById(id);if(e)e.classList.toggle('hidden',h);});}
function fmt(s){s=Math.max(0,s|0);return (s/60|0)+':'+String(s%60).padStart(2,'0');}
function player(title,list,idx,opts){opts=opts||{};salir(true);const X=I();try{X.K.stopAll&&X.K.stopAll();X.K.stopMusic&&X.K.stopMusic(.5);}catch(e){}
 document.getElementById('m144')?.remove();hideMenu(true);ledOn();LED.cams=true;
 const v=document.createElement('video');v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.preload='auto';v.crossOrigin='anonymous';v.style.cssText='position:fixed;width:2px;height:2px;opacity:0;pointer-events:none;left:0;top:0';v.__cm174own=true;document.body.appendChild(v);LED.vid=v;
 const T=X.T;const tex=new T.VideoTexture(v);tex.colorSpace=T.SRGBColorSpace;tex.minFilter=T.LinearFilter;tex.magFilter=T.LinearFilter;tex.generateMipmaps=false;LED.tex=tex;ledTex(tex);const CM=window.CM174;LED.stage=CM?new CM.Stage():null;LED.comp=CM?CM.Comp(v,T,LED.stage):null;if(LED.comp)LED.comp.start();const useTex=()=>{const on=!!(LED.comp&&RX.on&&P&&P.cur&&P.cur.rx);ledTex(on?LED.comp.tex:tex);};
 const hud=document.createElement('div');hud.id='p171';hud.innerHTML=`<div class="p171t"><b class="tt"></b><span class="nf"></span></div><div class="p171b"><button data-a="prev">⏮</button><button data-a="rw">⏪ 15</button><button data-a="pp">⏸</button><button data-a="ff">15 ⏩</button><button data-a="next">⏭</button><button data-a="cam">🎥 Cámaras: auto</button>${opts.react?'<button data-a="rx">💬 Comentarios: '+(RX.on?'sí':'no')+'</button>':''}<button data-a="list">📋 Lista</button><button data-a="out" class="out">✖ Salir</button></div><div class="p171bar"><i></i></div>`;
 document.body.appendChild(hud);hud.addEventListener('pointerdown',e=>e.stopPropagation());
 P={title,list,i:idx,v,hud,opts,tm:0,tok:0,cur:null,userPaused:false,useTex};
 const load=i=>{P.i=(i+list.length)%list.length;const it=list[P.i];if(LED.stage)LED.stage.leaveAll();v.src=opts.fileUrl||it[0]+'.mp4';v.poster=opts.fileUrl?'':it[0]+'.jpg';if(!opts.fileUrl)ledImg(it[0]+'.jpg');
  hud.querySelector('.tt').textContent=title+' · '+it[1];const t0=(typeof it[2]==='number'&&isFinite(it[2]))?it[2]:0;const t1=(typeof it[3]==='number'&&isFinite(it[3]))?it[3]:0;v.onloadedmetadata=()=>{if(t0)v.currentTime=t0;};
  const tok=++P.tok;rxStop();const rx=opts.react&&RX.on?rxData(it):null;P.cur={rx,fired:0,phase:rx&&rx.i.length?'intro':'clip',t0,t1,tok,maxT:0,stalls:0};P.userPaused=false;
  v.oncanplay=()=>{P&&P.useTex();};v.volume=1;v.muted=P.cur.phase==='intro';rotulo(it[1]);hud.querySelector('[data-a=pp]').textContent='⏸';
  const go=()=>v.play().catch(()=>{v.muted=true;v.play().catch(()=>{});});go();useTex();
  const lg=(window.__cm174log=window.__cm174log||{clips:{}}).clips=(window.__cm174log.clips||{});lg[rkey(it)]={start:Date.now(),maxT:0,end:false,stalls:0,lines:0};
  if(P.cur.phase==='intro'){rxIntro(rx,tok).then(()=>{if(P&&P.tok===tok&&P.cur.phase==='intro'){P.cur.phase='clip';LED.react=false;cam(0,.8);try{v.currentTime=t0;}catch(e){}v.muted=false;go();}});}};
 P.load=load;
 const finClip=()=>{const c=P.cur;const it=list[P.i];const lg=window.__cm174log&&window.__cm174log.clips[rkey(it)];if(lg&&c&&c.phase==='clip')lg.end=true;
  if(c&&c.rx&&c.phase==='clip'&&c.rx.a.length){c.phase='after';const tok=c.tok;v.muted=true;try{v.currentTime=c.t0;}catch(e){}v.play().catch(()=>{});rotulo('🔁 REPETICIÓN · '+it[1]);
   rxAfter(c.rx,tok).then(()=>{if(P&&P.tok===tok){if(LED.stage)LED.stage.leaveAll();v.muted=false;if(opts.seguido||list.length>1&&opts.auto)setTimeout(()=>{if(P&&P.tok===tok)siguiente();},700);else{v.pause();fin();}}});return;}
  if(c&&c.phase==='after'){try{v.currentTime=c.t0;}catch(e){}v.play().catch(()=>{});return;}
  if(LED.stage)LED.stage.leaveAll();if(opts.seguido||list.length>1&&opts.auto)siguiente();else{v.pause();fin();}};
 v.onended=finClip;
 const siguiente=()=>{try{X.ze.aplauso(2.2,.6);}catch(e){}load(P.i+1);};
 const wst={same:0,lt:-1};
 P.tm=setInterval(()=>{if(!P)return;const it=list[P.i];const c=P.cur;if(c&&c.phase==='fin')return;const t0=c?c.t0:0,t1=c&&c.t1?c.t1:(v.duration||0);const cur=v.currentTime-t0,tot=t1-t0;
  hud.querySelector('.nf').textContent=`${P.i+1}/${list.length} · ${fmt(cur)} / ${fmt(tot)}`;hud.querySelector('.p171bar i').style.width=(tot>0?Math.min(100,cur/tot*100):0)+'%';
  /* vigilante: el vídeo debe estar siempre en marcha salvo que lo pares tú */
  if(!P.userPaused&&c&&!(c.phase==='fin')){if(v.paused&&!v.ended&&v.readyState>=1){v.play().catch(()=>{v.muted=true;v.play().catch(()=>{});});}if(window.CM174){const s0=(window.__cm174log||{}).stalls||0;CM174.watch(v,wst);const s1=(window.__cm174log||{}).stalls||0;if(s1>s0){const lg=window.__cm174log.clips[rkey(it)];if(lg)lg.stalls++;}}}
  if(c&&c.phase==='clip'){const lg=window.__cm174log&&window.__cm174log.clips[rkey(it)];if(lg)lg.maxT=Math.max(lg.maxT,cur);}
  if(c&&c.rx){if(c.phase==='intro')hud.querySelector('.nf').textContent=`${P.i+1}/${list.length} · 🎤 presentación (avance)`;else if(c.phase==='after')hud.querySelector('.nf').textContent=`${P.i+1}/${list.length} · 💬 comentarios (repetición)`;
   else{if(c.prev!=null&&cur<c.prev-1.5){c.fired=c.rx.d.findIndex(e=>e[0]>=cur);if(c.fired<0)c.fired=c.rx.d.length;}c.prev=cur;while(c.fired<c.rx.d.length&&c.rx.d[c.fired][0]<=cur){const ev=c.rx.d[c.fired++];if(ev[0]>=cur-2.5)rxQueue(ev,c.tok);}}}
  if(c&&c.t1&&v.currentTime>=c.t1&&!v.paused){if(c.phase==='after'){try{v.currentTime=c.t0;}catch(e){}}else if(c.phase==='clip')finClip();}},250);
 hud.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();try{X.K.play('Tecla');}catch(_){}const a=b.dataset.a;
  if(a==='pp'){if(P.cur&&P.cur.phase==='fin'){load(P.i);return;}if(v.paused){P.userPaused=false;v.play().catch(()=>{});b.textContent='⏸';}else{P.userPaused=true;v.pause();b.textContent='▶';}}
  else if(a==='rw')v.currentTime=Math.max(list[P.i][2]||0,v.currentTime-15);else if(a==='ff')v.currentTime=Math.min((v.duration||1e9)-1,v.currentTime+15);
  else if(a==='prev')load(P.i-1);else if(a==='next')load(P.i+1);
  else if(a==='rx'){RX.on=!RX.on;try{localStorage.setItem('ac172_rx',RX.on?'1':'0');}catch(_){}b.textContent='💬 Comentarios: '+(RX.on?'sí':'no');const c=P.cur;
   if(!RX.on){rxStop();P.tok++;if(LED.stage)LED.stage.leaveAll();if(c){c.tok=P.tok;if(c.phase==='intro'){c.phase='clip';try{v.currentTime=c.t0;}catch(_){}v.muted=false;v.play().catch(()=>{});}else if(c.phase==='after'){c.rx=null;v.muted=false;if(opts.auto&&list.length>1)siguiente();else{c.phase='clip';v.pause();fin();}return;}c.rx=null;}}
   else if(c&&c.phase==='clip'){c.rx=rxData(list[P.i]);c.tok=P.tok;const cur=v.currentTime-c.t0;c.fired=c.rx?Math.max(0,c.rx.d.findIndex(e=>e[0]>=cur)):0;if(c.rx&&c.fired<0)c.fired=c.rx.d.length;}
   P.useTex();}
  else if(a==='cam'){LED.cams=!LED.cams;b.textContent=LED.cams?'🎥 Cámaras: auto':'🎥 Cámara fija';if(!LED.cams)cam(2,1);}
  else if(a==='list'){const back=opts.lista;salir();back&&back();}
  else if(a==='out')salir();});
 load(idx);camLoop();try{X.ze.aplauso(2.5,.6);}catch(e){}}
function fin(){if(!P)return;const X=I();if(P.cur)P.cur.phase='fin';try{P.v.pause();}catch(e){}try{X.ze.aplauso(3,.7);}catch(e){}const nf=P.hud.querySelector('.nf');nf.textContent='Fin · toca ⏭ para el siguiente o ✖ para salir';}
function rotulo(t){const o=document.getElementById('r171')||Object.assign(document.createElement('div'),{id:'r171'});o.textContent=t;document.body.appendChild(o);o.classList.remove('on');void o.offsetWidth;o.classList.add('on');}
function salir(silencioso){rxStop();if(P){P.tok++;clearInterval(P.tm);P.hud.remove();P=null;}document.getElementById('r171')?.remove();const had=!!LED.g;ledOff();if(had&&!silencioso){hideMenu(false);try{I().Je('main');}catch(e){}}}

/* ---------- 3b. 1.72 · reacciones y comentarios 🆕 INVENTADOS en los mejores momentos ---------- */
const RX={on:(localStorage.getItem('ac172_rx')||'1')==='1',q:[],busy:false};
const WHO=(window.CM174&&window.CM174.WHO)||{A:['Adrián · presentador','#ffd23a'],L:['Lola · concursante 2','#ff8ad8'],R:['Ramón · concursante 3','#7fd3ff'],C:['Conchi · concursante 4','#9dff8a'],P:['Público','#ffb070']};
const OPP={L:1,R:2,C:3};
const rkey=it=>/mejores_arturo$/.test(it[0])&&typeof it[2]==='number'?it[0]+'#'+it[2]:it[0];
function rxData(it){const k=rkey(it);const R=window.R172||{},C=window.C174||{};const d=R[k]||C[k];if(!d)return null;return {i:d.i||[],d:d.d||[],a:d.a||[]};}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function bubble(who,text){let b=document.getElementById('rb172');if(!b){b=document.createElement('div');b.id='rb172';document.body.appendChild(b);}
 if(!who){b.classList.remove('on');return;}const w=WHO[who]||[who,'#fff'];b.innerHTML=`<div class="n" style="color:${w[1]}">${esc(w[0])} <span class="inv171">🆕 INVENTADO</span></div><div class="t">${esc(text)}</div>`;b.classList.add('on');document.getElementById('r171')?.classList.remove('on');}
function camWho(who,dur){const X=I(),O=X.Oe,V=X.V;try{
 if(who==='A'){const h=O.host.root.position;O.glide(new V(h.x-.5,h.y+1.6,h.z+2.7),new V(h.x,h.y+1.45,h.z),dur);}
 else if(who==='P'){const s=Math.random()<.5?-1:1;O.glide(new V(s*1.5,2.4,2.2),new V(s*9,3.2,-2.5),dur);}
 else{const o=O.opps[OPP[who]];if(!o)return;const r=o.root.position,c=new V(0,r.y,-.8),d=c.clone().sub(r).setY(0).normalize();O.glide(new V(r.x+d.x*2.5,r.y+1.75,r.z+d.z*2.5),new V(r.x,r.y+1.4,r.z),dur);}
}catch(e){}}
function gesto(who,g,dur){const X=I(),O=X.Oe;try{const c=who==='A'?O.host:O.opps[OPP[who]];if(c&&X.ke)X.ke(c,g,dur||2);}catch(e){}}
function reacciona(r,quien){const X=I(),O=X.Oe;try{const z=X.ze;if(r==='risas')z.risas(2.5,.8);else if(r==='ooh')z.ooh(1.6,.8);else if(r==='aplausos')z.aplauso(2.5,.7);else if(r==='vitores')z.vitores(2.5,.7);else if(r==='ovacion')z.ovacion(3,.8);else if(r==='oohSuave')z.ooh(1.4,.45);else if(r==='ritmo')z.aplauso(3,.6);}catch(e){}
 const g=r==='ooh'?'encoge':r==='risas'||r==='aplausos'||r==='vitores'||r==='ovacion'?'aplaude':'habla';
 try{O.opps.forEach((o,i)=>{if(i<1||i>3||i===OPP[quien])return;if(Math.random()<.85)X.ke(o,g,1.8+Math.random());});if(quien!=='A'&&Math.random()<.6)X.ke(O.host,g,1.8);}catch(e){}}
async function linea(who,text,url,dur,tok,opt){if(window.__chat175busy)return;opt=opt||{};if(!P||P.tok!==tok)return;
 const cameo=!!(LED.stage&&LED.comp&&RX.on);if(cameo){LED.stage.speak(who,dur,opt.r);const lg=window.__cm174log&&P.cur&&window.__cm174log.clips[rkey(P.list[P.i])];if(lg)lg.lines++;}
 if(opt.cam!==false&&!cameo){LED.react=true;camWho(who,opt.cut?.35:1);}gesto(who,who==='P'?'aplaude':(opt.g||'habla'),Math.min(4,dur));bubble(who,text);
 const v=P.v;if(v&&!v.muted)v.volume=.22;
 let done=null;try{const r=await I().K.playUrl(url,1);done=r&&r.done;}catch(e){}
 const t0=performance.now();await Promise.race([done||sleep(dur*1000+150),sleep(dur*1000+900)]);const left=dur*1000-(performance.now()-t0);if(left>0)await sleep(left);
 if(P&&P.tok===tok&&v)v.volume=1;bubble(null);await sleep(220);}
async function rxIntro(rx,tok){LED.react=true;try{I().ze.aplauso(1.8,.5);}catch(e){}await sleep(500);
 for(let k=0;k<rx.i.length;k++){if(!P||P.tok!==tok)return;await linea(rx.i[k][0],rx.i[k][1],rx.i[k][2],rx.i[k][3],tok,{g:k?'senala':'habla'});}
 if(P&&P.tok===tok){try{I().ze.aplauso(1.5,.5);}catch(e){}}}
function rxQueue(ev,tok){if(window.__chat175busy)return;if(RX.q.length>2)RX.q.shift();RX.q.push([ev,tok]);if(!RX.busy)rxRun();}
async function rxRun(){RX.busy=true;while(RX.q.length){const [ev,tok]=RX.q.shift();if(!P||P.tok!==tok||!P.cur||P.cur.phase!=='clip')continue;const [,who,text,url,dur,r]=ev;
 reacciona(r,who);await linea(who,text,url,dur,tok,{cut:true,r,g:who==='A'?'senala':'habla'});if(P&&P.tok===tok&&!RX.q.length&&P.cur&&P.cur.phase==='clip'){cam(0,.5);await sleep(450);LED.react=false;}}RX.busy=false;}
async function rxAfter(rx,tok){RX.q.length=0;for(let k=0;k<40&&RX.busy;k++)await sleep(150);LED.react=true;try{I().ze.aplauso(2.2,.7);}catch(e){}await sleep(700);
 for(let k=0;k<rx.a.length;k++){if(!P||P.tok!==tok)return;const w=rx.a[k][0];await linea(w,rx.a[k][1],rx.a[k][2],rx.a[k][3],tok,{g:k?'habla':'senala'});if(P&&P.tok===tok)reacciona(k%2?'risas':'risas',w);await sleep(350);}
 if(P&&P.tok===tok){cam(0,.8);LED.react=false;}}
function rxStop(){RX.q.length=0;LED.react=false;bubble(null);if(P&&P.v)P.v.volume=1;}
/* ---------- 4. modo con humor (escena con voz) ---------- */
const fnv=t=>{t=String(t).normalize('NFC').trim();let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h.toString(16).padStart(8,'0');};
let VIDX={},humorOn=false;fetch('voz/h171/index.json').then(r=>r.json()).then(j=>VIDX=j).catch(()=>{});
const POST={};
function humorScene(){const L=D.humor;const pasos=L.map(x=>['adrian',x[0],x[1],x[2],x[3]]);L.forEach(x=>{const h=fnv(x[0]);POST[h]=x[4];if(window.REG170)REG170.set(h,{urls:['voz/'+h+'.mp3'],dur:VIDX[h]||(1+x[0].split(/\s+/).length*.36)});});
 return {id:'h171_humor',titulo:'🆕 INVENTADO · La historia de ¡Ahora Caigo! contada con humor',inv159:true,pasos};}
function humor(){salir(true);const X=I();document.getElementById('m144')?.remove();const sc=humorScene();const L=X.so.mejor=X.so.mejor||[];const i=L.findIndex(o=>o.id===sc.id);if(i>=0)L[i]=sc;else L.push(sc);
 const K=X.K;if(!K.__p171){K.__p171=1;const p0=K.playUrl.bind(K);K.playUrl=function(a,...r){const m=/([0-9a-f]{8})\.mp3$/.exec(String(a));if(humorOn&&m&&POST[m[1]]&&LED.g)ledImg('videos/'+POST[m[1]]+'.jpg');return p0(a,...r);};}
 const St=X.St;if(!St.__p171){St.__p171=1;const a0=St.actions.bind(St);St.actions=function(list){if(humorOn&&Array.isArray(list)&&list.length&&list.some(b=>/Repetir|Siguiente|Lista/i.test(b&&(b.label||b[0])||''))){humorOn=false;const r=a0([{label:'🔁 Repetir',cls:'gold',fn:()=>{ledOff();humor();}},{label:'📺 Ver el vídeo original',fn:()=>{ledOff();cleanHumor();elegirOriginal();}},{label:'Menú',fn:()=>{ledOff();cleanHumor();try{const X=I();X.Je('main');}catch(e){}}}]);return r;}return a0(list);};}
 humorOn=true;ledOn();ledImg('videos/'+D.humor[0][4]+'.jpg');
 const badge=document.getElementById('b171')||Object.assign(document.createElement('div'),{id:'b171'});badge.innerHTML='😂 LA HISTORIA DE ¡AHORA CAIGO! · CON HUMOR <span class="inv171">🆕 INVENTADO</span>';document.body.appendChild(badge);document.body.classList.add('hum172');ocultaCapas();
 const watch=setInterval(()=>{if(humorOn)ocultaCapas();if(!humorOn||!LED.g){clearInterval(watch);if(!humorOn){badge.remove();muestraCapas();}}},300);
 X.Rt('mejor','h171_humor');}
const CAPAS=new Set();
function ocultaCapas(){try{const rc=I().Oe.renderer.domElement;document.querySelectorAll('canvas').forEach(c=>{if(c!==rc&&!CAPAS.has(c)&&getComputedStyle(c).position==='fixed'){CAPAS.add(c);c.dataset.v172=c.style.visibility;c.style.visibility='hidden';}});}catch(e){}}
function muestraCapas(){CAPAS.forEach(c=>{c.style.visibility=c.dataset.v172||'';});CAPAS.clear();document.body.classList.remove('hum172');}
function cleanHumor(){humorOn=false;muestraCapas();document.getElementById('b171')?.remove();const L=I().so.mejor;if(L){const i=L.findIndex(o=>o.id==='h171_humor');if(i>=0)L.splice(i,1);}}
/* ---------- 5. menús ---------- */
function grid(list,attr){return `<div class="g171">${list.map((e,t)=>`<button class="tbtn" ${attr}="${t}"><img src="${e[0]}.jpg" loading="lazy" onerror="this.style.visibility='hidden'"><div>▶ ${esc(e[1])}<br><small>${e[3]!=null?Math.round(e[3]-e[2])+' s':e[2]} · en la app</small></div></button>`).join('')}</div>`;}
function modal(t,html,cb){const X=I();return X.Od(t,html,o=>{o.classList.add('m171');cb&&cb(o);});}
function elegirOriginal(){modal('📺 La historia · vídeo original de Iker','<p class="p171p">Elige el vídeo. Se verá en grande en la pantalla LED del plató, con su audio original. Adrián, los concursantes, el público, Arguiñano y Arturo se teletransportan dentro del vídeo y lo comentan <span class="inv171">🆕 INVENTADO</span> (puedes quitarlo con «💬 Comentarios»).</p>'+grid(D.hist,'data-h'),o=>o.querySelectorAll('[data-h]').forEach(b=>b.onclick=e=>{e.stopPropagation();o.remove();player('📜 La historia',D.hist,+b.dataset.h,{react:true,lista:elegirOriginal});}));}
function historia(){modal('📜 La historia de ¡Ahora Caigo!',`<p class="p171p">¿Cómo quieres verla?</p><div class="h171m"><button class="mbtn gold" id="h171o"><span><b>📺 Original</b><small>Los vídeos de Iker con su audio real, en grande en la pantalla LED del plató 3D. Tú eliges cuál (${D.hist.length}).</small></span></button><button class="mbtn" id="h171h"><span><b>😂 Con humor <span class="inv171">🆕 INVENTADO</span></b><small>Adrián la cuenta a su manera, con chistes, risas del público y cambios de cámara.</small></span></button></div>`,o=>{o.querySelector('#h171o').onclick=e=>{e.stopPropagation();o.remove();elegirOriginal();};o.querySelector('#h171h').onclick=e=>{e.stopPropagation();o.remove();humor();};});}
function promos(){modal('📣 Promos y regreso · vídeos de Iker','<p class="p171p">Las promos, la cuenta atrás y el regreso, en la pantalla del plató, con comentarios y cameos <span class="inv171">🆕 INVENTADO</span>.</p>'+grid(D.promos,'data-p'),o=>o.querySelectorAll('[data-p]').forEach(b=>b.onclick=e=>{e.stopPropagation();o.remove();player('📣 Promos y regreso',D.promos,+b.dataset.p,{react:true,lista:promos});}));}
function mejores(){modal('🎬 Los mejores momentos · clips reales',`<p class="p171p">${D.mm.length} momentos reales del programa, en la pantalla del plató. Adrián, el público y los concursantes los presentan, reaccionan y los comentan <span class="inv171">🆕 INVENTADO</span> (puedes quitarlo con «💬 Comentarios»).</p><div class="h171m"><button class="mbtn gold" id="mm171all"><span><b>▶ Verlos todos seguidos</b></span></button></div>`+grid(D.mm,'data-m'),o=>{o.querySelector('#mm171all').onclick=e=>{e.stopPropagation();o.remove();player('🎬 Los mejores momentos',D.mm,0,{auto:true,react:true,lista:mejores});};o.querySelectorAll('[data-m]').forEach(b=>b.onclick=e=>{e.stopPropagation();o.remove();player('🎬 Los mejores momentos',D.mm,+b.dataset.m,{auto:true,react:true,lista:mejores});});});}
function botones(){const mv=document.querySelector('.mver');if(mv&&mv.textContent!=='v1.89')mv.textContent='v1.89';const X=I(),m=document.getElementById('menu');if(!m||document.getElementById('hist171'))return;const ref=document.getElementById('rh144')||document.getElementById('lm144');if(!ref)return;
 const a=X._t('📜 La historia de ¡Ahora Caigo!','Original (vídeos de Iker en el plató) o con humor 🆕 INVENTADO','gold',historia);a.id='hist171';
 const b=X._t('📣 Promos y regreso','Promos, cuenta atrás y regreso, en la pantalla del plató','',promos);b.id='pr171';
 const c=X._t('🎬 Los mejores momentos','Clips reales con reacciones y comentarios de Adrián, el público y los concursantes 🆕 INVENTADO','',mejores);c.id='mm171';
 ref.after(a);a.after(b);b.after(c);}
const css=document.createElement('style');css.textContent=`#p171{position:fixed;left:0;right:0;bottom:0;z-index:99995;padding:4px 6px 6px;background:linear-gradient(transparent,#000c 40%);font:600 13px Montserrat,system-ui,sans-serif;color:#fff}
.p171t{display:flex;justify-content:space-between;gap:8px;padding:0 4px 4px;text-shadow:0 1px 3px #000}.p171t b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.p171t span{white-space:nowrap;opacity:.9}
.p171b{display:flex;flex-wrap:wrap;gap:5px;justify-content:center}.p171b button{min-height:36px;padding:6px 10px;border:0;border-radius:10px;background:#1d4ed8;color:#fff;font:700 13px system-ui;touch-action:manipulation}.p171b .out{background:#b91c1c}
.p171bar{height:4px;background:#fff3;margin-top:5px;border-radius:2px}.p171bar i{display:block;height:100%;width:0;background:#ffd23a;border-radius:2px}
#r171{position:fixed;left:50%;top:10px;transform:translate(-50%,-20px);opacity:0;z-index:99994;background:#ffd23a;color:#061a5c;font:800 15px Montserrat,system-ui;padding:6px 14px;border-radius:10px;box-shadow:0 2px 10px #0008;max-width:90vw;text-align:center;transition:all .5s}#r171.on{opacity:1;transform:translate(-50%,0);animation:r171o 1s 5s forwards}@keyframes r171o{to{opacity:0}}
#b171{position:fixed;right:8px;top:8px;z-index:99994;background:#000a;color:#fff;font:700 13px system-ui;padding:5px 10px;border-radius:10px}.inv171{font-size:.75em;background:#ffcc00;color:#222;border-radius:6px;padding:1px 5px;margin-left:4px}
.m171 .g171{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px}.m171 .g171 button{padding:0;overflow:hidden;border-radius:10px;text-align:left;background:#06145a;color:#fff;border:2px solid #ffd23a;font:700 12px Montserrat,system-ui}.m171 .g171 img{width:100%;display:block;aspect-ratio:16/9;object-fit:cover;background:#000}.m171 .g171 div{padding:5px 7px}.m171 small{opacity:.75}
.m171 .h171m{display:flex;flex-direction:column;gap:8px;margin:6px 0}.m171 .h171m .mbtn{width:100%}.p171p{text-align:center;opacity:.85;margin:4px 0 8px}
#menu .col.ui,.col.ui{padding-bottom:72px!important}
#rb172{position:fixed;left:50%;top:50px;transform:translate(-50%,-12px);opacity:0;z-index:99996;max-width:min(88vw,720px);background:#fffffff2;color:#061a5c;border-radius:16px;padding:8px 14px 10px;box-shadow:0 4px 18px #0009;font:700 15px/1.3 Montserrat,system-ui,sans-serif;transition:opacity .2s,transform .2s;pointer-events:none}
#rb172.on{opacity:1;transform:translate(-50%,0)}#rb172 .n{font:900 12px system-ui;text-transform:uppercase;letter-spacing:.03em;text-shadow:0 0 1px #000,0 1px 2px #0008;margin-bottom:2px}
body.hum172 #reportaje,body.hum172 #exLook,body.hum172 #inv159{display:none!important}
body.hum172 #b171{left:50%;right:auto;top:10px;transform:translateX(-50%);background:linear-gradient(90deg,#1d4ed8,#7c3aed);border:2px solid #ffd23a;font:900 14px Montserrat,system-ui;padding:6px 14px;border-radius:12px;box-shadow:0 2px 12px #0008;white-space:nowrap}body:has(#m144) #apsMenuBtn,body:has(#p171) #apsMenuBtn{display:none!important}`;document.head.appendChild(css);
function init(){const X=I();if(!X||!X.setJe)return setTimeout(init,300);const J0=X.Je;X.setJe(function(m){const r=J0.apply(this,arguments);if(m==='main'){try{botones();}catch(e){console.warn('h171',e);}if(humorOn)cleanHumor();if(P||LED.g)salir(true);}return r;});botones();setInterval(botones,1500);}
if(document.readyState==='complete')setTimeout(init,200);else addEventListener('load',()=>setTimeout(init,200));
window.H172API=window.H171API={RX,rkey,historia,humor,elegirOriginal,promos,mejores,player,salir,ledOn,ledOff,ledTex,cam,get P(){return P;},LED};
})();
