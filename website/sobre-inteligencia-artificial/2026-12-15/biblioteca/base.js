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
const modal=$('#formulaView')
function panel(formula){
 const body=modal.querySelector('nav')
 modal.classList.add('formula')
 modal.querySelector('h3').textContent='Fórmula'
 body.replaceChildren(formula.cloneNode(true))
 button(body,'Copiar LaTeX',()=>copy(formula.dataset.tex))
 modal.showModal();modal.scrollTop=0
}
function copy(value){
 navigator.clipboard?.writeText(value).then(()=>flash('Copiado')).catch(()=>prompt('Copiá este texto',value))||prompt('Copiá este texto',value)
}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{
 const r=modal.getBoundingClientRect()
 if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)modal.close()
}
function reference(el){
 const b=button(el, 'Copiar enlace ↗',()=>copy(location.href.split('#')[0]+'#'+el.id))
 b.className=el.tagName==='SECTION'?'ref':'detail-ref'
}
sections.forEach(reference)
$$('details[id]').forEach(reference)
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
 $('#coord').textContent='Cero '+(k+1)+' · Posición horizontal ½ · Altura '+decimal(t,4)
}
$('#zero').oninput=redraw
for(const id of ['#plane','#hardy'])$(id).onclick=e=>{
 const el=$(id),vertical=id==='#plane'
 const t=60*(vertical?(el.clientHeight-27-e.offsetY)/(el.clientHeight-43):(e.offsetX-33)/(el.clientWidth-50))
 $('#zero').value=1+zeros.slice(0,13).reduce((best,v,j)=>Math.abs(v-t)<Math.abs(zeros[best]-t)?j:best,0)
 redraw()
}
const stair=[]
let total=0
for(let n=2;n<=40;n++)for(const p of primes){
 let k=p;while(k<n)k*=p
 if(k===n){stair.push([n,total],[n,total+=log(p)]);break}
}
stair.push([40,total])
const curves=[Array.from({length:1401},(_,i)=>{const x=2+i*38/1400;return [x,x-log(2*PI)-.5*Math.log1p(-1/x/x)]})]
for(const z of zeros)curves.push(curves.at(-1).map(([x,v])=>[x,v-2*sqrt(x)*(.5*cos(z*log(x))+z*sin(z*log(x)))/(.25+z*z)]))
function waves(){
 if(!$('#waves').clientWidth||!$('#waves').clientHeight)return
 const count=+$('#pairs').value
 const p=plot('#waves',2,40,-1,42,[2,10,20,30,40],[0,10,20,30,40])
 for(let k=1;k<stair.length;k++){
  const u=stair[k-1],v=stair[k],jump=u[0]===v[0]
  p.c.setLineDash(jump?[2,4]:[])
  p.path([u,v],'#e1efe4',jump?1:2)
  if(jump)p.dot(u[0],v[1],2.8,'#e1efe4')
 }
 p.c.setLineDash([])
 p.path(curves[count],'#fcb14c',2)
 const cv=$('#waves')
 const background=cv.plot?.background||document.createElement('canvas')
 background.width=cv.width;background.height=cv.height
 background.getContext('2d').drawImage(cv,0,0)
 cv.plot={...p,background}
 cv.dispatchEvent(new Event('plotted'))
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
function charts(){redraw();waves()}

const entries=[
 ['Original',15531759,17374215,'Alpöge y Claude · 20 de noviembre','175.187 archivos. La primera entrega incluía la prueba formal de la hipótesis clásica y resultados para las funciones L de Dirichlet.','https://alpo.ge/remark.pdf'],
 ['Legible',299902,477124,'Sernau, equipo de Anthropic y Claude · 25 de noviembre','803 archivos. Reescribieron la prueba conservando los mismos cinco teoremas. Con comentarios y líneas en blanco, esta edición ocupa 477.124 líneas.','https://github.com/lsernau/grh-lean'],
 ['Compacta',76149,112827,'La edición compacta · 25 de noviembre','794 archivos. Reducir líneas facilita el manejo del archivo. Comprender por qué funciona cada paso sigue exigiendo trabajo matemático.','https://mrubinst.github.io/grh-lean-compact-check/']
]
const versions=Array.from(document.querySelectorAll('#versions button'))
const explanations=[
 'La primera versión está repartida en 175.187 archivos. Cada paso quedó escrito con suficiente precisión para que un programa pudiera comprobarlo.',
 'El equipo reorganizó la prueba en 803 archivos y añadió comentarios para orientar a quien la estudie. Cambiá de «Código» a «Total» para ver cuánto espacio ocupan los comentarios y las líneas en blanco.',
 'La versión más corta distribuye la prueba en 794 archivos. Los verificadores comprobaron que sigue demostrando los mismos cinco resultados.'
]
let metric=2,chosen=0
const ratioPct=v=>Number(v.toFixed(3)).toLocaleString('es-ES',{maximumFractionDigits:3})
function showEdition(i,write=false){
 chosen=i
 const e=entries[i],value=e[metric],base=entries[0][metric]
 versions.forEach((el,j)=>{
  el.setAttribute('aria-pressed',String(i===j))
  el.querySelector('strong').textContent=fmt(entries[j][metric])
  el.querySelector('b').style.width=100*entries[j][metric]/entries[0][2]+'%'
 })
 $('#counting').textContent=metric===1?'Líneas de código · Se excluyen comentarios y líneas en blanco.':'Total de líneas, incluidos comentarios y espacios en blanco.'
 $('#codeMode').setAttribute('aria-pressed',String(metric===1))
 $('#totalMode').setAttribute('aria-pressed',String(metric===2))
 const out=$('#comparison')
 out.querySelector('.byline').textContent=['Original · Alpöge y Claude · 20 nov','Legible · Sernau, equipo y Claude · 25 nov','Compacta · Sernau, equipo y Claude · 25 nov'][i]
 const [a,b]=out.querySelectorAll('.figures strong'),[c,d]=out.querySelectorAll('.figures span')
 a.textContent=fmt(Math.ceil(value/50));c.textContent='hojas impresas a 50 líneas por hoja'
 b.textContent=ratioPct(100*value/base)+' %';d.textContent='de las líneas del original'
 out.querySelector('p').textContent=explanations[i]
 const link=out.querySelector('a')
 link.href=e[5];link.textContent=['Nota de Alpöge','Leer el código','Ver comprobación'][i]
 if(write)history.pushState(null,'','#'+versions[i].id)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  out.getAnimations().forEach(a=>a.cancel())
  out.animate([{transform:'translateY(6px)',opacity:.65},{transform:'none',opacity:1}],{duration:250})
 }
}
versions.forEach((b,i)=>b.onclick=()=>showEdition(i,location.hash!=='#'+b.id))
$('#codeMode').onclick=()=>{metric=1;showEdition(chosen)}
$('#totalMode').onclick=()=>{metric=2;showEdition(chosen)}
$('#copyEdition').onclick=()=>copy(location.href.split('#')[0]+'#'+versions[chosen].id)
showEdition(0)

