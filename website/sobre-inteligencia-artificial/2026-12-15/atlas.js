const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q))
const {PI,log,sin,cos,sqrt,exp}=Math
const sections=$$('section'),reduced=matchMedia('(prefers-reduced-motion:reduce)')
const fmt=n=>n.toLocaleString('de-DE'),decimal=(n,k=4)=>n.toFixed(k).replace('.',',')
for(let i=0;i<12;i++)$('#seal').insertAdjacentHTML('beforeend','<ellipse cx="24" cy="24" rx="22" ry="7" transform="rotate('+i*15+' 24 24)"/>')
function button(parent,name,action){
 const b=document.createElement('button');b.textContent=name;b.onclick=action;parent.append(b);return b
}
let notice
function flash(msg){
 $('#notice').textContent=msg;clearTimeout(notice);notice=setTimeout(()=>$('#notice').textContent='',2400)
}
const modal=$('dialog')
function panel(formula){
 modal.classList.toggle('formula',!!formula)
 $('nav').replaceChildren()
 if(formula){
  $('dialog h3').textContent='Fórmula'
  $('nav').append(formula.cloneNode(true))
  button($('nav'),'Copiar LaTeX',()=>copy(formula.dataset.tex))
 }else{
  $('dialog h3').textContent='Índice'
  sections.forEach(s=>{
   const a=document.createElement('a');a.href='#'+s.id;a.textContent=s.dataset.label
   a.onclick=()=>{modal.close();stopAudio()};$('nav').append(a)
  })
 }
 modal.showModal();modal.scrollTop=0
}
function copy(value){
 navigator.clipboard?.writeText(value).then(()=>flash('Copiado')).catch(()=>prompt('Copiá este texto',value))||prompt('Copiá este texto',value)
}
$('#index').onclick=()=>panel()
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{
 const r=modal.getBoundingClientRect()
 if(e.clientX<r.left||e.clientY<r.top||e.clientY>r.bottom||e.clientX>r.right)modal.close()}
