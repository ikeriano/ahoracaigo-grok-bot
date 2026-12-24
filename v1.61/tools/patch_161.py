#!/usr/bin/env python3
"""Parche 1.60 → 1.61: Arturo Valls, reglas fieles, público sin aplauso por cada acierto."""
import sys, re
src = sys.argv[1] if len(sys.argv) > 1 else '/workspace/v1.60/ov/js/app.js'
dst = sys.argv[2] if len(sys.argv) > 2 else '/workspace/v1.61/ov/js/app.js'
s = open(src, encoding='utf8').read()

def repl(a, b, expected=None):
    global s
    n = s.count(a)
    if expected is not None and n != expected:
        sys.exit('ANCLA %d (esperaba %d): %s' % (n, expected, a[:90]))
    if n == 0:
        sys.exit('ANCLA 0: %s' % a[:90])
    s = s.replace(a, b)
    return n

# 1) Nombre visible del presentador
s = s.replace('Adrián Vega', 'Arturo Valls')
s = s.replace('Adrián', 'Arturo')
s = s.replace('Adrian Vega', 'Arturo Valls')
s = s.replace('Diez Adrianes', 'Diez Arturos')
s = s.replace('good afternoon, Adrian!', 'good afternoon, Arturo!')
s = s.replace('Promos de Adrián', 'Promos de Arturo')

# 2) Versión
repl('L5="1.60"', 'L5="1.61"', 1)

# 3) Pirámide 2021 por defecto = clásica/real
repl('function ln(){try{return localStorage.getItem("ac_piramide")!=="clasica"}catch{return!0}}',
     'function ln(){try{return localStorage.getItem("ac_piramide")==="nueva"}catch{return!1}}', 1)
repl('i==="nueva"?\' <span style="color:#ffc21a">(por defecto)</span>\':""',
     'i==="clasica"?\' <span style="color:#ffc21a">(por defecto)</span>\':""', 1)

# 4) Reglas de etapa
repl('2021:{duelos:8,pruebas:null,eleccion:!0,moneda:"huella",plantarse:!1,final:"duelo10",comodines:2,relevo:!1,dobladora:!1,get cifras(){return(ln()?Bw:Uw).slice()}}',
     '2021:{duelos:8,pruebas:["entretres","clasico","vayalio","gallina","clasico","adivina","clasico","clasico"],eleccion:!1,moneda:"huella",plantarse:!1,final:"duelo10",comodines:3,relevo:!1,dobladora:!1,get cifras(){return(ln()?Bw:Uw).slice()}}', 1)

# plantarse clásico: el flag sigue true; el corte a 8 caídos va en el bucle
repl('if(r.plantarse&&await this.plantarseOSeguir(s)==="plantarse")',
     'if(r.plantarse&&this.rodadas>=8&&await this.plantarseOSeguir(s)==="plantarse")', 1)

# 5) 2021: sin decisión de plantarse; directo al Duelo Final
old_dec = 'if(Mt("decision 2021"),await this.decision()==="plantarse")return this.placar=Math.floor(this.placar*(self.NSAC?NSAC.planta():.5)),K.stopAll(),await r2(this.c),K.playMusic("Trilha"),ct.player(o,1.5),n.say(Yt.plantas,3e3),ze.aplauso(3.5,.75),await i.w(1500),await jc(this.c,this.placar,4e3,!0),this.fin("plantado");'
if s.count(old_dec) != 1:
    sys.exit('ANCLA decision 2021: %d' % s.count(old_dec))
s = s.replace(old_dec, 'Mt("duelo final 2021");')

# 6) plantarseOSeguir auténtico
old_p = 'async plantarseOSeguir(e){let{eng:t,hud:o,s:n}=this.c;await _i(this.c,"decision",{},.5),ct.player(t,1.2),ke(t.host,"habla",2),o.say(`Llevas ${_a(this.placar)} €. Quedan ${e-this.rodadas} oponentes. ¿Te plantas o sigues?`,3500);let i=window.__decisionAuto||null;o.actions([{label:`🛑 Plantarse (${_a(this.placar)} €)`,fn:()=>{i=i||"plantarse"}},{label:"▶ Seguir jugando",fn:()=>{i=i||"seguir"}}]);try{await n.until(()=>!!i)}finally{o.actions([])}return K.play("Tecla"),Mt("decision "+i),i}'
new_p = ('async plantarseOSeguir(e){let{eng:t,hud:o,s:n}=this.c;if(this.rodadas<8)return"seguir";'
         'if(this.rodadas===9&&this.doblarTras8){this.placar*=2,this.doblarTras8=!1}'
         'await _i(this.c,"decision",{},.5),ct.player(t,1.2),ke(t.host,"habla",2);'
         'let m=Math.floor(this.placar/2),p=this.rodadas>=9?this.placar:m;'
         'o.say(this.rodadas>=9?`Llevas ${_a(this.placar)} €. Te los puedes llevar ahora o seguir a por el bote.`:'
         '`Te podrías ir con la mitad de ese dinero, esos ${_a(m)} €, o te regalo un comodín para doblar esa cantidad e intentar ir a por los 100.000 €.`,4200);'
         'let i=window.__decisionAuto||null;o.actions([{label:`🛑 Plantarse (${_a(p)} €)`,fn:()=>{i=i||"plantarse"}},{label:"▶ Seguir jugando",fn:()=>{i=i||"seguir"}}]);'
         'try{await n.until(()=>!!i)}finally{o.actions([])}'
         'if(i==="plantarse")this.placar=p;else if(this.rodadas===8){this.vidas=Math.min(33,(this.vidas||0)+1),this.doblarTras8=!0,ra(this.vidas,!!this.vidaExtra),ze.ovacion(5)}'
         'else ze.aplauso(3,.7);return K.play("Tecla"),Mt("decision "+i),i}')