$('#fullArt').onclick=()=>{
 const viewer=document.createElement('dialog')
 viewer.id='illustration'
 const art=$('#recordCover img').cloneNode()
 viewer.append(art)
 button(viewer,'Cerrar ×',()=>viewer.close())
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
 viewer.onclose=()=>viewer.remove()
 document.body.append(viewer)
 viewer.showModal()
}
function robin(){
 const n=+$('#integer').value
 if(n<5041||n>100000||!Number.isInteger(n))return $('#divisors').textContent='Ingresá un entero entre 5.041 y 100.000.'
 const factors=[]
 for(let i=1;i*i<=n;i++)if(n%i===0){
  factors.push(i)
  if(i*i!==n)factors.push(n/i)
 }
 factors.sort((a,b)=>a-b)
 const sum=factors.reduce((a,b)=>a+b,0),limit=exp(.5772156649015329)*n*log(log(n))
 const calculation=factors.length<=6?factors.map(fmt).join(' + ')+' = '+fmt(sum):'Sus '+factors.length+' divisores suman '+fmt(sum)
 $('#divisors').textContent=calculation+'. La suma queda por debajo del límite de Robin, aproximadamente '+decimal(limit,2)+'.'
}
$('#integer').oninput=robin;robin()
$('#sieve').addEventListener('click',()=>{
 $('#sieveHint').textContent=[
  'Empezá por los pares mayores que 2.',
  'El 2 sigue ahí. Ahora tachá los múltiplos de 3 mayores que 3.',
  'El 4 ya quedó tachado. El siguiente primo es 5.',
  'Solo falta tachar los múltiplos de 7 mayores que 7.',
  '¡Quedaron 25! Cada número compuesto hasta 100 tiene al menos un divisor primo entre 2, 3, 5 y 7.'
 ][sieve]
})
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
 const c=$('#wheel').getContext('2d'),index=+$('#ring').value
 const alphabet='BCDEFGHIK'
 const subjects=['grandeza','duración','poder','sabiduría','voluntad','virtud','verdad']
 const prompts=['¿Es grande la bondad?','¿Puede durar la bondad?','¿Qué poder tiene la bondad?','¿Hace falta sabiduría para actuar con bondad?','¿Basta con querer hacer el bien?','¿Es la bondad una virtud?','¿Actuar con bondad exige decir la verdad?']
 const turn=2*PI/9
 c.setTransform(1,0,0,1,380,380);c.clearRect(-380,-380,760,760)
 c.textAlign='center';c.textBaseline='middle'
 for(let j=0;j<3;j++){
  const r=346-99*j
  for(let k=0;k<9;k++){
   const lit=k===0&&j<2
   c.save();c.rotate(turn*k)
   c.beginPath();c.arc(0,0,r,-PI/2-turn/2,-PI/2+turn/2)
   c.arc(0,0,r-94,-PI/2+turn/2,-PI/2-turn/2,true);c.closePath()
   c.fillStyle=lit?'#ffda94':j===1?'#1a4138':'#16352f';c.fill()
   c.strokeStyle='#b49961';c.lineWidth=2;c.stroke()
   c.fillStyle=lit?'#152e27':j===2?'#b7af92':'#fff4de'
   c.font=(lit?'bold ':'')+'46px Georgia'
   c.fillText(alphabet[(k+[0,index+1,8][j])%9],0,47-r)
   c.restore()
  }
 }
 $('#letters').textContent='B · bondad  +  '+alphabet[index+1]+' · '+subjects[index]
 $('#dialPrompt').textContent=prompts[index]
 $('#ring').setAttribute('aria-valuetext',subjects[index])
}
$('#ring').oninput=wheel;document.fonts.ready.then(wheel)