function reference(el){
 const b=button(el, 'Copiar enlace ↗',()=>copy(location.href.split('#')[0]+'#'+el.id))
 b.className=el.tagName==='SECTION'?'ref':'detail-ref'
}
sections.forEach(reference)
$$('details[id]').forEach(reference)
function hashOpen(){
 const el=document.getElementById(location.hash.slice(1))
 if(el?.matches('#stacks button')){chosen=entries.findIndex((v,i)=>ids[i]===el.id);files();$('#stacks').scrollIntoView()}
 if(el?.tagName==='DETAILS'){el.open=true;el.scrollIntoView({behavior:'instant'})}
}
onhashchange=hashOpen
$$('.math').forEach(el=>{
 const tex=el.textContent
 el.dataset.tex=tex
 katex.render(tex,el,{displayMode:true,throwOnError:true})
 const b=document.createElement('button');b.className='enlarge';b.textContent='Ampliar fórmula ↗';b.onclick=()=>panel(el);el.after(b)
})
const isPrime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true}
const primes=Array.from({length:100},(_,i)=>i+1).filter(isPrime)
function factor(n){
 const list=[];let x=n
 for(const p of primes)while(x%p===0){list.push(p);x/=p}
 $$('#numbers button').forEach((b,i)=>b.classList.toggle('chosen',i===n-1))
 $('#factor').textContent=n===1?'1 tiene un solo divisor. No es primo.':isPrime(n)?n+' es primo. Sus divisores son 1 y '+n+'.':n+' = '+list.join(' × ')
}
for(let i=1;i<=100;i++)button($('#numbers'),i,()=>factor(i))
factor(7)
let sieve=0
$('#sieve').onclick=()=>{
 sieve=(sieve+1)%5
 $$('#numbers button').forEach((b,i)=>b.classList.toggle('out',sieve>0&&(i===0||primes.slice(0,sieve).some(p=>i+1!==p&&(i+1)%p===0))))
 $('#sieve').textContent=sieve===4?'25 primos · Reiniciar':'Tachar múltiplos de '+primes[sieve]
}
const zeros=data.zeros
function plot(id,x0,x1,y0,y1,xt,yt){
 const cv=$(id),c=cv.getContext('2d'),w=cv.clientWidth,h=cv.clientHeight
 cv.width=w*2;cv.height=h*2;c.scale(2,2)
 const X=x=>33+(w-50)*(x-x0)/(x1-x0),Y=y=>h-27-(h-43)*(y-y0)/(y1-y0)
 function path(arr,color,line=1){
  c.strokeStyle=color;c.lineWidth=line;c.beginPath()
  for(const [x,y] of arr)c.lineTo(X(x),Y(y))
  c.stroke()
 }
 function dot(x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(X(x),Y(y),r,0,7);c.fill()
 }
 c.font='12px Arial';c.textAlign='center'
 for(const x of xt){path([[x,y0],[x,y1]],'#99835f55');c.fillStyle='#a28b69';c.fillText(String(x).replace('.',','),X(x),h-6)}
 for(const y of yt){path([[x0,y],[x1,y]],'#99835f55');c.fillStyle='#a28b69';c.fillText(y,14,Y(y)+4)}
 return {path,dot,X,Y,c}
}
function redraw(){
 const k=+$('#zero').value-1,t=zeros[k],a=plot('#plane',0,1,0,60,[0,.5,1],[0,20,40,60]),b=plot('#hardy',0,60,-4,5,[0,15,30,45,60],[-3,0,3])
 a.path([[.5,0],[.5,60]],'#a2672c',2)
 b.path([[0,0],[60,0]],'#1b2621')
 b.path(data.hardy.map((v,i)=>[i/20,v]),'#19655c',2)
 b.path([[t,-4],[t,5]],'#b85e34')
 zeros.slice(0,13).forEach((z,i)=>{
  const r=k===i?6:3,col=k===i?'#ce4517':'#153a36'
  a.dot(.5,z,r,col);b.dot(z,0,r,col)
 })
 $('#coord').textContent='Cero '+(k+1)+'  ·  s ≈ ½ + '+decimal(t,6)+' i'
}
$('#zero').oninput=redraw
for(const id of ['#plane','#hardy'])$(id).onclick=e=>{
 const el=$(id),vertical=id==='#plane'
 const t=60*(vertical?(el.clientHeight-27-e.offsetY)/(el.clientHeight-43):(e.offsetX-33)/(el.clientWidth-50))
 $('#zero').value=1+zeros.slice(0,13).reduce((best,v,j)=>Math.abs(v-t)<Math.abs(zeros[best]-t)?j:best,0)
 redraw()
}
const stair=[[2,0]]
let total=0
for(let n=2;n<=40;n++)for(const p of primes){
 let k=p;while(k<n)k*=p
 if(k===n){stair.push([n,total],[n,total+=log(p)]);break}
}
stair.push([40,total])
const curves=[Array.from({length:1401},(_,i)=>{const x=2+i*38/1400;return [x,x-log(2*PI)-.5*Math.log1p(-1/x/x)]})]
for(const z of zeros)curves.push(curves.at(-1).map(([x,v])=>[x,v-2*sqrt(x)*(.5*cos(z*log(x))+z*sin(z*log(x)))/(.25+z*z)]))
function waves(){
 const count=+$('#pairs').value
 const p=plot('#waves',2,40,-1,42,[2,10,20,30,40],[0,10,20,30,40])
 for(let k=1;k<stair.length;k++){
  const u=stair[k-1],v=stair[k],jump=u[0]===v[0]
  p.c.setLineDash(jump?[2,4]:[])
  p.path([u,v],'#e1efe4',jump?1:2)
  if(jump)p.dot(u[0],(u[1]+v[1])/2,2.8,'#e1efe4')
 }
 p.c.setLineDash([])
 p.path(curves[count],'#fcb14c',2)
 $('#wavecount').textContent=count+' de 50 pares · '+2*count+' ceros'
}
let timer
function cancel(){clearInterval(timer);$('#sum').textContent='Sumar las ondas';timer=null}
$('#pairs').oninput=()=>{cancel();waves()}
$('#sum').onclick=()=>{
 if(timer)return cancel()
 if(+$('#pairs').value===50)$('#pairs').value=0
 $('#sum').textContent='Pausar'
 timer=setInterval(()=>{$('#pairs').value=+$('#pairs').value+1;waves();if(+$('#pairs').value===50)cancel()},150)
}
onresize=()=>{redraw();waves()}
onresize()
const entries=[
 ['Original',15531759,17374215,'Alpöge y Claude · 20 de noviembre','175.187 archivos. La primera entrega incluía la prueba formal de la hipótesis clásica y resultados para las funciones L de Dirichlet.','https://alpo.ge/remark.pdf'],
 ['Legible',299902,477124,'Sernau, equipo de Anthropic y Claude · 25 de noviembre','803 archivos. Reescribieron la prueba conservando los mismos cinco teoremas. Con comentarios y líneas en blanco, esta edición ocupa 477.124 líneas.','https://github.com/lsernau/grh-lean'],
 ['Compacta',76149,112827,'La edición compacta · 25 de noviembre','794 archivos. Reducir líneas facilita el manejo del archivo. Comprender por qué funciona cada paso sigue exigiendo trabajo matemático.','https://mrubinst.github.io/grh-lean-compact-check/']
]
let metric=1,chosen=0
function files(){
 const n=entries[chosen],lines=n[metric]
 $('#file').innerHTML='<p><b>'+n[3]+'</b></p><p>'+n[4]+'</p><p>Si imprimiéramos 50 líneas por cara, a una cara, necesitaríamos '+fmt(Math.ceil(lines/50))+' hojas.</p><a href="'+n[5]+'" target="_blank" rel="noopener noreferrer">Abrir documento</a>'
 button($('#file'),'Copiar enlace a esta edición',()=>copy(location.href.split('#')[0]+'#'+ids[chosen]))
 $$('#stacks button').forEach((b,k)=>{
  const value=entries[k][metric]
  b.setAttribute('aria-pressed',k===chosen)
  b.querySelector('.pile').style.height=(12+177*sqrt(value/entries[0][metric]))+'px'
  b.querySelector('strong').textContent=fmt(value)
 })
 $('#scale').textContent=(metric===1?'Líneas de código, sin comentarios ni blancos.':'Líneas totales, incluidos comentarios y blancos.')+' Alturas en escala de raíz cuadrada para que se vean las tres ediciones. Elegí una pila.'
}
const ids=['original','legible','compacta']
entries.forEach((v,i)=>{
 const b=button($('#stacks'),'',()=>{chosen=i;files()})
 b.id=ids[i]
 b.innerHTML='<span class="pile"></span>'+v[0]+'<strong></strong>'
})
$('#metric').onclick=()=>{metric=3-metric;$('#metric').textContent=metric===1?'Contar también comentarios y blancos':'Contar solo el código';files()}
files()
function robin(){
 const n=+$('#integer').value
 if(n<5041||n>100000||!Number.isInteger(n))return $('#divisors').textContent='Ingresá un entero válido.'
 let s=0
 for(let i=1;i*i<=n;i++)if(n%i===0)s+=i+(i*i===n?0:n/i)
 $('#divisors').textContent='Suma de divisores: '+fmt(s)+'  ·  Límite ≈ '+decimal(exp(.5772156649015329)*n*log(log(n)),2)
}
$('#integer').oninput=robin;robin()
let bits=[0,0]
function logic(){
 $('#truth').innerHTML=''
 for(let k=0;k<4;k++)$('#truth').innerHTML+='<tr class="'+(k===bits[0]*2+bits[1]?'active':'')+'"><td>'+(k>>1)+'</td><td>'+k%2+'</td><td>'+Number(k===3)+'</td></tr>'
 bits.forEach((v,i)=>{const b=$('#x'+(i+1));b.textContent='AB'[i]+' · '+v;b.classList.toggle('onbit',!!v);b.setAttribute('aria-pressed',!!v)})
 $('#bulb').textContent=bits[0]*bits[1];$('#bulb').classList.toggle('lit',!!(bits[0]*bits[1]))
}
bits.forEach((_,i)=>$('#x'+(i+1)).onclick=()=>{bits[i]=1-bits[i];logic()})
logic()
let states=[],position=0,running
function halt(){clearInterval(running);running=0;$('#go').textContent='Ejecutar'}
function machine(){
 const {digits,head,text}=states[position]
 $('#strip').innerHTML=digits.map(v=>'<span>'+v+'</span>').join('')
 $('#reader').style.transform='translateX('+100*(head-3)+'%)'
 $('#step').textContent=text
 $('#prev').disabled=position===0
 $('#advance').disabled=position===states.length-1
 if($('#advance').disabled){halt();$('#go').textContent='Repetir'}
}
function loadBits(v){
 halt()
 if(!/^[01]{1,4}$/.test(v))return flash('Ingresá de 1 a 4 bits')
 const digits=Array.from(v.padStart(6,' ').padEnd(7,' '));let head=5
 const value=parseInt(v,2);position=0;states=[]
 const save=text=>states.push({digits:digits.slice(),head,text})
 save(v+' en binario equivale a '+value+'. Empezá desde la derecha.')
 while(digits[head]==='1'){digits[head--]='0';save('Escribí 0 y llevá 1 a la izquierda.')}
 digits[head]='1'
 save(digits.join('').trim()+' en binario equivale a '+(value+1)+'. La máquina se detuvo.')
 machine()
}
$('#load').onclick=()=>loadBits($('#binary').value)
$('#reset').onclick=()=>{halt();position=0;machine()}
$('#carry').onclick=()=>loadBits($('#binary').value='1111')
$('#advance').onclick=()=>{halt();position++;machine()}
$('#prev').onclick=()=>{halt();position--;machine()}
$('#go').onclick=()=>{
 if(running)return halt()
 if(position===states.length-1){position=0;machine()}
 $('#go').textContent='Pausar'
 running=setInterval(()=>{position++;machine()},930)
}
loadBits('1011')
function wheel(){
 const c=$('#wheel').getContext('2d'),angle=+$('#ring').value
 c.setTransform(1,0,0,1,380,380);c.clearRect(-380,-380,760,760)
 c.strokeStyle='#d5b878';c.textAlign='center';c.fillStyle='#ffdeb0'
 for(const r of [350,340,250,240,150,140,55]){
  c.beginPath();c.arc(0,0,r,0,PI*2);c.stroke()
 }
 for(let i=0;i<12;i++){
  c.rotate(PI/6);c.beginPath();c.moveTo(0,-345);c.lineTo(0,-55);c.stroke()
  c.beginPath();c.moveTo(0,-140);c.lineTo(120,70);c.stroke()
 }
 c.rotate(PI/12)
 for(let j=0;j<3;j++)for(let k=0;k<12;k++){
  c.font='38px News,serif';c.fillStyle=k===0?'#ffbd66':'#efe2bd'
  c.fillText('ABCDEFGHIJKL'[(k+(j===1?angle:j*2))%12],0,-284+j*95)
  c.rotate(PI/6)
 }
 $('#letters').textContent='A · '+'ABCDEFGHIJKL'[angle]+' · E'
}
$('#ring').oninput=wheel;document.fonts.ready.then(wheel)
const audio=new Audio(),sequence=$$('[data-audio]')
let track=-1,endTrack=11,guide=false,scrollFrame,origin
function stopAudio(){
 audio.pause();track=-1;guide=false;cancelAnimationFrame(scrollFrame);$('#audioBar').hidden=true
}
function guideScroll(){
 if(audio.paused||!guide)return
 const s=sequence[track],time=audio.currentTime,ratio=time/(audio.duration||25)
 const dest=s.offsetTop+Math.max(0,s.offsetHeight-innerHeight)*Math.min(1,ratio*1.16)
 const p=Math.min(1,time/1.4)
 if(!reduced.matches)window.scrollTo({top:origin+(dest-origin)*p*p*(3-2*p),behavior:'instant'})
 scrollFrame=requestAnimationFrame(guideScroll)
}
function start(i,end,follow){
 stopAudio();track=i;endTrack=end;guide=follow
 audio.src='assets/kore'+sequence[i].dataset.audio+'.mp3'
 origin=scrollY
 if(follow&&reduced.matches)sequence[i].scrollIntoView()
 $('#audioBar').hidden=false
 $('#pause').textContent='Pausar'
 audio.play().catch(e=>{if(e.name!=='AbortError'){stopAudio();flash('No se pudo iniciar la voz')}})
}
audio.onplay=()=>{cancelAnimationFrame(scrollFrame);guideScroll()}
audio.onended=()=>track<endTrack&&track>=0?start(track+1,endTrack,guide):stopAudio()
$('#listen').onclick=()=>start(0,11,true)
$$('.local').forEach((el,i)=>el.onclick=()=>start(i?7:0,i?11:6,false))
for(const s of sequence.filter(e=>!e.classList.contains('hero'))){
 const n=sequence.indexOf(s)
 const target=s.querySelector('article')||s
 button(target,'Escuchar este apartado',()=>start(n,n,false))
}
$('#pause').onclick=()=>{if(audio.paused){audio.play();$('#pause').textContent='Pausar'}else{audio.pause();$('#pause').textContent='Continuar'}}
$('#stop').onclick=stopAudio
function release(){if(guide)stopAudio()}
for(const e of ['wheel','touchmove'])addEventListener(e,release,{passive:true})
addEventListener('keydown',e=>{if(['PageDown','PageUp','ArrowUp','ArrowDown','Home','End',' '].includes(e.key))release()})
addEventListener('pointerdown',e=>{if(!e.target.closest('#audioBar'))release()})
$$('a[href^="https:"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
const dust=$('#dust'),c=dust.getContext('2d')
dust.width=1500;dust.height=870
const particles=Array.from({length:180},()=>[Math.random()*1500,Math.random()*870,Math.random()*6,Math.random()*2])
function drift(time){
 if(scrollY<innerHeight*1.3&&!reduced.matches){
  c.clearRect(0,0,1500,870)
  for(const [x,y,p,r] of particles){
   c.fillStyle='rgba(255,222,140,'+(.21+.2*sin(p+time*.001))+')'
   c.beginPath();c.arc(x+sin(p+time*.0004)*21,(y+time*.009*r)%870,r,0,7);c.fill()
  }
 }
 if(!reduced.matches)requestAnimationFrame(drift)
}
drift(0)
onscroll=()=>$('header').classList.toggle('on',scrollY>45)
onscroll()
hashOpen()