if s.count(old_p) != 1:
    sys.exit('ANCLA plantarseOSeguir: %d' % s.count(old_p))
s = s.replace(old_p, new_p)

# 7) Frases reales
repl('elegidoT:["¡Has elegido al oponente número {n}!","¡El {n}! Vamos a ver qué sabe…","Oponente {n}, ¡al duelo!"]',
     'elegidoT:["Oponente número {n}. Un aplauso para él.","¡Oponente número {n}! Un aplauso para ella.","Oponente número {n}, ¡al duelo!"]', 1)
repl('equipo:"¡Aquí están nuestros diez oponentes! Tienes que tirar a ocho de ellos para llegar al final."',
     'equipo:"¡8 oponentes para el duelo final! ¡Vamos!"', 1)

# 8) Quitar aplauso en cada acierto
s2, n_ok = re.subn(r'(QuemFicaEmPé-Acerto"\),)ze\.aplauso\([^)]*\),', r'\1', s)
s = s2
print('aplausos de acierto quitados:', n_ok)

# 9) Duelo Final 2021: no dobla; mínimo 5.000; frase real
# El premio al ganar el final
if 'this.placar*=self.NSAC?NSAC.finalX():2' in s:
    s = s.replace('this.placar*=self.NSAC?NSAC.finalX():2', 'this.placar=Math.max(this.placar||0,5e3)', 1)
elif 'this.placar*=self.NSAC?NSAC.finalX():2,' in s:
    s = s.replace('this.placar*=self.NSAC?NSAC.finalX():2,', 'this.placar=Math.max(this.placar||0,5e3),', 1)
else:
    # buscar variante
    m = re.search(r'this\.placar\*=.{0,40}2', s)
    print('WARN premio final no encontrado', m.group() if m else None)

s = s.replace('n.say(Yt.final,4e3)', 'n.say("Dos minutos, diez preguntas. ¡Vamos allá!",4e3)', 1)

# 10) Ganchos de apertura / entrevista
old_intro = 'fx.on&&!window.__noMono&&(await i.w(500),await bx(this.c,mx(o.theme.id),i),ct.wide(o)),W_(),Pe.presentaciones&&(await i.w(400),await fC(this.c))'
new_intro = 'window.__fiel161&&!window.__noMono&&(await i.w(400),await window.__fiel161.apertura(this.c,i),ct.wide(o)),fx.on&&!window.__noMono&&!window.__fiel161&&(await i.w(500),await bx(this.c,mx(o.theme.id),i),ct.wide(o)),W_(),Pe.presentaciones&&(await i.w(400),await fC(this.c)),window.__fiel161&&await window.__fiel161.entrevista(this.c,i)'
if s.count(old_intro) != 1:
    sys.exit('ANCLA intro: %d' % s.count(old_intro))
s = s.replace(old_intro, new_intro)

# 11) Textos de ayuda / etapa
s = s.replace('Tras cada duelo ganado: plantarte o seguir.',
              'Plantarte solo desde 8 caídos: con 8, la mitad; con 9, todo.')
s = s.replace('Si tiras a los 8 oponentes puedes <b>plantarte</b> (te llevas la mitad) o jugar el <b>Juego Final</b>: 10 preguntas en 2 minutos. Si las aciertas todas, ¡doblas tu marcador!',
              'En las etapas clásicas solo puedes <b>plantarte</b> desde 8 caídos (mitad con 8, todo con 9). En 2021 no hay plantarse: tras 8 oponentes, <b>Duelo Final</b> de 10 preguntas en 2 minutos.')
s = s.replace('8 duelos y Duelo final de 10 preguntas en 2 minutos.',
              'El central repite. Sin tabletas ni plantarse. 3 comodines. 8 duelos y Duelo Final de 10 preguntas en 2 minutos.')

# 12) Recuperar comodín al tirar (2021, tope 3)
old_c = 'ze.vitores(3.5),t.theme.festivo'
# may be minified without space variants; try a unique nearby win path
if s.count('await _i(this.c,"caida"') >= 1:
    s = s.replace('await _i(this.c,"caida"',
                  'Do().comodines===3&&this.vidas<3&&(this.vidas++,ra(this.vidas,!!this.vidaExtra)),await _i(this.c,"caida"', 1)

# leftover Adrián
left = s.count('Adrián')
print('Adrián restantes:', left)
print('Arturo Valls:', s.count('Arturo Valls'))
open(dst, 'w', encoding='utf8').write(s)
print('ok', dst, len(s))
