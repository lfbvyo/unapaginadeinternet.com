window.roomLight.then(bytes=>{window.libraryLight=bytes;(()=>{var q9=Object.defineProperty;var _9=(e,A)=>{for(var i in A)q9(e,i,{get:A[i],enumerable:!0})};var mf={origenes:{answer:5.5706,end:48.84367346938775,beats:[0,5.5706,19.3965,36.0176]},logica:{answer:4.1078,end:62.35612244897959,beats:[0,4.1078,21.2251,36.5661,49.8435]},llull:{answer:3.6376,end:75.71183673469388,beats:[0,3.6376,20.1018,36.7229,51.9855,67.7445]},turing:{answer:6.3543,end:58.85938775510204,beats:[0,6.3543,24.7516,27.909,32.4614,35.8906,43.4733]},neurona:{answer:6.5894,end:79.6634693877551,beats:[0,6.5894,19.3704,25.8298,36.7039,46.6898,62.1092]},bombe:{answer:5.231,end:62.408367346938775,beats:[0,5.231,18.2471,31.838,47.2573]},dartmouth:{answer:8.3657,end:95.04959183673469,beats:[0,8.3657,22.1133,39.309,54.4149,69.5208,84.9402]}};var UI=e=>mf[e].beats,$9=[["logica",.436,[0,UI("logica")[1],UI("logica")[2],UI("logica")[3]+2]],["llull",.493,[0,UI("llull")[2],UI("llull")[3]]],["turing",.58,[0,...UI("turing").slice(2,6),UI("turing")[5]+4]],["neurona",.684,[0,...UI("neurona").slice(2,6)]],["bombe",.79,[0]],["imitacion",.91,[0,2.4,6.7]]];function pP(e){let A=0,i=0,I=null;return(s,t,o,h,f,y)=>{let M=performance.now()/1e3,[g,,n]=$9.findLast(P=>s>=P[1])||[];if(e.paused=y,e.introduction=s<.436,e.formal=t&&!o&&document.querySelector("#formalProof").open,e.leaves=g==="turing"&&t&&!o?Number(document.querySelector("#pairTape").dataset.count):4,e.binary=t&&!o&&document.querySelector("#binaryLesson").open,g!=="imitacion"||s<.945||e.voice!==o?I=null:I??=M,e.typeTime=o==="dartmouth"?Math.max(0,h-UI("dartmouth")[4]):I==null?0:M-I,!g){e.id="",e.step=0;return}(e.id!==g||e.voice!==o)&&(A=M,i=0),e.voice=o,e.id=g;let E=o==="dartmouth"&&g==="imitacion"?Math.max(0,h-UI("dartmouth")[4]):h;if(o?i=Math.max(0,n.findLastIndex(P=>E>=P)):!f&&!t&&M-A>6.8&&i<n.length-1&&(i++,A=M),e.age=f?3:o?E-n[i]:M-A,e.step=g==="logica"?i-1:g==="llull"?Math.max(0,i-1):i,o==="neurona"&&i===4&&(e.step=0),t&&!o){if(g==="logica"&&!document.querySelector("#logica").hidden){let P=e.formal?Math.min(2,Number(document.querySelector("#proofNumber").textContent.match(/\d+/)?.[0]||1)-1):document.querySelector("#evenExample").classList.contains("joined")?2:1;i!==P+1&&(i=P+1,A=M),e.step=P,e.age=f?3:M-A}g==="llull"&&(e.step=+document.querySelector("#ring").value),g==="turing"&&(e.step=e.binary?Math.min(3,position):Number(document.querySelector("#pairTape").dataset.step)),g==="imitacion"&&(e.step=1),g==="neurona"&&(e.step=[0,3,1,2][+document.querySelector("#x1").classList.contains("onbit")*2+Number(document.querySelector("#x2").classList.contains("onbit"))])}}}function OP(){let e=c=>document.getElementById(c),A=[...document.querySelectorAll("#questions1950 button")],i=105721;e("replyB").textContent="B \xB7 "+i.toString().replace(/(\d{3})$/," $1");function I(c){c<0&&!e("gameAnswer").hidden||(A.forEach((S,r)=>S.setAttribute("aria-pressed",String(c===r))),e("tip1950").textContent=c===0?"Acertaste. Turing public\xF3 la respuesta A.":c===1?"La B es correcta, pero la calcul\xF3 tu navegador. Turing escribi\xF3 la A.":"La respuesta publicada por Turing fue la A.",e("gameAnswer").hidden=!1,c>=0&&e("tip1950").scrollIntoView({block:"nearest",behavior:"instant"}))}A.forEach((c,S)=>c.onclick=()=>I(S));let s=e("premise");function t(c){e("evenExample").classList.toggle("joined",c),s.setAttribute("aria-pressed",String(c)),s.textContent=c?"Separar los montones":"Juntar los montones",e("conclusion").textContent=c?"Las tres parejas siguen juntas. Hay seis hojas y no sobra ninguna.":"Dos parejas a la izquierda y una a la derecha. \xBFAlguna hoja va a perder a su compa\xF1era?"}s.onclick=()=>t(s.getAttribute("aria-pressed")!=="true"),t(!1);let o=e("oddJoin");function h(c){e("oddExample").classList.toggle("joined",c),o.setAttribute("aria-pressed",String(c)),o.textContent=c?"Volver a separar":"Juntar las dos hojas sueltas",e("oddResult").textContent=c?"Las dos hojas sueltas forman la \xFAltima pareja. Esto funciona con dos cantidades impares cualesquiera.":"En cada mont\xF3n queda una hoja suelta. \xBFQu\xE9 pod\xE9s hacer con esas dos?"}o.onclick=()=>h(o.getAttribute("aria-pressed")!=="true"),h(!1);let f=[["(A \\lor A) \\to A","Le\xE9 \u2228 como \xABo\xBB y \u2192 como \xABentonces\xBB. Si ocurre A o A, ocurre A. Repetir la misma opci\xF3n no agrega posibilidades."],["(\\neg p \\lor \\neg p) \\to \\neg p","El signo \xAC significa \xABno\xBB. Reemplazamos cada A por \xABno llueve\xBB. La regla sigue valiendo porque hicimos la misma sustituci\xF3n en los tres lugares."],["(p \\to \\neg p) \\to \\neg p","En l\xF3gica cl\xE1sica, \xABsi p, entonces q\xBB equivale a \xABno p o q\xBB. Al usar \xABno p\xBB como q, el par\xE9ntesis se puede escribir como \xABsi llueve, entonces no llueve\xBB."],["(p \\to \\neg p) \\to \\neg p","\xBFPor qu\xE9 funciona? Si lloviera, la condici\xF3n dir\xEDa que no llueve. Para que esa condici\xF3n sea cierta solo queda una posibilidad, que no llueva. As\xED llegamos al teorema 2.01."]],y=0;function M(){e("proofNumber").textContent="PASO "+(y+1)+"\u3000/\u3000"+f.length,katex.render(f[y][0],e("proofExpression"),{displayMode:!0}),e("proofWhy").textContent=f[y][1],e("proofPrev").disabled=!y,e("proofNext").textContent=y===3?"Reiniciar":"Siguiente paso \u2192"}e("proofPrev").onclick=()=>{y=Math.max(0,y-1),M()},e("proofNext").onclick=()=>{y=(y+1)%f.length,M()},M();let g=["Empez\xE1 sin hojas sueltas. Le\xE9 los puntos de izquierda a derecha.","Primera hoja. Queda una sin pareja.","Segunda hoja. La primera ya tiene compa\xF1era.","Tercera hoja. De nuevo queda una suelta.","Cuarta hoja. Otra pareja completa.","Casilla vac\xEDa. No sobr\xF3 ninguna hoja. La cantidad es par."],n=e("nextDot"),E=4;function P(c,S=E){E=S;let r=e("pairTape");r.dataset.step=c,r.dataset.count=S,Array.from(e("pairCells").children).forEach((z,B)=>{z.classList.toggle("active",B===c-1),z.textContent=B<S?"\u25CF":"",z.hidden=B>S}),e("tapeResult").textContent=c===4&&S===3?"Casilla vac\xEDa. Qued\xF3 una hoja sin pareja. Tres es impar.":g[c],n.textContent=c===S+1?"Reiniciar":c===S?"Leer el espacio vac\xEDo":"Leer una hoja \u2192",e("changeTape").textContent=S===4?"Probar con tres hojas":"Probar con cuatro hojas"}n.onclick=()=>P((Number(e("pairTape").dataset.step)+1)%(E+2)),e("changeTape").onclick=()=>P(0,E===4?3:4),P(0);function R(){let c=z=>e(z).classList.contains("onbit"),S=c("x1"),r=c("x2");e("signalMeaning").textContent=S&&r?"S\xED. Ambos montones ya est\xE1n en parejas. Al juntarlos, todas las hojas conservan su compa\xF1era.":(S||r?"Solo el mont\xF3n "+(S?"A":"B")+" est\xE1 listo. ":"Faltan las dos se\xF1ales. ")+"La luz de arriba indica si podemos usar ese argumento. Apagada no significa que la suma sea impar."}for(let c of["x1","x2"])e(c).addEventListener("click",R);R();function H(){A.forEach(c=>c.setAttribute("aria-pressed","false")),e("tip1950").textContent="",e("gameAnswer").hidden=!0}return{pair:t,combine:h,tape:P,signalText:R,resetGame:H,reveal:I}}var mP=Array.from({length:10},(e,A)=>Object.freeze({x:14*A,z:0,yaw:0})),Mt=mP[1].x-mP[0].x,nt=[.36,.456,.53,.63,.738,.842,1],Xo=e=>-20.1+e*3.83,Et=(e,A)=>{if(e===-1&&A===5)return{x:-2.82,z:Xo(A-1)+.09,yaw:Math.PI/2+.185};let i=A*7+e*2;return{x:e*(3.09+.14*Math.sin(i*3.31)),z:Xo(A-1)+.092*Math.cos(i*2.57),yaw:-e*Math.PI/2+.045*Math.sin(i*1.7)}};function Vf(e,A,i){let I=i+(A>0?6:0),s=65/60,t=[37,53,43,61][(A>0?2:0)+i-4],o=.46,h=t/s+o,f=h+2.8+I*1.72%4.8,y=e+1.83+I*4.97,M=Math.min(h,y%f),g=M<o?M*M/(2*o):M>h-o?h-o-(h-M)**2/(2*o):M-o/2;return{travel:Math.floor(y/f)*t+g*s,speed:Math.min(1,M/o,(h-M)/o)}}var On=["#pasillo-bombe","#fila-1","#fila-5","#fila-4","#fila-3","#laboratorio","#fila-2"],VP={origenes:.36,logica:.456,llull:.53,turing:.63,parada:.63,neurona:.738,bombe:.842,operators:.842,originSound:.842,imitacion:1,dartmouth:1,"ruta-corta":1,"fuentes-origenes":.36},mn=[{id:"llull",at:.53,x:2.82,z:Xo(0),yaw:-2.34,scale:.59,height:.658,distance:1.91,eye:1.42,tilt:-.113},{id:"turing",at:.63,x:-2.82,z:Xo(1),yaw:2.34,scale:.52,height:.865,distance:1.73,eye:1.4,tilt:-.14},{id:"neurona",at:.738,x:2.82,z:Xo(2),yaw:-2.34,scale:.73,height:.747,distance:2.16,eye:1.51,tilt:-.119},{id:"imitacion",at:1,x:1.83,z:-.99,yaw:-2.49,scale:.43,height:.79,distance:1.53,eye:1.55,tilt:-.278}],gt=[...mn,{id:"ruta-corta",at:1,x:-1.54,z:-1.41,yaw:2.67,scale:.62,height:.865}],Xf=(e,A)=>A>=4;function XP(e,A){let i=document.querySelector("#spots"),I=[],s=[];function t(){for(let H of e.slice(I.length)){let c=document.createElement("button");c.className="sceneLink",c.setAttribute("aria-label",H.label),c.innerHTML='<i aria-hidden="true"></i><b aria-hidden="true">+</b><span></span>',c.lastChild.textContent=H.label,c.onclick=()=>A(H,c),c.hidden=!0,i.append(c),I.push(c)}P=0,s.splice(0,s.length,...e.map((H,c)=>c).sort((H,c)=>Number(e[c].board)-Number(e[H].board)))}let o=[],h=null,f=!1,y=()=>{f=!1};i.addEventListener("pointerdown",()=>{f=!0}),window.addEventListener("pointerup",y),window.addEventListener("pointercancel",y),window.addEventListener("blur",()=>{y(),h=null});function M(H){if(!h)return 1/0;let c=h.x-H.start,S=h.y-H.y,r=Math.max(0,Math.min(1,(c*H.dx+S*H.dy)/(H.dx*H.dx+H.dy*H.dy||1)));return Math.min(Math.hypot(c-r*H.dx,S-r*H.dy),Math.hypot(Math.max(0,H.x-h.x,h.x-H.x-H.w),Math.max(0,Math.abs(S)-23)))}function g(H,c){h=H==null?null:{x:H,y:c}}function n(){return f||i.querySelector(":focus-visible")?!0:h?o.some(H=>M(H)<36):!1}let E=document.createElement("canvas").getContext("2d"),P=0;t();function R(H,c,S){I.length!==e.length&&t();let r=innerWidth<=820,z=r?12:13;P!==z&&(P=z,E.font="500 "+z+"px Arial",I.forEach((w,G)=>w.linkWidth=Math.ceil(E.measureText(e[G].label).width)+(r?51:58)));let B=!c&&e.some(w=>w.board&&w.show)?S():null;o.length=0;let C=H?document.querySelector("#cover").getBoundingClientRect():null,v=e.filter(w=>w.show&&(!H||w.id==="archivo"||w.id==="ceros")),Q=r?85:99,x=Math.min(innerHeight-(r?96:94),C&&r?C.top-29:1/0);s.forEach(w=>{let G=e[w],a=I[w];if(c||!G.show||H&&(!["archivo","ceros"].includes(G.id)||G.x<innerWidth*.49)){a.hidden||(a.hidden=!0);return}let F=a.linkWidth,D=C&&!r?innerWidth*.49:10,T=innerWidth-F-10;if(D>T||Q>x){a.hidden=!0;return}let Y=G.obj?.userData.laptop,b=G.id==="lean-server"&&G.v.z>-10,eA=G.board?G.id==="pizarra":b||(Y&&!H?G.v.x>0:G.x<innerWidth*.5),X;for(let p of[!1,!0]){let CA=p?!eA:eA,BA=G.board?28:Y?Math.max(38,G.width*1.65):b?Math.max(30,G.width*.43):G.id==="lean-server"?40:18,vA=G.x+(CA?-F-BA:BA);G.board&&B&&(vA=CA?Math.min(vA,B.left-F-8):Math.max(vA,B.right+8));let YA=Math.round(Math.max(D,Math.min(T,vA))),Ii=YA+(CA?F-21:21),gA=G.historical&&r?[-86,88,-145,150]:[0,-52,52,-104,104,-156,156];B&&G.board&&gA.push(B.top-31-G.y,B.bottom+31-G.y);for(let HA of gA){let j=Math.round(Math.max(Q,Math.min(x,G.y+HA))),_=B&&YA<B.right+3&&YA+F>B.left-3&&j+25>B.top&&j-25<B.bottom;if(v.some(V=>V.x>YA-11&&V.x<YA+F+11&&Math.abs(V.y-j)<30))continue;let IA=v.some(V=>V.obj?.userData.laptop&&Math.abs(V.y-j)<V.height*1.65+21&&V.x>YA-V.width*1.6&&V.x<YA+F+V.width*1.6),nA=(G.board&&(G.id==="zeta"&&HA<0||G.id==="primos"&&HA>0)?260:0)+Math.hypot(Ii-G.x,j-G.y)+(p?36:0)+(_?240:0)+(IA?175:0);X&&nA>=X.cost||o.some(V=>YA<V.x+V.w+7&&YA+F+7>V.x&&Math.abs(j-V.y)<50)||(X={x:YA,y:j,w:F,cost:nA,reversed:CA,start:Ii})}}if(!X){a.hidden=!0;return}let{x:hA,y:sA,start:yA,reversed:EA}=X;X.dx=G.x-yA,X.dy=G.y-sA,o.push(X);let jA=M(X);if(a.classList.toggle("near",jA<=36),a.classList.toggle("approaching",jA>36&&jA<76),a.hidden&&(a.hidden=!1),a.prevX===hA&&a.prevY===sA&&a.prevWidth===F&&a.prevSide===EA&&a.anchorX===G.x&&a.anchorY===G.y)return;Object.assign(a,{prevX:hA,prevY:sA,prevWidth:F,prevSide:EA,anchorX:G.x,anchorY:G.y}),a.classList.toggle("reversed",EA),a.style.cssText="left:"+hA+"px;top:"+(sA-23)+"px;width:"+F+"px";let GA=G.x-yA,xA=G.y-sA,Z=a.firstChild;Z.style.cssText="left:"+(yA-hA)+"px;width:"+Math.hypot(GA,xA)+"px;transform:rotate("+Math.atan2(xA,GA)+"rad)"})}return{buttons:I,layout:R,aim:g,locked:n}}var bi={answer:12.120816326530612,question:29.1265306122449,rule:38.373877551020406,mirror:53.76,link:78.68081632653062,waves:82.80816326530612,coda:108.85224489795918,piano:108.85224489795918,cues:[[5.33,2],[6.37,3],[7.52,4],[13.910816326530611,4],[18.520816326530614,8],[22.020816326530614,6]],end:121.93959183673469};var Gi=e=>document.getElementById(e),Zo=Gi("exhibit"),WP=Gi("waves"),Vn=Gi("lessonLine"),hs=Gi("lessonHint"),qP=Array.from(document.querySelectorAll("#lessonSteps button")),AS=hs.textContent,Wo="#b5edda",qo="#ffc27c",E8=(e,A,i,I=Wo,s=16)=>`<text x="${e}" y="${A}" fill="${I}" font-size="${s}" text-anchor="middle">${i}</text>`,Wn=e=>`<svg viewBox="0 0 360 204" aria-hidden="true">${e}</svg>`,_P=(e,A)=>`<circle class="appear" cx="${e}" cy="${A}" r="6" fill="${qo}"/>`,Xn="",Zn="",G8=0;function iS(e){let A=e===null?"?":e-3;return Wn(E8(61,43,"Entrada")+E8(180,43,"Restar 3")+E8(295,43,"Resultado")+E8(61,114,e??"?",qo,42)+E8(180,114,"3",Wo,39)+E8(295,114,A,qo,42)+E8(119,110,"\u2212","#8ba79d",30)+E8(237,110,"=","#8ba79d",30)+E8(180,172,e===3?"3 es un cero de esta regla":e===5?"5 \u2212 3 = 2":"\xBFQu\xE9 entrada devuelve cero?",Wo,18))}function IS(e){let A=zeros[G8].toFixed(4).replace(".",","),i='<path d="M42 102 H332 M42 10 V194" stroke="#75948a"/><path d="M150 14 V190" stroke="#79aa98" stroke-dasharray="3 5"/>',I=E8(30,108,"0")+E8(166,119,"\xBD")+E8(282,95,"Eje horizontal","#a4bdb5",13),s=(o,h)=>_P(150,h)+E8(86,h+5,o+A,qo,14)+E8(249,h+6,"zeta = 0",Wo,18),t=67*zeros[G8]/zeros[2];return Wn(i+I+(e>=1?s("+",102-t):"")+(e>=2?s("\u2212",102+t):""))}function eS(e){let A=curves[G8+1].map(([M,g],n)=>[M,g-curves[G8][n][1]]),i=Math.max(...A.map(([,M])=>Math.abs(M))),I=M=>26+(M-2)*8.2,s=M=>99-M*70/i,t=A.map(([M,g])=>I(M).toFixed(1)+","+s(g).toFixed(1)).join(" "),o=M=>Math.round(M*100),h=A.reduce((M,g,n)=>o(curves[G8][n][1])+o(g[1])!==o(curves[G8+1][n][1])?M:M<0||e*g[1]>e*A[M][1]?n:M,-1),[f,y]=A[h];if(e){let M=curves[G8][h][1],g=M+y,n=E=>E.toFixed(2).replace(".",",");hs.textContent="En ese punto, la estimaci\xF3n cambia de "+n(M)+" a "+n(g)+". La escalera blanca sigue igual."}return Wn('<path d="M20 99 H348" stroke="#82a49b"/>'+E8(11,104,"0")+`<polyline class="${e?"":"trace"}" pathLength="1" fill="none" stroke="${qo}" stroke-width="2" points="${t}"/>`+(e?_P(I(f),s(y)):"")+E8(180,194,e?(e>0?"Sumar ":"Restar ")+Math.abs(y).toFixed(2).replace(".",",")+" en x \u2248 "+f.toFixed(1).replace(".",","):"Correcci\xF3n del par "+(G8+1),Wo,15))}var sS={stairs:"La escalera sube en el 4 porque 4 = 2 \xD7 2. No sube en el 6 porque 6 = 2 \xD7 3 mezcla dos primos distintos.",rule:"Un cero es el n\xFAmero que hace que una regla devuelva cero. Prob\xE1 con la regla \xABrestar 3\xBB.",pair:"Dos entradas distintas de zeta dan el mismo resultado, cero. Una es el reflejo de la otra.",wave:"Las dos entradas del par aportan juntas una onda. Esta es la cantidad que cambia la estimaci\xF3n en cada posici\xF3n.",sum:"La curva naranja empieza con una estimaci\xF3n. Cada par a\xF1ade una correcci\xF3n. Compar\xE1 el resultado con la escalera blanca."};function V8(e,A=""){let i=e+A+":"+G8;if(Xn===i)return;Xn=i,Zn=e;let I=e==="sum"||e==="stairs";Zo.hidden=I,Gi("partitura").classList.toggle("explaining",!I),WP.style.visibility=I?"visible":"hidden",Gi("waveLegend").style.visibility=I?"visible":"hidden",Gi("scoreTime").style.visibility=I?"visible":"hidden",Gi("pairControls").hidden=!I,qP.forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.view===e))),Vn.textContent=sS[e],hs.textContent=I?AS:"";let s="";e==="rule"?(s=iS(A),hs.textContent=A===3?"La entrada es 3. El resultado es 0. Por eso llamamos \xABcero\xBB al 3.":A===null?"Buscamos una entrada que nos deje justo en cero.":"Al restarle 3 al 5 queda 2. Prob\xE1 ahora con el 3. \xBFQu\xE9 cambia?"):e==="pair"?(s=IS(A),A<2&&(Vn.textContent="Cada entrada de zeta ocupa un lugar en el mapa. Primero avanzamos hacia la derecha y despu\xE9s subimos o bajamos."),hs.textContent=A===0?"La regla cambi\xF3. Ahora usamos zeta en lugar de restar tres.":A===1?"La primera coordenada es \xBD. La segunda indica cu\xE1nto subimos. El resultado es cero.":"Las alturas est\xE1n redondeadas. Cambia el signo de la altura, pero el resultado sigue siendo cero."):e==="wave"?(A||(hs.textContent="Arriba del eje, la correcci\xF3n es positiva. Debajo, es negativa. La altura est\xE1 ampliada para ver mejor la onda."),s=eS(A)):e==="sum"&&(hs.textContent="Con pocos pares se ve la tendencia. Con m\xE1s pares aparecen detalles de los saltos, aunque la aproximaci\xF3n sigue siendo imperfecta."),Zo.innerHTML=s,Zo.setAttribute("aria-label",Vn.textContent+" "+Zo.textContent),Gi("trySign").hidden=e!=="wave",Gi("tryRule").hidden=e!=="rule",Gi("tryPair").hidden=e!=="pair"&&e!=="wave";for(let t of Gi("tryPair").children)t.setAttribute("aria-pressed",String(Number(t.value)===G8));for(let t of["tryRule","trySign"])for(let o of Gi(t).children)o.setAttribute("aria-pressed",String(Number(o.value)===A));I||(Gi("keyName").textContent=e==="rule"?"Restar tres":"Par "+(G8+1))}function ZP(e){cancel(),e!=="wave"&&e!=="pair"&&(G8=0),V8(e,{rule:5,pair:2,wave:1}[e]);let A=Gi("readerBody"),I=Gi("lessonSteps").getBoundingClientRect().top-A.getBoundingClientRect().top-76;Math.abs(I)>8&&A.scrollBy({top:I,behavior:reduced.matches?"instant":"smooth"}),(e==="sum"||e==="stairs")&&(Gi("pairs").value=e==="sum"?50:0,waves())}function $P(e){if(e<bi.rule)return V8("stairs");if(e<bi.mirror)return V8("rule",e<bi.rule+3.87?null:e<bi.rule+7.94?5:3);if(e<bi.waves)return V8("pair",e<bi.mirror+8.76?0:e<bi.mirror+18.42?1:2);let A=e-bi.waves;if(A>=10.2&&A<19.23)return V8("wave",A<13.57?0:A<16.91?1:-1);V8("sum");let i=A<19.23?0:Math.min(50,1+Math.floor(49*(A-19.23)/6.5));+Gi("pairs").value!==i&&(Gi("pairs").value=i,waves())}function Ac(e){for(let A of qP)A.onclick=()=>{e(),Xn="",ZP(A.dataset.view)};for(let A of Gi("tryRule").children)A.onclick=()=>{e(),V8("rule",Number(A.value))};for(let A of Gi("tryPair").children)A.onclick=()=>{e(),G8=Number(A.value),V8(Zn,Zn==="pair"?2:1)};for(let A of Gi("trySign").children)A.onclick=()=>{e(),V8("wave",Number(A.value))};WP.addEventListener("plotted",()=>{let A=Number(Gi("pairs").value);Gi("waveLegend").lastElementChild.textContent=A?"\u2501 "+A+(A===1?" par":" pares"):"\u2501 Estimaci\xF3n inicial"}),Gi("playScore").addEventListener("click",()=>{Zo.hidden||ZP("stairs")});for(let A of["pairs","sum"])Gi(A).addEventListener(A==="pairs"?"input":"click",()=>V8("sum"));V8("stairs")}function qn(){G8=0,V8("stairs")}var ic={logica:{answer:5.530612244897959,end:37.4},bombe:{answer:4.485714285714286,end:36.04163265306122}};var DI={riemann:{answer:10.80734693877551,end:24.44326530612245},primos:{answer:5.191020408163265,end:27.786938775510205},zeta:{answer:7.280816326530612,end:37.79183673469388},ceros:{answer:4.328979591836735,end:31.15673469387755},archivo:{answer:5.6873469387755105,end:35.72816326530612},consecuencias:{answer:6.000816326530612,end:33.56},"lean-server":{answer:6.157551020408163,end:35.96326530612245},origenes:{answer:3.9893877551020407,end:18.748571428571427},dartmouth:{answer:3.9893877551020407,end:34.57877551020408},neurona:{answer:3.5191836734693878,end:30.268571428571427},turing:{answer:4.642448979591837,end:38.83673469387755},llull:{answer:5.347755102040816,end:34.42204081632653}};Object.assign(DI,ic,mf);var fs=.41600000000000004,ve=.094,_n=.736-ve,_o=[],Pt=[];for(let e of[-1,1]){for(let A of[-1,1])_o.push({x:1.433*e,z:fs*A});Pt.push({axis:"x",x:0,z:e*fs,w:2*1.433-.074,d:.041}),Pt.push({axis:"z",x:e*1.433,z:0,w:.041,d:2*fs-.074})}var Ic=2*1.433-.074;function Q8(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}var Zf=Q8(331),ct=7,tS=new Set(["-1:0:1","-1:1:0","1:2:0","-1:4:0","1:5:1"]),$n=(e,A,i)=>!tS.has([e,A,i].join(":")),Ht=(e,A,i)=>$n(e,A,i)||e===1&&A===5&&i===1,A0=(e,A)=>Array.from({length:ct},(i,I)=>Ht(e,I,A)?2**I:0).reduce((i,I)=>i+I,0),we=5.84,l8=-25.5,Le=.91,AE=[],iE=[],IE=[],oI=(e,A,i,I,s,t,o)=>IE.push([e,A,i,I,s,t,o]);function Wf(e,A,i,I){iE.push([e,A,i,I]),oI(e,i/2,A,.55*I,i,.47*I,2)}var eE=new Map([["1:0","ceros"],["-1:2","zeta"],["1:4","ondas"],["-1:5","archivo"],["1:6","consecuencias"]]);function sc(e,A,i){return i!==0?"none":eE.has(e+":"+A)?"open":e===-1&&A===0||e===1&&A===3?"closed":"none"}for(let e of[-1,1]){for(let A=0;A<ct;A++){let i=-4.5-3*A;AE.push({side:e,z:i,i:A}),oI(e*2.51,.78-.044/2,i,3.08,.044,1.02,1);for(let I of Pt)oI(e*2.51+I.x,.736-ve/2,i+I.z,I.w,ve,I.d,1);for(let I of _o)oI(e*2.51+I.x,.736/2,i+I.z,.074,.736,.074,1);for(let I of[1.82,3.24])oI(e*I,1.09,i+.74,.37,.63,.28,1)}for(let A=0;A<25;A++){let i=e*(4.71+Zf()*.09),I=-2.55-A*.98,s=1.25+Math.pow(Zf(),1.33)*4.65;(e<0||I>l8+1.25)&&Wf(i,I,s,.89)}for(let A=0;A<7;A++){if(A===0&&e===-1)continue;let i=-5.68-3*A,I=1.53+Zf()*3.42;Wf(e*3.78,i,I,.78),Wf(e*2.88,i-.07,I*.41,.71),(A===0&&e===1||A===2||A===4)&&Wf(1.84*e,i,A===0?3.27:2.12+Zf()*1.27,.83)}for(let A=0;A<=10;A++)oI(5.67*e,3,-3*A,.66,6.3,.49,3)}oI(-1.94,1.74,-6.23,2.12,1.35,.1,1);oI(0,1.07,-27,3.415,2.14,.92,1);oI(1.05,.53,-5.79,.54,1.05,.74,1);for(let e of[-1,1])oI(5.94,1.06,l8+e*.985,.12,2.12,1.03,3);oI(5.94,4.54,l8,.12,4.84,3,3);var Ge={horizonte:"assets/horizonte.webp",traceria:"assets/traceria.webp",orfebreria:"assets/orfebreria.webp","puerta-patina":"assets/puerta-patina.webp","kentia-folios":"assets/kentia-folios.webp",bastidor:"assets/bastidor.webp","pizarra-nogal":"assets/pizarra-nogal.webp","mesa-materiales":"assets/mesa-materiales.webp","nogal-vertical":"assets/nogal-vertical.webp"};var O={};_9(O,{ACESFilmicToneMapping:()=>en,AddEquation:()=>qe,AddOperation:()=>Qg,AdditiveAnimationBlendMode:()=>Pn,AdditiveBlending:()=>XM,AgXToneMapping:()=>tn,AlphaFormat:()=>En,AlwaysCompare:()=>kg,AlwaysDepth:()=>xs,AlwaysStencilFunc:()=>Lg,AmbientLight:()=>vh,AnimationAction:()=>Yh,AnimationClip:()=>Ze,AnimationLoader:()=>hM,AnimationMixer:()=>RM,AnimationObjectGroup:()=>SM,AnimationUtils:()=>oM,ArcCurve:()=>m0,ArrayCamera:()=>Kh,ArrowHelper:()=>uM,AttachedBindMode:()=>Ny,Audio:()=>Fh,AudioAnalyser:()=>zM,AudioContext:()=>zo,AudioListener:()=>cM,AudioLoader:()=>gM,AxesHelper:()=>bM,BackSide:()=>z8,BasicDepthPacking:()=>vg,BasicShadowMap:()=>RH,BatchedMesh:()=>Y0,BezierInterpolant:()=>Ch,Bone:()=>Xt,BooleanKeyframeTrack:()=>TI,Box2:()=>lh,Box3:()=>qi,Box3Helper:()=>NM,BoxGeometry:()=>Oe,BoxHelper:()=>jM,BufferAttribute:()=>Si,BufferGeometry:()=>si,BufferGeometryLoader:()=>Uh,ByteType:()=>fn,Cache:()=>gI,Camera:()=>Ys,CameraHelper:()=>lM,CanvasTexture:()=>Wt,CapsuleGeometry:()=>u0,CatmullRomCurve3:()=>V0,CineonToneMapping:()=>In,CircleGeometry:()=>b0,ClampToEdgeWrapping:()=>o8,Clock:()=>vM,Color:()=>TA,ColorKeyframeTrack:()=>Eo,ColorManagement:()=>yi,Compatibility:()=>hz,CompressedArrayTexture:()=>IM,CompressedCubeTexture:()=>eM,CompressedTexture:()=>Us,CompressedTextureLoader:()=>fM,ConeGeometry:()=>$t,ConstantAlphaFactor:()=>Sg,ConstantColorFactor:()=>Hg,Controls:()=>OM,CubeCamera:()=>Dh,CubeDepthTexture:()=>d0,CubeReflectionMapping:()=>rI,CubeRefractionMapping:()=>ye,CubeTexture:()=>pe,CubeTextureLoader:()=>yM,CubeUVReflectionMapping:()=>Ns,CubicBezierCurve:()=>Ao,CubicBezierCurve3:()=>X0,CubicInterpolant:()=>Sh,CullFaceBack:()=>VM,CullFaceFront:()=>Ag,CullFaceFrontBack:()=>SH,CullFaceNone:()=>$E,Curve:()=>k8,CurvePath:()=>W0,CustomBlending:()=>Ig,CustomToneMapping:()=>sn,CylinderGeometry:()=>_t,Cylindrical:()=>LM,Data3DTexture:()=>Ie,DataArrayTexture:()=>ws,DataTexture:()=>h8,DataTextureLoader:()=>MM,DataUtils:()=>Oy,DecrementStencilOp:()=>lH,DecrementWrapStencilOp:()=>NH,DefaultLoadingManager:()=>Ng,DepthFormat:()=>PI,DepthStencilFormat:()=>Me,DepthTexture:()=>zI,DetachedBindMode:()=>rg,DirectionalLight:()=>Jh,DirectionalLightHelper:()=>YM,DiscreteInterpolant:()=>Rh,DodecahedronGeometry:()=>p0,DoubleSide:()=>b8,DstAlphaFactor:()=>ng,DstColorFactor:()=>gg,DynamicCopyUsage:()=>iz,DynamicDrawUsage:()=>ZH,DynamicReadUsage:()=>_H,EdgesGeometry:()=>O0,EllipseCurve:()=>Ds,EqualCompare:()=>Ug,EqualDepth:()=>B0,EqualStencilFunc:()=>pH,EquirectangularReflectionMapping:()=>Co,EquirectangularRefractionMapping:()=>Qo,Euler:()=>$8,EventDispatcher:()=>K8,ExternalTexture:()=>qt,ExtrudeGeometry:()=>Ah,FileLoader:()=>AI,Float16BufferAttribute:()=>qy,Float32BufferAttribute:()=>NA,FloatType:()=>H8,Fog:()=>a0,FogExp2:()=>G0,FramebufferTexture:()=>iM,FrontSide:()=>iI,Frustum:()=>FI,FrustumArray:()=>T0,GLBufferAttribute:()=>xM,GLSL1:()=>ez,GLSL3:()=>cn,GreaterCompare:()=>Dg,GreaterDepth:()=>J0,GreaterEqualCompare:()=>Jf,GreaterEqualDepth:()=>x0,GreaterEqualStencilFunc:()=>XH,GreaterStencilFunc:()=>mH,GridHelper:()=>FM,Group:()=>Ae,HTMLTexture:()=>sM,HalfFloatType:()=>eI,HemisphereLight:()=>rh,HemisphereLightHelper:()=>kM,IcosahedronGeometry:()=>ih,ImageBitmapLoader:()=>EM,ImageLoader:()=>We,ImageUtils:()=>L0,IncrementStencilOp:()=>YH,IncrementWrapStencilOp:()=>jH,InstancedBufferAttribute:()=>te,InstancedBufferGeometry:()=>ah,InstancedInterleavedBuffer:()=>BM,InstancedMesh:()=>F0,Int16BufferAttribute:()=>Zy,Int32BufferAttribute:()=>Wy,Int8BufferAttribute:()=>my,IntType:()=>Nh,InterleavedBuffer:()=>as,InterleavedBufferAttribute:()=>be,Interpolant:()=>he,InterpolateBezier:()=>dy,InterpolateDiscrete:()=>jt,InterpolateLinear:()=>w0,InterpolateSmooth:()=>c0,InterpolationSamplingMode:()=>oz,InterpolationSamplingType:()=>tz,InvertStencilOp:()=>dH,KeepStencilOp:()=>H0,KeyframeTrack:()=>J8,LOD:()=>D0,LatheGeometry:()=>Ih,Layers:()=>Ls,LessCompare:()=>ag,LessDepth:()=>r0,LessEqualCompare:()=>xf,LessEqualDepth:()=>Js,LessEqualStencilFunc:()=>OH,LessStencilFunc:()=>bH,Light:()=>RI,LightProbe:()=>Lh,LightShadow:()=>Ts,Line:()=>HI,Line3:()=>aM,LineBasicMaterial:()=>e8,LineCurve:()=>io,LineCurve3:()=>Z0,LineDashedMaterial:()=>zh,LineLoop:()=>l0,LineSegments:()=>u8,LinearFilter:()=>ri,LinearInterpolant:()=>no,LinearMipMapLinearFilter:()=>xH,LinearMipMapNearestFilter:()=>BH,LinearMipmapLinearFilter:()=>BI,LinearMipmapNearestFilter:()=>ro,LinearSRGBColorSpace:()=>Ne,LinearToneMapping:()=>$M,LinearTransfer:()=>dt,Loader:()=>f8,LoaderUtils:()=>Ho,LoadingManager:()=>Po,LoopOnce:()=>Bg,LoopPingPong:()=>Jg,LoopRepeat:()=>xg,MOUSE:()=>HH,Material:()=>Vi,MaterialBlending:()=>CH,MaterialLoader:()=>Gh,MathUtils:()=>cz,Matrix2:()=>GM,Matrix3:()=>ei,Matrix4:()=>$A,MaxEquation:()=>og,Mesh:()=>Ji,MeshBasicMaterial:()=>cI,MeshDepthMaterial:()=>Xe,MeshDistanceMaterial:()=>Mo,MeshLambertMaterial:()=>ch,MeshMatcapMaterial:()=>Hh,MeshNormalMaterial:()=>Ph,MeshPhongMaterial:()=>Eh,MeshPhysicalMaterial:()=>nh,MeshStandardMaterial:()=>yo,MeshToonMaterial:()=>gh,MinEquation:()=>tg,MirroredRepeatWrapping:()=>je,MixOperation:()=>Cg,MultiplyBlending:()=>WM,MultiplyOperation:()=>Ro,NearestFilter:()=>Ti,NearestMipMapLinearFilter:()=>rH,NearestMipMapNearestFilter:()=>QH,NearestMipmapLinearFilter:()=>ds,NearestMipmapNearestFilter:()=>hn,NeutralToneMapping:()=>on,NeverCompare:()=>Gg,NeverDepth:()=>Q0,NeverStencilFunc:()=>uH,NoBlending:()=>QI,NoColorSpace:()=>jI,NoNormalPacking:()=>DH,NoToneMapping:()=>II,NormalAnimationBlendMode:()=>Bf,NormalBlending:()=>js,NormalGAPacking:()=>kH,NormalRGPacking:()=>KH,NotEqualCompare:()=>Kg,NotEqualDepth:()=>v0,NotEqualStencilFunc:()=>VH,NumberKeyframeTrack:()=>ks,Object3D:()=>Pi,ObjectLoader:()=>nM,ObjectSpaceNormalMap:()=>wg,OctahedronGeometry:()=>oo,OneFactor:()=>fg,OneMinusConstantAlphaFactor:()=>Rg,OneMinusConstantColorFactor:()=>zg,OneMinusDstAlphaFactor:()=>Eg,OneMinusDstColorFactor:()=>Pg,OneMinusSrcAlphaFactor:()=>_M,OneMinusSrcColorFactor:()=>Mg,OrthographicCamera:()=>CI,PCFShadowMap:()=>So,PCFSoftShadowMap:()=>ig,PMREMGenerator:()=>af,Path:()=>me,PerspectiveCamera:()=>Oi,Plane:()=>W8,PlaneGeometry:()=>SI,PlaneHelper:()=>dM,PointLight:()=>xh,PointLightHelper:()=>KM,Points:()=>j0,PointsMaterial:()=>Zt,PolarGridHelper:()=>TM,PolyhedronGeometry:()=>oe,PositionalAudio:()=>HM,PropertyBinding:()=>zi,PropertyMixer:()=>Th,QuadraticBezierCurve:()=>Io,QuadraticBezierCurve3:()=>eo,Quaternion:()=>i8,QuaternionKeyframeTrack:()=>Fs,QuaternionLinearInterpolant:()=>Qh,R11_EAC_Format:()=>$h,RED_GREEN_RGTC2_Format:()=>Go,RED_RGTC1_Format:()=>Cf,REVISION:()=>_E,RG11_EAC_Format:()=>Lo,RGBADepthPacking:()=>GH,RGBAFormat:()=>I8,RGBAIntegerFormat:()=>Oh,RGBA_ASTC_10x10_Format:()=>Pf,RGBA_ASTC_10x5_Format:()=>nf,RGBA_ASTC_10x6_Format:()=>Ef,RGBA_ASTC_10x8_Format:()=>gf,RGBA_ASTC_12x10_Format:()=>cf,RGBA_ASTC_12x12_Format:()=>Hf,RGBA_ASTC_4x4_Format:()=>ef,RGBA_ASTC_5x4_Format:()=>sf,RGBA_ASTC_5x5_Format:()=>tf,RGBA_ASTC_6x5_Format:()=>of,RGBA_ASTC_6x6_Format:()=>hf,RGBA_ASTC_8x5_Format:()=>ff,RGBA_ASTC_8x6_Format:()=>yf,RGBA_ASTC_8x8_Format:()=>Mf,RGBA_BPTC_Format:()=>zf,RGBA_ETC2_EAC_Format:()=>_h,RGBA_PVRTC_2BPPV1_Format:()=>Zh,RGBA_PVRTC_4BPPV1_Format:()=>Xh,RGBA_S3TC_DXT1_Format:()=>Jo,RGBA_S3TC_DXT3_Format:()=>vo,RGBA_S3TC_DXT5_Format:()=>wo,RGBDepthPacking:()=>aH,RGBFormat:()=>gn,RGBIntegerFormat:()=>JH,RGB_BPTC_SIGNED_Format:()=>Sf,RGB_BPTC_UNSIGNED_Format:()=>Rf,RGB_ETC1_Format:()=>Wh,RGB_ETC2_Format:()=>qh,RGB_PVRTC_2BPPV1_Format:()=>Vh,RGB_PVRTC_4BPPV1_Format:()=>mh,RGB_S3TC_DXT1_Format:()=>xo,RGDepthPacking:()=>UH,RGFormat:()=>ne,RGIntegerFormat:()=>ph,RawShaderMaterial:()=>fo,Ray:()=>se,Raycaster:()=>JM,RectAreaLight:()=>wh,RedFormat:()=>bh,RedIntegerFormat:()=>Bo,ReinhardToneMapping:()=>An,RenderObjectRefreshType:()=>fz,RenderTarget:()=>pt,RenderTarget3D:()=>CM,RepeatWrapping:()=>le,ReplaceStencilOp:()=>TH,ReverseSubtractEquation:()=>sg,RingGeometry:()=>eh,SIGNED_R11_EAC_Format:()=>Af,SIGNED_RED_GREEN_RGTC2_Format:()=>rf,SIGNED_RED_RGTC1_Format:()=>Qf,SIGNED_RG11_EAC_Format:()=>If,SRGBColorSpace:()=>B8,SRGBTransfer:()=>ci,Scene:()=>ee,ShaderChunk:()=>oi,ShaderLib:()=>xI,ShaderMaterial:()=>Xi,ShadowMaterial:()=>Mh,Shape:()=>Ve,ShapeGeometry:()=>sh,ShapePath:()=>pM,ShapeUtils:()=>_8,ShortType:()=>yn,Skeleton:()=>k0,SkeletonHelper:()=>DM,SkinnedMesh:()=>K0,Source:()=>uy,Sphere:()=>mi,SphereGeometry:()=>ho,Spherical:()=>wM,SphericalHarmonics3:()=>co,SplineCurve:()=>so,SpotLight:()=>Bh,SpotLightHelper:()=>UM,Sprite:()=>U0,SpriteMaterial:()=>Vt,SrcAlphaFactor:()=>qM,SrcAlphaSaturateFactor:()=>cg,SrcColorFactor:()=>yg,StaticCopyUsage:()=>Az,StaticDrawUsage:()=>vf,StaticReadUsage:()=>qH,StereoCamera:()=>PM,StreamCopyUsage:()=>Iz,StreamDrawUsage:()=>WH,StreamReadUsage:()=>$H,StringKeyframeTrack:()=>YI,SubtractEquation:()=>eg,SubtractiveBlending:()=>ZM,TOUCH:()=>zH,TangentSpaceNormalMap:()=>lI,TetrahedronGeometry:()=>th,Texture:()=>Di,TextureLoader:()=>fe,TextureSource:()=>q8,TextureUtils:()=>mM,Timer:()=>kh,TimestampQuery:()=>sz,TorusGeometry:()=>oh,TorusKnotGeometry:()=>hh,Triangle:()=>EI,TriangleFanDrawMode:()=>LH,TriangleStripDrawMode:()=>wH,TrianglesDrawMode:()=>vH,TubeGeometry:()=>fh,UVMapping:()=>jh,Uint16BufferAttribute:()=>Ot,Uint32BufferAttribute:()=>mt,Uint8BufferAttribute:()=>Vy,Uint8ClampedBufferAttribute:()=>Xy,Uniform:()=>QM,UniformsGroup:()=>rM,UniformsLib:()=>kA,UniformsUtils:()=>jg,UnsignedByteType:()=>v8,UnsignedInt101111Type:()=>nn,UnsignedInt248Type:()=>bs,UnsignedInt5999Type:()=>Mn,UnsignedIntType:()=>p8,UnsignedShort4444Type:()=>dh,UnsignedShort5551Type:()=>uh,UnsignedShortType:()=>us,VSMShadowMap:()=>ls,Vector2:()=>cA,Vector3:()=>k,Vector4:()=>Ri,VectorKeyframeTrack:()=>go,VideoFrameTexture:()=>AM,VideoTexture:()=>N0,WebGL3DRenderTarget:()=>py,WebGLArrayRenderTarget:()=>by,WebGLCoordinateSystem:()=>D8,WebGLCubeRenderTarget:()=>Uf,WebGLRenderTarget:()=>ji,WebGLRenderer:()=>Df,WebGLUtils:()=>$z,WebGPUCoordinateSystem:()=>de,WebXRController:()=>Gs,WireframeGeometry:()=>yh,WrapAroundEnding:()=>Nt,ZeroCurvatureEnding:()=>Te,ZeroFactor:()=>hg,ZeroSlopeEnding:()=>Ye,ZeroStencilOp:()=>FH,createCanvasElement:()=>Fg,error:()=>ZA,getConsoleFunction:()=>nz,log:()=>bt,setConsoleFunction:()=>Mz,warn:()=>UA,warnOnce:()=>kI});var _E="186",HH={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},zH={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$E=0,VM=1,Ag=2,SH=3,RH=0,So=1,ig=2,ls=3,iI=0,z8=1,b8=2,QI=0,js=1,XM=2,ZM=3,WM=4,Ig=5,CH=6,qe=100,eg=101,sg=102,tg=103,og=104,hg=200,fg=201,yg=202,Mg=203,qM=204,_M=205,ng=206,Eg=207,gg=208,Pg=209,cg=210,Hg=211,zg=212,Sg=213,Rg=214,Q0=0,xs=1,r0=2,Js=3,B0=4,x0=5,J0=6,v0=7,Ro=0,Cg=1,Qg=2,II=0,$M=1,An=2,In=3,en=4,sn=5,tn=6,on=7,Ny="attached",rg="detached",jh=300,rI=301,ye=302,Co=303,Qo=304,Ns=306,le=1e3,o8=1001,je=1002,Ti=1003,hn=1004,QH=1004,ds=1005,rH=1005,ri=1006,ro=1007,BH=1007,BI=1008,xH=1008,v8=1009,fn=1010,yn=1011,us=1012,Nh=1013,p8=1014,H8=1015,eI=1016,dh=1017,uh=1018,bs=1020,Mn=35902,nn=35899,En=1021,gn=1022,I8=1023,PI=1026,Me=1027,bh=1028,Bo=1029,ne=1030,ph=1031,JH=1032,Oh=1033,xo=33776,Jo=33777,vo=33778,wo=33779,mh=35840,Vh=35841,Xh=35842,Zh=35843,Wh=36196,qh=37492,_h=37496,$h=37488,Af=37489,Lo=37490,If=37491,ef=37808,sf=37809,tf=37810,of=37811,hf=37812,ff=37813,yf=37814,Mf=37815,nf=37816,Ef=37817,gf=37818,Pf=37819,cf=37820,Hf=37821,zf=36492,Sf=36494,Rf=36495,Cf=36283,Qf=36284,Go=36285,rf=36286,Bg=2200,xg=2201,Jg=2202,jt=2300,w0=2301,c0=2302,dy=2303,Te=2400,Ye=2401,Nt=2402,Bf=2500,Pn=2501,vH=0,wH=1,LH=2,vg=3200,GH=3201,aH=3202,UH=3203,lI=0,wg=1,jI="",B8="srgb",Ne="srgb-linear",dt="linear",ci="srgb",DH="",KH="rg",kH="ga",FH=0,H0=7680,TH=7681,YH=7682,lH=7683,jH=34055,NH=34056,dH=5386,uH=512,bH=513,pH=514,OH=515,mH=516,VH=517,XH=518,Lg=519,Gg=512,ag=513,Ug=514,xf=515,Dg=516,Kg=517,Jf=518,kg=519,vf=35044,ZH=35048,WH=35040,qH=35045,_H=35049,$H=35041,Az=35046,iz=35050,Iz=35042,ez="100",cn="300 es",D8=2e3,de=2001,sz={COMPUTE:"compute",RENDER:"render"},tz={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},oz={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},hz={TEXTURE_COMPARE:"depthTextureCompare"},fz={NONE:0,SHARED:1,FULL:2};function oS(e){for(let A=e.length-1;A>=0;--A)if(e[A]>=65535)return!0;return!1}var hS={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Yt(e,A){return new hS[e](A)}function yz(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ut(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Fg(){let e=ut("canvas");return e.style.display="block",e}var tc={},ue=null;function Mz(e){ue=e}function nz(){return ue}function bt(...e){let A="THREE."+e.shift();ue?ue("log",A,...e):console.log(A,...e)}function Ez(e){let A=e[0];if(typeof A=="string"&&A.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function UA(...e){e=Ez(e);let A="THREE."+e.shift();if(ue)ue("warn",A,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(A)):console.warn(A,...e)}}function ZA(...e){e=Ez(e);let A="THREE."+e.shift();if(ue)ue("error",A,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(A)):console.error(A,...e)}}function kI(...e){let A=e.join(" ");A in tc||(tc[A]=!0,UA(...e))}function gz(e,A,i){return new Promise(function(I,s){function t(){switch(e.clientWaitSync(A,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(t,i);break;default:I()}}setTimeout(t,i)})}var Pz={[Q0]:xs,[r0]:J0,[B0]:v0,[Js]:x0,[xs]:Q0,[J0]:r0,[v0]:B0,[x0]:Js},K8=class{addEventListener(A,i){this._listeners===void 0&&(this._listeners={});let I=this._listeners;I[A]===void 0&&(I[A]=[]),I[A].indexOf(i)===-1&&I[A].push(i)}hasEventListener(A,i){let I=this._listeners;return I===void 0?!1:I[A]!==void 0&&I[A].indexOf(i)!==-1}removeEventListener(A,i){let I=this._listeners;if(I===void 0)return;let s=I[A];if(s!==void 0){let t=s.indexOf(i);t!==-1&&s.splice(t,1)}}dispatchEvent(A){let i=this._listeners;if(i===void 0)return;let I=i[A.type];if(I!==void 0){A.target=this;let s=I.slice(0);for(let t=0,o=s.length;t<o;t++)s[t].call(this,A);A.target=null}}},g8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oc=1234567,Bs=Math.PI/180,vs=180/Math.PI;function d8(){let e=Math.random()*4294967295|0,A=Math.random()*4294967295|0,i=Math.random()*4294967295|0,I=Math.random()*4294967295|0;return(g8[e&255]+g8[e>>8&255]+g8[e>>16&255]+g8[e>>24&255]+"-"+g8[A&255]+g8[A>>8&255]+"-"+g8[A>>16&15|64]+g8[A>>24&255]+"-"+g8[i&63|128]+g8[i>>8&255]+"-"+g8[i>>16&255]+g8[i>>24&255]+g8[I&255]+g8[I>>8&255]+g8[I>>16&255]+g8[I>>24&255]).toLowerCase()}function ii(e,A,i){return Math.max(A,Math.min(i,e))}function Tg(e,A){return(e%A+A)%A}function fS(e,A,i,I,s){return I+(e-A)*(s-I)/(i-A)}function yS(e,A,i){return e!==A?(i-e)/(A-e):0}function z0(e,A,i){return(1-i)*e+i*A}function MS(e,A,i,I){return z0(e,A,1-Math.exp(-i*I))}function nS(e,A=1){return A-Math.abs(Tg(e,A*2)-A)}function ES(e,A,i){return e<=A?0:e>=i?1:(e=(e-A)/(i-A),e*e*(3-2*e))}function gS(e,A,i){return e<=A?0:e>=i?1:(e=(e-A)/(i-A),e*e*e*(e*(e*6-15)+10))}function PS(e,A){return e+Math.floor(Math.random()*(A-e+1))}function cS(e,A){return e+Math.random()*(A-e)}function HS(e){return e*(.5-Math.random())}function zS(e){e!==void 0&&(oc=e);let A=oc+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function SS(e){return e*Bs}function RS(e){return e*vs}function CS(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function QS(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function rS(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function BS(e,A,i,I,s){let t=Math.cos,o=Math.sin,h=t(i/2),f=o(i/2),y=t((A+I)/2),M=o((A+I)/2),g=t((A-I)/2),n=o((A-I)/2),E=t((I-A)/2),P=o((I-A)/2);switch(s){case"XYX":e.set(h*M,f*g,f*n,h*y);break;case"YZY":e.set(f*n,h*M,f*g,h*y);break;case"ZXZ":e.set(f*g,f*n,h*M,h*y);break;case"XZX":e.set(h*M,f*P,f*E,h*y);break;case"YXY":e.set(f*E,h*M,f*P,h*y);break;case"ZYZ":e.set(f*P,f*E,h*M,h*y);break;default:UA("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function x8(e,A){switch(A.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ti(e,A){switch(A.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var cz={DEG2RAD:Bs,RAD2DEG:vs,generateUUID:d8,clamp:ii,euclideanModulo:Tg,mapLinear:fS,inverseLerp:yS,lerp:z0,damp:MS,pingpong:nS,smoothstep:ES,smootherstep:gS,randInt:PS,randFloat:cS,randFloatSpread:HS,seededRandom:zS,degToRad:SS,radToDeg:RS,isPowerOfTwo:CS,ceilPowerOfTwo:QS,floorPowerOfTwo:rS,setQuaternionFromProperEuler:BS,normalize:ti,denormalize:x8},cA=class e{static{e.prototype.isVector2=!0}constructor(A=0,i=0){this.x=A,this.y=i}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,i){return this.x=A,this.y=i,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,i){switch(A){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,i){return this.x=A.x+i.x,this.y=A.y+i.y,this}addScaledVector(A,i){return this.x+=A.x*i,this.y+=A.y*i,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,i){return this.x=A.x-i.x,this.y=A.y-i.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let i=this.x,I=this.y,s=A.elements;return this.x=s[0]*i+s[3]*I+s[6],this.y=s[1]*i+s[4]*I+s[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,i){return this.x=ii(this.x,A.x,i.x),this.y=ii(this.y,A.y,i.y),this}clampScalar(A,i){return this.x=ii(this.x,A,i),this.y=ii(this.y,A,i),this}clampLength(A,i){let I=this.length();return this.divideScalar(I||1).multiplyScalar(ii(I,A,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let i=Math.sqrt(this.lengthSq()*A.lengthSq());if(i===0)return Math.PI/2;let I=this.dot(A)/i;return Math.acos(ii(I,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let i=this.x-A.x,I=this.y-A.y;return i*i+I*I}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,i){return this.x+=(A.x-this.x)*i,this.y+=(A.y-this.y)*i,this}lerpVectors(A,i,I){return this.x=A.x+(i.x-A.x)*I,this.y=A.y+(i.y-A.y)*I,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,i=0){return this.x=A[i],this.y=A[i+1],this}toArray(A=[],i=0){return A[i]=this.x,A[i+1]=this.y,A}fromBufferAttribute(A,i){return this.x=A.getX(i),this.y=A.getY(i),this}rotateAround(A,i){let I=Math.cos(i),s=Math.sin(i),t=this.x-A.x,o=this.y-A.y;return this.x=t*I-o*s+A.x,this.y=t*s+o*I+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},i8=class{constructor(A=0,i=0,I=0,s=1){this.isQuaternion=!0,this._x=A,this._y=i,this._z=I,this._w=s}static slerpFlat(A,i,I,s,t,o,h){let f=I[s+0],y=I[s+1],M=I[s+2],g=I[s+3],n=t[o+0],E=t[o+1],P=t[o+2],R=t[o+3];if(g!==R||f!==n||y!==E||M!==P){let H=f*n+y*E+M*P+g*R;H<0&&(n=-n,E=-E,P=-P,R=-R,H=-H);let c=1-h;if(H<.9995){let S=Math.acos(H),r=Math.sin(S);c=Math.sin(c*S)/r,h=Math.sin(h*S)/r,f=f*c+n*h,y=y*c+E*h,M=M*c+P*h,g=g*c+R*h}else{f=f*c+n*h,y=y*c+E*h,M=M*c+P*h,g=g*c+R*h;let S=1/Math.sqrt(f*f+y*y+M*M+g*g);f*=S,y*=S,M*=S,g*=S}}A[i]=f,A[i+1]=y,A[i+2]=M,A[i+3]=g}static multiplyQuaternionsFlat(A,i,I,s,t,o){let h=I[s],f=I[s+1],y=I[s+2],M=I[s+3],g=t[o],n=t[o+1],E=t[o+2],P=t[o+3];return A[i]=h*P+M*g+f*E-y*n,A[i+1]=f*P+M*n+y*g-h*E,A[i+2]=y*P+M*E+h*n-f*g,A[i+3]=M*P-h*g-f*n-y*E,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,i,I,s){return this._x=A,this._y=i,this._z=I,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,i=!0){let I=A._x,s=A._y,t=A._z,o=A._order,h=Math.cos,f=Math.sin,y=h(I/2),M=h(s/2),g=h(t/2),n=f(I/2),E=f(s/2),P=f(t/2);switch(o){case"XYZ":this._x=n*M*g+y*E*P,this._y=y*E*g-n*M*P,this._z=y*M*P+n*E*g,this._w=y*M*g-n*E*P;break;case"YXZ":this._x=n*M*g+y*E*P,this._y=y*E*g-n*M*P,this._z=y*M*P-n*E*g,this._w=y*M*g+n*E*P;break;case"ZXY":this._x=n*M*g-y*E*P,this._y=y*E*g+n*M*P,this._z=y*M*P+n*E*g,this._w=y*M*g-n*E*P;break;case"ZYX":this._x=n*M*g-y*E*P,this._y=y*E*g+n*M*P,this._z=y*M*P-n*E*g,this._w=y*M*g+n*E*P;break;case"YZX":this._x=n*M*g+y*E*P,this._y=y*E*g+n*M*P,this._z=y*M*P-n*E*g,this._w=y*M*g-n*E*P;break;case"XZY":this._x=n*M*g-y*E*P,this._y=y*E*g-n*M*P,this._z=y*M*P+n*E*g,this._w=y*M*g+n*E*P;break;default:UA("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,i){let I=i/2,s=Math.sin(I);return this._x=A.x*s,this._y=A.y*s,this._z=A.z*s,this._w=Math.cos(I),this._onChangeCallback(),this}setFromRotationMatrix(A){let i=A.elements,I=i[0],s=i[4],t=i[8],o=i[1],h=i[5],f=i[9],y=i[2],M=i[6],g=i[10],n=I+h+g;if(n>0){let E=.5/Math.sqrt(n+1);this._w=.25/E,this._x=(M-f)*E,this._y=(t-y)*E,this._z=(o-s)*E}else if(I>h&&I>g){let E=2*Math.sqrt(1+I-h-g);this._w=(M-f)/E,this._x=.25*E,this._y=(s+o)/E,this._z=(t+y)/E}else if(h>g){let E=2*Math.sqrt(1+h-I-g);this._w=(t-y)/E,this._x=(s+o)/E,this._y=.25*E,this._z=(f+M)/E}else{let E=2*Math.sqrt(1+g-I-h);this._w=(o-s)/E,this._x=(t+y)/E,this._y=(f+M)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(A,i){let I=A.dot(i)+1;return I<1e-8?(I=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=I):(this._x=0,this._y=-A.z,this._z=A.y,this._w=I)):(this._x=A.y*i.z-A.z*i.y,this._y=A.z*i.x-A.x*i.z,this._z=A.x*i.y-A.y*i.x,this._w=I),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(ii(this.dot(A),-1,1)))}rotateTowards(A,i){let I=this.angleTo(A);if(I===0)return this;let s=Math.min(1,i/I);return this.slerp(A,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,i){let I=A._x,s=A._y,t=A._z,o=A._w,h=i._x,f=i._y,y=i._z,M=i._w;return this._x=I*M+o*h+s*y-t*f,this._y=s*M+o*f+t*h-I*y,this._z=t*M+o*y+I*f-s*h,this._w=o*M-I*h-s*f-t*y,this._onChangeCallback(),this}slerp(A,i){let I=A._x,s=A._y,t=A._z,o=A._w,h=this.dot(A);h<0&&(I=-I,s=-s,t=-t,o=-o,h=-h);let f=1-i;if(h<.9995){let y=Math.acos(h),M=Math.sin(y);f=Math.sin(f*y)/M,i=Math.sin(i*y)/M,this._x=this._x*f+I*i,this._y=this._y*f+s*i,this._z=this._z*f+t*i,this._w=this._w*f+o*i,this._onChangeCallback()}else this._x=this._x*f+I*i,this._y=this._y*f+s*i,this._z=this._z*f+t*i,this._w=this._w*f+o*i,this.normalize();return this}slerpQuaternions(A,i,I){return this.copy(A).slerp(i,I)}random(){let A=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),I=Math.random(),s=Math.sqrt(1-I),t=Math.sqrt(I);return this.set(s*Math.sin(A),s*Math.cos(A),t*Math.sin(i),t*Math.cos(i))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,i=0){return this._x=A[i],this._y=A[i+1],this._z=A[i+2],this._w=A[i+3],this._onChangeCallback(),this}toArray(A=[],i=0){return A[i]=this._x,A[i+1]=this._y,A[i+2]=this._z,A[i+3]=this._w,A}fromBufferAttribute(A,i){return this._x=A.getX(i),this._y=A.getY(i),this._z=A.getZ(i),this._w=A.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class e{static{e.prototype.isVector3=!0}constructor(A=0,i=0,I=0){this.x=A,this.y=i,this.z=I}set(A,i,I){return I===void 0&&(I=this.z),this.x=A,this.y=i,this.z=I,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,i){switch(A){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,i){return this.x=A.x+i.x,this.y=A.y+i.y,this.z=A.z+i.z,this}addScaledVector(A,i){return this.x+=A.x*i,this.y+=A.y*i,this.z+=A.z*i,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,i){return this.x=A.x-i.x,this.y=A.y-i.y,this.z=A.z-i.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,i){return this.x=A.x*i.x,this.y=A.y*i.y,this.z=A.z*i.z,this}applyEuler(A){return this.applyQuaternion(hc.setFromEuler(A))}applyAxisAngle(A,i){return this.applyQuaternion(hc.setFromAxisAngle(A,i))}applyMatrix3(A){let i=this.x,I=this.y,s=this.z,t=A.elements;return this.x=t[0]*i+t[3]*I+t[6]*s,this.y=t[1]*i+t[4]*I+t[7]*s,this.z=t[2]*i+t[5]*I+t[8]*s,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let i=this.x,I=this.y,s=this.z,t=A.elements,o=1/(t[3]*i+t[7]*I+t[11]*s+t[15]);return this.x=(t[0]*i+t[4]*I+t[8]*s+t[12])*o,this.y=(t[1]*i+t[5]*I+t[9]*s+t[13])*o,this.z=(t[2]*i+t[6]*I+t[10]*s+t[14])*o,this}applyQuaternion(A){let i=this.x,I=this.y,s=this.z,t=A.x,o=A.y,h=A.z,f=A.w,y=2*(o*s-h*I),M=2*(h*i-t*s),g=2*(t*I-o*i);return this.x=i+f*y+o*g-h*M,this.y=I+f*M+h*y-t*g,this.z=s+f*g+t*M-o*y,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let i=this.x,I=this.y,s=this.z,t=A.elements;return this.x=t[0]*i+t[4]*I+t[8]*s,this.y=t[1]*i+t[5]*I+t[9]*s,this.z=t[2]*i+t[6]*I+t[10]*s,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,i){return this.x=ii(this.x,A.x,i.x),this.y=ii(this.y,A.y,i.y),this.z=ii(this.z,A.z,i.z),this}clampScalar(A,i){return this.x=ii(this.x,A,i),this.y=ii(this.y,A,i),this.z=ii(this.z,A,i),this}clampLength(A,i){let I=this.length();return this.divideScalar(I||1).multiplyScalar(ii(I,A,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,i){return this.x+=(A.x-this.x)*i,this.y+=(A.y-this.y)*i,this.z+=(A.z-this.z)*i,this}lerpVectors(A,i,I){return this.x=A.x+(i.x-A.x)*I,this.y=A.y+(i.y-A.y)*I,this.z=A.z+(i.z-A.z)*I,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,i){let I=A.x,s=A.y,t=A.z,o=i.x,h=i.y,f=i.z;return this.x=s*f-t*h,this.y=t*o-I*f,this.z=I*h-s*o,this}projectOnVector(A){let i=A.lengthSq();if(i===0)return this.set(0,0,0);let I=A.dot(this)/i;return this.copy(A).multiplyScalar(I)}projectOnPlane(A){return sE.copy(this).projectOnVector(A),this.sub(sE)}reflect(A){return this.sub(sE.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let i=Math.sqrt(this.lengthSq()*A.lengthSq());if(i===0)return Math.PI/2;let I=this.dot(A)/i;return Math.acos(ii(I,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let i=this.x-A.x,I=this.y-A.y,s=this.z-A.z;return i*i+I*I+s*s}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,i,I){let s=Math.sin(i)*A;return this.x=s*Math.sin(I),this.y=Math.cos(i)*A,this.z=s*Math.cos(I),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,i,I){return this.x=A*Math.sin(i),this.y=I,this.z=A*Math.cos(i),this}setFromMatrixPosition(A){let i=A.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(A){let i=this.setFromMatrixColumn(A,0).length(),I=this.setFromMatrixColumn(A,1).length(),s=this.setFromMatrixColumn(A,2).length();return this.x=i,this.y=I,this.z=s,this}setFromMatrixColumn(A,i){return this.fromArray(A.elements,i*4)}setFromMatrix3Column(A,i){return this.fromArray(A.elements,i*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,i=0){return this.x=A[i],this.y=A[i+1],this.z=A[i+2],this}toArray(A=[],i=0){return A[i]=this.x,A[i+1]=this.y,A[i+2]=this.z,A}fromBufferAttribute(A,i){return this.x=A.getX(i),this.y=A.getY(i),this.z=A.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,i=Math.random()*2-1,I=Math.sqrt(1-i*i);return this.x=I*Math.cos(A),this.y=i,this.z=I*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sE=new k,hc=new i8,ei=class e{static{e.prototype.isMatrix3=!0}constructor(A,i,I,s,t,o,h,f,y){this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,i,I,s,t,o,h,f,y)}set(A,i,I,s,t,o,h,f,y){let M=this.elements;return M[0]=A,M[1]=s,M[2]=h,M[3]=i,M[4]=t,M[5]=f,M[6]=I,M[7]=o,M[8]=y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let i=this.elements,I=A.elements;return i[0]=I[0],i[1]=I[1],i[2]=I[2],i[3]=I[3],i[4]=I[4],i[5]=I[5],i[6]=I[6],i[7]=I[7],i[8]=I[8],this}extractBasis(A,i,I){return A.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),I.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let i=A.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,i){let I=A.elements,s=i.elements,t=this.elements,o=I[0],h=I[3],f=I[6],y=I[1],M=I[4],g=I[7],n=I[2],E=I[5],P=I[8],R=s[0],H=s[3],c=s[6],S=s[1],r=s[4],z=s[7],B=s[2],C=s[5],v=s[8];return t[0]=o*R+h*S+f*B,t[3]=o*H+h*r+f*C,t[6]=o*c+h*z+f*v,t[1]=y*R+M*S+g*B,t[4]=y*H+M*r+g*C,t[7]=y*c+M*z+g*v,t[2]=n*R+E*S+P*B,t[5]=n*H+E*r+P*C,t[8]=n*c+E*z+P*v,this}multiplyScalar(A){let i=this.elements;return i[0]*=A,i[3]*=A,i[6]*=A,i[1]*=A,i[4]*=A,i[7]*=A,i[2]*=A,i[5]*=A,i[8]*=A,this}determinant(){let A=this.elements,i=A[0],I=A[1],s=A[2],t=A[3],o=A[4],h=A[5],f=A[6],y=A[7],M=A[8];return i*o*M-i*h*y-I*t*M+I*h*f+s*t*y-s*o*f}invert(){let A=this.elements,i=A[0],I=A[1],s=A[2],t=A[3],o=A[4],h=A[5],f=A[6],y=A[7],M=A[8],g=M*o-h*y,n=h*f-M*t,E=y*t-o*f,P=i*g+I*n+s*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/P;return A[0]=g*R,A[1]=(s*y-M*I)*R,A[2]=(h*I-s*o)*R,A[3]=n*R,A[4]=(M*i-s*f)*R,A[5]=(s*t-h*i)*R,A[6]=E*R,A[7]=(I*f-y*i)*R,A[8]=(o*i-I*t)*R,this}transpose(){let A,i=this.elements;return A=i[1],i[1]=i[3],i[3]=A,A=i[2],i[2]=i[6],i[6]=A,A=i[5],i[5]=i[7],i[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let i=this.elements;return A[0]=i[0],A[1]=i[3],A[2]=i[6],A[3]=i[1],A[4]=i[4],A[5]=i[7],A[6]=i[2],A[7]=i[5],A[8]=i[8],this}setUvTransform(A,i,I,s,t,o,h){let f=Math.cos(t),y=Math.sin(t);return this.set(I*f,I*y,-I*(f*o+y*h)+o+A,-s*y,s*f,-s*(-y*o+f*h)+h+i,0,0,1),this}scale(A,i){return kI("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tE.makeScale(A,i)),this}rotate(A){return kI("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tE.makeRotation(-A)),this}translate(A,i){return kI("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tE.makeTranslation(A,i)),this}makeTranslation(A,i){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,i,0,0,1),this}makeRotation(A){let i=Math.cos(A),I=Math.sin(A);return this.set(i,-I,0,I,i,0,0,0,1),this}makeScale(A,i){return this.set(A,0,0,0,i,0,0,0,1),this}equals(A){let i=this.elements,I=A.elements;for(let s=0;s<9;s++)if(i[s]!==I[s])return!1;return!0}fromArray(A,i=0){for(let I=0;I<9;I++)this.elements[I]=A[I+i];return this}toArray(A=[],i=0){let I=this.elements;return A[i]=I[0],A[i+1]=I[1],A[i+2]=I[2],A[i+3]=I[3],A[i+4]=I[4],A[i+5]=I[5],A[i+6]=I[6],A[i+7]=I[7],A[i+8]=I[8],A}clone(){return new this.constructor().fromArray(this.elements)}},tE=new ei,fc=new ei().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new ei().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xS(){let e={enabled:!0,workingColorSpace:Ne,spaces:{},convert:function(s,t,o){return this.enabled===!1||t===o||!t||!o||(this.spaces[t].transfer===ci&&(s.r=ie(s.r),s.g=ie(s.g),s.b=ie(s.b)),this.spaces[t].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ci&&(s.r=lt(s.r),s.g=lt(s.g),s.b=lt(s.b))),s},workingToColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},colorSpaceToWorking:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jI?dt:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,o){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,t){return kI("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,t)},toWorkingColorSpace:function(s,t){return kI("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,t)}},A=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],I=[.3127,.329];return e.define({[Ne]:{primaries:A,whitePoint:I,transfer:dt,toXYZ:fc,fromXYZ:yc,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:B8},outputColorSpaceConfig:{drawingBufferColorSpace:B8}},[B8]:{primaries:A,whitePoint:I,transfer:ci,toXYZ:fc,fromXYZ:yc,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:B8}}}),e}var yi=xS();function ie(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function lt(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var zt,L0=class{static getDataURL(A,i="image/png"){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let I;if(A instanceof HTMLCanvasElement)I=A;else{zt===void 0&&(zt=ut("canvas")),zt.width=A.width,zt.height=A.height;let s=zt.getContext("2d");A instanceof ImageData?s.putImageData(A,0,0):s.drawImage(A,0,0,A.width,A.height),I=zt}return I.toDataURL(i)}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let i=ut("canvas");i.width=A.width,i.height=A.height;let I=i.getContext("2d");I.drawImage(A,0,0,A.width,A.height);let s=I.getImageData(0,0,A.width,A.height),t=s.data;for(let o=0;o<t.length;o++)t[o]=ie(t[o]/255)*255;return I.putImageData(s,0,0),i}else if(A.data){let i=A.data.slice(0);for(let I=0;I<i.length;I++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[I]=Math.floor(ie(i[I]/255)*255):i[I]=ie(i[I]);return{data:i,width:A.width,height:A.height}}else return UA("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},JS=0,q8=class{constructor(A=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:JS++}),this.uuid=d8(),this.data=A,this.dataReady=!0,this.version=0}getSize(A){let i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?A.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?A.set(i.displayWidth,i.displayHeight,0):i!==null?A.set(i.width,i.height,i.depth||0):A.set(0,0,0),A}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let i=A===void 0||typeof A=="string";if(!i&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let I={uuid:this.uuid,url:""},s=this.data;if(s!==null){let t;if(Array.isArray(s)){t=[];for(let o=0,h=s.length;o<h;o++)s[o].isDataTexture?t.push(oE(s[o].image)):t.push(oE(s[o]))}else t=oE(s);I.url=t}return i||(A.images[this.uuid]=I),I}};function oE(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?L0.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(UA("Texture: Unable to serialize Texture."),{})}var uy=class extends q8{constructor(A=null){kI('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(A),this.isSource=!0}},vS=0,hE=new k,Di=class e extends K8{constructor(A=e.DEFAULT_IMAGE,i=e.DEFAULT_MAPPING,I=o8,s=o8,t=ri,o=BI,h=I8,f=v8,y=e.DEFAULT_ANISOTROPY,M=jI){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vS++}),this.uuid=d8(),this.name="",this.source=new q8(A),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=I,this.wrapT=s,this.magFilter=t,this.minFilter=o,this.anisotropy=y,this.format=h,this.internalFormat=null,this.type=f,this.offset=new cA(0,0),this.repeat=new cA(1,1),this.center=new cA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ei,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=M,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(A&&A.depth&&A.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(hE).x}get height(){return this.source.getSize(hE).y}get depth(){return this.source.getSize(hE).z}get image(){return this.source.data}set image(A){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(A,i){this.updateRanges.push({start:A,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.normalized=A.normalized,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.renderTarget=A.renderTarget,this.isRenderTargetTexture=A.isRenderTargetTexture,this.isArrayTexture=A.isArrayTexture,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}setValues(A){for(let i in A){let I=A[i];if(I===void 0){UA(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let s=this[i];if(s===void 0){UA(`Texture.setValues(): property '${i}' does not exist.`);continue}s&&I&&s.isVector2&&I.isVector2||s&&I&&s.isVector3&&I.isVector3||s&&I&&s.isMatrix3&&I.isMatrix3?s.copy(I):this[i]=I}}toJSON(A){let i=A===void 0||typeof A=="string";if(!i&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let I={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(I.userData=this.userData),i||(A.textures[this.uuid]=I),I}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==jh)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case le:A.x=A.x-Math.floor(A.x);break;case o8:A.x=A.x<0?0:1;break;case je:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case le:A.y=A.y-Math.floor(A.y);break;case o8:A.y=A.y<0?0:1;break;case je:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};Di.DEFAULT_IMAGE=null;Di.DEFAULT_MAPPING=jh;Di.DEFAULT_ANISOTROPY=1;var Ri=class e{static{e.prototype.isVector4=!0}constructor(A=0,i=0,I=0,s=1){this.x=A,this.y=i,this.z=I,this.w=s}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,i,I,s){return this.x=A,this.y=i,this.z=I,this.w=s,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,i){switch(A){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,i){return this.x=A.x+i.x,this.y=A.y+i.y,this.z=A.z+i.z,this.w=A.w+i.w,this}addScaledVector(A,i){return this.x+=A.x*i,this.y+=A.y*i,this.z+=A.z*i,this.w+=A.w*i,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,i){return this.x=A.x-i.x,this.y=A.y-i.y,this.z=A.z-i.z,this.w=A.w-i.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let i=this.x,I=this.y,s=this.z,t=this.w,o=A.elements;return this.x=o[0]*i+o[4]*I+o[8]*s+o[12]*t,this.y=o[1]*i+o[5]*I+o[9]*s+o[13]*t,this.z=o[2]*i+o[6]*I+o[10]*s+o[14]*t,this.w=o[3]*i+o[7]*I+o[11]*s+o[15]*t,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let i=Math.sqrt(1-A.w*A.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/i,this.y=A.y/i,this.z=A.z/i),this}setAxisAngleFromRotationMatrix(A){let i,I,s,t,f=A.elements,y=f[0],M=f[4],g=f[8],n=f[1],E=f[5],P=f[9],R=f[2],H=f[6],c=f[10];if(Math.abs(M-n)<.01&&Math.abs(g-R)<.01&&Math.abs(P-H)<.01){if(Math.abs(M+n)<.1&&Math.abs(g+R)<.1&&Math.abs(P+H)<.1&&Math.abs(y+E+c-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let r=(y+1)/2,z=(E+1)/2,B=(c+1)/2,C=(M+n)/4,v=(g+R)/4,Q=(P+H)/4;return r>z&&r>B?r<.01?(I=0,s=.707106781,t=.707106781):(I=Math.sqrt(r),s=C/I,t=v/I):z>B?z<.01?(I=.707106781,s=0,t=.707106781):(s=Math.sqrt(z),I=C/s,t=Q/s):B<.01?(I=.707106781,s=.707106781,t=0):(t=Math.sqrt(B),I=v/t,s=Q/t),this.set(I,s,t,i),this}let S=Math.sqrt((H-P)*(H-P)+(g-R)*(g-R)+(n-M)*(n-M));return Math.abs(S)<.001&&(S=1),this.x=(H-P)/S,this.y=(g-R)/S,this.z=(n-M)/S,this.w=Math.acos((y+E+c-1)/2),this}setFromMatrixPosition(A){let i=A.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,i){return this.x=ii(this.x,A.x,i.x),this.y=ii(this.y,A.y,i.y),this.z=ii(this.z,A.z,i.z),this.w=ii(this.w,A.w,i.w),this}clampScalar(A,i){return this.x=ii(this.x,A,i),this.y=ii(this.y,A,i),this.z=ii(this.z,A,i),this.w=ii(this.w,A,i),this}clampLength(A,i){let I=this.length();return this.divideScalar(I||1).multiplyScalar(ii(I,A,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,i){return this.x+=(A.x-this.x)*i,this.y+=(A.y-this.y)*i,this.z+=(A.z-this.z)*i,this.w+=(A.w-this.w)*i,this}lerpVectors(A,i,I){return this.x=A.x+(i.x-A.x)*I,this.y=A.y+(i.y-A.y)*I,this.z=A.z+(i.z-A.z)*I,this.w=A.w+(i.w-A.w)*I,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,i=0){return this.x=A[i],this.y=A[i+1],this.z=A[i+2],this.w=A[i+3],this}toArray(A=[],i=0){return A[i]=this.x,A[i+1]=this.y,A[i+2]=this.z,A[i+3]=this.w,A}fromBufferAttribute(A,i){return this.x=A.getX(i),this.y=A.getY(i),this.z=A.getZ(i),this.w=A.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pt=class extends K8{constructor(A=1,i=1,I={}){super(),I=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},I),this.isRenderTarget=!0,this.width=A,this.height=i,this.depth=I.depth,this.scissor=new Ri(0,0,A,i),this.scissorTest=!1,this.viewport=new Ri(0,0,A,i),this.textures=[];let s={width:A,height:i,depth:I.depth},t=new Di(s),o=I.count;for(let h=0;h<o;h++)this.textures[h]=t.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(I),this.depthBuffer=I.depthBuffer,this.stencilBuffer=I.stencilBuffer,this.resolveColorBuffer=I.resolveColorBuffer,this.resolveDepthBuffer=I.resolveDepthBuffer,this.resolveStencilBuffer=I.resolveStencilBuffer,this.storeMultisampledColorBuffer=I.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=I.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=I.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=I.depthTexture,this.samples=I.samples,this.multiview=I.multiview,this.useArrayDepthTexture=I.useArrayDepthTexture}_setTextureOptions(A={}){let i={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};A.mapping!==void 0&&(i.mapping=A.mapping),A.wrapS!==void 0&&(i.wrapS=A.wrapS),A.wrapT!==void 0&&(i.wrapT=A.wrapT),A.wrapR!==void 0&&(i.wrapR=A.wrapR),A.magFilter!==void 0&&(i.magFilter=A.magFilter),A.minFilter!==void 0&&(i.minFilter=A.minFilter),A.format!==void 0&&(i.format=A.format),A.type!==void 0&&(i.type=A.type),A.anisotropy!==void 0&&(i.anisotropy=A.anisotropy),A.colorSpace!==void 0&&(i.colorSpace=A.colorSpace),A.flipY!==void 0&&(i.flipY=A.flipY),A.generateMipmaps!==void 0&&(i.generateMipmaps=A.generateMipmaps),A.internalFormat!==void 0&&(i.internalFormat=A.internalFormat);for(let I=0;I<this.textures.length;I++)this.textures[I].setValues(i)}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}set depthTexture(A){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),A!==null&&A.renderTarget===null&&(A.renderTarget=this),this._depthTexture=A}get depthTexture(){return this._depthTexture}setSize(A,i,I=1){if(this.width!==A||this.height!==i||this.depth!==I){this.width=A,this.height=i,this.depth=I;for(let s=0,t=this.textures.length;s<t;s++)this.textures[s].image.width=A,this.textures[s].image.height=i,this.textures[s].image.depth=I,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,A,i),this.scissor.set(0,0,A,i)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let i=0,I=A.textures.length;i<I;i++){this.textures[i]=A.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let s=Object.assign({},A.textures[i].image);this.textures[i].source=new q8(s)}if(this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveColorBuffer=A.resolveColorBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this.storeMultisampledColorBuffer=A.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=A.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=A.storeMultisampledStencilBuffer,A.depthTexture!==null)if(A.depthTexture.renderTarget===A){let i=A.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=A.depthTexture;return this.samples=A.samples,this.multiview=A.multiview,this.useArrayDepthTexture=A.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ji=class extends pt{constructor(A=1,i=1,I={}){super(A,i,I),this.isWebGLRenderTarget=!0}},ws=class extends Di{constructor(A=null,i=1,I=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:i,height:I,depth:s},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=o8,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}},by=class extends ji{constructor(A=1,i=1,I=1,s={}){super(A,i,s),this.isWebGLArrayRenderTarget=!0,this.depth=I,this.texture=new ws(null,A,i,I),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Ie=class extends Di{constructor(A=null,i=1,I=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:i,height:I,depth:s},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=o8,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}},py=class extends ji{constructor(A=1,i=1,I=1,s={}){super(A,i,s),this.isWebGL3DRenderTarget=!0,this.depth=I,this.texture=new Ie(null,A,i,I),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},$A=class e{static{e.prototype.isMatrix4=!0}constructor(A,i,I,s,t,o,h,f,y,M,g,n,E,P,R,H){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,i,I,s,t,o,h,f,y,M,g,n,E,P,R,H)}set(A,i,I,s,t,o,h,f,y,M,g,n,E,P,R,H){let c=this.elements;return c[0]=A,c[4]=i,c[8]=I,c[12]=s,c[1]=t,c[5]=o,c[9]=h,c[13]=f,c[2]=y,c[6]=M,c[10]=g,c[14]=n,c[3]=E,c[7]=P,c[11]=R,c[15]=H,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(A){let i=this.elements,I=A.elements;return i[0]=I[0],i[1]=I[1],i[2]=I[2],i[3]=I[3],i[4]=I[4],i[5]=I[5],i[6]=I[6],i[7]=I[7],i[8]=I[8],i[9]=I[9],i[10]=I[10],i[11]=I[11],i[12]=I[12],i[13]=I[13],i[14]=I[14],i[15]=I[15],this}copyPosition(A){let i=this.elements,I=A.elements;return i[12]=I[12],i[13]=I[13],i[14]=I[14],this}setFromMatrix3(A){let i=A.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(A,i,I){return this.determinantAffine()===0?(A.set(1,0,0),i.set(0,1,0),I.set(0,0,1),this):(A.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),I.setFromMatrixColumn(this,2),this)}makeBasis(A,i,I){return this.set(A.x,i.x,I.x,0,A.y,i.y,I.y,0,A.z,i.z,I.z,0,0,0,0,1),this}extractRotation(A){if(A.determinantAffine()===0)return this.identity();let i=this.elements,I=A.elements,s=1/St.setFromMatrixColumn(A,0).length(),t=1/St.setFromMatrixColumn(A,1).length(),o=1/St.setFromMatrixColumn(A,2).length();return i[0]=I[0]*s,i[1]=I[1]*s,i[2]=I[2]*s,i[3]=0,i[4]=I[4]*t,i[5]=I[5]*t,i[6]=I[6]*t,i[7]=0,i[8]=I[8]*o,i[9]=I[9]*o,i[10]=I[10]*o,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(A){let i=this.elements,I=A.x,s=A.y,t=A.z,o=Math.cos(I),h=Math.sin(I),f=Math.cos(s),y=Math.sin(s),M=Math.cos(t),g=Math.sin(t);if(A.order==="XYZ"){let n=o*M,E=o*g,P=h*M,R=h*g;i[0]=f*M,i[4]=-f*g,i[8]=y,i[1]=E+P*y,i[5]=n-R*y,i[9]=-h*f,i[2]=R-n*y,i[6]=P+E*y,i[10]=o*f}else if(A.order==="YXZ"){let n=f*M,E=f*g,P=y*M,R=y*g;i[0]=n+R*h,i[4]=P*h-E,i[8]=o*y,i[1]=o*g,i[5]=o*M,i[9]=-h,i[2]=E*h-P,i[6]=R+n*h,i[10]=o*f}else if(A.order==="ZXY"){let n=f*M,E=f*g,P=y*M,R=y*g;i[0]=n-R*h,i[4]=-o*g,i[8]=P+E*h,i[1]=E+P*h,i[5]=o*M,i[9]=R-n*h,i[2]=-o*y,i[6]=h,i[10]=o*f}else if(A.order==="ZYX"){let n=o*M,E=o*g,P=h*M,R=h*g;i[0]=f*M,i[4]=P*y-E,i[8]=n*y+R,i[1]=f*g,i[5]=R*y+n,i[9]=E*y-P,i[2]=-y,i[6]=h*f,i[10]=o*f}else if(A.order==="YZX"){let n=o*f,E=o*y,P=h*f,R=h*y;i[0]=f*M,i[4]=R-n*g,i[8]=P*g+E,i[1]=g,i[5]=o*M,i[9]=-h*M,i[2]=-y*M,i[6]=E*g+P,i[10]=n-R*g}else if(A.order==="XZY"){let n=o*f,E=o*y,P=h*f,R=h*y;i[0]=f*M,i[4]=-g,i[8]=y*M,i[1]=n*g+R,i[5]=o*M,i[9]=E*g-P,i[2]=P*g-E,i[6]=h*M,i[10]=R*g+n}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(A){return this.compose(wS,A,LS)}lookAt(A,i,I){let s=this.elements;return j8.subVectors(A,i),j8.lengthSq()===0&&(j8.z=1),j8.normalize(),ae.crossVectors(I,j8),ae.lengthSq()===0&&(Math.abs(I.z)===1?j8.x+=1e-4:j8.z+=1e-4,j8.normalize(),ae.crossVectors(I,j8)),ae.normalize(),qf.crossVectors(j8,ae),s[0]=ae.x,s[4]=qf.x,s[8]=j8.x,s[1]=ae.y,s[5]=qf.y,s[9]=j8.y,s[2]=ae.z,s[6]=qf.z,s[10]=j8.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,i){let I=A.elements,s=i.elements,t=this.elements,o=I[0],h=I[4],f=I[8],y=I[12],M=I[1],g=I[5],n=I[9],E=I[13],P=I[2],R=I[6],H=I[10],c=I[14],S=I[3],r=I[7],z=I[11],B=I[15],C=s[0],v=s[4],Q=s[8],x=s[12],w=s[1],G=s[5],a=s[9],F=s[13],D=s[2],T=s[6],Y=s[10],b=s[14],eA=s[3],X=s[7],hA=s[11],sA=s[15];return t[0]=o*C+h*w+f*D+y*eA,t[4]=o*v+h*G+f*T+y*X,t[8]=o*Q+h*a+f*Y+y*hA,t[12]=o*x+h*F+f*b+y*sA,t[1]=M*C+g*w+n*D+E*eA,t[5]=M*v+g*G+n*T+E*X,t[9]=M*Q+g*a+n*Y+E*hA,t[13]=M*x+g*F+n*b+E*sA,t[2]=P*C+R*w+H*D+c*eA,t[6]=P*v+R*G+H*T+c*X,t[10]=P*Q+R*a+H*Y+c*hA,t[14]=P*x+R*F+H*b+c*sA,t[3]=S*C+r*w+z*D+B*eA,t[7]=S*v+r*G+z*T+B*X,t[11]=S*Q+r*a+z*Y+B*hA,t[15]=S*x+r*F+z*b+B*sA,this}multiplyScalar(A){let i=this.elements;return i[0]*=A,i[4]*=A,i[8]*=A,i[12]*=A,i[1]*=A,i[5]*=A,i[9]*=A,i[13]*=A,i[2]*=A,i[6]*=A,i[10]*=A,i[14]*=A,i[3]*=A,i[7]*=A,i[11]*=A,i[15]*=A,this}determinant(){let A=this.elements,i=A[0],I=A[4],s=A[8],t=A[12],o=A[1],h=A[5],f=A[9],y=A[13],M=A[2],g=A[6],n=A[10],E=A[14],P=A[3],R=A[7],H=A[11],c=A[15],S=f*E-y*n,r=h*E-y*g,z=h*n-f*g,B=o*E-y*M,C=o*n-f*M,v=o*g-h*M;return i*(R*S-H*r+c*z)-I*(P*S-H*B+c*C)+s*(P*r-R*B+c*v)-t*(P*z-R*C+H*v)}determinantAffine(){let A=this.elements,i=A[0],I=A[4],s=A[8],t=A[1],o=A[5],h=A[9],f=A[2],y=A[6],M=A[10];return i*(o*M-h*y)-I*(t*M-h*f)+s*(t*y-o*f)}transpose(){let A=this.elements,i;return i=A[1],A[1]=A[4],A[4]=i,i=A[2],A[2]=A[8],A[8]=i,i=A[6],A[6]=A[9],A[9]=i,i=A[3],A[3]=A[12],A[12]=i,i=A[7],A[7]=A[13],A[13]=i,i=A[11],A[11]=A[14],A[14]=i,this}setPosition(A,i,I){let s=this.elements;return A.isVector3?(s[12]=A.x,s[13]=A.y,s[14]=A.z):(s[12]=A,s[13]=i,s[14]=I),this}invert(){let A=this.elements,i=A[0],I=A[1],s=A[2],t=A[3],o=A[4],h=A[5],f=A[6],y=A[7],M=A[8],g=A[9],n=A[10],E=A[11],P=A[12],R=A[13],H=A[14],c=A[15],S=i*h-I*o,r=i*f-s*o,z=i*y-t*o,B=I*f-s*h,C=I*y-t*h,v=s*y-t*f,Q=M*R-g*P,x=M*H-n*P,w=M*c-E*P,G=g*H-n*R,a=g*c-E*R,F=n*c-E*H,D=S*F-r*a+z*G+B*w-C*x+v*Q;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/D;return A[0]=(h*F-f*a+y*G)*T,A[1]=(s*a-I*F-t*G)*T,A[2]=(R*v-H*C+c*B)*T,A[3]=(n*C-g*v-E*B)*T,A[4]=(f*w-o*F-y*x)*T,A[5]=(i*F-s*w+t*x)*T,A[6]=(H*z-P*v-c*r)*T,A[7]=(M*v-n*z+E*r)*T,A[8]=(o*a-h*w+y*Q)*T,A[9]=(I*w-i*a-t*Q)*T,A[10]=(P*C-R*z+c*S)*T,A[11]=(g*z-M*C-E*S)*T,A[12]=(h*x-o*G-f*Q)*T,A[13]=(i*G-I*x+s*Q)*T,A[14]=(R*r-P*B-H*S)*T,A[15]=(M*B-g*r+n*S)*T,this}scale(A){let i=this.elements,I=A.x,s=A.y,t=A.z;return i[0]*=I,i[4]*=s,i[8]*=t,i[1]*=I,i[5]*=s,i[9]*=t,i[2]*=I,i[6]*=s,i[10]*=t,i[3]*=I,i[7]*=s,i[11]*=t,this}getMaxScaleOnAxis(){let A=this.elements,i=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],I=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],s=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(i,I,s))}makeTranslation(A,i,I){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,i,0,0,1,I,0,0,0,1),this}makeRotationX(A){let i=Math.cos(A),I=Math.sin(A);return this.set(1,0,0,0,0,i,-I,0,0,I,i,0,0,0,0,1),this}makeRotationY(A){let i=Math.cos(A),I=Math.sin(A);return this.set(i,0,I,0,0,1,0,0,-I,0,i,0,0,0,0,1),this}makeRotationZ(A){let i=Math.cos(A),I=Math.sin(A);return this.set(i,-I,0,0,I,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,i){let I=Math.cos(i),s=Math.sin(i),t=1-I,o=A.x,h=A.y,f=A.z,y=t*o,M=t*h;return this.set(y*o+I,y*h-s*f,y*f+s*h,0,y*h+s*f,M*h+I,M*f-s*o,0,y*f-s*h,M*f+s*o,t*f*f+I,0,0,0,0,1),this}makeScale(A,i,I){return this.set(A,0,0,0,0,i,0,0,0,0,I,0,0,0,0,1),this}makeShear(A,i,I,s,t,o){return this.set(1,I,t,0,A,1,o,0,i,s,1,0,0,0,0,1),this}compose(A,i,I){let s=this.elements,t=i._x,o=i._y,h=i._z,f=i._w,y=t+t,M=o+o,g=h+h,n=t*y,E=t*M,P=t*g,R=o*M,H=o*g,c=h*g,S=f*y,r=f*M,z=f*g,B=I.x,C=I.y,v=I.z;return s[0]=(1-(R+c))*B,s[1]=(E+z)*B,s[2]=(P-r)*B,s[3]=0,s[4]=(E-z)*C,s[5]=(1-(n+c))*C,s[6]=(H+S)*C,s[7]=0,s[8]=(P+r)*v,s[9]=(H-S)*v,s[10]=(1-(n+R))*v,s[11]=0,s[12]=A.x,s[13]=A.y,s[14]=A.z,s[15]=1,this}decompose(A,i,I){let s=this.elements;A.x=s[12],A.y=s[13],A.z=s[14];let t=this.determinantAffine();if(t===0)return I.set(1,1,1),i.identity(),this;let o=St.set(s[0],s[1],s[2]).length(),h=St.set(s[4],s[5],s[6]).length(),f=St.set(s[8],s[9],s[10]).length();t<0&&(o=-o),fI.copy(this);let y=1/o,M=1/h,g=1/f;return fI.elements[0]*=y,fI.elements[1]*=y,fI.elements[2]*=y,fI.elements[4]*=M,fI.elements[5]*=M,fI.elements[6]*=M,fI.elements[8]*=g,fI.elements[9]*=g,fI.elements[10]*=g,i.setFromRotationMatrix(fI),I.x=o,I.y=h,I.z=f,this}makePerspective(A,i,I,s,t,o,h=D8,f=!1){let y=this.elements,M=2*t/(i-A),g=2*t/(I-s),n=(i+A)/(i-A),E=(I+s)/(I-s),P,R;if(f)P=t/(o-t),R=o*t/(o-t);else if(h===D8)P=-(o+t)/(o-t),R=-2*o*t/(o-t);else if(h===de)P=-o/(o-t),R=-o*t/(o-t);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return y[0]=M,y[4]=0,y[8]=n,y[12]=0,y[1]=0,y[5]=g,y[9]=E,y[13]=0,y[2]=0,y[6]=0,y[10]=P,y[14]=R,y[3]=0,y[7]=0,y[11]=-1,y[15]=0,this}makeOrthographic(A,i,I,s,t,o,h=D8,f=!1){let y=this.elements,M=2/(i-A),g=2/(I-s),n=-(i+A)/(i-A),E=-(I+s)/(I-s),P,R;if(f)P=1/(o-t),R=o/(o-t);else if(h===D8)P=-2/(o-t),R=-(o+t)/(o-t);else if(h===de)P=-1/(o-t),R=-t/(o-t);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return y[0]=M,y[4]=0,y[8]=0,y[12]=n,y[1]=0,y[5]=g,y[9]=0,y[13]=E,y[2]=0,y[6]=0,y[10]=P,y[14]=R,y[3]=0,y[7]=0,y[11]=0,y[15]=1,this}equals(A){let i=this.elements,I=A.elements;for(let s=0;s<16;s++)if(i[s]!==I[s])return!1;return!0}fromArray(A,i=0){for(let I=0;I<16;I++)this.elements[I]=A[I+i];return this}toArray(A=[],i=0){let I=this.elements;return A[i]=I[0],A[i+1]=I[1],A[i+2]=I[2],A[i+3]=I[3],A[i+4]=I[4],A[i+5]=I[5],A[i+6]=I[6],A[i+7]=I[7],A[i+8]=I[8],A[i+9]=I[9],A[i+10]=I[10],A[i+11]=I[11],A[i+12]=I[12],A[i+13]=I[13],A[i+14]=I[14],A[i+15]=I[15],A}},St=new k,fI=new $A,wS=new k(0,0,0),LS=new k(1,1,1),ae=new k,qf=new k,j8=new k,Mc=new $A,nc=new i8,$8=class e{constructor(A=0,i=0,I=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=i,this._z=I,this._order=s}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,i,I,s=this._order){return this._x=A,this._y=i,this._z=I,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,i=this._order,I=!0){let s=A.elements,t=s[0],o=s[4],h=s[8],f=s[1],y=s[5],M=s[9],g=s[2],n=s[6],E=s[10];switch(i){case"XYZ":this._y=Math.asin(ii(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-M,E),this._z=Math.atan2(-o,t)):(this._x=Math.atan2(n,y),this._z=0);break;case"YXZ":this._x=Math.asin(-ii(M,-1,1)),Math.abs(M)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(f,y)):(this._y=Math.atan2(-g,t),this._z=0);break;case"ZXY":this._x=Math.asin(ii(n,-1,1)),Math.abs(n)<.9999999?(this._y=Math.atan2(-g,E),this._z=Math.atan2(-o,y)):(this._y=0,this._z=Math.atan2(f,t));break;case"ZYX":this._y=Math.asin(-ii(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(n,E),this._z=Math.atan2(f,t)):(this._x=0,this._z=Math.atan2(-o,y));break;case"YZX":this._z=Math.asin(ii(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-M,y),this._y=Math.atan2(-g,t)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-ii(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(n,y),this._y=Math.atan2(h,t)):(this._x=Math.atan2(-M,E),this._y=0);break;default:UA("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,I===!0&&this._onChangeCallback(),this}setFromQuaternion(A,i,I){return Mc.makeRotationFromQuaternion(A),this.setFromRotationMatrix(Mc,i,I)}setFromVector3(A,i=this._order){return this.set(A.x,A.y,A.z,i)}reorder(A){return nc.setFromEuler(this),this.setFromQuaternion(nc,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],i=0){return A[i]=this._x,A[i+1]=this._y,A[i+2]=this._z,A[i+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$8.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},GS=0,Ec=new k,Rt=new i8,VI=new $A,_f=new k,i0=new k,aS=new k,US=new i8,gc=new k(1,0,0),Pc=new k(0,1,0),cc=new k(0,0,1),Hc={type:"added"},DS={type:"removed"},Ct={type:"childadded",child:null},fE={type:"childremoved",child:null},Pi=class e extends K8{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:GS++}),this.uuid=d8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let A=new k,i=new $8,I=new i8,s=new k(1,1,1);function t(){I.setFromEuler(i,!1)}function o(){i.setFromQuaternion(I,void 0,!1)}i._onChange(t),I._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:I},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $A},normalMatrix:{value:new ei}}),this.matrix=new $A,this.matrixWorld=new $A,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,i){this.quaternion.setFromAxisAngle(A,i)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,i){return Rt.setFromAxisAngle(A,i),this.quaternion.multiply(Rt),this}rotateOnWorldAxis(A,i){return Rt.setFromAxisAngle(A,i),this.quaternion.premultiply(Rt),this}rotateX(A){return this.rotateOnAxis(gc,A)}rotateY(A){return this.rotateOnAxis(Pc,A)}rotateZ(A){return this.rotateOnAxis(cc,A)}translateOnAxis(A,i){return Ec.copy(A).applyQuaternion(this.quaternion),this.position.add(Ec.multiplyScalar(i)),this}translateX(A){return this.translateOnAxis(gc,A)}translateY(A){return this.translateOnAxis(Pc,A)}translateZ(A){return this.translateOnAxis(cc,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(VI.copy(this.matrixWorld).invert())}lookAt(A,i,I){A.isVector3?_f.copy(A):_f.set(A,i,I);let s=this.parent;this.updateWorldMatrix(!0,!1),i0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?VI.lookAt(i0,_f,this.up):VI.lookAt(_f,i0,this.up),this.quaternion.setFromRotationMatrix(VI),s&&(VI.extractRotation(s.matrixWorld),Rt.setFromRotationMatrix(VI),this.quaternion.premultiply(Rt.invert()))}add(A){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return A===this?(ZA("Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(Hc),Ct.child=A,this.dispatchEvent(Ct),Ct.child=null):ZA("Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let I=0;I<arguments.length;I++)this.remove(arguments[I]);return this}let i=this.children.indexOf(A);return i!==-1&&(A.parent=null,this.children.splice(i,1),A.dispatchEvent(DS),fE.child=A,this.dispatchEvent(fE),fE.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),VI.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),VI.multiply(A.parent.matrixWorld)),A.applyMatrix4(VI),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(Hc),Ct.child=A,this.dispatchEvent(Ct),Ct.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,i){if(this[A]===i)return this;for(let I=0,s=this.children.length;I<s;I++){let o=this.children[I].getObjectByProperty(A,i);if(o!==void 0)return o}}getObjectsByProperty(A,i,I=[]){this[A]===i&&I.push(this);let s=this.children;for(let t=0,o=s.length;t<o;t++)s[t].getObjectsByProperty(A,i,I);return I}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(i0,A,aS),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(i0,US,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return A.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(A){A(this);let i=this.children;for(let I=0,s=i.length;I<s;I++)i[I].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let i=this.children;for(let I=0,s=i.length;I<s;I++)i[I].traverseVisible(A)}traverseAncestors(A){let i=this.parent;i!==null&&(A(i),i.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let A=this.pivot;if(A!==null){let i=A.x,I=A.y,s=A.z,t=this.matrix.elements;t[12]+=i-t[0]*i-t[4]*I-t[8]*s,t[13]+=I-t[1]*i-t[5]*I-t[9]*s,t[14]+=s-t[2]*i-t[6]*I-t[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let i=this.children;for(let I=0,s=i.length;I<s;I++)i[I].updateMatrixWorld(A)}updateWorldMatrix(A,i,I=!1){let s=this.parent;if(A===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||I)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,I=!0),i===!0){let t=this.children;for(let o=0,h=t.length;o<h;o++)t[o].updateWorldMatrix(!1,!0,I)}}toJSON(A){let i=A===void 0||typeof A=="string",I={};i&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},I.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(h=>({...h})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(A),s.indirectTexture=this._indirectTexture.toJSON(A),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function t(h,f){return h[f.uuid]===void 0&&(h[f.uuid]=f.toJSON(A)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=t(A.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let f=h.shapes;if(Array.isArray(f))for(let y=0,M=f.length;y<M;y++){let g=f[y];t(A.shapes,g)}else t(A.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(t(A.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let f=0,y=this.material.length;f<y;f++)h.push(t(A.materials,this.material[f]));s.material=h}else s.material=t(A.materials,this.material);if(this.children.length>0){s.children=[];for(let h=0;h<this.children.length;h++)s.children.push(this.children[h].toJSON(A).object)}if(this.animations.length>0){s.animations=[];for(let h=0;h<this.animations.length;h++){let f=this.animations[h];s.animations.push(t(A.animations,f))}}if(i){let h=o(A.geometries),f=o(A.materials),y=o(A.textures),M=o(A.images),g=o(A.shapes),n=o(A.skeletons),E=o(A.animations),P=o(A.nodes);h.length>0&&(I.geometries=h),f.length>0&&(I.materials=f),y.length>0&&(I.textures=y),M.length>0&&(I.images=M),g.length>0&&(I.shapes=g),n.length>0&&(I.skeletons=n),E.length>0&&(I.animations=E),P.length>0&&(I.nodes=P)}return I.object=s,I;function o(h){let f=[];for(let y in h){let M=h[y];delete M.metadata,f.push(M)}return f}}clone(A){return new this.constructor().copy(this,A)}copy(A,i=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.pivot=A.pivot!==null?A.pivot.clone():null,this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.static=A.static,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),i===!0)for(let I=0;I<A.children.length;I++){let s=A.children[I];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pi.DEFAULT_UP=new k(0,1,0);Pi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ae=class extends Pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},KS={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(A){return this._targetRay!==null&&this._targetRay.dispatchEvent(A),this._grip!==null&&this._grip.dispatchEvent(A),this._hand!==null&&this._hand.dispatchEvent(A),this}connect(A){if(A&&A.hand){let i=this._hand;if(i)for(let I of A.hand.values())this._getHandJoint(i,I)}return this.dispatchEvent({type:"connected",data:A}),this}disconnect(A){return this.dispatchEvent({type:"disconnected",data:A}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(A,i,I){let s=null,t=null,o=null,h=this._targetRay,f=this._grip,y=this._hand;if(A&&i.session.visibilityState!=="visible-blurred"){if(y&&A.hand){o=!0;for(let R of A.hand.values()){let H=i.getJointPose(R,I),c=this._getHandJoint(y,R);H!==null&&(c.matrix.fromArray(H.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=H.radius),c.visible=H!==null}let M=y.joints["index-finger-tip"],g=y.joints["thumb-tip"],n=M.position.distanceTo(g.position),E=.02,P=.005;y.inputState.pinching&&n>E+P?(y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:A.handedness,target:this})):!y.inputState.pinching&&n<=E-P&&(y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:A.handedness,target:this}))}else f!==null&&A.gripSpace&&(t=i.getPose(A.gripSpace,I),t!==null&&(f.matrix.fromArray(t.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,t.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(t.linearVelocity)):f.hasLinearVelocity=!1,t.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(t.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:A,target:this})));h!==null&&(s=i.getPose(A.targetRaySpace,I),s===null&&t!==null&&(s=t),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(KS)))}return h!==null&&(h.visible=s!==null),f!==null&&(f.visible=t!==null),y!==null&&(y.visible=o!==null),this}_getHandJoint(A,i){if(A.joints[i.jointName]===void 0){let I=new Ae;I.matrixAutoUpdate=!1,I.visible=!1,A.joints[i.jointName]=I,A.add(I)}return A.joints[i.jointName]}},Hz={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ue={h:0,s:0,l:0},$f={h:0,s:0,l:0};function yE(e,A,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(A-e)*6*i:i<1/2?A:i<2/3?e+(A-e)*6*(2/3-i):e}var TA=class{constructor(A,i,I){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,i,I)}set(A,i,I){if(i===void 0&&I===void 0){let s=A;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(A,i,I);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,i=B8){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,yi.colorSpaceToWorking(this,i),this}setRGB(A,i,I,s=yi.workingColorSpace){return this.r=A,this.g=i,this.b=I,yi.colorSpaceToWorking(this,s),this}setHSL(A,i,I,s=yi.workingColorSpace){if(A=Tg(A,1),i=ii(i,0,1),I=ii(I,0,1),i===0)this.r=this.g=this.b=I;else{let t=I<=.5?I*(1+i):I+i-I*i,o=2*I-t;this.r=yE(o,t,A+1/3),this.g=yE(o,t,A),this.b=yE(o,t,A-1/3)}return yi.colorSpaceToWorking(this,s),this}setStyle(A,i=B8){function I(t){t!==void 0&&parseFloat(t)<1&&UA("Color: Alpha component of "+A+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(A)){let t,o=s[1],h=s[2];switch(o){case"rgb":case"rgba":if(t=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return I(t[4]),this.setRGB(Math.min(255,parseInt(t[1],10))/255,Math.min(255,parseInt(t[2],10))/255,Math.min(255,parseInt(t[3],10))/255,i);if(t=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return I(t[4]),this.setRGB(Math.min(100,parseInt(t[1],10))/100,Math.min(100,parseInt(t[2],10))/100,Math.min(100,parseInt(t[3],10))/100,i);break;case"hsl":case"hsla":if(t=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return I(t[4]),this.setHSL(parseFloat(t[1])/360,parseFloat(t[2])/100,parseFloat(t[3])/100,i);break;default:UA("Color: Unknown color model "+A)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(A)){let t=s[1],o=t.length;if(o===3)return this.setRGB(parseInt(t.charAt(0),16)/15,parseInt(t.charAt(1),16)/15,parseInt(t.charAt(2),16)/15,i);if(o===6)return this.setHex(parseInt(t,16),i);UA("Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,i);return this}setColorName(A,i=B8){let I=Hz[A.toLowerCase()];return I!==void 0?this.setHex(I,i):UA("Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=ie(A.r),this.g=ie(A.g),this.b=ie(A.b),this}copyLinearToSRGB(A){return this.r=lt(A.r),this.g=lt(A.g),this.b=lt(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=B8){return yi.workingToColorSpace(P8.copy(this),A),Math.round(ii(P8.r*255,0,255))*65536+Math.round(ii(P8.g*255,0,255))*256+Math.round(ii(P8.b*255,0,255))}getHexString(A=B8){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,i=yi.workingColorSpace){yi.workingToColorSpace(P8.copy(this),i);let I=P8.r,s=P8.g,t=P8.b,o=Math.max(I,s,t),h=Math.min(I,s,t),f,y,M=(h+o)/2;if(h===o)f=0,y=0;else{let g=o-h;switch(y=M<=.5?g/(o+h):g/(2-o-h),o){case I:f=(s-t)/g+(s<t?6:0);break;case s:f=(t-I)/g+2;break;case t:f=(I-s)/g+4;break}f/=6}return A.h=f,A.s=y,A.l=M,A}getRGB(A,i=yi.workingColorSpace){return yi.workingToColorSpace(P8.copy(this),i),A.r=P8.r,A.g=P8.g,A.b=P8.b,A}getStyle(A=B8){yi.workingToColorSpace(P8.copy(this),A);let i=P8.r,I=P8.g,s=P8.b;return A!==B8?`color(${A} ${i.toFixed(3)} ${I.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(I*255)},${Math.round(s*255)})`}offsetHSL(A,i,I){return this.getHSL(Ue),this.setHSL(Ue.h+A,Ue.s+i,Ue.l+I)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,i){return this.r=A.r+i.r,this.g=A.g+i.g,this.b=A.b+i.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,i){return this.r+=(A.r-this.r)*i,this.g+=(A.g-this.g)*i,this.b+=(A.b-this.b)*i,this}lerpColors(A,i,I){return this.r=A.r+(i.r-A.r)*I,this.g=A.g+(i.g-A.g)*I,this.b=A.b+(i.b-A.b)*I,this}lerpHSL(A,i){this.getHSL(Ue),A.getHSL($f);let I=z0(Ue.h,$f.h,i),s=z0(Ue.s,$f.s,i),t=z0(Ue.l,$f.l,i);return this.setHSL(I,s,t),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let i=this.r,I=this.g,s=this.b,t=A.elements;return this.r=t[0]*i+t[3]*I+t[6]*s,this.g=t[1]*i+t[4]*I+t[7]*s,this.b=t[2]*i+t[5]*I+t[8]*s,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,i=0){return this.r=A[i],this.g=A[i+1],this.b=A[i+2],this}toArray(A=[],i=0){return A[i]=this.r,A[i+1]=this.g,A[i+2]=this.b,A}fromBufferAttribute(A,i){return this.r=A.getX(i),this.g=A.getY(i),this.b=A.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},P8=new TA;TA.NAMES=Hz;var G0=class e{constructor(A,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new TA(A),this.density=i}clone(){return new e(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},a0=class e{constructor(A,i=1,I=1e3){this.isFog=!0,this.name="",this.color=new TA(A),this.near=i,this.far=I}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ee=class extends Pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $8,this.environmentIntensity=1,this.environmentRotation=new $8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,i){return super.copy(A,i),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let i=super.toJSON(A);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}},yI=new k,XI=new k,ME=new k,ZI=new k,Qt=new k,rt=new k,zc=new k,nE=new k,EE=new k,gE=new k,PE=new Ri,cE=new Ri,HE=new Ri,EI=class e{constructor(A=new k,i=new k,I=new k){this.a=A,this.b=i,this.c=I}static getNormal(A,i,I,s){s.subVectors(I,i),yI.subVectors(A,i),s.cross(yI);let t=s.lengthSq();return t>0?s.multiplyScalar(1/Math.sqrt(t)):s.set(0,0,0)}static getBarycoord(A,i,I,s,t){yI.subVectors(s,i),XI.subVectors(I,i),ME.subVectors(A,i);let o=yI.dot(yI),h=yI.dot(XI),f=yI.dot(ME),y=XI.dot(XI),M=XI.dot(ME),g=o*y-h*h;if(g===0)return t.set(0,0,0),null;let n=1/g,E=(y*f-h*M)*n,P=(o*M-h*f)*n;return t.set(1-E-P,P,E)}static containsPoint(A,i,I,s){return this.getBarycoord(A,i,I,s,ZI)===null?!1:ZI.x>=0&&ZI.y>=0&&ZI.x+ZI.y<=1}static getInterpolation(A,i,I,s,t,o,h,f){return this.getBarycoord(A,i,I,s,ZI)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(t,ZI.x),f.addScaledVector(o,ZI.y),f.addScaledVector(h,ZI.z),f)}static getInterpolatedAttribute(A,i,I,s,t,o){return PE.setScalar(0),cE.setScalar(0),HE.setScalar(0),PE.fromBufferAttribute(A,i),cE.fromBufferAttribute(A,I),HE.fromBufferAttribute(A,s),o.setScalar(0),o.addScaledVector(PE,t.x),o.addScaledVector(cE,t.y),o.addScaledVector(HE,t.z),o}static isFrontFacing(A,i,I,s){return yI.subVectors(I,i),XI.subVectors(A,i),yI.cross(XI).dot(s)<0}set(A,i,I){return this.a.copy(A),this.b.copy(i),this.c.copy(I),this}setFromPointsAndIndices(A,i,I,s){return this.a.copy(A[i]),this.b.copy(A[I]),this.c.copy(A[s]),this}setFromAttributeAndIndices(A,i,I,s){return this.a.fromBufferAttribute(A,i),this.b.fromBufferAttribute(A,I),this.c.fromBufferAttribute(A,s),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return yI.subVectors(this.c,this.b),XI.subVectors(this.a,this.b),yI.cross(XI).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return e.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,i){return e.getBarycoord(A,this.a,this.b,this.c,i)}getInterpolation(A,i,I,s,t){return e.getInterpolation(A,this.a,this.b,this.c,i,I,s,t)}containsPoint(A){return e.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return e.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,i){let I=this.a,s=this.b,t=this.c,o,h;Qt.subVectors(s,I),rt.subVectors(t,I),nE.subVectors(A,I);let f=Qt.dot(nE),y=rt.dot(nE);if(f<=0&&y<=0)return i.copy(I);EE.subVectors(A,s);let M=Qt.dot(EE),g=rt.dot(EE);if(M>=0&&g<=M)return i.copy(s);let n=f*g-M*y;if(n<=0&&f>=0&&M<=0)return o=f/(f-M),i.copy(I).addScaledVector(Qt,o);gE.subVectors(A,t);let E=Qt.dot(gE),P=rt.dot(gE);if(P>=0&&E<=P)return i.copy(t);let R=E*y-f*P;if(R<=0&&y>=0&&P<=0)return h=y/(y-P),i.copy(I).addScaledVector(rt,h);let H=M*P-E*g;if(H<=0&&g-M>=0&&E-P>=0)return zc.subVectors(t,s),h=(g-M)/(g-M+(E-P)),i.copy(s).addScaledVector(zc,h);let c=1/(H+R+n);return o=R*c,h=n*c,i.copy(I).addScaledVector(Qt,o).addScaledVector(rt,h)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},qi=class{constructor(A=new k(1/0,1/0,1/0),i=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=i}set(A,i){return this.min.copy(A),this.max.copy(i),this}setFromArray(A){this.makeEmpty();for(let i=0,I=A.length;i<I;i+=3)this.expandByPoint(MI.fromArray(A,i));return this}setFromBufferAttribute(A){this.makeEmpty();for(let i=0,I=A.count;i<I;i++)this.expandByPoint(MI.fromBufferAttribute(A,i));return this}setFromPoints(A){this.makeEmpty();for(let i=0,I=A.length;i<I;i++)this.expandByPoint(A[i]);return this}setFromCenterAndSize(A,i){let I=MI.copy(i).multiplyScalar(.5);return this.min.copy(A).sub(I),this.max.copy(A).add(I),this}setFromObject(A,i=!1){return this.makeEmpty(),this.expandByObject(A,i)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,i=!1){A.updateWorldMatrix(!1,!1);let I=A.geometry;if(I!==void 0){let t=I.getAttribute("position");if(i===!0&&t!==void 0&&A.isInstancedMesh!==!0)for(let o=0,h=t.count;o<h;o++)A.isMesh===!0?A.getVertexPosition(o,MI):MI.fromBufferAttribute(t,o),MI.applyMatrix4(A.matrixWorld),this.expandByPoint(MI);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),Ay.copy(A.boundingBox)):(I.boundingBox===null&&I.computeBoundingBox(),Ay.copy(I.boundingBox)),Ay.applyMatrix4(A.matrixWorld),this.union(Ay)}let s=A.children;for(let t=0,o=s.length;t<o;t++)this.expandByObject(s[t],i);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,i){return i.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,MI),MI.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let i,I;return A.normal.x>0?(i=A.normal.x*this.min.x,I=A.normal.x*this.max.x):(i=A.normal.x*this.max.x,I=A.normal.x*this.min.x),A.normal.y>0?(i+=A.normal.y*this.min.y,I+=A.normal.y*this.max.y):(i+=A.normal.y*this.max.y,I+=A.normal.y*this.min.y),A.normal.z>0?(i+=A.normal.z*this.min.z,I+=A.normal.z*this.max.z):(i+=A.normal.z*this.max.z,I+=A.normal.z*this.min.z),i<=-A.constant&&I>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(I0),iy.subVectors(this.max,I0),Bt.subVectors(A.a,I0),xt.subVectors(A.b,I0),Jt.subVectors(A.c,I0),De.subVectors(xt,Bt),Ke.subVectors(Jt,xt),ns.subVectors(Bt,Jt);let i=[0,-De.z,De.y,0,-Ke.z,Ke.y,0,-ns.z,ns.y,De.z,0,-De.x,Ke.z,0,-Ke.x,ns.z,0,-ns.x,-De.y,De.x,0,-Ke.y,Ke.x,0,-ns.y,ns.x,0];return!zE(i,Bt,xt,Jt,iy)||(i=[1,0,0,0,1,0,0,0,1],!zE(i,Bt,xt,Jt,iy))?!1:(Iy.crossVectors(De,Ke),i=[Iy.x,Iy.y,Iy.z],zE(i,Bt,xt,Jt,iy))}clampPoint(A,i){return i.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,MI).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(MI).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(WI[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),WI[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),WI[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),WI[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),WI[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),WI[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),WI[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),WI[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(WI),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(A){return this.min.fromArray(A.min),this.max.fromArray(A.max),this}},WI=[new k,new k,new k,new k,new k,new k,new k,new k],MI=new k,Ay=new qi,Bt=new k,xt=new k,Jt=new k,De=new k,Ke=new k,ns=new k,I0=new k,iy=new k,Iy=new k,Es=new k;function zE(e,A,i,I,s){for(let t=0,o=e.length-3;t<=o;t+=3){Es.fromArray(e,t);let h=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),f=A.dot(Es),y=i.dot(Es),M=I.dot(Es);if(Math.max(-Math.max(f,y,M),Math.min(f,y,M))>h)return!1}return!0}var $I=kS();function kS(){let e=new ArrayBuffer(4),A=new Float32Array(e),i=new Uint32Array(e),I=new Uint32Array(512),s=new Uint32Array(512);for(let f=0;f<256;++f){let y=f-127;y<-27?(I[f]=0,I[f|256]=32768,s[f]=24,s[f|256]=24):y<-14?(I[f]=1024>>-y-14,I[f|256]=1024>>-y-14|32768,s[f]=-y-1,s[f|256]=-y-1):y<=15?(I[f]=y+15<<10,I[f|256]=y+15<<10|32768,s[f]=13,s[f|256]=13):y<128?(I[f]=31744,I[f|256]=64512,s[f]=24,s[f|256]=24):(I[f]=31744,I[f|256]=64512,s[f]=13,s[f|256]=13)}let t=new Uint32Array(2048),o=new Uint32Array(64),h=new Uint32Array(64);for(let f=1;f<1024;++f){let y=f<<13,M=0;for(;(y&8388608)===0;)y<<=1,M-=8388608;y&=-8388609,M+=947912704,t[f]=y|M}for(let f=1024;f<2048;++f)t[f]=939524096+(f-1024<<13);for(let f=1;f<31;++f)o[f]=f<<23;o[31]=1199570944,o[32]=2147483648;for(let f=33;f<63;++f)o[f]=2147483648+(f-32<<23);o[63]=3347054592;for(let f=1;f<64;++f)f!==32&&(h[f]=1024);return{floatView:A,uint32View:i,baseTable:I,shiftTable:s,mantissaTable:t,exponentTable:o,offsetTable:h}}function U8(e){Math.abs(e)>65504&&UA("DataUtils.toHalfFloat(): Value out of range."),e=ii(e,-65504,65504),$I.floatView[0]=e;let A=$I.uint32View[0],i=A>>23&511;return $I.baseTable[i]+((A&8388607)>>$I.shiftTable[i])}function g0(e){let A=e>>10;return $I.uint32View[0]=$I.mantissaTable[$I.offsetTable[A]+(e&1023)]+$I.exponentTable[A],$I.floatView[0]}var Oy=class{static toHalfFloat(A){return U8(A)}static fromHalfFloat(A){return g0(A)}},pi=new k,ey=new cA,FS=0,Si=class extends K8{constructor(A,i,I=!1){if(super(),Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:FS++}),this.name="",this.array=A,this.itemSize=i,this.count=A!==void 0?A.length/i:0,this.normalized=I,this.usage=vf,this.updateRanges=[],this.gpuType=H8,this.version=0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,i){this.updateRanges.push({start:A,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this}copyAt(A,i,I){A*=this.itemSize,I*=i.itemSize;for(let s=0,t=this.itemSize;s<t;s++)this.array[A+s]=i.array[I+s];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let i=0,I=this.count;i<I;i++)ey.fromBufferAttribute(this,i),ey.applyMatrix3(A),this.setXY(i,ey.x,ey.y);else if(this.itemSize===3)for(let i=0,I=this.count;i<I;i++)pi.fromBufferAttribute(this,i),pi.applyMatrix3(A),this.setXYZ(i,pi.x,pi.y,pi.z);return this}applyMatrix4(A){for(let i=0,I=this.count;i<I;i++)pi.fromBufferAttribute(this,i),pi.applyMatrix4(A),this.setXYZ(i,pi.x,pi.y,pi.z);return this}applyNormalMatrix(A){for(let i=0,I=this.count;i<I;i++)pi.fromBufferAttribute(this,i),pi.applyNormalMatrix(A),this.setXYZ(i,pi.x,pi.y,pi.z);return this}transformDirection(A){for(let i=0,I=this.count;i<I;i++)pi.fromBufferAttribute(this,i),pi.transformDirection(A),this.setXYZ(i,pi.x,pi.y,pi.z);return this}set(A,i=0){return this.array.set(A,i),this}getComponent(A,i){let I=this.array[A*this.itemSize+i];return this.normalized&&(I=x8(I,this.array)),I}setComponent(A,i,I){return this.normalized&&(I=ti(I,this.array)),this.array[A*this.itemSize+i]=I,this}getX(A){let i=this.array[A*this.itemSize];return this.normalized&&(i=x8(i,this.array)),i}setX(A,i){return this.normalized&&(i=ti(i,this.array)),this.array[A*this.itemSize]=i,this}getY(A){let i=this.array[A*this.itemSize+1];return this.normalized&&(i=x8(i,this.array)),i}setY(A,i){return this.normalized&&(i=ti(i,this.array)),this.array[A*this.itemSize+1]=i,this}getZ(A){let i=this.array[A*this.itemSize+2];return this.normalized&&(i=x8(i,this.array)),i}setZ(A,i){return this.normalized&&(i=ti(i,this.array)),this.array[A*this.itemSize+2]=i,this}getW(A){let i=this.array[A*this.itemSize+3];return this.normalized&&(i=x8(i,this.array)),i}setW(A,i){return this.normalized&&(i=ti(i,this.array)),this.array[A*this.itemSize+3]=i,this}setXY(A,i,I){return A*=this.itemSize,this.normalized&&(i=ti(i,this.array),I=ti(I,this.array)),this.array[A+0]=i,this.array[A+1]=I,this}setXYZ(A,i,I,s){return A*=this.itemSize,this.normalized&&(i=ti(i,this.array),I=ti(I,this.array),s=ti(s,this.array)),this.array[A+0]=i,this.array[A+1]=I,this.array[A+2]=s,this}setXYZW(A,i,I,s,t){return A*=this.itemSize,this.normalized&&(i=ti(i,this.array),I=ti(I,this.array),s=ti(s,this.array),t=ti(t,this.array)),this.array[A+0]=i,this.array[A+1]=I,this.array[A+2]=s,this.array[A+3]=t,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return A.name=this.name,A.usage=this.usage,A.gpuType=this.gpuType,A}dispose(){this.dispatchEvent({type:"dispose"})}},my=class extends Si{constructor(A,i,I){super(new Int8Array(A),i,I)}},Vy=class extends Si{constructor(A,i,I){super(new Uint8Array(A),i,I)}},Xy=class extends Si{constructor(A,i,I){super(new Uint8ClampedArray(A),i,I)}},Zy=class extends Si{constructor(A,i,I){super(new Int16Array(A),i,I)}},Ot=class extends Si{constructor(A,i,I){super(new Uint16Array(A),i,I)}},Wy=class extends Si{constructor(A,i,I){super(new Int32Array(A),i,I)}},mt=class extends Si{constructor(A,i,I){super(new Uint32Array(A),i,I)}},qy=class extends Si{constructor(A,i,I){super(new Uint16Array(A),i,I),this.isFloat16BufferAttribute=!0}getX(A){let i=g0(this.array[A*this.itemSize]);return this.normalized&&(i=x8(i,this.array)),i}setX(A,i){return this.normalized&&(i=ti(i,this.array)),this.array[A*this.itemSize]=U8(i),this}getY(A){let i=g0(this.array[A*this.itemSize+1]);return this.normalized&&(i=x8(i,this.array)),i}setY(A,i){return this.normalized&&(i=ti(i,this.array)),this.array[A*this.itemSize+1]=U8(i),this}getZ(A){let i=g0(this.array[A*this.itemSize+2]);return this.normalized&&(i=x8(i,this.array)),i}setZ(A,i){return this.normalized&&(i=ti(i,this.array)),this.array[A*this.itemSize+2]=U8(i),this}getW(A){let i=g0(this.array[A*this.itemSize+3]);return this.normalized&&(i=x8(i,this.array)),i}setW(A,i){return this.normalized&&(i=ti(i,this.array)),this.array[A*this.itemSize+3]=U8(i),this}setXY(A,i,I){return A*=this.itemSize,this.normalized&&(i=ti(i,this.array),I=ti(I,this.array)),this.array[A+0]=U8(i),this.array[A+1]=U8(I),this}setXYZ(A,i,I,s){return A*=this.itemSize,this.normalized&&(i=ti(i,this.array),I=ti(I,this.array),s=ti(s,this.array)),this.array[A+0]=U8(i),this.array[A+1]=U8(I),this.array[A+2]=U8(s),this}setXYZW(A,i,I,s,t){return A*=this.itemSize,this.normalized&&(i=ti(i,this.array),I=ti(I,this.array),s=ti(s,this.array),t=ti(t,this.array)),this.array[A+0]=U8(i),this.array[A+1]=U8(I),this.array[A+2]=U8(s),this.array[A+3]=U8(t),this}},NA=class extends Si{constructor(A,i,I){super(new Float32Array(A),i,I)}},TS=new qi,e0=new k,SE=new k,mi=class{constructor(A=new k,i=-1){this.isSphere=!0,this.center=A,this.radius=i}set(A,i){return this.center.copy(A),this.radius=i,this}setFromPoints(A,i){let I=this.center;i!==void 0?I.copy(i):TS.setFromPoints(A).getCenter(I);let s=0;for(let t=0,o=A.length;t<o;t++)s=Math.max(s,I.distanceToSquared(A[t]));return this.radius=Math.sqrt(s),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let i=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=i*i}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,i){let I=this.center.distanceToSquared(A);return i.copy(A),I>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;e0.subVectors(A,this.center);let i=e0.lengthSq();if(i>this.radius*this.radius){let I=Math.sqrt(i),s=(I-this.radius)*.5;this.center.addScaledVector(e0,s/I),this.radius+=s}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(SE.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(e0.copy(A.center).add(SE)),this.expandByPoint(e0.copy(A.center).sub(SE))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(A){return this.radius=A.radius,this.center.fromArray(A.center),this}},YS=0,Z8=new $A,RE=new Pi,vt=new k,N8=new qi,s0=new qi,A8=new k,si=class e extends K8{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YS++}),this.uuid=d8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(oS(A)?mt:Ot)(A,1):this.index=A,this}setIndirect(A,i=0){return this.indirect=A,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,i){return this.attributes[A]=i,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,i,I=0){this.groups.push({start:A,count:i,materialIndex:I})}clearGroups(){this.groups=[]}setDrawRange(A,i){this.drawRange.start=A,this.drawRange.count=i}applyMatrix4(A){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(A),i.needsUpdate=!0);let I=this.attributes.normal;if(I!==void 0){let t=new ei().getNormalMatrix(A);I.applyNormalMatrix(t),I.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(A),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(A){return Z8.makeRotationFromQuaternion(A),this.applyMatrix4(Z8),this}rotateX(A){return Z8.makeRotationX(A),this.applyMatrix4(Z8),this}rotateY(A){return Z8.makeRotationY(A),this.applyMatrix4(Z8),this}rotateZ(A){return Z8.makeRotationZ(A),this.applyMatrix4(Z8),this}translate(A,i,I){return Z8.makeTranslation(A,i,I),this.applyMatrix4(Z8),this}scale(A,i,I){return Z8.makeScale(A,i,I),this.applyMatrix4(Z8),this}lookAt(A){return RE.lookAt(A),RE.updateMatrix(),this.applyMatrix4(RE.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vt).negate(),this.translate(vt.x,vt.y,vt.z),this}setFromPoints(A){let i=this.getAttribute("position");if(i===void 0){let I=[];for(let s=0,t=A.length;s<t;s++){let o=A[s];I.push(o.x,o.y,o.z||0)}this.setAttribute("position",new NA(I,3))}else{let I=Math.min(A.length,i.count);for(let s=0;s<I;s++){let t=A[s];i.setXYZ(s,t.x,t.y,t.z||0)}A.length>i.count&&UA("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let A=this.attributes.position,i=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){ZA("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),i)for(let I=0,s=i.length;I<s;I++){let t=i[I];N8.setFromBufferAttribute(t),this.morphTargetsRelative?(A8.addVectors(this.boundingBox.min,N8.min),this.boundingBox.expandByPoint(A8),A8.addVectors(this.boundingBox.max,N8.max),this.boundingBox.expandByPoint(A8)):(this.boundingBox.expandByPoint(N8.min),this.boundingBox.expandByPoint(N8.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ZA('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let A=this.attributes.position,i=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){ZA("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(A){let I=this.boundingSphere.center;if(N8.setFromBufferAttribute(A),i)for(let t=0,o=i.length;t<o;t++){let h=i[t];s0.setFromBufferAttribute(h),this.morphTargetsRelative?(A8.addVectors(N8.min,s0.min),N8.expandByPoint(A8),A8.addVectors(N8.max,s0.max),N8.expandByPoint(A8)):(N8.expandByPoint(s0.min),N8.expandByPoint(s0.max))}N8.getCenter(I);let s=0;for(let t=0,o=A.count;t<o;t++)A8.fromBufferAttribute(A,t),s=Math.max(s,I.distanceToSquared(A8));if(i)for(let t=0,o=i.length;t<o;t++){let h=i[t],f=this.morphTargetsRelative;for(let y=0,M=h.count;y<M;y++)A8.fromBufferAttribute(h,y),f&&(vt.fromBufferAttribute(A,y),A8.add(vt)),s=Math.max(s,I.distanceToSquared(A8))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ZA('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,i=this.attributes;if(A===null||i.position===void 0||i.normal===void 0||i.uv===void 0){ZA("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let I=i.position,s=i.normal,t=i.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==I.count)&&(o=new Si(new Float32Array(4*I.count),4),this.setAttribute("tangent",o));let h=[],f=[];for(let Q=0;Q<I.count;Q++)h[Q]=new k,f[Q]=new k;let y=new k,M=new k,g=new k,n=new cA,E=new cA,P=new cA,R=new k,H=new k;function c(Q,x,w){y.fromBufferAttribute(I,Q),M.fromBufferAttribute(I,x),g.fromBufferAttribute(I,w),n.fromBufferAttribute(t,Q),E.fromBufferAttribute(t,x),P.fromBufferAttribute(t,w),M.sub(y),g.sub(y),E.sub(n),P.sub(n);let G=1/(E.x*P.y-P.x*E.y);isFinite(G)&&(R.copy(M).multiplyScalar(P.y).addScaledVector(g,-E.y).multiplyScalar(G),H.copy(g).multiplyScalar(E.x).addScaledVector(M,-P.x).multiplyScalar(G),h[Q].add(R),h[x].add(R),h[w].add(R),f[Q].add(H),f[x].add(H),f[w].add(H))}let S=this.groups;S.length===0&&(S=[{start:0,count:A.count}]);for(let Q=0,x=S.length;Q<x;++Q){let w=S[Q],G=w.start,a=w.count;for(let F=G,D=G+a;F<D;F+=3)c(A.getX(F+0),A.getX(F+1),A.getX(F+2))}let r=new k,z=new k,B=new k,C=new k;function v(Q){B.fromBufferAttribute(s,Q),C.copy(B);let x=h[Q];r.copy(x),r.sub(B.multiplyScalar(B.dot(x))).normalize(),z.crossVectors(C,x);let G=z.dot(f[Q])<0?-1:1;o.setXYZW(Q,r.x,r.y,r.z,G)}for(let Q=0,x=S.length;Q<x;++Q){let w=S[Q],G=w.start,a=w.count;for(let F=G,D=G+a;F<D;F+=3)v(A.getX(F+0)),v(A.getX(F+1)),v(A.getX(F+2))}this._transformed=!0}computeVertexNormals(){let A=this.index,i=this.getAttribute("position");if(i!==void 0){let I=this.getAttribute("normal");if(I===void 0||I.count!==i.count)I=new Si(new Float32Array(i.count*3),3),this.setAttribute("normal",I);else for(let n=0,E=I.count;n<E;n++)I.setXYZ(n,0,0,0);let s=new k,t=new k,o=new k,h=new k,f=new k,y=new k,M=new k,g=new k;if(A)for(let n=0,E=A.count;n<E;n+=3){let P=A.getX(n+0),R=A.getX(n+1),H=A.getX(n+2);s.fromBufferAttribute(i,P),t.fromBufferAttribute(i,R),o.fromBufferAttribute(i,H),M.subVectors(o,t),g.subVectors(s,t),M.cross(g),h.fromBufferAttribute(I,P),f.fromBufferAttribute(I,R),y.fromBufferAttribute(I,H),h.add(M),f.add(M),y.add(M),I.setXYZ(P,h.x,h.y,h.z),I.setXYZ(R,f.x,f.y,f.z),I.setXYZ(H,y.x,y.y,y.z)}else for(let n=0,E=i.count;n<E;n+=3)s.fromBufferAttribute(i,n+0),t.fromBufferAttribute(i,n+1),o.fromBufferAttribute(i,n+2),M.subVectors(o,t),g.subVectors(s,t),M.cross(g),I.setXYZ(n+0,M.x,M.y,M.z),I.setXYZ(n+1,M.x,M.y,M.z),I.setXYZ(n+2,M.x,M.y,M.z);this.normalizeNormals(),I.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let i=0,I=A.count;i<I;i++)A8.fromBufferAttribute(A,i),A8.normalize(),A.setXYZ(i,A8.x,A8.y,A8.z)}toNonIndexed(){function A(h,f){let y=h.array,M=h.itemSize,g=h.normalized,n=new y.constructor(f.length*M),E=0,P=0;for(let R=0,H=f.length;R<H;R++){h.isInterleavedBufferAttribute?E=f[R]*h.data.stride+h.offset:E=f[R]*M;for(let c=0;c<M;c++)n[P++]=y[E++]}return new Si(n,M,g)}if(this.index===null)return UA("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new e,I=this.index.array,s=this.attributes;for(let h in s){let f=s[h],y=A(f,I);i.setAttribute(h,y)}let t=this.morphAttributes;for(let h in t){let f=[],y=t[h];for(let M=0,g=y.length;M<g;M++){let n=y[M],E=A(n,I);f.push(E)}i.morphAttributes[h]=f}i.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let h=0,f=o.length;h<f;h++){let y=o[h];i.addGroup(y.start,y.count,y.materialIndex)}return i}toJSON(){let A={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,A.name=this.name,Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let f=this.parameters;for(let y in f)f[y]!==void 0&&(A[y]=f[y]);return A}A.data={attributes:{}};let i=this.index;i!==null&&(A.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let I=this.attributes;for(let f in I){let y=I[f];A.data.attributes[f]=y.toJSON(A.data)}let s={},t=!1;for(let f in this.morphAttributes){let y=this.morphAttributes[f],M=[];for(let g=0,n=y.length;g<n;g++){let E=y[g];M.push(E.toJSON(A.data))}M.length>0&&(s[f]=M,t=!0)}t&&(A.data.morphAttributes=s,A.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(A.data.groups=JSON.parse(JSON.stringify(o)));let h=this.boundingSphere;return h!==null&&(A.data.boundingSphere=h.toJSON()),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=A.name;let I=A.index;I!==null&&this.setIndex(I.clone());let s=A.attributes;for(let y in s){let M=s[y];this.setAttribute(y,M.clone(i))}let t=A.morphAttributes;for(let y in t){let M=[],g=t[y];for(let n=0,E=g.length;n<E;n++)M.push(g[n].clone(i));this.morphAttributes[y]=M}this.morphTargetsRelative=A.morphTargetsRelative;let o=A.groups;for(let y=0,M=o.length;y<M;y++){let g=o[y];this.addGroup(g.start,g.count,g.materialIndex)}let h=A.boundingBox;h!==null&&(this.boundingBox=h.clone());let f=A.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this._transformed=A._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},as=class{constructor(A,i){this.isInterleavedBuffer=!0,this.array=A,this.stride=i,this.count=A!==void 0?A.length/i:0,this.usage=vf,this.updateRanges=[],this.version=0,this.uuid=d8()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,i){this.updateRanges.push({start:A,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,i,I){A*=this.stride,I*=i.stride;for(let s=0,t=this.stride;s<t;s++)this.array[A+s]=i.array[I+s];return this}set(A,i=0){return this.array.set(A,i),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=d8()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let i=new this.array.constructor(A.arrayBuffers[this.array.buffer._uuid]),I=new this.constructor(i,this.stride);return I.setUsage(this.usage),I}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=d8()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let i={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}},r8=new k,be=class e{constructor(A,i,I,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=i,this.offset=I,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let i=0,I=this.data.count;i<I;i++)r8.fromBufferAttribute(this,i),r8.applyMatrix4(A),this.setXYZ(i,r8.x,r8.y,r8.z);return this}applyNormalMatrix(A){for(let i=0,I=this.count;i<I;i++)r8.fromBufferAttribute(this,i),r8.applyNormalMatrix(A),this.setXYZ(i,r8.x,r8.y,r8.z);return this}transformDirection(A){for(let i=0,I=this.count;i<I;i++)r8.fromBufferAttribute(this,i),r8.transformDirection(A),this.setXYZ(i,r8.x,r8.y,r8.z);return this}getComponent(A,i){let I=this.array[A*this.data.stride+this.offset+i];return this.normalized&&(I=x8(I,this.array)),I}setComponent(A,i,I){return this.normalized&&(I=ti(I,this.array)),this.data.array[A*this.data.stride+this.offset+i]=I,this}setX(A,i){return this.normalized&&(i=ti(i,this.array)),this.data.array[A*this.data.stride+this.offset]=i,this}setY(A,i){return this.normalized&&(i=ti(i,this.array)),this.data.array[A*this.data.stride+this.offset+1]=i,this}setZ(A,i){return this.normalized&&(i=ti(i,this.array)),this.data.array[A*this.data.stride+this.offset+2]=i,this}setW(A,i){return this.normalized&&(i=ti(i,this.array)),this.data.array[A*this.data.stride+this.offset+3]=i,this}getX(A){let i=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(i=x8(i,this.array)),i}getY(A){let i=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(i=x8(i,this.array)),i}getZ(A){let i=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(i=x8(i,this.array)),i}getW(A){let i=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(i=x8(i,this.array)),i}setXY(A,i,I){return A=A*this.data.stride+this.offset,this.normalized&&(i=ti(i,this.array),I=ti(I,this.array)),this.data.array[A+0]=i,this.data.array[A+1]=I,this}setXYZ(A,i,I,s){return A=A*this.data.stride+this.offset,this.normalized&&(i=ti(i,this.array),I=ti(I,this.array),s=ti(s,this.array)),this.data.array[A+0]=i,this.data.array[A+1]=I,this.data.array[A+2]=s,this}setXYZW(A,i,I,s,t){return A=A*this.data.stride+this.offset,this.normalized&&(i=ti(i,this.array),I=ti(I,this.array),s=ti(s,this.array),t=ti(t,this.array)),this.data.array[A+0]=i,this.data.array[A+1]=I,this.data.array[A+2]=s,this.data.array[A+3]=t,this}clone(A){if(A===void 0){bt("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let I=0;I<this.count;I++){let s=I*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)i.push(this.data.array[s+t])}return new Si(new this.array.constructor(i),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new e(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){bt("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let I=0;I<this.count;I++){let s=I*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)i.push(this.data.array[s+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},CE=new k,lS=new k,jS=new ei,W8=class{constructor(A=new k(1,0,0),i=0){this.isPlane=!0,this.normal=A,this.constant=i}set(A,i){return this.normal.copy(A),this.constant=i,this}setComponents(A,i,I,s){return this.normal.set(A,i,I),this.constant=s,this}setFromNormalAndCoplanarPoint(A,i){return this.normal.copy(A),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(A,i,I){let s=CE.subVectors(I,i).cross(lS.subVectors(A,i)).normalize();return this.setFromNormalAndCoplanarPoint(s,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,i){return i.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,i,I=!0){let s=A.delta(CE),t=this.normal.dot(s);if(t===0)return this.distanceToPoint(A.start)===0?i.copy(A.start):null;let o=-(A.start.dot(this.normal)+this.constant)/t;return I===!0&&(o<0||o>1)?null:i.copy(A.start).addScaledVector(s,o)}intersectsLine(A){let i=this.distanceToPoint(A.start),I=this.distanceToPoint(A.end);return i<0&&I>0||I<0&&i>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,i){let I=i||jS.getNormalMatrix(A),s=this.coplanarPoint(CE).applyMatrix4(A),t=this.normal.applyMatrix3(I).normalize();return this.constant=-s.dot(t),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(A){return this.normal.fromArray(A.normal),this.constant=A.constant,this}},NS=0,Vi=class extends K8{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:NS++}),this.uuid=d8(),this.name="",this.type="Material",this.blending=js,this.side=iI,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qM,this.blendDst=_M,this.blendEquation=qe,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new TA(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=H0,this.stencilZFail=H0,this.stencilZPass=H0,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let i in A){let I=A[i];if(I===void 0){UA(`Material: parameter '${i}' has value of undefined.`);continue}let s=this[i];if(s===void 0){UA(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(I):s&&s.isVector2&&I&&I.isVector2||s&&s.isEuler&&I&&I.isEuler||s&&s.isVector3&&I&&I.isVector3?s.copy(I):this[i]=I}}toJSON(A){let i=A===void 0||typeof A=="string";i&&(A={textures:{},images:{}});let I={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};I.uuid=this.uuid,I.type=this.type,I.blending=this.blending,I.side=this.side,I.shadowSide=this.shadowSide,I.vertexColors=this.vertexColors,I.opacity=this.opacity,I.transparent=this.transparent,I.blendSrc=this.blendSrc,I.blendDst=this.blendDst,I.blendEquation=this.blendEquation,I.blendSrcAlpha=this.blendSrcAlpha,I.blendDstAlpha=this.blendDstAlpha,I.blendEquationAlpha=this.blendEquationAlpha,I.blendColor=this.blendColor.getHex(),I.blendAlpha=this.blendAlpha,I.depthFunc=this.depthFunc,I.depthTest=this.depthTest,I.depthWrite=this.depthWrite,I.colorWrite=this.colorWrite,I.clipIntersection=this.clipIntersection,I.clipShadows=this.clipShadows,I.stencilWriteMask=this.stencilWriteMask,I.stencilFunc=this.stencilFunc,I.stencilRef=this.stencilRef,I.stencilFuncMask=this.stencilFuncMask,I.stencilFail=this.stencilFail,I.stencilZFail=this.stencilZFail,I.stencilZPass=this.stencilZPass,I.stencilWrite=this.stencilWrite,I.polygonOffset=this.polygonOffset,I.polygonOffsetFactor=this.polygonOffsetFactor,I.polygonOffsetUnits=this.polygonOffsetUnits,I.dithering=this.dithering,I.alphaTest=this.alphaTest,I.alphaHash=this.alphaHash,I.alphaToCoverage=this.alphaToCoverage,I.premultipliedAlpha=this.premultipliedAlpha,I.forceSinglePass=this.forceSinglePass,I.allowOverride=this.allowOverride,I.visible=this.visible,I.toneMapped=this.toneMapped,I.name=this.name,this.color&&this.color.isColor&&(I.color=this.color.getHex()),this.roughness!==void 0&&(I.roughness=this.roughness),this.metalness!==void 0&&(I.metalness=this.metalness),this.sheen!==void 0&&(I.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(I.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(I.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(I.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(I.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(I.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(I.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(I.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(I.shininess=this.shininess),this.clearcoat!==void 0&&(I.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(I.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(I.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(I.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(I.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,I.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(I.sheenColorMap=this.sheenColorMap.toJSON(A).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(I.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(A).uuid),this.dispersion!==void 0&&(I.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(I.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(I.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(I.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(I.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(I.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(I.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(I.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(I.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(I.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(I.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(I.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(I.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(I.lightMap=this.lightMap.toJSON(A).uuid,I.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(I.aoMap=this.aoMap.toJSON(A).uuid,I.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(I.bumpMap=this.bumpMap.toJSON(A).uuid,I.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(I.normalMap=this.normalMap.toJSON(A).uuid,I.normalMapType=this.normalMapType,I.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(I.displacementMap=this.displacementMap.toJSON(A).uuid,I.displacementScale=this.displacementScale,I.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(I.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(I.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(I.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(I.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(I.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(I.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(I.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(I.combine=this.combine)),this.envMapRotation!==void 0&&(I.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(I.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(I.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(I.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(I.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(I.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(I.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(I.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(I.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&(I.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(I.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(I.size=this.size),this.sizeAttenuation!==void 0&&(I.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(I.clippingPlanes=this.clippingPlanes.map(t=>t.toJSON())),this.rotation!==void 0&&(I.rotation=this.rotation),this.depthPacking!==void 0&&(I.depthPacking=this.depthPacking),this.linewidth!==void 0&&(I.linewidth=this.linewidth),this.linecap!==void 0&&(I.linecap=this.linecap),this.linejoin!==void 0&&(I.linejoin=this.linejoin),this.dashSize!==void 0&&(I.dashSize=this.dashSize),this.gapSize!==void 0&&(I.gapSize=this.gapSize),this.scale!==void 0&&(I.scale=this.scale),this.wireframe!==void 0&&(I.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(I.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(I.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(I.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(I.flatShading=this.flatShading),this.fog!==void 0&&(I.fog=this.fog),Object.keys(this.userData).length>0&&(I.userData=this.userData);function s(t){let o=[];for(let h in t){let f=t[h];delete f.metadata,o.push(f)}return o}if(i){let t=s(A.textures),o=s(A.images);t.length>0&&(I.textures=t),o.length>0&&(I.images=o)}return I}fromJSON(A,i){if(A.uuid!==void 0&&(this.uuid=A.uuid),A.name!==void 0&&(this.name=A.name),A.color!==void 0&&this.color!==void 0&&this.color.setHex(A.color),A.roughness!==void 0&&(this.roughness=A.roughness),A.metalness!==void 0&&(this.metalness=A.metalness),A.sheen!==void 0&&(this.sheen=A.sheen),A.sheenColor!==void 0&&(this.sheenColor=new TA().setHex(A.sheenColor)),A.sheenRoughness!==void 0&&(this.sheenRoughness=A.sheenRoughness),A.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(A.emissive),A.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(A.specular),A.specularIntensity!==void 0&&(this.specularIntensity=A.specularIntensity),A.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(A.specularColor),A.shininess!==void 0&&(this.shininess=A.shininess),A.clearcoat!==void 0&&(this.clearcoat=A.clearcoat),A.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=A.clearcoatRoughness),A.dispersion!==void 0&&(this.dispersion=A.dispersion),A.retroreflectivity!==void 0&&(this.retroreflectivity=A.retroreflectivity),A.iridescence!==void 0&&(this.iridescence=A.iridescence),A.iridescenceIOR!==void 0&&(this.iridescenceIOR=A.iridescenceIOR),A.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=A.iridescenceThicknessRange),A.transmission!==void 0&&(this.transmission=A.transmission),A.thickness!==void 0&&(this.thickness=A.thickness),A.attenuationDistance!==void 0&&(this.attenuationDistance=A.attenuationDistance),A.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(A.attenuationColor),A.anisotropy!==void 0&&(this.anisotropy=A.anisotropy),A.anisotropyRotation!==void 0&&(this.anisotropyRotation=A.anisotropyRotation),A.fog!==void 0&&(this.fog=A.fog),A.flatShading!==void 0&&(this.flatShading=A.flatShading),A.blending!==void 0&&(this.blending=A.blending),A.combine!==void 0&&(this.combine=A.combine),A.side!==void 0&&(this.side=A.side),A.shadowSide!==void 0&&(this.shadowSide=A.shadowSide),A.opacity!==void 0&&(this.opacity=A.opacity),A.transparent!==void 0&&(this.transparent=A.transparent),A.alphaTest!==void 0&&(this.alphaTest=A.alphaTest),A.alphaHash!==void 0&&(this.alphaHash=A.alphaHash),A.depthFunc!==void 0&&(this.depthFunc=A.depthFunc),A.depthTest!==void 0&&(this.depthTest=A.depthTest),A.depthWrite!==void 0&&(this.depthWrite=A.depthWrite),A.colorWrite!==void 0&&(this.colorWrite=A.colorWrite),A.clippingPlanes!==void 0&&(this.clippingPlanes=A.clippingPlanes.map(I=>new W8().fromJSON(I))),A.clipIntersection!==void 0&&(this.clipIntersection=A.clipIntersection),A.clipShadows!==void 0&&(this.clipShadows=A.clipShadows),A.depthPacking!==void 0&&(this.depthPacking=A.depthPacking),A.blendSrc!==void 0&&(this.blendSrc=A.blendSrc),A.blendDst!==void 0&&(this.blendDst=A.blendDst),A.blendEquation!==void 0&&(this.blendEquation=A.blendEquation),A.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=A.blendSrcAlpha),A.blendDstAlpha!==void 0&&(this.blendDstAlpha=A.blendDstAlpha),A.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=A.blendEquationAlpha),A.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(A.blendColor),A.blendAlpha!==void 0&&(this.blendAlpha=A.blendAlpha),A.stencilWriteMask!==void 0&&(this.stencilWriteMask=A.stencilWriteMask),A.stencilFunc!==void 0&&(this.stencilFunc=A.stencilFunc),A.stencilRef!==void 0&&(this.stencilRef=A.stencilRef),A.stencilFuncMask!==void 0&&(this.stencilFuncMask=A.stencilFuncMask),A.stencilFail!==void 0&&(this.stencilFail=A.stencilFail),A.stencilZFail!==void 0&&(this.stencilZFail=A.stencilZFail),A.stencilZPass!==void 0&&(this.stencilZPass=A.stencilZPass),A.stencilWrite!==void 0&&(this.stencilWrite=A.stencilWrite),A.wireframe!==void 0&&(this.wireframe=A.wireframe),A.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=A.wireframeLinewidth),A.wireframeLinecap!==void 0&&(this.wireframeLinecap=A.wireframeLinecap),A.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=A.wireframeLinejoin),A.rotation!==void 0&&(this.rotation=A.rotation),A.linewidth!==void 0&&(this.linewidth=A.linewidth),A.linecap!==void 0&&(this.linecap=A.linecap),A.linejoin!==void 0&&(this.linejoin=A.linejoin),A.dashSize!==void 0&&(this.dashSize=A.dashSize),A.gapSize!==void 0&&(this.gapSize=A.gapSize),A.scale!==void 0&&(this.scale=A.scale),A.polygonOffset!==void 0&&(this.polygonOffset=A.polygonOffset),A.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=A.polygonOffsetFactor),A.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=A.polygonOffsetUnits),A.dithering!==void 0&&(this.dithering=A.dithering),A.alphaToCoverage!==void 0&&(this.alphaToCoverage=A.alphaToCoverage),A.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=A.premultipliedAlpha),A.forceSinglePass!==void 0&&(this.forceSinglePass=A.forceSinglePass),A.allowOverride!==void 0&&(this.allowOverride=A.allowOverride),A.visible!==void 0&&(this.visible=A.visible),A.toneMapped!==void 0&&(this.toneMapped=A.toneMapped),A.userData!==void 0&&(this.userData=A.userData),A.vertexColors!==void 0&&(typeof A.vertexColors=="number"?this.vertexColors=A.vertexColors>0:this.vertexColors=A.vertexColors),A.size!==void 0&&(this.size=A.size),A.sizeAttenuation!==void 0&&(this.sizeAttenuation=A.sizeAttenuation),A.map!==void 0&&(this.map=i[A.map]||null),A.matcap!==void 0&&(this.matcap=i[A.matcap]||null),A.alphaMap!==void 0&&(this.alphaMap=i[A.alphaMap]||null),A.bumpMap!==void 0&&(this.bumpMap=i[A.bumpMap]||null),A.bumpScale!==void 0&&(this.bumpScale=A.bumpScale),A.normalMap!==void 0&&(this.normalMap=i[A.normalMap]||null),A.normalMapType!==void 0&&(this.normalMapType=A.normalMapType),A.normalScale!==void 0){let I=A.normalScale;Array.isArray(I)===!1&&(I=[I,I]),this.normalScale=new cA().fromArray(I)}return A.displacementMap!==void 0&&(this.displacementMap=i[A.displacementMap]||null),A.displacementScale!==void 0&&(this.displacementScale=A.displacementScale),A.displacementBias!==void 0&&(this.displacementBias=A.displacementBias),A.roughnessMap!==void 0&&(this.roughnessMap=i[A.roughnessMap]||null),A.metalnessMap!==void 0&&(this.metalnessMap=i[A.metalnessMap]||null),A.emissiveMap!==void 0&&(this.emissiveMap=i[A.emissiveMap]||null),A.emissiveIntensity!==void 0&&(this.emissiveIntensity=A.emissiveIntensity),A.specularMap!==void 0&&(this.specularMap=i[A.specularMap]||null),A.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[A.specularIntensityMap]||null),A.specularColorMap!==void 0&&(this.specularColorMap=i[A.specularColorMap]||null),A.envMap!==void 0&&(this.envMap=i[A.envMap]||null),A.envMapRotation!==void 0&&this.envMapRotation.fromArray(A.envMapRotation),A.envMapIntensity!==void 0&&(this.envMapIntensity=A.envMapIntensity),A.reflectivity!==void 0&&(this.reflectivity=A.reflectivity),A.refractionRatio!==void 0&&(this.refractionRatio=A.refractionRatio),A.lightMap!==void 0&&(this.lightMap=i[A.lightMap]||null),A.lightMapIntensity!==void 0&&(this.lightMapIntensity=A.lightMapIntensity),A.aoMap!==void 0&&(this.aoMap=i[A.aoMap]||null),A.aoMapIntensity!==void 0&&(this.aoMapIntensity=A.aoMapIntensity),A.gradientMap!==void 0&&(this.gradientMap=i[A.gradientMap]||null),A.clearcoatMap!==void 0&&(this.clearcoatMap=i[A.clearcoatMap]||null),A.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[A.clearcoatRoughnessMap]||null),A.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[A.clearcoatNormalMap]||null),A.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new cA().fromArray(A.clearcoatNormalScale)),A.iridescenceMap!==void 0&&(this.iridescenceMap=i[A.iridescenceMap]||null),A.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[A.iridescenceThicknessMap]||null),A.transmissionMap!==void 0&&(this.transmissionMap=i[A.transmissionMap]||null),A.thicknessMap!==void 0&&(this.thicknessMap=i[A.thicknessMap]||null),A.anisotropyMap!==void 0&&(this.anisotropyMap=i[A.anisotropyMap]||null),A.sheenColorMap!==void 0&&(this.sheenColorMap=i[A.sheenColorMap]||null),A.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[A.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let i=A.clippingPlanes,I=null;if(i!==null){let s=i.length;I=new Array(s);for(let t=0;t!==s;++t)I[t]=i[t].clone()}return this.clippingPlanes=I,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.allowOverride=A.allowOverride,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}},Vt=class extends Vi{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new TA(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},wt,t0=new k,Lt=new k,Gt=new k,at=new cA,o0=new cA,zz=new $A,sy=new k,h0=new k,ty=new k,Sc=new cA,QE=new cA,Rc=new cA,U0=class extends Pi{constructor(A=new Vt){if(super(),this.isSprite=!0,this.type="Sprite",wt===void 0){wt=new si;let i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),I=new as(i,5);wt.setIndex([0,1,2,0,2,3]),wt.setAttribute("position",new be(I,3,0,!1)),wt.setAttribute("uv",new be(I,2,3,!1))}this.geometry=wt,this.material=A,this.center=new cA(.5,.5),this.count=1}intersectsFrustum(A){return A.intersectsSprite(this)}raycast(A,i){A.camera===null&&ZA('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lt.setFromMatrixScale(this.matrixWorld),zz.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),Gt.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lt.multiplyScalar(-Gt.z);let I=this.material.rotation,s,t;I!==0&&(t=Math.cos(I),s=Math.sin(I));let o=this.center;oy(sy.set(-.5,-.5,0),Gt,o,Lt,s,t),oy(h0.set(.5,-.5,0),Gt,o,Lt,s,t),oy(ty.set(.5,.5,0),Gt,o,Lt,s,t),Sc.set(0,0),QE.set(1,0),Rc.set(1,1);let h=A.ray.intersectTriangle(sy,h0,ty,!1,t0);if(h===null&&(oy(h0.set(-.5,.5,0),Gt,o,Lt,s,t),QE.set(0,1),h=A.ray.intersectTriangle(sy,ty,h0,!1,t0),h===null))return;let f=A.ray.origin.distanceTo(t0);f<A.near||f>A.far||i.push({distance:f,point:t0.clone(),uv:EI.getInterpolation(t0,sy,h0,ty,Sc,QE,Rc,new cA),face:null,object:this})}copy(A,i){return super.copy(A,i),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}};function oy(e,A,i,I,s,t){at.subVectors(e,i).addScalar(.5).multiply(I),s!==void 0?(o0.x=t*at.x-s*at.y,o0.y=s*at.x+t*at.y):o0.copy(at),e.copy(A),e.x+=o0.x,e.y+=o0.y,e.applyMatrix4(zz)}var hy=new k,Cc=new k,D0=class extends Pi{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(A){super.copy(A,!1);let i=A.levels;for(let I=0,s=i.length;I<s;I++){let t=i[I];this.addLevel(t.object.clone(),t.distance,t.hysteresis)}return this.autoUpdate=A.autoUpdate,this}addLevel(A,i=0,I=0){i=Math.abs(i);let s=this.levels,t;for(t=0;t<s.length&&!(i<s[t].distance);t++);return s.splice(t,0,{distance:i,hysteresis:I,object:A}),this.add(A),this}removeLevel(A){let i=this.levels;for(let I=0;I<i.length;I++)if(i[I].distance===A){let s=i.splice(I,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(A){let i=this.levels;if(i.length>0){let I,s;for(I=1,s=i.length;I<s;I++){let t=i[I].distance;if(i[I].object.visible&&(t-=t*i[I].hysteresis),A<t)break}return i[I-1].object}return null}raycast(A,i){if(this.levels.length>0){hy.setFromMatrixPosition(this.matrixWorld);let s=A.ray.origin.distanceTo(hy);this.getObjectForDistance(s).raycast(A,i)}}update(A){let i=this.levels;if(i.length>1){hy.setFromMatrixPosition(A.matrixWorld),Cc.setFromMatrixPosition(this.matrixWorld);let I=hy.distanceTo(Cc)/A.zoom;i[0].object.visible=!0;let s,t;for(s=1,t=i.length;s<t;s++){let o=i[s].distance;if(i[s].object.visible&&(o-=o*i[s].hysteresis),I>=o)i[s-1].object.visible=!1,i[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<t;s++)i[s].object.visible=!1}}toJSON(A){let i=super.toJSON(A);i.object.autoUpdate=this.autoUpdate,i.object.levels=[];let I=this.levels;for(let s=0,t=I.length;s<t;s++){let o=I[s];i.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return i}},qI=new k,rE=new k,fy=new k,yy=new k,se=class{constructor(A=new k,i=new k(0,0,-1)){this.origin=A,this.direction=i}set(A,i){return this.origin.copy(A),this.direction.copy(i),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,i){return i.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,qI)),this}closestPointToPoint(A,i){i.subVectors(A,this.origin);let I=i.dot(this.direction);return I<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,I)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let i=qI.subVectors(A,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(A):(qI.copy(this.origin).addScaledVector(this.direction,i),qI.distanceToSquared(A))}distanceSqToSegment(A,i,I,s){rE.copy(A).add(i).multiplyScalar(.5),fy.copy(i).sub(A).normalize(),yy.copy(this.origin).sub(rE);let t=A.distanceTo(i)*.5,o=-this.direction.dot(fy),h=yy.dot(this.direction),f=-yy.dot(fy),y=yy.lengthSq(),M=Math.abs(1-o*o),g,n,E,P;if(M>0)if(g=o*f-h,n=o*h-f,P=t*M,g>=0)if(n>=-P)if(n<=P){let R=1/M;g*=R,n*=R,E=g*(g+o*n+2*h)+n*(o*g+n+2*f)+y}else n=t,g=Math.max(0,-(o*n+h)),E=-g*g+n*(n+2*f)+y;else n=-t,g=Math.max(0,-(o*n+h)),E=-g*g+n*(n+2*f)+y;else n<=-P?(g=Math.max(0,-(-o*t+h)),n=g>0?-t:Math.min(Math.max(-t,-f),t),E=-g*g+n*(n+2*f)+y):n<=P?(g=0,n=Math.min(Math.max(-t,-f),t),E=n*(n+2*f)+y):(g=Math.max(0,-(o*t+h)),n=g>0?t:Math.min(Math.max(-t,-f),t),E=-g*g+n*(n+2*f)+y);else n=o>0?-t:t,g=Math.max(0,-(o*n+h)),E=-g*g+n*(n+2*f)+y;return I&&I.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(rE).addScaledVector(fy,n),E}intersectSphere(A,i){if(A.radius<0)return null;qI.subVectors(A.center,this.origin);let I=qI.dot(this.direction),s=qI.dot(qI)-I*I,t=A.radius*A.radius;if(s>t)return null;let o=Math.sqrt(t-s),h=I-o,f=I+o;return f<0?null:h<0?this.at(f,i):this.at(h,i)}intersectsSphere(A){return A.radius<0?!1:this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let i=A.normal.dot(this.direction);if(i===0)return A.distanceToPoint(this.origin)===0?0:null;let I=-(this.origin.dot(A.normal)+A.constant)/i;return I>=0?I:null}intersectPlane(A,i){let I=this.distanceToPlane(A);return I===null?null:this.at(I,i)}intersectsPlane(A){let i=A.distanceToPoint(this.origin);return i===0||A.normal.dot(this.direction)*i<0}intersectBox(A,i){let I,s,t,o,h,f,y=1/this.direction.x,M=1/this.direction.y,g=1/this.direction.z,n=this.origin;return y>=0?(I=(A.min.x-n.x)*y,s=(A.max.x-n.x)*y):(I=(A.max.x-n.x)*y,s=(A.min.x-n.x)*y),M>=0?(t=(A.min.y-n.y)*M,o=(A.max.y-n.y)*M):(t=(A.max.y-n.y)*M,o=(A.min.y-n.y)*M),I>o||t>s||((t>I||isNaN(I))&&(I=t),(o<s||isNaN(s))&&(s=o),g>=0?(h=(A.min.z-n.z)*g,f=(A.max.z-n.z)*g):(h=(A.max.z-n.z)*g,f=(A.min.z-n.z)*g),I>f||h>s)||((h>I||I!==I)&&(I=h),(f<s||s!==s)&&(s=f),s<0)?null:this.at(I>=0?I:s,i)}intersectsBox(A){return this.intersectBox(A,qI)!==null}intersectTriangle(A,i,I,s,t){let o=this.origin,h=this.direction,f=h.x,y=h.y,M=h.z,g=A.x-o.x,n=A.y-o.y,E=A.z-o.z,P=i.x-o.x,R=i.y-o.y,H=i.z-o.z,c=I.x-o.x,S=I.y-o.y,r=I.z-o.z,z=Math.abs(f),B=Math.abs(y),C=Math.abs(M),v,Q,x,w,G,a,F,D,T,Y,b,eA;if(z>=B&&z>=C?(x=f,a=g,T=P,eA=c,f>=0?(v=y,Q=M,w=n,G=E,F=R,D=H,Y=S,b=r):(v=M,Q=y,w=E,G=n,F=H,D=R,Y=r,b=S)):B>=C?(x=y,a=n,T=R,eA=S,y>=0?(v=M,Q=f,w=E,G=g,F=H,D=P,Y=r,b=c):(v=f,Q=M,w=g,G=E,F=P,D=H,Y=c,b=r)):(x=M,a=E,T=H,eA=r,M>=0?(v=f,Q=y,w=g,G=n,F=P,D=R,Y=c,b=S):(v=y,Q=f,w=n,G=g,F=R,D=P,Y=S,b=c)),x===0)return null;let X=v/x,hA=Q/x,sA=1/x,yA=w-X*a,EA=G-hA*a,jA=F-X*T,GA=D-hA*T,xA=Y-X*eA,Z=b-hA*eA,p=xA*GA-Z*jA,CA=yA*Z-EA*xA,BA=jA*EA-GA*yA;if(s){if(p<0||CA<0||BA<0)return null}else if((p<0||CA<0||BA<0)&&(p>0||CA>0||BA>0))return null;let vA=p+CA+BA;if(vA===0)return null;let YA=sA*(p*a+CA*T+BA*eA);return(vA>0?YA<0:YA>0)?null:this.at(YA/vA,t)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cI=class extends Vi{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new TA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $8,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}},Qc=new $A,gs=new se,My=new mi,rc=new k,ny=new k,Ey=new k,gy=new k,BE=new k,Py=new k,Bc=new k,cy=new k,Ji=class extends Pi{constructor(A=new si,i=new cI){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(A,i){return super.copy(A,i),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let i=this.geometry.morphAttributes,I=Object.keys(i);if(I.length>0){let s=i[I[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,o=s.length;t<o;t++){let h=s[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=t}}}}getVertexPosition(A,i){let I=this.geometry,s=I.attributes.position,t=I.morphAttributes.position,o=I.morphTargetsRelative;i.fromBufferAttribute(s,A);let h=this.morphTargetInfluences;if(t&&h){Py.set(0,0,0);for(let f=0,y=t.length;f<y;f++){let M=h[f],g=t[f];M!==0&&(BE.fromBufferAttribute(g,A),o?Py.addScaledVector(BE,M):Py.addScaledVector(BE.sub(i),M))}i.add(Py)}return i}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,i){let I=this.geometry,s=this.material,t=this.matrixWorld;s!==void 0&&(I.boundingSphere===null&&I.computeBoundingSphere(),My.copy(I.boundingSphere),My.applyMatrix4(t),gs.copy(A.ray).recast(A.near),!(My.containsPoint(gs.origin)===!1&&(gs.intersectSphere(My,rc)===null||gs.origin.distanceToSquared(rc)>(A.far-A.near)**2))&&(Qc.copy(t).invert(),gs.copy(A.ray).applyMatrix4(Qc),!(I.boundingBox!==null&&gs.intersectsBox(I.boundingBox)===!1)&&this._computeIntersections(A,i,gs)))}_computeIntersections(A,i,I){let s,t=this.geometry,o=this.material,h=t.index,f=t.attributes.position,y=t.attributes.uv,M=t.attributes.uv1,g=t.attributes.normal,n=t.groups,E=t.drawRange;if(h!==null)if(Array.isArray(o))for(let P=0,R=n.length;P<R;P++){let H=n[P],c=o[H.materialIndex],S=Math.max(H.start,E.start),r=Math.min(h.count,Math.min(H.start+H.count,E.start+E.count));for(let z=S,B=r;z<B;z+=3){let C=h.getX(z),v=h.getX(z+1),Q=h.getX(z+2);s=Hy(this,c,A,I,y,M,g,C,v,Q),s&&(s.faceIndex=Math.floor(z/3),s.face.materialIndex=H.materialIndex,i.push(s))}}else{let P=Math.max(0,E.start),R=Math.min(h.count,E.start+E.count);for(let H=P,c=R;H<c;H+=3){let S=h.getX(H),r=h.getX(H+1),z=h.getX(H+2);s=Hy(this,o,A,I,y,M,g,S,r,z),s&&(s.faceIndex=Math.floor(H/3),i.push(s))}}else if(f!==void 0)if(Array.isArray(o))for(let P=0,R=n.length;P<R;P++){let H=n[P],c=o[H.materialIndex],S=Math.max(H.start,E.start),r=Math.min(f.count,Math.min(H.start+H.count,E.start+E.count));for(let z=S,B=r;z<B;z+=3){let C=z,v=z+1,Q=z+2;s=Hy(this,c,A,I,y,M,g,C,v,Q),s&&(s.faceIndex=Math.floor(z/3),s.face.materialIndex=H.materialIndex,i.push(s))}}else{let P=Math.max(0,E.start),R=Math.min(f.count,E.start+E.count);for(let H=P,c=R;H<c;H+=3){let S=H,r=H+1,z=H+2;s=Hy(this,o,A,I,y,M,g,S,r,z),s&&(s.faceIndex=Math.floor(H/3),i.push(s))}}}};function dS(e,A,i,I,s,t,o,h){let f;if(A.side===z8?f=I.intersectTriangle(o,t,s,!0,h):f=I.intersectTriangle(s,t,o,A.side===iI,h),f===null)return null;cy.copy(h),cy.applyMatrix4(e.matrixWorld);let y=i.ray.origin.distanceTo(cy);return y<i.near||y>i.far?null:{distance:y,point:cy.clone(),object:e}}function Hy(e,A,i,I,s,t,o,h,f,y){e.getVertexPosition(h,ny),e.getVertexPosition(f,Ey),e.getVertexPosition(y,gy);let M=dS(e,A,i,I,ny,Ey,gy,Bc);if(M){let g=new k;EI.getBarycoord(Bc,ny,Ey,gy,g),s&&(M.uv=EI.getInterpolatedAttribute(s,h,f,y,g,new cA)),t&&(M.uv1=EI.getInterpolatedAttribute(t,h,f,y,g,new cA)),o&&(M.normal=EI.getInterpolatedAttribute(o,h,f,y,g,new k),M.normal.dot(I.direction)>0&&M.normal.multiplyScalar(-1));let n={a:h,b:f,c:y,normal:new k,materialIndex:0};EI.getNormal(ny,Ey,gy,n.normal),M.face=n,M.barycoord=g}return M}var f0=new Ri,xc=new Ri,Jc=new Ri,uS=new Ri,vc=new $A,zy=new k,xE=new mi,wc=new $A,JE=new se,K0=class extends Ji{constructor(A,i){super(A,i),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ny,this.bindMatrix=new $A,this.bindMatrixInverse=new $A,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let A=this.geometry;this.boundingBox===null&&(this.boundingBox=new qi),this.boundingBox.makeEmpty();let i=A.getAttribute("position");for(let I=0;I<i.count;I++)this.getVertexPosition(I,zy),this.boundingBox.expandByPoint(zy)}computeBoundingSphere(){let A=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mi),this.boundingSphere.makeEmpty();let i=A.getAttribute("position");for(let I=0;I<i.count;I++)this.getVertexPosition(I,zy),this.boundingSphere.expandByPoint(zy)}copy(A,i){return super.copy(A,i),this.bindMode=A.bindMode,this.bindMatrix.copy(A.bindMatrix),this.bindMatrixInverse.copy(A.bindMatrixInverse),this.skeleton=A.skeleton,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}raycast(A,i){let I=this.material,s=this.matrixWorld;I!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xE.copy(this.boundingSphere),xE.applyMatrix4(s),A.ray.intersectsSphere(xE)!==!1&&(wc.copy(s).invert(),JE.copy(A.ray).applyMatrix4(wc),!(this.boundingBox!==null&&JE.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(A,i,JE)))}getVertexPosition(A,i){return super.getVertexPosition(A,i),this.applyBoneTransform(A,i),i}bind(A,i){this.skeleton=A,i===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),i=this.matrixWorld),this.bindMatrix.copy(i),this.bindMatrixInverse.copy(i).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let A=new Ri,i=this.geometry.attributes.skinWeight;for(let I=0,s=i.count;I<s;I++){A.fromBufferAttribute(i,I);let t=1/A.manhattanLength();t!==1/0?A.multiplyScalar(t):A.set(1,0,0,0),i.setXYZW(I,A.x,A.y,A.z,A.w)}}updateMatrixWorld(A){super.updateMatrixWorld(A),this.bindMode===Ny?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rg?this.bindMatrixInverse.copy(this.bindMatrix).invert():UA("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(A,i){let I=this.skeleton,s=this.geometry;xc.fromBufferAttribute(s.attributes.skinIndex,A),Jc.fromBufferAttribute(s.attributes.skinWeight,A),i.isVector4?(f0.copy(i),i.set(0,0,0,0)):(f0.set(...i,1),i.set(0,0,0)),f0.applyMatrix4(this.bindMatrix);for(let t=0;t<4;t++){let o=Jc.getComponent(t);if(o!==0){let h=xc.getComponent(t);vc.multiplyMatrices(I.bones[h].matrixWorld,I.boneInverses[h]),i.addScaledVector(uS.copy(f0).applyMatrix4(vc),o)}}return i.isVector4&&(i.w=f0.w),i.applyMatrix4(this.bindMatrixInverse)}},Xt=class extends Pi{constructor(){super(),this.isBone=!0,this.type="Bone"}},h8=class extends Di{constructor(A=null,i=1,I=1,s,t,o,h,f,y=Ti,M=Ti,g,n){super(null,o,h,f,y,M,s,t,g,n),this.isDataTexture=!0,this.image={data:A,width:i,height:I},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Lc=new $A,bS=new $A,k0=class e{constructor(A=[],i=[]){this.uuid=d8(),this.bones=A.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let A=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(A.length*16),i.length===0)this.calculateInverses();else if(A.length!==i.length){UA("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let I=0,s=this.bones.length;I<s;I++)this.boneInverses.push(new $A)}}calculateInverses(){this.boneInverses.length=0;for(let A=0,i=this.bones.length;A<i;A++){let I=new $A;this.bones[A]&&I.copy(this.bones[A].matrixWorld).invert(),this.boneInverses.push(I)}}pose(){for(let A=0,i=this.bones.length;A<i;A++){let I=this.bones[A];I&&I.matrixWorld.copy(this.boneInverses[A]).invert()}for(let A=0,i=this.bones.length;A<i;A++){let I=this.bones[A];I&&(I.parent&&I.parent.isBone?(I.matrix.copy(I.parent.matrixWorld).invert(),I.matrix.multiply(I.matrixWorld)):I.matrix.copy(I.matrixWorld),I.matrix.decompose(I.position,I.quaternion,I.scale))}}update(){let A=this.bones,i=this.boneInverses,I=this.boneMatrices,s=this.boneTexture;for(let t=0,o=A.length;t<o;t++){let h=A[t]?A[t].matrixWorld:bS;Lc.multiplyMatrices(h,i[t]),Lc.toArray(I,t*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let A=Math.sqrt(this.bones.length*4);A=Math.ceil(A/4)*4,A=Math.max(A,4);let i=new Float32Array(A*A*4);i.set(this.boneMatrices);let I=new h8(i,A,A,I8,H8);return I.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=I,this}getBoneByName(A){for(let i=0,I=this.bones.length;i<I;i++){let s=this.bones[i];if(s.name===A)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(A,i){this.uuid=A.uuid;for(let I=0,s=A.bones.length;I<s;I++){let t=A.bones[I],o=i[t];o===void 0&&(UA("Skeleton: No bone found with UUID:",t),o=new Xt),this.bones.push(o),this.boneInverses.push(new $A().fromArray(A.boneInverses[I]))}return this.init(),this}toJSON(){let A={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};A.uuid=this.uuid;let i=this.bones,I=this.boneInverses;for(let s=0,t=i.length;s<t;s++){let o=i[s];A.bones.push(o.uuid);let h=I[s];A.boneInverses.push(h.toArray())}return A}},te=class extends Si{constructor(A,i,I,s=1){super(A,i,I),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},Ut=new $A,Gc=new $A,Sy=[],ac=new qi,pS=new $A,y0=new Ji,M0=new mi,F0=class extends Ji{constructor(A,i,I){super(A,i),this.isInstancedMesh=!0,this.instanceMatrix=new te(new Float32Array(I*16),16),this.instanceColor=null,this.morphTexture=null,this.count=I,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<I;s++)this.setMatrixAt(s,pS)}computeBoundingBox(){let A=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new qi),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let I=0;I<i;I++)this.getMatrixAt(I,Ut),ac.copy(A.boundingBox).applyMatrix4(Ut),this.boundingBox.union(ac)}computeBoundingSphere(){let A=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let I=0;I<i;I++)this.getMatrixAt(I,Ut),M0.copy(A.boundingSphere).applyMatrix4(Ut),this.boundingSphere.union(M0)}copy(A,i){return super.copy(A,i),this.instanceMatrix.copy(A.instanceMatrix),A.morphTexture!==null&&(this.morphTexture=A.morphTexture.clone()),A.instanceColor!==null&&(this.instanceColor=A.instanceColor.clone()),this.count=A.count,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}getColorAt(A,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,i){return i.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,i){let I=i.morphTargetInfluences,s=this.morphTexture.source.data.data,t=I.length+1,o=A*t+1;for(let h=0;h<I.length;h++)I[h]=s[o+h]}raycast(A,i){let I=this.matrixWorld,s=this.count;if(y0.geometry=this.geometry,y0.material=this.material,y0.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),M0.copy(this.boundingSphere),M0.applyMatrix4(I),A.ray.intersectsSphere(M0)!==!1))for(let t=0;t<s;t++){this.getMatrixAt(t,Ut),Gc.multiplyMatrices(I,Ut),y0.matrixWorld=Gc,y0.raycast(A,Sy);for(let o=0,h=Sy.length;o<h;o++){let f=Sy[o];f.instanceId=t,f.object=this,i.push(f)}Sy.length=0}}setColorAt(A,i){return this.instanceColor===null&&(this.instanceColor=new te(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,A*3),this}setMatrixAt(A,i){return i.toArray(this.instanceMatrix.array,A*16),this}setMorphAt(A,i){let I=i.morphTargetInfluences,s=I.length+1;this.morphTexture===null&&(this.morphTexture=new h8(new Float32Array(s*this.count),s,this.count,bh,H8));let t=this.morphTexture.source.data.data,o=0;for(let y=0;y<I.length;y++)o+=I[y];let h=this.geometry.morphTargetsRelative?1:1-o,f=s*A;return t[f]=h,t.set(I,f+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ps=new mi,OS=new cA(.5,.5),Ry=new k,FI=class{constructor(A=new W8,i=new W8,I=new W8,s=new W8,t=new W8,o=new W8){this.planes=[A,i,I,s,t,o]}set(A,i,I,s,t,o){let h=this.planes;return h[0].copy(A),h[1].copy(i),h[2].copy(I),h[3].copy(s),h[4].copy(t),h[5].copy(o),this}copy(A){let i=this.planes;for(let I=0;I<6;I++)i[I].copy(A.planes[I]);return this}setFromProjectionMatrix(A,i=D8,I=!1){let s=this.planes,t=A.elements,o=t[0],h=t[1],f=t[2],y=t[3],M=t[4],g=t[5],n=t[6],E=t[7],P=t[8],R=t[9],H=t[10],c=t[11],S=t[12],r=t[13],z=t[14],B=t[15];if(s[0].setComponents(y-o,E-M,c-P,B-S).normalize(),s[1].setComponents(y+o,E+M,c+P,B+S).normalize(),s[2].setComponents(y+h,E+g,c+R,B+r).normalize(),s[3].setComponents(y-h,E-g,c-R,B-r).normalize(),I)s[4].setComponents(f,n,H,z).normalize(),s[5].setComponents(y-f,E-n,c-H,B-z).normalize();else if(s[4].setComponents(y-f,E-n,c-H,B-z).normalize(),i===D8)s[5].setComponents(y+f,E+n,c+H,B+z).normalize();else if(i===de)s[5].setComponents(f,n,H,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),Ps.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let i=A.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ps.copy(i.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(A){Ps.center.set(0,0,0);let i=OS.distanceTo(A.center);return Ps.radius=.7071067811865476+i,Ps.applyMatrix4(A.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(A){let i=this.planes,I=A.center,s=-A.radius;for(let t=0;t<6;t++)if(i[t].distanceToPoint(I)<s)return!1;return!0}intersectsBox(A){let i=this.planes;for(let I=0;I<6;I++){let s=i[I];if(Ry.x=s.normal.x>0?A.max.x:A.min.x,Ry.y=s.normal.y>0?A.max.y:A.min.y,Ry.z=s.normal.z>0?A.max.z:A.min.z,s.distanceToPoint(Ry)<0)return!1}return!0}containsPoint(A){let i=this.planes;for(let I=0;I<6;I++)if(i[I].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uc=new $A,T0=class e{constructor(){this.coordinateSystem=D8,this._frustums=[],this._count=0}setFromArrayCamera(A){let i=A.cameras,I=this._frustums;for(let s=0;s<i.length;s++){let t=i[s];Uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),I[s]===void 0&&(I[s]=new FI),I[s].setFromProjectionMatrix(Uc,t.coordinateSystem,t.reversedDepth)}return this._count=i.length,this}intersectsObject(A){let i=this._frustums;for(let I=0;I<this._count;I++)if(i[I].intersectsObject(A))return!0;return!1}intersectsSprite(A){let i=this._frustums;for(let I=0;I<this._count;I++)if(i[I].intersectsSprite(A))return!0;return!1}intersectsSphere(A){let i=this._frustums;for(let I=0;I<this._count;I++)if(i[I].intersectsSphere(A))return!0;return!1}intersectsBox(A){let i=this._frustums;for(let I=0;I<this._count;I++)if(i[I].intersectsBox(A))return!0;return!1}containsPoint(A){let i=this._frustums;for(let I=0;I<this._count;I++)if(i[I].containsPoint(A))return!0;return!1}copy(A){this.coordinateSystem=A.coordinateSystem;let i=this._frustums,I=A._frustums;for(let s=0;s<A._count;s++)i[s]===void 0&&(i[s]=new FI),i[s].copy(I[s]);return this._count=A._count,this}clone(){return new e().copy(this)}};function vE(e,A){return e-A}function mS(e,A){return e.z-A.z}function VS(e,A){return A.z-e.z}var NE=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(A,i,I,s){let t=this.pool,o=this.list;this.index>=t.length&&t.push({start:-1,count:-1,z:-1,index:-1});let h=t[this.index];o.push(h),this.index++,h.start=A,h.count=i,h.z=I,h.index=s}reset(){this.list.length=0,this.index=0}},a8=new $A,XS=new TA(1,1,1),ZS=new FI,WS=new T0,Cy=new qi,cs=new mi,n0=new k,Dc=new k,qS=new k,wE=new NE,c8=new Ji,Qy=[];function _S(e,A,i=0){let I=A.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==A.array.constructor){let s=e.count;for(let t=0;t<s;t++)for(let o=0;o<I;o++)A.setComponent(t+i,o,e.getComponent(t,o))}else A.array.set(e.array,i*I);A.needsUpdate=!0}function Hs(e,A){if(e.constructor!==A.constructor){let i=Math.min(e.length,A.length);for(let I=0;I<i;I++)A[I]=e[I]}else{let i=Math.min(e.length,A.length);A.set(new e.constructor(e.buffer,0,i))}}var Y0=class extends Ji{constructor(A,i,I=i*2,s){super(new si,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=A,this._maxVertexCount=i,this._maxIndexCount=I,this._multiDrawCounts=new Int32Array(A),this._multiDrawStarts=new Int32Array(A),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let A=Math.sqrt(this._maxInstanceCount*4);A=Math.ceil(A/4)*4,A=Math.max(A,4);let i=new Float32Array(A*A*4),I=new h8(i,A,A,I8,H8);this._matricesTexture=I}_initIndirectTexture(){let A=Math.sqrt(this._maxInstanceCount);A=Math.ceil(A);let i=new Uint32Array(A*A),I=new h8(i,A,A,Bo,p8);this._indirectTexture=I}_initColorsTexture(){let A=Math.sqrt(this._maxInstanceCount);A=Math.ceil(A);let i=new Float32Array(A*A*4).fill(1),I=new h8(i,A,A,I8,H8);I.colorSpace=yi.workingColorSpace,this._colorsTexture=I}_initializeGeometry(A){let i=this.geometry,I=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let t in A.attributes){let o=A.getAttribute(t),{array:h,itemSize:f,normalized:y}=o,M=new h.constructor(I*f),g=new Si(M,f,y);i.setAttribute(t,g)}if(A.getIndex()!==null){let t=I>65535?new Uint32Array(s):new Uint16Array(s);i.setIndex(new Si(t,1))}this._geometryInitialized=!0}}_validateGeometry(A){let i=this.geometry;if(!!A.getIndex()!=!!i.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let I in i.attributes){if(!A.hasAttribute(I))throw new Error(`THREE.BatchedMesh: Added geometry missing "${I}". All geometries must have consistent attributes.`);let s=A.getAttribute(I),t=i.getAttribute(I);if(s.itemSize!==t.itemSize||s.normalized!==t.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(A){let i=this._instanceInfo;if(A<0||A>=i.length||i[A].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${A}. Instance is either out of range or has been deleted.`)}validateGeometryId(A){let i=this._geometryInfo;if(A<0||A>=i.length||i[A].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${A}. Geometry is either out of range or has been deleted.`)}setCustomSort(A){return this.customSort=A,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let A=this.boundingBox,i=this._instanceInfo;A.makeEmpty();for(let I=0,s=i.length;I<s;I++){if(i[I].active===!1)continue;let t=i[I].geometryIndex;this.getMatrixAt(I,a8),this.getBoundingBoxAt(t,Cy).applyMatrix4(a8),A.union(Cy)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let A=this.boundingSphere,i=this._instanceInfo;A.makeEmpty();for(let I=0,s=i.length;I<s;I++){if(i[I].active===!1)continue;let t=i[I].geometryIndex;this.getMatrixAt(I,a8),this.getBoundingSphereAt(t,cs).applyMatrix4(a8),A.union(cs)}}addInstance(A){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let I={visible:!0,active:!0,geometryIndex:A},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(vE),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=I):(s=this._instanceInfo.length,this._instanceInfo.push(I));let t=this._matricesTexture;a8.identity().toArray(t.image.data,s*16),t.needsUpdate=!0;let o=this._colorsTexture;return o&&(XS.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(A,i=-1,I=-1){this._initializeGeometry(A),this._validateGeometry(A);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},t=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=i===-1?A.getAttribute("position").count:i;let o=A.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=I===-1?o.count:I),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let f;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(vE),f=this._availableGeometryIds.shift(),t[f]=s):(f=this._geometryCount,this._geometryCount++,t.push(s)),this.setGeometryAt(f,A),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,f}setGeometryAt(A,i){if(A>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(i);let I=this.geometry,s=I.getIndex()!==null,t=I.getIndex(),o=i.getIndex(),h=this._geometryInfo[A];if(s&&o.count>h.reservedIndexCount||i.attributes.position.count>h.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let f=h.vertexStart,y=h.reservedVertexCount;h.vertexCount=i.getAttribute("position").count;for(let M in I.attributes){let g=i.getAttribute(M),n=I.getAttribute(M);_S(g,n,f);let E=g.itemSize;for(let P=g.count,R=y;P<R;P++){let H=f+P;for(let c=0;c<E;c++)n.setComponent(H,c,0)}n.needsUpdate=!0,n.addUpdateRange(f*E,y*E)}if(s){let M=h.indexStart,g=h.reservedIndexCount;h.indexCount=i.getIndex().count;for(let n=0;n<o.count;n++)t.setX(M+n,f+o.getX(n));for(let n=o.count,E=g;n<E;n++)t.setX(M+n,f);t.needsUpdate=!0,t.addUpdateRange(M,h.reservedIndexCount)}return h.start=s?h.indexStart:h.vertexStart,h.count=s?h.indexCount:h.vertexCount,h.boundingBox=null,i.boundingBox!==null&&(h.boundingBox=i.boundingBox.clone()),h.boundingSphere=null,i.boundingSphere!==null&&(h.boundingSphere=i.boundingSphere.clone()),this._visibilityChanged=!0,A}deleteGeometry(A){let i=this._geometryInfo;if(A>=i.length||i[A].active===!1)return this;let I=this._instanceInfo;for(let s=0,t=I.length;s<t;s++)I[s].active&&I[s].geometryIndex===A&&this.deleteInstance(s);return i[A].active=!1,this._availableGeometryIds.push(A),this._visibilityChanged=!0,this}deleteInstance(A){return this.validateInstanceId(A),this._instanceInfo[A].active=!1,this._availableInstanceIds.push(A),this._visibilityChanged=!0,this}optimize(){let A=0,i=0,I=this._geometryInfo,s=I.map((o,h)=>h).sort((o,h)=>I[o].vertexStart-I[h].vertexStart),t=this.geometry;for(let o=0,h=I.length;o<h;o++){let f=s[o],y=I[f];if(y.active!==!1){if(t.index!==null){if(y.indexStart!==i){let{indexStart:M,vertexStart:g,reservedIndexCount:n}=y,E=t.index,P=E.array,R=A-g;for(let H=M;H<M+n;H++)P[H]=P[H]+R;E.array.copyWithin(i,M,M+n),E.addUpdateRange(i,n),E.needsUpdate=!0,y.indexStart=i}i+=y.reservedIndexCount}if(y.vertexStart!==A){let{vertexStart:M,reservedVertexCount:g}=y,n=t.attributes;for(let E in n){let P=n[E],{array:R,itemSize:H}=P;R.copyWithin(A*H,M*H,(M+g)*H),P.addUpdateRange(A*H,g*H),P.needsUpdate=!0}y.vertexStart=A}A+=y.reservedVertexCount,y.start=t.index?y.indexStart:y.vertexStart}}return this._nextIndexStart=i,this._nextVertexStart=A,this._visibilityChanged=!0,this}getBoundingBoxAt(A,i){if(A>=this._geometryCount)return null;let I=this.geometry,s=this._geometryInfo[A];if(s.boundingBox===null){let t=new qi,o=I.index,h=I.attributes.position;for(let f=s.start,y=s.start+s.count;f<y;f++){let M=f;o&&(M=o.getX(M)),t.expandByPoint(n0.fromBufferAttribute(h,M))}s.boundingBox=t}return i.copy(s.boundingBox),i}getBoundingSphereAt(A,i){if(A>=this._geometryCount)return null;let I=this.geometry,s=this._geometryInfo[A];if(s.boundingSphere===null){let t=new mi;this.getBoundingBoxAt(A,Cy),Cy.getCenter(t.center);let o=I.index,h=I.attributes.position,f=0;for(let y=s.start,M=s.start+s.count;y<M;y++){let g=y;o&&(g=o.getX(g)),n0.fromBufferAttribute(h,g),f=Math.max(f,t.center.distanceToSquared(n0))}t.radius=Math.sqrt(f),s.boundingSphere=t}return i.copy(s.boundingSphere),i}setMatrixAt(A,i){this.validateInstanceId(A);let I=this._matricesTexture,s=this._matricesTexture.image.data;return i.toArray(s,A*16),I.needsUpdate=!0,this}getMatrixAt(A,i){return this.validateInstanceId(A),i.fromArray(this._matricesTexture.image.data,A*16)}setColorAt(A,i){return this.validateInstanceId(A),this._colorsTexture===null&&this._initColorsTexture(),i.toArray(this._colorsTexture.image.data,A*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(A,i){return this.validateInstanceId(A),this._colorsTexture===null?i.isVector4?i.set(1,1,1,1):i.setRGB(1,1,1):i.fromArray(this._colorsTexture.image.data,A*4)}setVisibleAt(A,i){return this.validateInstanceId(A),this._instanceInfo[A].visible===i?this:(this._instanceInfo[A].visible=i,this._visibilityChanged=!0,this)}getVisibleAt(A){return this.validateInstanceId(A),this._instanceInfo[A].visible}setGeometryIdAt(A,i){return this.validateInstanceId(A),this.validateGeometryId(i),this._instanceInfo[A].geometryIndex=i,this._visibilityChanged=!0,this}getGeometryIdAt(A){return this.validateInstanceId(A),this._instanceInfo[A].geometryIndex}getGeometryRangeAt(A,i={}){this.validateGeometryId(A);let I=this._geometryInfo[A];return i.vertexStart=I.vertexStart,i.vertexCount=I.vertexCount,i.reservedVertexCount=I.reservedVertexCount,i.indexStart=I.indexStart,i.indexCount=I.indexCount,i.reservedIndexCount=I.reservedIndexCount,i.start=I.start,i.count=I.count,i}setInstanceCount(A){let i=this._availableInstanceIds,I=this._instanceInfo;for(i.sort(vE);i[i.length-1]===I.length-1;)I.pop(),i.pop();if(A<I.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${A} are being used. Cannot shrink instance count.`);let s=new Int32Array(A),t=new Int32Array(A);Hs(this._multiDrawCounts,s),Hs(this._multiDrawStarts,t),this._multiDrawCounts=s,this._multiDrawStarts=t,this._maxInstanceCount=A;let o=this._indirectTexture,h=this._matricesTexture,f=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Hs(o.image.data,this._indirectTexture.image.data),h.dispose(),this._initMatricesTexture(),Hs(h.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),Hs(f.image.data,this._colorsTexture.image.data))}setGeometrySize(A,i){let I=[...this._geometryInfo].filter(h=>h.active);if(Math.max(...I.map(h=>h.vertexStart+h.reservedVertexCount))>A)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${i}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...I.map(f=>f.indexStart+f.reservedIndexCount))>i)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${i}. Cannot shrink further.`);let t=this.geometry;t.dispose(),this._maxVertexCount=A,this._maxIndexCount=i,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new si,this._initializeGeometry(t));let o=this.geometry;t.index&&Hs(t.index.array,o.index.array);for(let h in t.attributes)Hs(t.attributes[h].array,o.attributes[h].array)}raycast(A,i){let I=this._instanceInfo,s=this._geometryInfo,t=this.matrixWorld,o=this.geometry;c8.material=this.material,c8.geometry.index=o.index,c8.geometry.attributes=o.attributes,c8.geometry.boundingBox===null&&(c8.geometry.boundingBox=new qi),c8.geometry.boundingSphere===null&&(c8.geometry.boundingSphere=new mi);for(let h=0,f=I.length;h<f;h++){if(!I[h].visible||!I[h].active)continue;let y=I[h].geometryIndex,M=s[y];c8.geometry.setDrawRange(M.start,M.count),this.getMatrixAt(h,c8.matrixWorld).premultiply(t),this.getBoundingBoxAt(y,c8.geometry.boundingBox),this.getBoundingSphereAt(y,c8.geometry.boundingSphere),c8.raycast(A,Qy);for(let g=0,n=Qy.length;g<n;g++){let E=Qy[g];E.object=this,E.batchId=h,i.push(E)}Qy.length=0}c8.material=null,c8.geometry.index=null,c8.geometry.attributes={},c8.geometry.setDrawRange(0,1/0)}copy(A){return super.copy(A),this.geometry=A.geometry.clone(),this.perObjectFrustumCulled=A.perObjectFrustumCulled,this.sortObjects=A.sortObjects,this.boundingBox=A.boundingBox!==null?A.boundingBox.clone():null,this.boundingSphere=A.boundingSphere!==null?A.boundingSphere.clone():null,this._geometryInfo=A._geometryInfo.map(i=>({...i,boundingBox:i.boundingBox!==null?i.boundingBox.clone():null,boundingSphere:i.boundingSphere!==null?i.boundingSphere.clone():null})),this._instanceInfo=A._instanceInfo.map(i=>({...i})),this._availableInstanceIds=A._availableInstanceIds.slice(),this._availableGeometryIds=A._availableGeometryIds.slice(),this._nextIndexStart=A._nextIndexStart,this._nextVertexStart=A._nextVertexStart,this._geometryCount=A._geometryCount,this._maxInstanceCount=A._maxInstanceCount,this._maxVertexCount=A._maxVertexCount,this._maxIndexCount=A._maxIndexCount,this._geometryInitialized=A._geometryInitialized,this._multiDrawCounts=A._multiDrawCounts.slice(),this._multiDrawStarts=A._multiDrawStarts.slice(),this._multiDrawBytesPerElement=A._multiDrawBytesPerElement,this._indirectTexture=A._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=A._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=A._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(A,i,I,s,t){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=s.getIndex(),h=o===null?1:o.array.BYTES_PER_ELEMENT,f=1;t.wireframe&&(f=2,h=s.attributes.position.count>65535?4:2);let y=this._instanceInfo,M=this._multiDrawStarts,g=this._multiDrawCounts,n=this._geometryInfo,E=this.perObjectFrustumCulled,P=this._indirectTexture,R=P.image.data,H=I.isArrayCamera?WS:ZS;E&&(I.isArrayCamera?H.setFromArrayCamera(I):(a8.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse).multiply(this.matrixWorld),H.setFromProjectionMatrix(a8,I.coordinateSystem,I.reversedDepth)));let c=0;if(this.sortObjects){a8.copy(this.matrixWorld).invert(),n0.setFromMatrixPosition(I.matrixWorld).applyMatrix4(a8),Dc.set(0,0,-1).transformDirection(I.matrixWorld).transformDirection(a8);for(let z=0,B=y.length;z<B;z++)if(y[z].visible&&y[z].active){let C=y[z].geometryIndex;this.getMatrixAt(z,a8),this.getBoundingSphereAt(C,cs).applyMatrix4(a8);let v=!1;if(E&&(v=!H.intersectsSphere(cs)),!v){let Q=n[C],x=qS.subVectors(cs.center,n0).dot(Dc);wE.push(Q.start,Q.count,x,z)}}let S=wE.list,r=this.customSort;r===null?S.sort(t.transparent?VS:mS):r.call(this,S,I);for(let z=0,B=S.length;z<B;z++){let C=S[z];M[c]=C.start*h*f,g[c]=C.count*f,R[c]=C.index,c++}wE.reset()}else for(let S=0,r=y.length;S<r;S++)if(y[S].visible&&y[S].active){let z=y[S].geometryIndex,B=!1;if(E&&(this.getMatrixAt(S,a8),this.getBoundingSphereAt(z,cs).applyMatrix4(a8),B=!H.intersectsSphere(cs)),!B){let C=n[z];M[c]=C.start*h*f,g[c]=C.count*f,R[c]=S,c++}}P.needsUpdate=!0,this._multiDrawCount=c,this._multiDrawBytesPerElement=h,this._visibilityChanged=!1}onBeforeShadow(A,i,I,s,t,o){this.onBeforeRender(A,null,s,t,o)}},e8=class extends Vi{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new TA(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},_y=new k,$y=new k,Kc=new $A,E0=new se,ry=new mi,LE=new k,kc=new k,HI=class extends Pi{constructor(A=new si,i=new e8){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,i){return super.copy(A,i),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let i=A.attributes.position,I=[0];for(let s=1,t=i.count;s<t;s++)_y.fromBufferAttribute(i,s-1),$y.fromBufferAttribute(i,s),I[s]=I[s-1],I[s]+=_y.distanceTo($y);A.setAttribute("lineDistance",new NA(I,1))}else UA("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,i){let I=this.geometry,s=this.matrixWorld,t=A.params.Line.threshold,o=I.drawRange;if(I.boundingSphere===null&&I.computeBoundingSphere(),ry.copy(I.boundingSphere),ry.applyMatrix4(s),ry.radius+=t,A.ray.intersectsSphere(ry)===!1)return;Kc.copy(s).invert(),E0.copy(A.ray).applyMatrix4(Kc);let h=t/((this.scale.x+this.scale.y+this.scale.z)/3),f=h*h,y=this.isLineSegments?2:1,M=I.index,n=I.attributes.position;if(M!==null){let E=Math.max(0,o.start),P=Math.min(M.count,o.start+o.count);for(let R=E,H=P-1;R<H;R+=y){let c=M.getX(R),S=M.getX(R+1),r=By(this,A,E0,f,c,S,R);r&&i.push(r)}if(this.isLineLoop){let R=M.getX(P-1),H=M.getX(E),c=By(this,A,E0,f,R,H,P-1);c&&i.push(c)}}else{let E=Math.max(0,o.start),P=Math.min(n.count,o.start+o.count);for(let R=E,H=P-1;R<H;R+=y){let c=By(this,A,E0,f,R,R+1,R);c&&i.push(c)}if(this.isLineLoop){let R=By(this,A,E0,f,P-1,E,P-1);R&&i.push(R)}}}updateMorphTargets(){let i=this.geometry.morphAttributes,I=Object.keys(i);if(I.length>0){let s=i[I[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,o=s.length;t<o;t++){let h=s[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=t}}}}};function By(e,A,i,I,s,t,o){let h=e.geometry.attributes.position;if(_y.fromBufferAttribute(h,s),$y.fromBufferAttribute(h,t),i.distanceSqToSegment(_y,$y,LE,kc)>I)return;LE.applyMatrix4(e.matrixWorld);let y=A.ray.origin.distanceTo(LE);if(!(y<A.near||y>A.far))return{distance:y,point:kc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Fc=new k,Tc=new k,u8=class extends HI{constructor(A,i){super(A,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let i=A.attributes.position,I=[];for(let s=0,t=i.count;s<t;s+=2)Fc.fromBufferAttribute(i,s),Tc.fromBufferAttribute(i,s+1),I[s]=s===0?0:I[s-1],I[s+1]=I[s]+Fc.distanceTo(Tc);A.setAttribute("lineDistance",new NA(I,1))}else UA("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},l0=class extends HI{constructor(A,i){super(A,i),this.isLineLoop=!0,this.type="LineLoop"}},Zt=class extends Vi{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new TA(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},Yc=new $A,dE=new se,xy=new mi,Jy=new k,j0=class extends Pi{constructor(A=new si,i=new Zt){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,i){return super.copy(A,i),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,i){let I=this.geometry,s=this.matrixWorld,t=A.params.Points.threshold,o=I.drawRange;if(I.boundingSphere===null&&I.computeBoundingSphere(),xy.copy(I.boundingSphere),xy.applyMatrix4(s),xy.radius+=t,A.ray.intersectsSphere(xy)===!1)return;Yc.copy(s).invert(),dE.copy(A.ray).applyMatrix4(Yc);let h=t/((this.scale.x+this.scale.y+this.scale.z)/3),f=h*h,y=I.index,g=I.attributes.position;if(y!==null){let n=Math.max(0,o.start),E=Math.min(y.count,o.start+o.count);for(let P=n,R=E;P<R;P++){let H=y.getX(P);Jy.fromBufferAttribute(g,H),lc(Jy,H,f,s,A,i,this)}}else{let n=Math.max(0,o.start),E=Math.min(g.count,o.start+o.count);for(let P=n,R=E;P<R;P++)Jy.fromBufferAttribute(g,P),lc(Jy,P,f,s,A,i,this)}}updateMorphTargets(){let i=this.geometry.morphAttributes,I=Object.keys(i);if(I.length>0){let s=i[I[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,o=s.length;t<o;t++){let h=s[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=t}}}}};function lc(e,A,i,I,s,t,o){let h=dE.distanceSqToPoint(e);if(h<i){let f=new k;dE.closestPointToPoint(e,f),f.applyMatrix4(I);let y=s.ray.origin.distanceTo(f);if(y<s.near||y>s.far)return;t.push({distance:y,distanceToRay:Math.sqrt(h),point:f,index:A,face:null,faceIndex:null,barycoord:null,object:o})}}var N0=class extends Di{constructor(A,i,I,s,t=ri,o=ri,h,f,y){super(A,i,I,s,t,o,h,f,y),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let M=this;function g(){M.needsUpdate=!0,M._requestVideoFrameCallbackId=A.requestVideoFrameCallback(g)}"requestVideoFrameCallback"in A&&(this._requestVideoFrameCallbackId=A.requestVideoFrameCallback(g))}clone(){return new this.constructor(this.image).copy(this)}update(){let A=this.image;"requestVideoFrameCallback"in A===!1&&A.readyState>=A.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},AM=class extends N0{constructor(A,i,I,s,t,o,h,f){super({},A,i,I,s,t,o,h,f),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(A){this.image=A,this.needsUpdate=!0}},iM=class extends Di{constructor(A,i){super({width:A,height:i}),this.isFramebufferTexture=!0,this.magFilter=Ti,this.minFilter=Ti,this.generateMipmaps=!1,this.needsUpdate=!0}},Us=class extends Di{constructor(A,i,I,s,t,o,h,f,y,M,g,n){super(null,o,h,f,y,M,s,t,g,n),this.isCompressedTexture=!0,this.image={width:i,height:I},this.mipmaps=A,this.flipY=!1,this.generateMipmaps=!1}},IM=class extends Us{constructor(A,i,I,s,t,o){super(A,i,I,t,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=o8,this.layerUpdates=new Set}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}},eM=class extends Us{constructor(A,i,I){super(void 0,A[0].width,A[0].height,i,I,rI),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=A}},pe=class extends Di{constructor(A=[],i=rI,I,s,t,o,h,f,y,M){super(A,i,I,s,t,o,h,f,y,M),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},Wt=class extends Di{constructor(A,i,I,s,t,o,h,f,y){super(A,i,I,s,t,o,h,f,y),this.isCanvasTexture=!0,this.needsUpdate=!0}},sM=class extends Di{constructor(A,i,I,s,t,o,h,f,y){super(A,i,I,s,t,o,h,f,y),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let M=A?A.parentNode:null;M!==null&&"requestPaint"in M&&(M.onpaint=()=>{this.needsUpdate=!0},M.requestPaint())}dispose(){let A=this.image?this.image.parentNode:null;A!==null&&"onpaint"in A&&(A.onpaint=null),super.dispose()}},zI=class extends Di{constructor(A,i,I=p8,s,t,o,h=Ti,f=Ti,y,M=PI,g=1){if(M!==PI&&M!==Me)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let n={width:A,height:i,depth:g};super(n,s,t,o,h,f,M,I,y),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.source=new q8(Object.assign({},A.image)),this.compareFunction=A.compareFunction,this}toJSON(A){let i=super.toJSON(A);return i.compareFunction=this.compareFunction,i}},d0=class extends zI{constructor(A,i=p8,I=rI,s,t,o=Ti,h=Ti,f,y=PI){let M={width:A,height:A,depth:1},g=[M,M,M,M,M,M];super(A,A,i,I,s,t,o,h,f,y),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(A){this.image=A}},qt=class extends Di{constructor(A=null){super(),this.sourceTexture=A,this.isExternalTexture=!0}copy(A){return super.copy(A),this.sourceTexture=A.sourceTexture,this}},Oe=class e extends si{constructor(A=1,i=1,I=1,s=1,t=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:i,depth:I,widthSegments:s,heightSegments:t,depthSegments:o};let h=this;s=Math.floor(s),t=Math.floor(t),o=Math.floor(o);let f=[],y=[],M=[],g=[],n=0,E=0;P("z","y","x",-1,-1,I,i,A,o,t,0),P("z","y","x",1,-1,I,i,-A,o,t,1),P("x","z","y",1,1,A,I,i,s,o,2),P("x","z","y",1,-1,A,I,-i,s,o,3),P("x","y","z",1,-1,A,i,I,s,t,4),P("x","y","z",-1,-1,A,i,-I,s,t,5),this.setIndex(f),this.setAttribute("position",new NA(y,3)),this.setAttribute("normal",new NA(M,3)),this.setAttribute("uv",new NA(g,2));function P(R,H,c,S,r,z,B,C,v,Q,x){let w=z/v,G=B/Q,a=z/2,F=B/2,D=C/2,T=v+1,Y=Q+1,b=0,eA=0,X=new k;for(let hA=0;hA<Y;hA++){let sA=hA*G-F;for(let yA=0;yA<T;yA++){let EA=yA*w-a;X[R]=EA*S,X[H]=sA*r,X[c]=D,y.push(X.x,X.y,X.z),X[R]=0,X[H]=0,X[c]=C>0?1:-1,M.push(X.x,X.y,X.z),g.push(yA/v),g.push(1-hA/Q),b+=1}}for(let hA=0;hA<Q;hA++)for(let sA=0;sA<v;sA++){let yA=n+sA+T*hA,EA=n+sA+T*(hA+1),jA=n+(sA+1)+T*(hA+1),GA=n+(sA+1)+T*hA;f.push(yA,EA,GA),f.push(EA,jA,GA),eA+=6}h.addGroup(E,eA,x),E+=eA,n+=b}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}},u0=class e extends si{constructor(A=1,i=1,I=4,s=8,t=1){super(),this.type="CapsuleGeometry",this.parameters={radius:A,height:i,capSegments:I,radialSegments:s,heightSegments:t},i=Math.max(0,i),I=Math.max(1,Math.floor(I)),s=Math.max(3,Math.floor(s)),t=Math.max(1,Math.floor(t));let o=[],h=[],f=[],y=[],M=i/2,g=Math.PI/2*A,n=i,E=2*g+n,P=I*2+t,R=s+1,H=new k,c=new k;for(let S=0;S<=P;S++){let r=0,z=0,B=0,C=0;if(S<=I){let x=S/I,w=x*Math.PI/2;z=-M-A*Math.cos(w),B=A*Math.sin(w),C=-A*Math.cos(w),r=x*g}else if(S<=I+t){let x=(S-I)/t;z=-M+x*i,B=A,C=0,r=g+x*n}else{let x=(S-I-t)/I,w=x*Math.PI/2;z=M+A*Math.sin(w),B=A*Math.cos(w),C=A*Math.sin(w),r=g+n+x*g}let v=Math.max(0,Math.min(1,r/E)),Q=0;S===0?Q=.5/s:S===P&&(Q=-.5/s);for(let x=0;x<=s;x++){let w=x/s,G=w*Math.PI*2,a=Math.sin(G),F=Math.cos(G);c.x=-B*F,c.y=z,c.z=B*a,h.push(c.x,c.y,c.z),H.set(-B*F,C,B*a),H.normalize(),f.push(H.x,H.y,H.z),y.push(w+Q,v)}if(S>0){let x=(S-1)*R;for(let w=0;w<s;w++){let G=x+w,a=x+w+1,F=S*R+w,D=S*R+w+1;o.push(G,a,F),o.push(a,D,F)}}}this.setIndex(o),this.setAttribute("position",new NA(h,3)),this.setAttribute("normal",new NA(f,3)),this.setAttribute("uv",new NA(y,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.radius,A.height,A.capSegments,A.radialSegments,A.heightSegments)}},b0=class e extends si{constructor(A=1,i=32,I=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:A,segments:i,thetaStart:I,thetaLength:s},i=Math.max(3,i);let t=[],o=[],h=[],f=[],y=new k,M=new cA;o.push(0,0,0),h.push(0,0,1),f.push(.5,.5);for(let g=0,n=3;g<=i;g++,n+=3){let E=I+g/i*s;y.x=A*Math.cos(E),y.y=A*Math.sin(E),o.push(y.x,y.y,y.z),h.push(0,0,1),M.x=(o[n]/A+1)/2,M.y=(o[n+1]/A+1)/2,f.push(M.x,M.y)}for(let g=1;g<=i;g++)t.push(g,g+1,0);this.setIndex(t),this.setAttribute("position",new NA(o,3)),this.setAttribute("normal",new NA(h,3)),this.setAttribute("uv",new NA(f,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.radius,A.segments,A.thetaStart,A.thetaLength)}},_t=class e extends si{constructor(A=1,i=1,I=1,s=32,t=1,o=!1,h=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:i,height:I,radialSegments:s,heightSegments:t,openEnded:o,thetaStart:h,thetaLength:f};let y=this;s=Math.floor(s),t=Math.floor(t);let M=[],g=[],n=[],E=[],P=0,R=[],H=I/2,c=0;S(),o===!1&&(A>0&&r(!0),i>0&&r(!1)),this.setIndex(M),this.setAttribute("position",new NA(g,3)),this.setAttribute("normal",new NA(n,3)),this.setAttribute("uv",new NA(E,2));function S(){let z=new k,B=new k,C=0,v=(i-A)/I;for(let Q=0;Q<=t;Q++){let x=[],w=Q/t,G=w*(i-A)+A;for(let a=0;a<=s;a++){let F=a/s,D=F*f+h,T=Math.sin(D),Y=Math.cos(D);B.x=G*T,B.y=-w*I+H,B.z=G*Y,g.push(B.x,B.y,B.z),z.set(T,v,Y).normalize(),n.push(z.x,z.y,z.z),E.push(F,1-w),x.push(P++)}R.push(x)}for(let Q=0;Q<s;Q++)for(let x=0;x<t;x++){let w=R[x][Q],G=R[x+1][Q],a=R[x+1][Q+1],F=R[x][Q+1];(A>0||x!==0)&&(M.push(w,G,F),C+=3),(i>0||x!==t-1)&&(M.push(G,a,F),C+=3)}y.addGroup(c,C,0),c+=C}function r(z){let B=P,C=new cA,v=new k,Q=0,x=z===!0?A:i,w=z===!0?1:-1;for(let a=1;a<=s;a++)g.push(0,H*w,0),n.push(0,w,0),E.push(.5,.5),P++;let G=P;for(let a=0;a<=s;a++){let D=a/s*f+h,T=Math.cos(D),Y=Math.sin(D);v.x=x*Y,v.y=H*w,v.z=x*T,g.push(v.x,v.y,v.z),n.push(0,w,0),C.x=T*.5+.5,C.y=Y*.5*w+.5,E.push(C.x,C.y),P++}for(let a=0;a<s;a++){let F=B+a,D=G+a;z===!0?M.push(D,D+1,F):M.push(D+1,D,F),Q+=3}y.addGroup(c,Q,z===!0?1:2),c+=Q}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},$t=class e extends _t{constructor(A=1,i=1,I=32,s=1,t=!1,o=0,h=Math.PI*2){super(0,A,i,I,s,t,o,h),this.type="ConeGeometry",this.parameters={radius:A,height:i,radialSegments:I,heightSegments:s,openEnded:t,thetaStart:o,thetaLength:h}}static fromJSON(A){return new e(A.radius,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},oe=class e extends si{constructor(A=[],i=[],I=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:A,indices:i,radius:I,detail:s};let t=[],o=[];h(s),y(I),M(),this.setAttribute("position",new NA(t,3)),this.setAttribute("normal",new NA(t.slice(),3)),this.setAttribute("uv",new NA(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function h(S){let r=new k,z=new k,B=new k;for(let C=0;C<i.length;C+=3)E(i[C+0],r),E(i[C+1],z),E(i[C+2],B),f(r,z,B,S)}function f(S,r,z,B){let C=B+1,v=[];for(let Q=0;Q<=C;Q++){v[Q]=[];let x=S.clone().lerp(z,Q/C),w=r.clone().lerp(z,Q/C),G=C-Q;for(let a=0;a<=G;a++)a===0&&Q===C?v[Q][a]=x:v[Q][a]=x.clone().lerp(w,a/G)}for(let Q=0;Q<C;Q++)for(let x=0;x<2*(C-Q)-1;x++){let w=Math.floor(x/2);x%2===0?(n(v[Q][w+1]),n(v[Q+1][w]),n(v[Q][w])):(n(v[Q][w+1]),n(v[Q+1][w+1]),n(v[Q+1][w]))}}function y(S){let r=new k;for(let z=0;z<t.length;z+=3)r.x=t[z+0],r.y=t[z+1],r.z=t[z+2],r.normalize().multiplyScalar(S),t[z+0]=r.x,t[z+1]=r.y,t[z+2]=r.z}function M(){let S=new k;for(let r=0;r<t.length;r+=3){S.x=t[r+0],S.y=t[r+1],S.z=t[r+2];let z=H(S)/2/Math.PI+.5,B=c(S)/Math.PI+.5;o.push(z,1-B)}P(),g()}function g(){for(let S=0;S<o.length;S+=6){let r=o[S+0],z=o[S+2],B=o[S+4],C=Math.max(r,z,B),v=Math.min(r,z,B);C>.9&&v<.1&&(r<.2&&(o[S+0]+=1),z<.2&&(o[S+2]+=1),B<.2&&(o[S+4]+=1))}}function n(S){t.push(S.x,S.y,S.z)}function E(S,r){let z=S*3;r.x=A[z+0],r.y=A[z+1],r.z=A[z+2]}function P(){let S=new k,r=new k,z=new k,B=new k,C=new cA,v=new cA,Q=new cA;for(let x=0,w=0;x<t.length;x+=9,w+=6){S.set(t[x+0],t[x+1],t[x+2]),r.set(t[x+3],t[x+4],t[x+5]),z.set(t[x+6],t[x+7],t[x+8]),C.set(o[w+0],o[w+1]),v.set(o[w+2],o[w+3]),Q.set(o[w+4],o[w+5]),B.copy(S).add(r).add(z).divideScalar(3);let G=H(B);R(C,w+0,S,G),R(v,w+2,r,G),R(Q,w+4,z,G)}}function R(S,r,z,B){B<0&&S.x===1&&(o[r]=S.x-1),z.x===0&&z.z===0&&(o[r]=B/2/Math.PI+.5)}function H(S){return Math.atan2(S.z,-S.x)}function c(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.vertices,A.indices,A.radius,A.detail)}},p0=class e extends oe{constructor(A=1,i=0){let I=(1+Math.sqrt(5))/2,s=1/I,t=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-I,0,-s,I,0,s,-I,0,s,I,-s,-I,0,-s,I,0,s,-I,0,s,I,0,-I,0,-s,I,0,-s,-I,0,s,I,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(t,o,A,i),this.type="DodecahedronGeometry",this.parameters={radius:A,detail:i}}static fromJSON(A){return new e(A.radius,A.detail)}},vy=new k,wy=new k,GE=new k,Ly=new EI,O0=class extends si{constructor(A=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:A,thresholdAngle:i},A!==null){let s=Math.pow(10,4),t=Math.cos(Bs*i),o=A.getIndex(),h=A.getAttribute("position"),f=o?o.count:h.count,y=[0,0,0],M=["a","b","c"],g=new Array(3),n={},E=[];for(let P=0;P<f;P+=3){o?(y[0]=o.getX(P),y[1]=o.getX(P+1),y[2]=o.getX(P+2)):(y[0]=P,y[1]=P+1,y[2]=P+2);let{a:R,b:H,c}=Ly;if(R.fromBufferAttribute(h,y[0]),H.fromBufferAttribute(h,y[1]),c.fromBufferAttribute(h,y[2]),Ly.getNormal(GE),g[0]=`${Math.round(R.x*s)},${Math.round(R.y*s)},${Math.round(R.z*s)}`,g[1]=`${Math.round(H.x*s)},${Math.round(H.y*s)},${Math.round(H.z*s)}`,g[2]=`${Math.round(c.x*s)},${Math.round(c.y*s)},${Math.round(c.z*s)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let S=0;S<3;S++){let r=(S+1)%3,z=g[S],B=g[r],C=Ly[M[S]],v=Ly[M[r]],Q=`${z}_${B}`,x=`${B}_${z}`;x in n&&n[x]?(GE.dot(n[x].normal)<=t&&(E.push(C.x,C.y,C.z),E.push(v.x,v.y,v.z)),n[x]=null):Q in n||(n[Q]={index0:y[S],index1:y[r],normal:GE.clone()})}}for(let P in n)if(n[P]){let{index0:R,index1:H}=n[P];vy.fromBufferAttribute(h,R),wy.fromBufferAttribute(h,H),E.push(vy.x,vy.y,vy.z),E.push(wy.x,wy.y,wy.z)}this.setAttribute("position",new NA(E,3))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}},k8=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){UA("Curve: .getPoint() not implemented.")}getPointAt(A,i){let I=this.getUtoTmapping(A);return this.getPoint(I,i)}getPoints(A=5){let i=[];for(let I=0;I<=A;I++)i.push(this.getPoint(I/A));return i}getSpacedPoints(A=5){let i=[];for(let I=0;I<=A;I++)i.push(this.getPointAt(I/A));return i}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let i=[],I,s=this.getPoint(0),t=0;i.push(0);for(let o=1;o<=A;o++)I=this.getPoint(o/A),t+=I.distanceTo(s),i.push(t),s=I;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,i=null){let I=this.getLengths(),s=0,t=I.length,o;i?o=i:o=A*I[t-1];let h=0,f=t-1,y;for(;h<=f;)if(s=Math.floor(h+(f-h)/2),y=I[s]-o,y<0)h=s+1;else if(y>0)f=s-1;else{f=s;break}if(s=f,I[s]===o)return s/(t-1);let M=I[s],n=I[s+1]-M,E=(o-M)/n;return(s+E)/(t-1)}getTangent(A,i){let s=A-1e-4,t=A+1e-4;s<0&&(s=0),t>1&&(t=1);let o=this.getPoint(s),h=this.getPoint(t),f=i||(o.isVector2?new cA:new k);return f.copy(h).sub(o).normalize(),f}getTangentAt(A,i){let I=this.getUtoTmapping(A);return this.getTangent(I,i)}computeFrenetFrames(A,i=!1){let I=new k,s=[],t=[],o=[],h=new k,f=new $A;for(let E=0;E<=A;E++){let P=E/A;s[E]=this.getTangentAt(P,new k)}t[0]=new k,o[0]=new k;let y=Number.MAX_VALUE,M=Math.abs(s[0].x),g=Math.abs(s[0].y),n=Math.abs(s[0].z);M<=y&&(y=M,I.set(1,0,0)),g<=y&&(y=g,I.set(0,1,0)),n<=y&&I.set(0,0,1),h.crossVectors(s[0],I).normalize(),t[0].crossVectors(s[0],h),o[0].crossVectors(s[0],t[0]);for(let E=1;E<=A;E++){if(t[E]=t[E-1].clone(),o[E]=o[E-1].clone(),h.crossVectors(s[E-1],s[E]),h.length()>Number.EPSILON){h.normalize();let P=Math.acos(ii(s[E-1].dot(s[E]),-1,1));t[E].applyMatrix4(f.makeRotationAxis(h,P))}o[E].crossVectors(s[E],t[E])}if(i===!0){let E=Math.acos(ii(t[0].dot(t[A]),-1,1));E/=A,s[0].dot(h.crossVectors(t[0],t[A]))>0&&(E=-E);for(let P=1;P<=A;P++)t[P].applyMatrix4(f.makeRotationAxis(s[P],E*P)),o[P].crossVectors(s[P],t[P])}return{tangents:s,normals:t,binormals:o}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}toJSON(){let A={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}},Ds=class extends k8{constructor(A=0,i=0,I=1,s=1,t=0,o=Math.PI*2,h=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=i,this.xRadius=I,this.yRadius=s,this.aStartAngle=t,this.aEndAngle=o,this.aClockwise=h,this.aRotation=f}getPoint(A,i=new cA){let I=i,s=Math.PI*2,t=this.aEndAngle-this.aStartAngle,o=Math.abs(t)<Number.EPSILON;for(;t<0;)t+=s;for(;t>s;)t-=s;t<Number.EPSILON&&(o?t=0:t=s),this.aClockwise===!0&&!o&&(t===s?t=-s:t=t-s);let h=this.aStartAngle+A*t,f=this.aX+this.xRadius*Math.cos(h),y=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){let M=Math.cos(this.aRotation),g=Math.sin(this.aRotation),n=f-this.aX,E=y-this.aY;f=n*M-E*g+this.aX,y=n*g+E*M+this.aY}return I.set(f,y)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},m0=class extends Ds{constructor(A,i,I,s,t,o){super(A,i,I,I,s,t,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yg(){let e=0,A=0,i=0,I=0;function s(t,o,h,f){e=t,A=h,i=-3*t+3*o-2*h-f,I=2*t-2*o+h+f}return{initCatmullRom:function(t,o,h,f,y){s(o,h,y*(h-t),y*(f-o))},initNonuniformCatmullRom:function(t,o,h,f,y,M,g){let n=(o-t)/y-(h-t)/(y+M)+(h-o)/M,E=(h-o)/M-(f-o)/(M+g)+(f-h)/g;n*=M,E*=M,s(o,h,n,E)},calc:function(t){let o=t*t,h=o*t;return e+A*t+i*o+I*h}}}var jc=new k,Nc=new k,aE=new Yg,UE=new Yg,DE=new Yg,V0=class extends k8{constructor(A=[],i=!1,I="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=i,this.curveType=I,this.tension=s}getPoint(A,i=new k){let I=i,s=this.points,t=s.length,o=(t-(this.closed?0:1))*A,h=Math.floor(o),f=o-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/t)+1)*t:f===0&&h===t-1&&(h=t-2,f=1);let y,M;this.closed||h>0?y=s[(h-1)%t]:(Nc.subVectors(s[0],s[1]).add(s[0]),y=Nc);let g=s[h%t],n=s[(h+1)%t];if(this.closed||h+2<t?M=s[(h+2)%t]:(jc.subVectors(s[t-1],s[t-2]).add(s[t-1]),M=jc),this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?.5:.25,P=Math.pow(y.distanceToSquared(g),E),R=Math.pow(g.distanceToSquared(n),E),H=Math.pow(n.distanceToSquared(M),E);R<1e-4&&(R=1),P<1e-4&&(P=R),H<1e-4&&(H=R),aE.initNonuniformCatmullRom(y.x,g.x,n.x,M.x,P,R,H),UE.initNonuniformCatmullRom(y.y,g.y,n.y,M.y,P,R,H),DE.initNonuniformCatmullRom(y.z,g.z,n.z,M.z,P,R,H)}else this.curveType==="catmullrom"&&(aE.initCatmullRom(y.x,g.x,n.x,M.x,this.tension),UE.initCatmullRom(y.y,g.y,n.y,M.y,this.tension),DE.initCatmullRom(y.z,g.z,n.z,M.z,this.tension));return I.set(aE.calc(f),UE.calc(f),DE.calc(f)),I}copy(A){super.copy(A),this.points=[];for(let i=0,I=A.points.length;i<I;i++){let s=A.points[i];this.points.push(s.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let i=0,I=this.points.length;i<I;i++){let s=this.points[i];A.points.push(s.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let i=0,I=A.points.length;i<I;i++){let s=A.points[i];this.points.push(new k().fromArray(s))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function dc(e,A,i,I,s){let t=(I-A)*.5,o=(s-i)*.5,h=e*e,f=e*h;return(2*i-2*I+t+o)*f+(-3*i+3*I-2*t-o)*h+t*e+i}function $S(e,A){let i=1-e;return i*i*A}function AR(e,A){return 2*(1-e)*e*A}function iR(e,A){return e*e*A}function S0(e,A,i,I){return $S(e,A)+AR(e,i)+iR(e,I)}function IR(e,A){let i=1-e;return i*i*i*A}function eR(e,A){let i=1-e;return 3*i*i*e*A}function sR(e,A){return 3*(1-e)*e*e*A}function tR(e,A){return e*e*e*A}function R0(e,A,i,I,s){return IR(e,A)+eR(e,i)+sR(e,I)+tR(e,s)}var Ao=class extends k8{constructor(A=new cA,i=new cA,I=new cA,s=new cA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=i,this.v2=I,this.v3=s}getPoint(A,i=new cA){let I=i,s=this.v0,t=this.v1,o=this.v2,h=this.v3;return I.set(R0(A,s.x,t.x,o.x,h.x),R0(A,s.y,t.y,o.y,h.y)),I}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},X0=class extends k8{constructor(A=new k,i=new k,I=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=i,this.v2=I,this.v3=s}getPoint(A,i=new k){let I=i,s=this.v0,t=this.v1,o=this.v2,h=this.v3;return I.set(R0(A,s.x,t.x,o.x,h.x),R0(A,s.y,t.y,o.y,h.y),R0(A,s.z,t.z,o.z,h.z)),I}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},io=class extends k8{constructor(A=new cA,i=new cA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=i}getPoint(A,i=new cA){let I=i;return A===1?I.copy(this.v2):(I.copy(this.v2).sub(this.v1),I.multiplyScalar(A).add(this.v1)),I}getPointAt(A,i){return this.getPoint(A,i)}getTangent(A,i=new cA){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,i){return this.getTangent(A,i)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Z0=class extends k8{constructor(A=new k,i=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=i}getPoint(A,i=new k){let I=i;return A===1?I.copy(this.v2):(I.copy(this.v2).sub(this.v1),I.multiplyScalar(A).add(this.v1)),I}getPointAt(A,i){return this.getPoint(A,i)}getTangent(A,i=new k){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,i){return this.getTangent(A,i)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Io=class extends k8{constructor(A=new cA,i=new cA,I=new cA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=i,this.v2=I}getPoint(A,i=new cA){let I=i,s=this.v0,t=this.v1,o=this.v2;return I.set(S0(A,s.x,t.x,o.x),S0(A,s.y,t.y,o.y)),I}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},eo=class extends k8{constructor(A=new k,i=new k,I=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=i,this.v2=I}getPoint(A,i=new k){let I=i,s=this.v0,t=this.v1,o=this.v2;return I.set(S0(A,s.x,t.x,o.x),S0(A,s.y,t.y,o.y),S0(A,s.z,t.z,o.z)),I}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},so=class extends k8{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,i=new cA){let I=i,s=this.points,t=(s.length-1)*A,o=Math.floor(t),h=t-o,f=s[o===0?o:o-1],y=s[o],M=s[o>s.length-2?s.length-1:o+1],g=s[o>s.length-3?s.length-1:o+2];return I.set(dc(h,f.x,y.x,M.x,g.x),dc(h,f.y,y.y,M.y,g.y)),I}copy(A){super.copy(A),this.points=[];for(let i=0,I=A.points.length;i<I;i++){let s=A.points[i];this.points.push(s.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let i=0,I=this.points.length;i<I;i++){let s=this.points[i];A.points.push(s.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let i=0,I=A.points.length;i<I;i++){let s=A.points[i];this.points.push(new cA().fromArray(s))}return this}},tM=Object.freeze({__proto__:null,ArcCurve:m0,CatmullRomCurve3:V0,CubicBezierCurve:Ao,CubicBezierCurve3:X0,EllipseCurve:Ds,LineCurve:io,LineCurve3:Z0,QuadraticBezierCurve:Io,QuadraticBezierCurve3:eo,SplineCurve:so}),W0=class extends k8{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(i)){let I=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tM[I](i,A))}return this}getPoint(A,i){let I=A*this.getLength(),s=this.getCurveLengths(),t=0;for(;t<s.length;){if(s[t]>=I){let o=s[t]-I,h=this.curves[t],f=h.getLength(),y=f===0?0:1-o/f;return h.getPointAt(y,i)}t++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],i=0;for(let I=0,s=this.curves.length;I<s;I++)i+=this.curves[I].getLength(),A.push(i);return this.cacheLengths=A,A}getSpacedPoints(A=40){let i=[];for(let I=0;I<=A;I++)i.push(this.getPoint(I/A));return this.autoClose&&i.push(i[0]),i}getPoints(A=12){let i=[],I;for(let s=0,t=this.curves;s<t.length;s++){let o=t[s],h=o.isEllipseCurve?A*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?A*o.points.length:A,f=o.getPoints(h);for(let y=0;y<f.length;y++){let M=f[y];I&&I.equals(M)||(i.push(M),I=M)}}return this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0])&&i.push(i[0]),i}copy(A){super.copy(A),this.curves=[];for(let i=0,I=A.curves.length;i<I;i++){let s=A.curves[i];this.curves.push(s.clone())}return this.autoClose=A.autoClose,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let i=0,I=this.curves.length;i<I;i++){let s=this.curves[i];A.curves.push(s.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let i=0,I=A.curves.length;i<I;i++){let s=A.curves[i];this.curves.push(new tM[s.type]().fromJSON(s))}return this}},me=class extends W0{constructor(A){super(),this.type="Path",this.currentPoint=new cA,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let i=1,I=A.length;i<I;i++)this.lineTo(A[i].x,A[i].y);return this}moveTo(A,i){return this.currentPoint.set(A,i),this}lineTo(A,i){let I=new io(this.currentPoint.clone(),new cA(A,i));return this.curves.push(I),this.currentPoint.set(A,i),this}quadraticCurveTo(A,i,I,s){let t=new Io(this.currentPoint.clone(),new cA(A,i),new cA(I,s));return this.curves.push(t),this.currentPoint.set(I,s),this}bezierCurveTo(A,i,I,s,t,o){let h=new Ao(this.currentPoint.clone(),new cA(A,i),new cA(I,s),new cA(t,o));return this.curves.push(h),this.currentPoint.set(t,o),this}splineThru(A){let i=[this.currentPoint.clone()].concat(A),I=new so(i);return this.curves.push(I),this.currentPoint.copy(A[A.length-1]),this}arc(A,i,I,s,t,o){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(A+h,i+f,I,s,t,o),this}absarc(A,i,I,s,t,o){return this.absellipse(A,i,I,I,s,t,o),this}ellipse(A,i,I,s,t,o,h,f){let y=this.currentPoint.x,M=this.currentPoint.y;return this.absellipse(A+y,i+M,I,s,t,o,h,f),this}absellipse(A,i,I,s,t,o,h,f){let y=new Ds(A,i,I,s,t,o,h,f);if(this.curves.length>0){let g=y.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(y);let M=y.getPoint(1);return this.currentPoint.copy(M),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){let A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}},Ve=class extends me{constructor(A){super(A),this.uuid=d8(),this.type="Shape",this.holes=[]}getPointsHoles(A){let i=[];for(let I=0,s=this.holes.length;I<s;I++)i[I]=this.holes[I].getPoints(A);return i}extractPoints(A){return{shape:this.getPoints(A),holes:this.getPointsHoles(A)}}copy(A){super.copy(A),this.holes=[];for(let i=0,I=A.holes.length;i<I;i++){let s=A.holes[i];this.holes.push(s.clone())}return this}toJSON(){let A=super.toJSON();A.uuid=this.uuid,A.holes=[];for(let i=0,I=this.holes.length;i<I;i++){let s=this.holes[i];A.holes.push(s.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.uuid=A.uuid,this.holes=[];for(let i=0,I=A.holes.length;i<I;i++){let s=A.holes[i];this.holes.push(new me().fromJSON(s))}return this}};function oR(e,A,i=2){let I=A&&A.length,s=I?A[0]*i:e.length,t=Sz(e,0,s,i,!0),o=[];if(!t||t.next===t.prev)return o;let h,f,y;if(I&&(t=nR(e,A,t,i)),e.length>80*i){h=e[0],f=e[1];let M=h,g=f;for(let n=i;n<s;n+=i){let E=e[n],P=e[n+1];E<h&&(h=E),P<f&&(f=P),E>M&&(M=E),P>g&&(g=P)}y=Math.max(M-h,g-f),y=y!==0?32767/y:0}return q0(t,o,i,h,f,y,0),o}function Sz(e,A,i,I,s){let t;if(s===rR(e,A,i,I)>0)for(let o=A;o<i;o+=I)t=uc(o/I|0,e[o],e[o+1],t);else for(let o=i-I;o>=A;o-=I)t=uc(o/I|0,e[o],e[o+1],t);return t&&to(t,t.next)&&($0(t),t=t.next),t}function Ks(e,A){if(!e)return e;A||(A=e);let i=e,I;do if(I=!1,!i.steiner&&(to(i,i.next)||Ki(i.prev,i,i.next)===0)){if($0(i),i=A=i.prev,i===i.next)break;I=!0}else i=i.next;while(I||i!==A);return A}function q0(e,A,i,I,s,t,o){if(!e)return;!o&&t&&HR(e,I,s,t);let h=e;for(;e.prev!==e.next;){let f=e.prev,y=e.next;if(t?fR(e,I,s,t):hR(e)){A.push(f.i,e.i,y.i),$0(e),e=y.next,h=y.next;continue}if(e=y,e===h){o?o===1?(e=yR(Ks(e),A),q0(e,A,i,I,s,t,2)):o===2&&MR(e,A,i,I,s,t):q0(Ks(e),A,i,I,s,t,1);break}}}function hR(e){let A=e.prev,i=e,I=e.next;if(Ki(A,i,I)>=0)return!1;let s=A.x,t=i.x,o=I.x,h=A.y,f=i.y,y=I.y,M=Math.min(s,t,o),g=Math.min(h,f,y),n=Math.max(s,t,o),E=Math.max(h,f,y),P=I.next;for(;P!==A;){if(P.x>=M&&P.x<=n&&P.y>=g&&P.y<=E&&P0(s,h,t,f,o,y,P.x,P.y)&&Ki(P.prev,P,P.next)>=0)return!1;P=P.next}return!0}function fR(e,A,i,I){let s=e.prev,t=e,o=e.next;if(Ki(s,t,o)>=0)return!1;let h=s.x,f=t.x,y=o.x,M=s.y,g=t.y,n=o.y,E=Math.min(h,f,y),P=Math.min(M,g,n),R=Math.max(h,f,y),H=Math.max(M,g,n),c=uE(E,P,A,i,I),S=uE(R,H,A,i,I),r=e.prevZ,z=e.nextZ;for(;r&&r.z>=c&&z&&z.z<=S;){if(r.x>=E&&r.x<=R&&r.y>=P&&r.y<=H&&r!==s&&r!==o&&P0(h,M,f,g,y,n,r.x,r.y)&&Ki(r.prev,r,r.next)>=0||(r=r.prevZ,z.x>=E&&z.x<=R&&z.y>=P&&z.y<=H&&z!==s&&z!==o&&P0(h,M,f,g,y,n,z.x,z.y)&&Ki(z.prev,z,z.next)>=0))return!1;z=z.nextZ}for(;r&&r.z>=c;){if(r.x>=E&&r.x<=R&&r.y>=P&&r.y<=H&&r!==s&&r!==o&&P0(h,M,f,g,y,n,r.x,r.y)&&Ki(r.prev,r,r.next)>=0)return!1;r=r.prevZ}for(;z&&z.z<=S;){if(z.x>=E&&z.x<=R&&z.y>=P&&z.y<=H&&z!==s&&z!==o&&P0(h,M,f,g,y,n,z.x,z.y)&&Ki(z.prev,z,z.next)>=0)return!1;z=z.nextZ}return!0}function yR(e,A){let i=e;do{let I=i.prev,s=i.next.next;!to(I,s)&&Cz(I,i,i.next,s)&&_0(I,s)&&_0(s,I)&&(A.push(I.i,i.i,s.i),$0(i),$0(i.next),i=e=s),i=i.next}while(i!==e);return Ks(i)}function MR(e,A,i,I,s,t){let o=e;do{let h=o.next.next;for(;h!==o.prev;){if(o.i!==h.i&&RR(o,h)){let f=Qz(o,h);o=Ks(o,o.next),f=Ks(f,f.next),q0(o,A,i,I,s,t,0),q0(f,A,i,I,s,t,0);return}h=h.next}o=o.next}while(o!==e)}function nR(e,A,i,I){let s=[];for(let t=0,o=A.length;t<o;t++){let h=A[t]*I,f=t<o-1?A[t+1]*I:e.length,y=Sz(e,h,f,I,!1);y===y.next&&(y.steiner=!0),s.push(SR(y))}s.sort(ER);for(let t=0;t<s.length;t++)i=gR(s[t],i);return i}function ER(e,A){let i=e.x-A.x;if(i===0&&(i=e.y-A.y,i===0)){let I=(e.next.y-e.y)/(e.next.x-e.x),s=(A.next.y-A.y)/(A.next.x-A.x);i=I-s}return i}function gR(e,A){let i=PR(e,A);if(!i)return A;let I=Qz(i,e);return Ks(I,I.next),Ks(i,i.next)}function PR(e,A){let i=A,I=e.x,s=e.y,t=-1/0,o;if(to(e,i))return i;do{if(to(e,i.next))return i.next;if(s<=i.y&&s>=i.next.y&&i.next.y!==i.y){let g=i.x+(s-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(g<=I&&g>t&&(t=g,o=i.x<i.next.x?i:i.next,g===I))return o}i=i.next}while(i!==A);if(!o)return null;let h=o,f=o.x,y=o.y,M=1/0;i=o;do{if(I>=i.x&&i.x>=f&&I!==i.x&&Rz(s<y?I:t,s,f,y,s<y?t:I,s,i.x,i.y)){let g=Math.abs(s-i.y)/(I-i.x);_0(i,e)&&(g<M||g===M&&(i.x>o.x||i.x===o.x&&cR(o,i)))&&(o=i,M=g)}i=i.next}while(i!==h);return o}function cR(e,A){return Ki(e.prev,e,A.prev)<0&&Ki(A.next,e,e.next)<0}function HR(e,A,i,I){let s=e;do s.z===0&&(s.z=uE(s.x,s.y,A,i,I)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,zR(s)}function zR(e){let A,i=1;do{let I=e,s;e=null;let t=null;for(A=0;I;){A++;let o=I,h=0;for(let y=0;y<i&&(h++,o=o.nextZ,!!o);y++);let f=i;for(;h>0||f>0&&o;)h!==0&&(f===0||!o||I.z<=o.z)?(s=I,I=I.nextZ,h--):(s=o,o=o.nextZ,f--),t?t.nextZ=s:e=s,s.prevZ=t,t=s;I=o}t.nextZ=null,i*=2}while(A>1);return e}function uE(e,A,i,I,s){return e=(e-i)*s|0,A=(A-I)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,e|A<<1}function SR(e){let A=e,i=e;do(A.x<i.x||A.x===i.x&&A.y<i.y)&&(i=A),A=A.next;while(A!==e);return i}function Rz(e,A,i,I,s,t,o,h){return(s-o)*(A-h)>=(e-o)*(t-h)&&(e-o)*(I-h)>=(i-o)*(A-h)&&(i-o)*(t-h)>=(s-o)*(I-h)}function P0(e,A,i,I,s,t,o,h){return!(e===o&&A===h)&&Rz(e,A,i,I,s,t,o,h)}function RR(e,A){return e.next.i!==A.i&&e.prev.i!==A.i&&!CR(e,A)&&(_0(e,A)&&_0(A,e)&&QR(e,A)&&(Ki(e.prev,e,A.prev)||Ki(e,A.prev,A))||to(e,A)&&Ki(e.prev,e,e.next)>0&&Ki(A.prev,A,A.next)>0)}function Ki(e,A,i){return(A.y-e.y)*(i.x-A.x)-(A.x-e.x)*(i.y-A.y)}function to(e,A){return e.x===A.x&&e.y===A.y}function Cz(e,A,i,I){let s=ay(Ki(e,A,i)),t=ay(Ki(e,A,I)),o=ay(Ki(i,I,e)),h=ay(Ki(i,I,A));return!!(s!==t&&o!==h||s===0&&Gy(e,i,A)||t===0&&Gy(e,I,A)||o===0&&Gy(i,e,I)||h===0&&Gy(i,A,I))}function Gy(e,A,i){return A.x<=Math.max(e.x,i.x)&&A.x>=Math.min(e.x,i.x)&&A.y<=Math.max(e.y,i.y)&&A.y>=Math.min(e.y,i.y)}function ay(e){return e>0?1:e<0?-1:0}function CR(e,A){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==A.i&&i.next.i!==A.i&&Cz(i,i.next,e,A))return!0;i=i.next}while(i!==e);return!1}function _0(e,A){return Ki(e.prev,e,e.next)<0?Ki(e,A,e.next)>=0&&Ki(e,e.prev,A)>=0:Ki(e,A,e.prev)<0||Ki(e,e.next,A)<0}function QR(e,A){let i=e,I=!1,s=(e.x+A.x)/2,t=(e.y+A.y)/2;do i.y>t!=i.next.y>t&&i.next.y!==i.y&&s<(i.next.x-i.x)*(t-i.y)/(i.next.y-i.y)+i.x&&(I=!I),i=i.next;while(i!==e);return I}function Qz(e,A){let i=bE(e.i,e.x,e.y),I=bE(A.i,A.x,A.y),s=e.next,t=A.prev;return e.next=A,A.prev=e,i.next=s,s.prev=i,I.next=i,i.prev=I,t.next=I,I.prev=t,I}function uc(e,A,i,I){let s=bE(e,A,i);return I?(s.next=I.next,s.prev=I,I.next.prev=s,I.next=s):(s.prev=s,s.next=s),s}function $0(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function bE(e,A,i){return{i:e,x:A,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rR(e,A,i,I){let s=0;for(let t=A,o=i-I;t<i;t+=I)s+=(e[o]-e[t])*(e[t+1]+e[o+1]),o=t;return s}var pE=class{static triangulate(A,i,I=2){return oR(A,i,I)}},_8=class e{static area(A){let i=A.length,I=0;for(let s=i-1,t=0;t<i;s=t++)I+=A[s].x*A[t].y-A[t].x*A[s].y;return I*.5}static isClockWise(A){return e.area(A)<0}static triangulateShape(A,i){let I=[],s=[],t=[];bc(A),pc(I,A);let o=A.length;i.forEach(bc);for(let f=0;f<i.length;f++)s.push(o),o+=i[f].length,pc(I,i[f]);let h=pE.triangulate(I,s);for(let f=0;f<h.length;f+=3)t.push(h.slice(f,f+3));return t}};function bc(e){let A=e.length;A>2&&e[A-1].equals(e[0])&&e.pop()}function pc(e,A){for(let i=0;i<A.length;i++)e.push(A[i].x),e.push(A[i].y)}var Ah=class e extends si{constructor(A=new Ve([new cA(.5,.5),new cA(-.5,.5),new cA(-.5,-.5),new cA(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:A,options:i},A=Array.isArray(A)?A:[A];let I=this,s=[],t=[];for(let h=0,f=A.length;h<f;h++){let y=A[h];o(y)}this.setAttribute("position",new NA(s,3)),this.setAttribute("uv",new NA(t,2)),this.computeVertexNormals();function o(h){let f=[],y=i.curveSegments!==void 0?i.curveSegments:12,M=i.steps!==void 0?i.steps:1,g=i.depth!==void 0?i.depth:1,n=i.bevelEnabled!==void 0?i.bevelEnabled:!0,E=i.bevelThickness!==void 0?i.bevelThickness:.2,P=i.bevelSize!==void 0?i.bevelSize:E-.1,R=i.bevelOffset!==void 0?i.bevelOffset:0,H=i.bevelSegments!==void 0?i.bevelSegments:3,c=i.extrudePath,S=i.UVGenerator!==void 0?i.UVGenerator:BR,r,z=!1,B,C,v,Q;if(c){r=c.getSpacedPoints(M),z=!0,n=!1;let fA=c.isCatmullRomCurve3?c.closed:!1;B=c.computeFrenetFrames(M,fA),C=new k,v=new k,Q=new k}n||(H=0,E=0,P=0,R=0);let x=h.extractPoints(y),w=x.shape,G=x.holes;if(!_8.isClockWise(w)){w=w.reverse();for(let fA=0,gA=G.length;fA<gA;fA++){let HA=G[fA];_8.isClockWise(HA)&&(G[fA]=HA.reverse())}}function F(fA){let HA=10000000000000001e-36,j=fA[0];for(let _=1;_<=fA.length;_++){let IA=_%fA.length,tA=fA[IA],nA=tA.x-j.x,V=tA.y-j.y,K=nA*nA+V*V,rA=Math.max(Math.abs(tA.x),Math.abs(tA.y),Math.abs(j.x),Math.abs(j.y)),KA=HA*rA*rA;if(K<=KA){fA.splice(IA,1),_--;continue}j=tA}}F(w),G.forEach(F);let D=G.length,T=w;for(let fA=0;fA<D;fA++){let gA=G[fA];w=w.concat(gA)}function Y(fA,gA,HA){return gA||ZA("ExtrudeGeometry: vec does not exist"),fA.clone().addScaledVector(gA,HA)}let b=w.length;function eA(fA,gA,HA){let j,_,IA,tA=fA.x-gA.x,nA=fA.y-gA.y,V=HA.x-fA.x,K=HA.y-fA.y,rA=tA*tA+nA*nA,KA=tA*K-nA*V;if(Math.abs(KA)>Number.EPSILON){let U=Math.sqrt(rA),J=Math.sqrt(V*V+K*K),l=gA.x-nA/U,u=gA.y+tA/U,m=HA.x-K/J,PA=HA.y+V/J,QA=((m-l)*K-(PA-u)*V)/(tA*K-nA*V);j=l+tA*QA-fA.x,_=u+nA*QA-fA.y;let iA=j*j+_*_;if(iA<=2)return new cA(j,_);IA=Math.sqrt(iA/2)}else{let U=!1;tA>Number.EPSILON?V>Number.EPSILON&&(U=!0):tA<-Number.EPSILON?V<-Number.EPSILON&&(U=!0):Math.sign(nA)===Math.sign(K)&&(U=!0),U?(j=-nA,_=tA,IA=Math.sqrt(rA)):(j=tA,_=nA,IA=Math.sqrt(rA/2))}return new cA(j/IA,_/IA)}let X=[];for(let fA=0,gA=T.length,HA=gA-1,j=fA+1;fA<gA;fA++,HA++,j++)HA===gA&&(HA=0),j===gA&&(j=0),X[fA]=eA(T[fA],T[HA],T[j]);let hA=[],sA,yA=X.concat();for(let fA=0,gA=D;fA<gA;fA++){let HA=G[fA];sA=[];for(let j=0,_=HA.length,IA=_-1,tA=j+1;j<_;j++,IA++,tA++)IA===_&&(IA=0),tA===_&&(tA=0),sA[j]=eA(HA[j],HA[IA],HA[tA]);hA.push(sA),yA=yA.concat(sA)}let EA;if(H===0)EA=_8.triangulateShape(T,G);else{let fA=[],gA=[];for(let HA=0;HA<H;HA++){let j=HA/H,_=E*Math.cos(j*Math.PI/2),IA=P*Math.sin(j*Math.PI/2)+R;for(let tA=0,nA=T.length;tA<nA;tA++){let V=Y(T[tA],X[tA],IA);CA(V.x,V.y,-_),j===0&&fA.push(V)}for(let tA=0,nA=D;tA<nA;tA++){let V=G[tA];sA=hA[tA];let K=[];for(let rA=0,KA=V.length;rA<KA;rA++){let U=Y(V[rA],sA[rA],IA);CA(U.x,U.y,-_),j===0&&K.push(U)}j===0&&gA.push(K)}}EA=_8.triangulateShape(fA,gA)}let jA=EA.length,GA=P+R;for(let fA=0;fA<b;fA++){let gA=n?Y(w[fA],yA[fA],GA):w[fA];z?(v.copy(B.normals[0]).multiplyScalar(gA.x),C.copy(B.binormals[0]).multiplyScalar(gA.y),Q.copy(r[0]).add(v).add(C),CA(Q.x,Q.y,Q.z)):CA(gA.x,gA.y,0)}for(let fA=1;fA<=M;fA++)for(let gA=0;gA<b;gA++){let HA=n?Y(w[gA],yA[gA],GA):w[gA];z?(v.copy(B.normals[fA]).multiplyScalar(HA.x),C.copy(B.binormals[fA]).multiplyScalar(HA.y),Q.copy(r[fA]).add(v).add(C),CA(Q.x,Q.y,Q.z)):CA(HA.x,HA.y,g/M*fA)}for(let fA=H-1;fA>=0;fA--){let gA=fA/H,HA=E*Math.cos(gA*Math.PI/2),j=P*Math.sin(gA*Math.PI/2)+R;for(let _=0,IA=T.length;_<IA;_++){let tA=Y(T[_],X[_],j);CA(tA.x,tA.y,g+HA)}for(let _=0,IA=G.length;_<IA;_++){let tA=G[_];sA=hA[_];for(let nA=0,V=tA.length;nA<V;nA++){let K=Y(tA[nA],sA[nA],j);z?CA(K.x,K.y+r[M-1].y,r[M-1].x+HA):CA(K.x,K.y,g+HA)}}}xA(),Z();function xA(){let fA=s.length/3;if(n){let gA=0,HA=b*gA;for(let j=0;j<jA;j++){let _=EA[j];BA(_[2]+HA,_[1]+HA,_[0]+HA)}gA=M+H*2,HA=b*gA;for(let j=0;j<jA;j++){let _=EA[j];BA(_[0]+HA,_[1]+HA,_[2]+HA)}}else{for(let gA=0;gA<jA;gA++){let HA=EA[gA];BA(HA[2],HA[1],HA[0])}for(let gA=0;gA<jA;gA++){let HA=EA[gA];BA(HA[0]+b*M,HA[1]+b*M,HA[2]+b*M)}}I.addGroup(fA,s.length/3-fA,0)}function Z(){let fA=s.length/3,gA=0;p(T,gA),gA+=T.length;for(let HA=0,j=G.length;HA<j;HA++){let _=G[HA];p(_,gA),gA+=_.length}I.addGroup(fA,s.length/3-fA,1)}function p(fA,gA){let HA=fA.length;for(;--HA>=0;){let j=HA,_=HA-1;_<0&&(_=fA.length-1);for(let IA=0,tA=M+H*2;IA<tA;IA++){let nA=b*IA,V=b*(IA+1),K=gA+j+nA,rA=gA+_+nA,KA=gA+_+V,U=gA+j+V;vA(K,rA,KA,U)}}}function CA(fA,gA,HA){f.push(fA),f.push(gA),f.push(HA)}function BA(fA,gA,HA){YA(fA),YA(gA),YA(HA);let j=s.length/3,_=S.generateTopUV(I,s,j-3,j-2,j-1);Ii(_[0]),Ii(_[1]),Ii(_[2])}function vA(fA,gA,HA,j){YA(fA),YA(gA),YA(j),YA(gA),YA(HA),YA(j);let _=s.length/3,IA=S.generateSideWallUV(I,s,_-6,_-3,_-2,_-1);Ii(IA[0]),Ii(IA[1]),Ii(IA[3]),Ii(IA[1]),Ii(IA[2]),Ii(IA[3])}function YA(fA){s.push(f[fA*3+0]),s.push(f[fA*3+1]),s.push(f[fA*3+2])}function Ii(fA){t.push(fA.x),t.push(fA.y)}}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){let A=super.toJSON(),i=this.parameters.shapes,I=this.parameters.options;return xR(i,I,A)}static fromJSON(A,i){let I=[];for(let t=0,o=A.shapes.length;t<o;t++){let h=i[A.shapes[t]];I.push(h)}let s=A.options.extrudePath;return s!==void 0&&(A.options.extrudePath=new tM[s.type]().fromJSON(s)),new e(I,A.options)}},BR={generateTopUV:function(e,A,i,I,s){let t=A[i*3],o=A[i*3+1],h=A[I*3],f=A[I*3+1],y=A[s*3],M=A[s*3+1];return[new cA(t,o),new cA(h,f),new cA(y,M)]},generateSideWallUV:function(e,A,i,I,s,t){let o=A[i*3],h=A[i*3+1],f=A[i*3+2],y=A[I*3],M=A[I*3+1],g=A[I*3+2],n=A[s*3],E=A[s*3+1],P=A[s*3+2],R=A[t*3],H=A[t*3+1],c=A[t*3+2];return Math.abs(h-M)<Math.abs(o-y)?[new cA(o,1-f),new cA(y,1-g),new cA(n,1-P),new cA(R,1-c)]:[new cA(h,1-f),new cA(M,1-g),new cA(E,1-P),new cA(H,1-c)]}};function xR(e,A,i){if(i.shapes=[],Array.isArray(e))for(let I=0,s=e.length;I<s;I++){let t=e[I];i.shapes.push(t.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},A),A.extrudePath!==void 0&&(i.options.extrudePath=A.extrudePath.toJSON()),i}var ih=class e extends oe{constructor(A=1,i=0){let I=(1+Math.sqrt(5))/2,s=[-1,I,0,1,I,0,-1,-I,0,1,-I,0,0,-1,I,0,1,I,0,-1,-I,0,1,-I,I,0,-1,I,0,1,-I,0,-1,-I,0,1],t=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,t,A,i),this.type="IcosahedronGeometry",this.parameters={radius:A,detail:i}}static fromJSON(A){return new e(A.radius,A.detail)}},Ih=class e extends si{constructor(A=[new cA(0,-.5),new cA(.5,0),new cA(0,.5)],i=12,I=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:A,segments:i,phiStart:I,phiLength:s},i=Math.floor(i),s=ii(s,0,Math.PI*2);let t=[],o=[],h=[],f=[],y=[],M=1/i,g=new k,n=new cA,E=new k,P=new k,R=new k,H=0,c=0;for(let S=0;S<=A.length-1;S++)switch(S){case 0:H=A[S+1].x-A[S].x,c=A[S+1].y-A[S].y,E.x=c*1,E.y=-H,E.z=c*0,R.copy(E),E.normalize(),f.push(E.x,E.y,E.z);break;case A.length-1:f.push(R.x,R.y,R.z);break;default:H=A[S+1].x-A[S].x,c=A[S+1].y-A[S].y,E.x=c*1,E.y=-H,E.z=c*0,P.copy(E),E.x+=R.x,E.y+=R.y,E.z+=R.z,E.normalize(),f.push(E.x,E.y,E.z),R.copy(P)}for(let S=0;S<=i;S++){let r=I+S*M*s,z=Math.sin(r),B=Math.cos(r);for(let C=0;C<=A.length-1;C++){g.x=A[C].x*z,g.y=A[C].y,g.z=A[C].x*B,o.push(g.x,g.y,g.z),n.x=S/i,n.y=C/(A.length-1),h.push(n.x,n.y);let v=f[3*C+0]*z,Q=f[3*C+1],x=f[3*C+0]*B;y.push(v,Q,x)}}for(let S=0;S<i;S++)for(let r=0;r<A.length-1;r++){let z=r+S*A.length,B=z,C=z+A.length,v=z+A.length+1,Q=z+1;t.push(B,C,Q),t.push(v,Q,C)}this.setIndex(t),this.setAttribute("position",new NA(o,3)),this.setAttribute("uv",new NA(h,2)),this.setAttribute("normal",new NA(y,3))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.points,A.segments,A.phiStart,A.phiLength)}},oo=class e extends oe{constructor(A=1,i=0){let I=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(I,s,A,i),this.type="OctahedronGeometry",this.parameters={radius:A,detail:i}}static fromJSON(A){return new e(A.radius,A.detail)}},SI=class e extends si{constructor(A=1,i=1,I=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:i,widthSegments:I,heightSegments:s};let t=A/2,o=i/2,h=Math.floor(I),f=Math.floor(s),y=h+1,M=f+1,g=A/h,n=i/f,E=[],P=[],R=[],H=[];for(let c=0;c<M;c++){let S=c*n-o;for(let r=0;r<y;r++){let z=r*g-t;P.push(z,-S,0),R.push(0,0,1),H.push(r/h),H.push(1-c/f)}}for(let c=0;c<f;c++)for(let S=0;S<h;S++){let r=S+y*c,z=S+y*(c+1),B=S+1+y*(c+1),C=S+1+y*c;E.push(r,z,C),E.push(z,B,C)}this.setIndex(E),this.setAttribute("position",new NA(P,3)),this.setAttribute("normal",new NA(R,3)),this.setAttribute("uv",new NA(H,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.width,A.height,A.widthSegments,A.heightSegments)}},eh=class e extends si{constructor(A=.5,i=1,I=32,s=1,t=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:A,outerRadius:i,thetaSegments:I,phiSegments:s,thetaStart:t,thetaLength:o},I=Math.max(3,I),s=Math.max(1,s);let h=[],f=[],y=[],M=[],g=A,n=(i-A)/s,E=new k,P=new cA;for(let R=0;R<=s;R++){for(let H=0;H<=I;H++){let c=t+H/I*o;E.x=g*Math.cos(c),E.y=g*Math.sin(c),f.push(E.x,E.y,E.z),y.push(0,0,1),P.x=(E.x/i+1)/2,P.y=(E.y/i+1)/2,M.push(P.x,P.y)}g+=n}for(let R=0;R<s;R++){let H=R*(I+1);for(let c=0;c<I;c++){let S=c+H,r=S,z=S+I+1,B=S+I+2,C=S+1;h.push(r,z,C),h.push(z,B,C)}}this.setIndex(h),this.setAttribute("position",new NA(f,3)),this.setAttribute("normal",new NA(y,3)),this.setAttribute("uv",new NA(M,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.innerRadius,A.outerRadius,A.thetaSegments,A.phiSegments,A.thetaStart,A.thetaLength)}},sh=class e extends si{constructor(A=new Ve([new cA(0,.5),new cA(-.5,-.5),new cA(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:A,curveSegments:i};let I=[],s=[],t=[],o=[],h=0,f=0;if(Array.isArray(A)===!1)y(A);else for(let M=0;M<A.length;M++)y(A[M]),this.addGroup(h,f,M),h+=f,f=0;this.setIndex(I),this.setAttribute("position",new NA(s,3)),this.setAttribute("normal",new NA(t,3)),this.setAttribute("uv",new NA(o,2));function y(M){let g=s.length/3,n=M.extractPoints(i),E=n.shape,P=n.holes;_8.isClockWise(E)===!1&&(E=E.reverse());for(let H=0,c=P.length;H<c;H++){let S=P[H];_8.isClockWise(S)===!0&&(P[H]=S.reverse())}let R=_8.triangulateShape(E,P);for(let H=0,c=P.length;H<c;H++){let S=P[H];E=E.concat(S)}for(let H=0,c=E.length;H<c;H++){let S=E[H];s.push(S.x,S.y,0),t.push(0,0,1),o.push(S.x,S.y)}for(let H=0,c=R.length;H<c;H++){let S=R[H],r=S[0]+g,z=S[1]+g,B=S[2]+g;I.push(r,z,B),f+=3}}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){let A=super.toJSON(),i=this.parameters.shapes;return JR(i,A)}static fromJSON(A,i){let I=[];for(let s=0,t=A.shapes.length;s<t;s++){let o=i[A.shapes[s]];I.push(o)}return new e(I,A.curveSegments)}};function JR(e,A){if(A.shapes=[],Array.isArray(e))for(let i=0,I=e.length;i<I;i++){let s=e[i];A.shapes.push(s.uuid)}else A.shapes.push(e.uuid);return A}var ho=class e extends si{constructor(A=1,i=32,I=16,s=0,t=Math.PI*2,o=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:i,heightSegments:I,phiStart:s,phiLength:t,thetaStart:o,thetaLength:h},i=Math.max(3,Math.floor(i)),I=Math.max(2,Math.floor(I));let f=Math.min(o+h,Math.PI),y=0,M=[],g=new k,n=new k,E=[],P=[],R=[],H=[];for(let c=0;c<=I;c++){let S=[],r=c/I,z=o+r*h,B=A*Math.cos(z),C=Math.sqrt(A*A-B*B),v=0;c===0&&o===0?v=.5/i:c===I&&f===Math.PI&&(v=-.5/i);for(let Q=0;Q<=i;Q++){let x=Q/i,w=s+x*t;g.x=-C*Math.cos(w),g.y=B,g.z=C*Math.sin(w),P.push(g.x,g.y,g.z),n.copy(g).normalize(),R.push(n.x,n.y,n.z),H.push(x+v,1-r),S.push(y++)}M.push(S)}for(let c=0;c<I;c++)for(let S=0;S<i;S++){let r=M[c][S+1],z=M[c][S],B=M[c+1][S],C=M[c+1][S+1];(c!==0||o>0)&&E.push(r,z,C),(c!==I-1||f<Math.PI)&&E.push(z,B,C)}this.setIndex(E),this.setAttribute("position",new NA(P,3)),this.setAttribute("normal",new NA(R,3)),this.setAttribute("uv",new NA(H,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}},th=class e extends oe{constructor(A=1,i=0){let I=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(I,s,A,i),this.type="TetrahedronGeometry",this.parameters={radius:A,detail:i}}static fromJSON(A){return new e(A.radius,A.detail)}},oh=class e extends si{constructor(A=1,i=.4,I=12,s=48,t=Math.PI*2,o=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:A,tube:i,radialSegments:I,tubularSegments:s,arc:t,thetaStart:o,thetaLength:h},I=Math.floor(I),s=Math.floor(s);let f=[],y=[],M=[],g=[],n=new k,E=new k,P=new k;for(let R=0;R<=I;R++){let H=o+R/I*h;for(let c=0;c<=s;c++){let S=c/s*t;E.x=(A+i*Math.cos(H))*Math.cos(S),E.y=(A+i*Math.cos(H))*Math.sin(S),E.z=i*Math.sin(H),y.push(E.x,E.y,E.z),n.x=A*Math.cos(S),n.y=A*Math.sin(S),P.subVectors(E,n).normalize(),M.push(P.x,P.y,P.z),g.push(c/s),g.push(R/I)}}for(let R=1;R<=I;R++)for(let H=1;H<=s;H++){let c=(s+1)*R+H-1,S=(s+1)*(R-1)+H-1,r=(s+1)*(R-1)+H,z=(s+1)*R+H;f.push(c,S,z),f.push(S,r,z)}this.setIndex(f),this.setAttribute("position",new NA(y,3)),this.setAttribute("normal",new NA(M,3)),this.setAttribute("uv",new NA(g,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.radius,A.tube,A.radialSegments,A.tubularSegments,A.arc,A.thetaStart,A.thetaLength)}},hh=class e extends si{constructor(A=1,i=.4,I=64,s=8,t=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:A,tube:i,tubularSegments:I,radialSegments:s,p:t,q:o},I=Math.floor(I),s=Math.floor(s);let h=[],f=[],y=[],M=[],g=new k,n=new k,E=new k,P=new k,R=new k,H=new k,c=new k;for(let r=0;r<=I;++r){let z=r/I*t*Math.PI*2;S(z,t,o,A,E),S(z+.01,t,o,A,P),H.subVectors(P,E),c.addVectors(P,E),R.crossVectors(H,c),c.crossVectors(R,H),R.normalize(),c.normalize();for(let B=0;B<=s;++B){let C=B/s*Math.PI*2,v=-i*Math.cos(C),Q=i*Math.sin(C);g.x=E.x+(v*c.x+Q*R.x),g.y=E.y+(v*c.y+Q*R.y),g.z=E.z+(v*c.z+Q*R.z),f.push(g.x,g.y,g.z),n.subVectors(g,E).normalize(),y.push(n.x,n.y,n.z),M.push(r/I),M.push(B/s)}}for(let r=1;r<=I;r++)for(let z=1;z<=s;z++){let B=(s+1)*(r-1)+(z-1),C=(s+1)*r+(z-1),v=(s+1)*r+z,Q=(s+1)*(r-1)+z;h.push(B,C,Q),h.push(C,v,Q)}this.setIndex(h),this.setAttribute("position",new NA(f,3)),this.setAttribute("normal",new NA(y,3)),this.setAttribute("uv",new NA(M,2));function S(r,z,B,C,v){let Q=Math.cos(r),x=Math.sin(r),w=B/z*r,G=Math.cos(w);v.x=C*(2+G)*.5*Q,v.y=C*(2+G)*x*.5,v.z=C*Math.sin(w)*.5}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new e(A.radius,A.tube,A.tubularSegments,A.radialSegments,A.p,A.q)}},fh=class e extends si{constructor(A=new eo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),i=64,I=1,s=8,t=!1){super(),this.type="TubeGeometry",this.parameters={path:A,tubularSegments:i,radius:I,radialSegments:s,closed:t};let o=A.computeFrenetFrames(i,t);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let h=new k,f=new k,y=new cA,M=new k,g=[],n=[],E=[],P=[];R(),this.setIndex(P),this.setAttribute("position",new NA(g,3)),this.setAttribute("normal",new NA(n,3)),this.setAttribute("uv",new NA(E,2));function R(){for(let r=0;r<i;r++)H(r);H(t===!1?i:0),S(),c()}function H(r){M=A.getPointAt(r/i,M);let z=o.normals[r],B=o.binormals[r];for(let C=0;C<=s;C++){let v=C/s*Math.PI*2,Q=Math.sin(v),x=-Math.cos(v);f.x=x*z.x+Q*B.x,f.y=x*z.y+Q*B.y,f.z=x*z.z+Q*B.z,f.normalize(),n.push(f.x,f.y,f.z),h.x=M.x+I*f.x,h.y=M.y+I*f.y,h.z=M.z+I*f.z,g.push(h.x,h.y,h.z)}}function c(){for(let r=1;r<=i;r++)for(let z=1;z<=s;z++){let B=(s+1)*(r-1)+(z-1),C=(s+1)*r+(z-1),v=(s+1)*r+z,Q=(s+1)*(r-1)+z;P.push(B,C,Q),P.push(C,v,Q)}}function S(){for(let r=0;r<=i;r++)for(let z=0;z<=s;z++)y.x=r/i,y.y=z/s,E.push(y.x,y.y)}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){let A=super.toJSON();return A.path=this.parameters.path.toJSON(),A}static fromJSON(A){return new e(new tM[A.path.type]().fromJSON(A.path),A.tubularSegments,A.radius,A.radialSegments,A.closed)}},yh=class extends si{constructor(A=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:A},A!==null){let i=[],I=new Set,s=new k,t=new k;if(A.index!==null){let o=A.attributes.position,h=A.index,f=A.groups;f.length===0&&(f=[{start:0,count:h.count,materialIndex:0}]);for(let y=0,M=f.length;y<M;++y){let g=f[y],n=g.start,E=g.count;for(let P=n,R=n+E;P<R;P+=3)for(let H=0;H<3;H++){let c=h.getX(P+H),S=h.getX(P+(H+1)%3);s.fromBufferAttribute(o,c),t.fromBufferAttribute(o,S),Oc(s,t,I)===!0&&(i.push(s.x,s.y,s.z),i.push(t.x,t.y,t.z))}}}else{let o=A.attributes.position;for(let h=0,f=o.count/3;h<f;h++)for(let y=0;y<3;y++){let M=3*h+y,g=3*h+(y+1)%3;s.fromBufferAttribute(o,M),t.fromBufferAttribute(o,g),Oc(s,t,I)===!0&&(i.push(s.x,s.y,s.z),i.push(t.x,t.y,t.z))}}this.setAttribute("position",new NA(i,3))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}};function Oc(e,A,i){let I=`${e.x},${e.y},${e.z}-${A.x},${A.y},${A.z}`,s=`${A.x},${A.y},${A.z}-${e.x},${e.y},${e.z}`;return i.has(I)===!0||i.has(s)===!0?!1:(i.add(I),i.add(s),!0)}var mc=Object.freeze({__proto__:null,BoxGeometry:Oe,CapsuleGeometry:u0,CircleGeometry:b0,ConeGeometry:$t,CylinderGeometry:_t,DodecahedronGeometry:p0,EdgesGeometry:O0,ExtrudeGeometry:Ah,IcosahedronGeometry:ih,LatheGeometry:Ih,OctahedronGeometry:oo,PlaneGeometry:SI,PolyhedronGeometry:oe,RingGeometry:eh,ShapeGeometry:sh,SphereGeometry:ho,TetrahedronGeometry:th,TorusGeometry:oh,TorusKnotGeometry:hh,TubeGeometry:fh,WireframeGeometry:yh}),Mh=class extends Vi{constructor(A){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new TA(0),this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.fog=A.fog,this}};function ps(e){let A={};for(let i in e){A[i]={};for(let I in e[i]){let s=e[i][I];if(Vc(s))s.isRenderTargetTexture?(UA("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[i][I]=null):A[i][I]=s.clone();else if(Array.isArray(s))if(Vc(s[0])){let t=[];for(let o=0,h=s.length;o<h;o++)t[o]=s[o].clone();A[i][I]=t}else A[i][I]=s.slice();else A[i][I]=s}}return A}function S8(e){let A={};for(let i=0;i<e.length;i++){let I=ps(e[i]);for(let s in I)A[s]=I[s]}return A}function Vc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vR(e){let A=[];for(let i=0;i<e.length;i++)A.push(e[i].clone());return A}function lg(e){let A=e.getRenderTarget();return A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:yi.workingColorSpace}var jg={clone:ps,merge:S8},wR=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,LR=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xi=class extends Vi{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wR,this.fragmentShader=LR,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=ps(A.uniforms),this.uniformsGroups=vR(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this.defaultAttributeValues=Object.assign({},A.defaultAttributeValues),this.index0AttributeName=A.index0AttributeName,this.uniformsNeedUpdate=A.uniformsNeedUpdate,this}toJSON(A){let i=super.toJSON(A);i.glslVersion=this.glslVersion,i.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?i.uniforms[s]={type:"t",value:o.toJSON(A).uuid}:o&&o.isColor?i.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?i.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?i.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?i.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?i.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?i.uniforms[s]={type:"m4",value:o.toArray()}:i.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;let I={};for(let s in this.extensions)this.extensions[s]===!0&&(I[s]=!0);return Object.keys(I).length>0&&(i.extensions=I),i}fromJSON(A,i){if(super.fromJSON(A,i),A.uniforms!==void 0)for(let I in A.uniforms){let s=A.uniforms[I];switch(this.uniforms[I]={},s.type){case"t":this.uniforms[I].value=i[s.value]||null;break;case"c":this.uniforms[I].value=new TA().setHex(s.value);break;case"v2":this.uniforms[I].value=new cA().fromArray(s.value);break;case"v3":this.uniforms[I].value=new k().fromArray(s.value);break;case"v4":this.uniforms[I].value=new Ri().fromArray(s.value);break;case"m3":this.uniforms[I].value=new ei().fromArray(s.value);break;case"m4":this.uniforms[I].value=new $A().fromArray(s.value);break;default:this.uniforms[I].value=s.value}}if(A.defines!==void 0&&(this.defines=A.defines),A.vertexShader!==void 0&&(this.vertexShader=A.vertexShader),A.fragmentShader!==void 0&&(this.fragmentShader=A.fragmentShader),A.glslVersion!==void 0&&(this.glslVersion=A.glslVersion),A.extensions!==void 0)for(let I in A.extensions)this.extensions[I]=A.extensions[I];return A.lights!==void 0&&(this.lights=A.lights),A.clipping!==void 0&&(this.clipping=A.clipping),this}},fo=class extends Xi{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yo=class extends Vi{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new TA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new TA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lI,this.normalScale=new cA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},nh=class extends yo{constructor(A){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new cA(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ii(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new TA(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new TA(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new TA(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(A)}get anisotropy(){return this._anisotropy}set anisotropy(A){this._anisotropy>0!=A>0&&this.version++,this._anisotropy=A}get clearcoat(){return this._clearcoat}set clearcoat(A){this._clearcoat>0!=A>0&&this.version++,this._clearcoat=A}get iridescence(){return this._iridescence}set iridescence(A){this._iridescence>0!=A>0&&this.version++,this._iridescence=A}get dispersion(){return this._dispersion}set dispersion(A){this._dispersion>0!=A>0&&this.version++,this._dispersion=A}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(A){this._retroreflectivity>0!=A>0&&this.version++,this._retroreflectivity=A}get sheen(){return this._sheen}set sheen(A){this._sheen>0!=A>0&&this.version++,this._sheen=A}get transmission(){return this._transmission}set transmission(A){this._transmission>0!=A>0&&this.version++,this._transmission=A}copy(A){return super.copy(A),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=A.anisotropy,this.anisotropyRotation=A.anisotropyRotation,this.anisotropyMap=A.anisotropyMap,this.clearcoat=A.clearcoat,this.clearcoatMap=A.clearcoatMap,this.clearcoatRoughness=A.clearcoatRoughness,this.clearcoatRoughnessMap=A.clearcoatRoughnessMap,this.clearcoatNormalMap=A.clearcoatNormalMap,this.clearcoatNormalScale.copy(A.clearcoatNormalScale),this.dispersion=A.dispersion,this.ior=A.ior,this.iridescence=A.iridescence,this.iridescenceMap=A.iridescenceMap,this.iridescenceIOR=A.iridescenceIOR,this.iridescenceThicknessRange=[...A.iridescenceThicknessRange],this.iridescenceThicknessMap=A.iridescenceThicknessMap,this.retroreflectivity=A.retroreflectivity,this.sheen=A.sheen,this.sheenColor.copy(A.sheenColor),this.sheenColorMap=A.sheenColorMap,this.sheenRoughness=A.sheenRoughness,this.sheenRoughnessMap=A.sheenRoughnessMap,this.transmission=A.transmission,this.transmissionMap=A.transmissionMap,this.thickness=A.thickness,this.thicknessMap=A.thicknessMap,this.attenuationDistance=A.attenuationDistance,this.attenuationColor.copy(A.attenuationColor),this.specularIntensity=A.specularIntensity,this.specularIntensityMap=A.specularIntensityMap,this.specularColor.copy(A.specularColor),this.specularColorMap=A.specularColorMap,this}},Eh=class extends Vi{constructor(A){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new TA(16777215),this.specular=new TA(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new TA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lI,this.normalScale=new cA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $8,this.combine=Ro,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.specular.copy(A.specular),this.shininess=A.shininess,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.envMapIntensity=A.envMapIntensity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},gh=class extends Vi{constructor(A){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new TA(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new TA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lI,this.normalScale=new cA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.gradientMap=A.gradientMap,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.alphaMap=A.alphaMap,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}},Ph=class extends Vi{constructor(A){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lI,this.normalScale=new cA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(A)}copy(A){return super.copy(A),this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.flatShading=A.flatShading,this}},ch=class extends Vi{constructor(A){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new TA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new TA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lI,this.normalScale=new cA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $8,this.combine=Ro,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.envMapIntensity=A.envMapIntensity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},Xe=class extends Vi{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},Mo=class extends Vi{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}},Hh=class extends Vi{constructor(A){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new TA(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lI,this.normalScale=new cA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={MATCAP:""},this.color.copy(A.color),this.matcap=A.matcap,this.map=A.map,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.alphaMap=A.alphaMap,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.flatShading=A.flatShading,this.fog=A.fog,this}},zh=class extends e8{constructor(A){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(A)}copy(A){return super.copy(A),this.scale=A.scale,this.dashSize=A.dashSize,this.gapSize=A.gapSize,this}};function nI(e,A){return!e||e.constructor===A?e:typeof A.BYTES_PER_ELEMENT=="number"?new A(e):Array.prototype.slice.call(e)}function C0(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function rz(e){function A(s,t){return e[s]-e[t]}let i=e.length,I=new Array(i);for(let s=0;s!==i;++s)I[s]=s;return I.sort(A),I}function OE(e,A,i){let I=e.length,s=new e.constructor(I);for(let t=0,o=0;o!==I;++t){let h=i[t]*A;for(let f=0;f!==A;++f)s[o++]=e[h+f]}return s}function Bz(e,A,i,I){let s=1,t=e[0];for(;t!==void 0&&t[I]===void 0;)t=e[s++];if(t===void 0)return;let o=t[I];if(o!==void 0)if(Array.isArray(o))do o=t[I],o!==void 0&&(A.push(t.time),i.push(...o)),t=e[s++];while(t!==void 0);else if(o.toArray!==void 0)do o=t[I],o!==void 0&&(A.push(t.time),o.toArray(i,i.length)),t=e[s++];while(t!==void 0);else do o=t[I],o!==void 0&&(A.push(t.time),i.push(o)),t=e[s++];while(t!==void 0)}function GR(e,A,i,I,s=30){let t=e.clone();t.name=A;let o=[];for(let f=0;f<t.tracks.length;++f){let y=t.tracks[f],M=y.getValueSize(),g=[],n=[];for(let E=0;E<y.times.length;++E){let P=y.times[E]*s;if(!(P<i||P>=I)){g.push(y.times[E]);for(let R=0;R<M;++R)n.push(y.values[E*M+R])}}g.length!==0&&(y.times=nI(g,y.times.constructor),y.values=nI(n,y.values.constructor),o.push(y))}t.tracks=o;let h=1/0;for(let f=0;f<t.tracks.length;++f)h>t.tracks[f].times[0]&&(h=t.tracks[f].times[0]);for(let f=0;f<t.tracks.length;++f)t.tracks[f].shift(-1*h);return t.resetDuration(),t}function aR(e,A=0,i=e,I=30){I<=0&&(I=30);let s=i.tracks.length,t=A/I;for(let o=0;o<s;++o){let h=i.tracks[o],f=h.ValueTypeName;if(f==="bool"||f==="string")continue;let y=e.tracks.find(function(c){return c.name===h.name&&c.ValueTypeName===f});if(y===void 0)continue;let M=0,g=h.getValueSize();h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(M=g/3);let n=0,E=y.getValueSize();y.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(n=E/3);let P=h.times.length-1,R;if(t<=h.times[0]){let c=M,S=g-M;R=h.values.slice(c,S)}else if(t>=h.times[P]){let c=P*g+M,S=c+g-M;R=h.values.slice(c,S)}else{let c=h.createInterpolant(),S=M,r=g-M;c.evaluate(t),R=c.resultBuffer.slice(S,r)}f==="quaternion"&&new i8().fromArray(R).normalize().conjugate().toArray(R);let H=y.times.length;for(let c=0;c<H;++c){let S=c*E+n;if(f==="quaternion")i8.multiplyQuaternionsFlat(y.values,S,R,0,y.values,S);else{let r=E-n*2;for(let z=0;z<r;++z)y.values[S+z]-=R[z]}}}return e.blendMode=Pn,e}var oM=class{static convertArray(A,i){return nI(A,i)}static isTypedArray(A){return yz(A)}static hasTangents(A){return C0(A)}static getKeyframeOrder(A){return rz(A)}static sortedArray(A,i,I){return OE(A,i,I)}static flattenJSON(A,i,I,s){Bz(A,i,I,s)}static subclip(A,i,I,s,t=30){return GR(A,i,I,s,t)}static makeClipAdditive(A,i=0,I=A,s=30){return aR(A,i,I,s)}},he=class{constructor(A,i,I,s){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new i.constructor(I),this.sampleValues=i,this.valueSize=I,this.settings=null,this.DefaultSettings_={}}evaluate(A){let i=this.parameterPositions,I=this._cachedIndex,s=i[I],t=i[I-1];A:{i:{let o;I:{e:if(!(A<s)){for(let h=I+2;;){if(s===void 0){if(A<t)break e;return I=i.length,this._cachedIndex=I,this.copySampleValue_(I-1)}if(I===h)break;if(t=s,s=i[++I],A<s)break i}o=i.length;break I}if(!(A>=t)){let h=i[1];A<h&&(I=2,t=h);for(let f=I-2;;){if(t===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(I===f)break;if(s=t,t=i[--I-1],A>=t)break i}o=I,I=0;break I}break A}for(;I<o;){let h=I+o>>>1;A<i[h]?o=h:I=h+1}if(s=i[I],t=i[I-1],t===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return I=i.length,this._cachedIndex=I,this.copySampleValue_(I-1)}this._cachedIndex=I,this.intervalChanged_(I,t,s)}return this.interpolate_(I,t,A,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let i=this.resultBuffer,I=this.sampleValues,s=this.valueSize,t=A*s;for(let o=0;o!==s;++o)i[o]=I[t+o];return i}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sh=class extends he{constructor(A,i,I,s){super(A,i,I,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Te,endingEnd:Te}}intervalChanged_(A,i,I){let s=this.parameterPositions,t=A-2,o=A+1,h=s[t],f=s[o];if(h===void 0)switch(this.getSettings_().endingStart){case Ye:t=A,h=2*i-I;break;case Nt:t=s.length-2,h=i+s[t]-s[t+1];break;default:t=A,h=I}if(f===void 0)switch(this.getSettings_().endingEnd){case Ye:o=A,f=2*I-i;break;case Nt:o=1,f=I+s[1]-s[0];break;default:o=A-1,f=i}let y=(I-i)*.5,M=this.valueSize;this._weightPrev=y/(i-h),this._weightNext=y/(f-I),this._offsetPrev=t*M,this._offsetNext=o*M}interpolate_(A,i,I,s){let t=this.resultBuffer,o=this.sampleValues,h=this.valueSize,f=A*h,y=f-h,M=this._offsetPrev,g=this._offsetNext,n=this._weightPrev,E=this._weightNext,P=(I-i)/(s-i),R=P*P,H=R*P,c=-n*H+2*n*R-n*P,S=(1+n)*H+(-1.5-2*n)*R+(-.5+n)*P+1,r=(-1-E)*H+(1.5+E)*R+.5*P,z=E*H-E*R;for(let B=0;B!==h;++B)t[B]=c*o[M+B]+S*o[y+B]+r*o[f+B]+z*o[g+B];return t}},no=class extends he{constructor(A,i,I,s){super(A,i,I,s)}interpolate_(A,i,I,s){let t=this.resultBuffer,o=this.sampleValues,h=this.valueSize,f=A*h,y=f-h,M=(I-i)/(s-i),g=1-M;for(let n=0;n!==h;++n)t[n]=o[y+n]*g+o[f+n]*M;return t}},Rh=class extends he{constructor(A,i,I,s){super(A,i,I,s)}interpolate_(A){return this.copySampleValue_(A-1)}},Ch=class extends he{interpolate_(A,i,I,s){let t=this.resultBuffer,o=this.sampleValues,h=this.valueSize,f=A*h,y=f-h,M=this.inTangents,g=this.outTangents;if(!M||!g){let P=(I-i)/(s-i),R=1-P;for(let H=0;H!==h;++H)t[H]=o[y+H]*R+o[f+H]*P;return t}let n=h*2,E=A-1;for(let P=0;P!==h;++P){let R=o[y+P],H=o[f+P],c=E*n+P*2,S=g[c],r=g[c+1],z=A*n+P*2,B=M[z],C=M[z+1],v=DR(I,i,S,B,s);t[P]=xz(v,R,r,C,H)}return t}};function xz(e,A,i,I,s){let t=1-e;return t*t*t*A+3*t*t*e*i+3*t*e*e*I+e*e*e*s}function UR(e,A,i,I,s){let t=1-e;return 3*t*t*(i-A)+6*t*e*(I-i)+3*e*e*(s-I)}function DR(e,A,i,I,s){let t=(e-A)/(s-A);for(let o=0;o<8;o++){let h=xz(t,A,i,I,s)-e;if(Math.abs(h)<1e-10)break;let f=UR(t,A,i,I,s);if(Math.abs(f)<1e-10)break;t=Math.max(0,Math.min(1,t-h/f))}return t}var J8=class{constructor(A,i,I,s){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(i===void 0||i.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=nI(i,this.TimeBufferType),this.values=nI(I,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(A){let i=A.constructor,I;if(i.toJSON!==this.toJSON)I=i.toJSON(A);else{I={name:A.name,times:nI(A.times,Array),values:nI(A.values,Array)};let s=A.getInterpolation();s!==A.DefaultInterpolation&&(I.interpolation=s),C0(A.settings)&&(I.settings={inTangents:nI(A.settings.inTangents,Array),outTangents:nI(A.settings.outTangents,Array)})}return I.type=A.ValueTypeName,I}InterpolantFactoryMethodDiscrete(A){return new Rh(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new no(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new Sh(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodBezier(A){let i=new Ch(this.times,this.values,this.getValueSize(),A);return this.settings&&(i.inTangents=this.settings.inTangents,i.outTangents=this.settings.outTangents),i}setInterpolation(A){let i;switch(A){case jt:i=this.InterpolantFactoryMethodDiscrete;break;case w0:i=this.InterpolantFactoryMethodLinear;break;case c0:i=this.InterpolantFactoryMethodSmooth;break;case dy:i=this.InterpolantFactoryMethodBezier;break}if(i===void 0){let I="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(I);return UA("KeyframeTrack:",I),this}return this.createInterpolant=i,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jt;case this.InterpolantFactoryMethodLinear:return w0;case this.InterpolantFactoryMethodSmooth:return c0;case this.InterpolantFactoryMethodBezier:return dy}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let i=this.times;for(let I=0,s=i.length;I!==s;++I)i[I]+=A}return this}scale(A){if(A!==1){let i=this.times;for(let I=0,s=i.length;I!==s;++I)i[I]*=A;C0(this.settings)&&(Xc(this.settings.inTangents,A),Xc(this.settings.outTangents,A))}return this}trim(A,i){let I=this.times,s=I.length,t=0,o=s-1;for(;t!==s&&I[t]<A;)++t;for(;o!==-1&&I[o]>i;)--o;if(++o,t!==0||o!==s){t>=o&&(o=Math.max(o,1),t=o-1);let h=this.getValueSize();this.times=I.slice(t,o),this.values=this.values.slice(t*h,o*h)}return this}validate(){let A=!0,i=this.getValueSize();i-Math.floor(i)!==0&&(ZA("KeyframeTrack: Invalid value size in track.",this),A=!1);let I=this.times,s=this.values,t=I.length;t===0&&(ZA("KeyframeTrack: Track is empty.",this),A=!1);let o=null;for(let h=0;h!==t;h++){let f=I[h];if(typeof f=="number"&&isNaN(f)){ZA("KeyframeTrack: Time is not a valid number.",this,h,f),A=!1;break}if(o!==null&&o>f){ZA("KeyframeTrack: Out of order keys.",this,h,f,o),A=!1;break}o=f}if(s!==void 0&&yz(s))for(let h=0,f=s.length;h!==f;++h){let y=s[h];if(isNaN(y)){ZA("KeyframeTrack: Value is not a valid number.",this,h,y),A=!1;break}}return A}optimize(){let A=this.times.slice(),i=this.values.slice(),I=this.getValueSize(),s=this.getInterpolation()===c0,t=A.length-1,o=1;for(let h=1;h<t;++h){let f=!1,y=A[h],M=A[h+1];if(y!==M&&(h!==1||y!==A[0]))if(s)f=!0;else{let g=h*I,n=g-I,E=g+I;for(let P=0;P!==I;++P){let R=i[g+P];if(R!==i[n+P]||R!==i[E+P]){f=!0;break}}}if(f){if(h!==o){A[o]=A[h];let g=h*I,n=o*I;for(let E=0;E!==I;++E)i[n+E]=i[g+E]}++o}}if(t>0){A[o]=A[t];for(let h=t*I,f=o*I,y=0;y!==I;++y)i[f+y]=i[h+y];++o}return o!==A.length?(this.times=A.slice(0,o),this.values=i.slice(0,o*I)):(this.times=A,this.values=i),this}clone(){let A=this.times.slice(),i=this.values.slice(),I=this.constructor,s=new I(this.name,A,i);return s.createInterpolant=this.createInterpolant,C0(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xc(e,A){for(let i=0,I=e.length;i!==I;i+=2)e[i]*=A}J8.prototype.ValueTypeName="";J8.prototype.TimeBufferType=Float32Array;J8.prototype.ValueBufferType=Float32Array;J8.prototype.DefaultInterpolation=w0;var TI=class extends J8{constructor(A,i,I){super(A,i,I)}};TI.prototype.ValueTypeName="bool";TI.prototype.ValueBufferType=Array;TI.prototype.DefaultInterpolation=jt;TI.prototype.InterpolantFactoryMethodLinear=void 0;TI.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends J8{constructor(A,i,I,s){super(A,i,I,s)}};Eo.prototype.ValueTypeName="color";var ks=class extends J8{constructor(A,i,I,s){super(A,i,I,s)}};ks.prototype.ValueTypeName="number";var Qh=class extends he{constructor(A,i,I,s){super(A,i,I,s)}interpolate_(A,i,I,s){let t=this.resultBuffer,o=this.sampleValues,h=this.valueSize,f=(I-i)/(s-i),y=A*h;for(let M=y+h;y!==M;y+=4)i8.slerpFlat(t,0,o,y-h,o,y,f);return t}},Fs=class extends J8{constructor(A,i,I,s){super(A,i,I,s)}InterpolantFactoryMethodLinear(A){return new Qh(this.times,this.values,this.getValueSize(),A)}};Fs.prototype.ValueTypeName="quaternion";Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var YI=class extends J8{constructor(A,i,I){super(A,i,I)}};YI.prototype.ValueTypeName="string";YI.prototype.ValueBufferType=Array;YI.prototype.DefaultInterpolation=jt;YI.prototype.InterpolantFactoryMethodLinear=void 0;YI.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends J8{constructor(A,i,I,s){super(A,i,I,s)}};go.prototype.ValueTypeName="vector";var Ze=class{constructor(A="",i=-1,I=[],s=Bf){this.name=A,this.tracks=I,this.duration=i,this.blendMode=s,this.uuid=d8(),this.userData={},this.duration<0&&this.resetDuration()}static parse(A){let i=[],I=A.tracks,s=1/(A.fps||1);for(let o=0,h=I.length;o!==h;++o)i.push(kR(I[o]).scale(s));let t=new this(A.name,A.duration,i,A.blendMode);return t.uuid=A.uuid,t.userData=JSON.parse(A.userData||"{}"),t}static toJSON(A){let i=[],I=A.tracks,s={name:A.name,duration:A.duration,tracks:i,uuid:A.uuid,blendMode:A.blendMode,userData:JSON.stringify(A.userData)};for(let t=0,o=I.length;t!==o;++t)i.push(J8.toJSON(I[t]));return s}static CreateFromMorphTargetSequence(A,i,I,s){let t=i.length,o=[];for(let h=0;h<t;h++){let f=[],y=[];f.push((h+t-1)%t,h,(h+1)%t),y.push(0,1,0);let M=rz(f);f=OE(f,1,M),y=OE(y,1,M),!s&&f[0]===0&&(f.push(t),y.push(y[0])),o.push(new ks(".morphTargetInfluences["+i[h].name+"]",f,y).scale(1/I))}return new this(A,-1,o)}static findByName(A,i){let I=A;if(!Array.isArray(A)){let s=A;I=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<I.length;s++)if(I[s].name===i)return I[s];return null}static CreateClipsFromMorphTargetSequences(A,i,I){let s={},t=/^([\w-]*?)([\d]+)$/;for(let h=0,f=A.length;h<f;h++){let y=A[h],M=y.name.match(t);if(M&&M.length>1){let g=M[1],n=s[g];n||(s[g]=n=[]),n.push(y)}}let o=[];for(let h in s)o.push(this.CreateFromMorphTargetSequence(h,s[h],i,I));return o}resetDuration(){let A=this.tracks,i=0;for(let I=0,s=A.length;I!==s;++I){let t=this.tracks[I];i=Math.max(i,t.times[t.times.length-1])}return this.duration=i,this}trim(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].trim(0,this.duration);return this}validate(){let A=!0;for(let i=0;i<this.tracks.length;i++)A=A&&this.tracks[i].validate();return A}optimize(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].optimize();return this}clone(){let A=[];for(let I=0;I<this.tracks.length;I++)A.push(this.tracks[I].clone());let i=new this.constructor(this.name,this.duration,A,this.blendMode);return i.userData=JSON.parse(JSON.stringify(this.userData)),i}toJSON(){return this.constructor.toJSON(this)}};function KR(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ks;case"vector":case"vector2":case"vector3":case"vector4":return go;case"color":return Eo;case"quaternion":return Fs;case"bool":case"boolean":return TI;case"string":return YI}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function kR(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let A=KR(e.type);if(e.times===void 0){let I=[],s=[];Bz(e.keys,I,s,"value"),e.times=I,e.values=s}let i;return A.parse!==void 0?i=A.parse(e):i=new A(e.name,e.times,e.values,e.interpolation),C0(e.settings)&&(i.settings={inTangents:nI(e.settings.inTangents,Float32Array),outTangents:nI(e.settings.outTangents,Float32Array)}),i}var gI={enabled:!1,files:{},add:function(e,A){this.enabled!==!1&&(Zc(e)||(this.files[e]=A))},get:function(e){if(this.enabled!==!1&&!Zc(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Zc(e){try{let A=e.slice(e.indexOf(":")+1);return new URL(A).protocol==="blob:"}catch{return!1}}var Po=class{constructor(A,i,I){let s=this,t=!1,o=0,h=0,f,y=[];this.onStart=void 0,this.onLoad=A,this.onProgress=i,this.onError=I,this._abortController=null,this.itemStart=function(M){h++,t===!1&&s.onStart!==void 0&&s.onStart(M,o,h),t=!0},this.itemEnd=function(M){o++,s.onProgress!==void 0&&s.onProgress(M,o,h),o===h&&(t=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(M){s.onError!==void 0&&s.onError(M)},this.resolveURL=function(M){return M=M.normalize("NFC"),f?f(M):M},this.setURLModifier=function(M){return f=M,this},this.addHandler=function(M,g){return y.push(M,g),this},this.removeHandler=function(M){let g=y.indexOf(M);return g!==-1&&y.splice(g,2),this},this.getHandler=function(M){for(let g=0,n=y.length;g<n;g+=2){let E=y[g],P=y[g+1];if(E.global&&(E.lastIndex=0),E.test(M))return P}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ng=new Po,f8=class{constructor(A){this.manager=A!==void 0?A:Ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(A,i){let I=this;return new Promise(function(s,t){I.load(A,s,i,t)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}abort(){return this}};f8.DEFAULT_MATERIAL_NAME="__DEFAULT";var _I={},mE=class extends Error{constructor(A,i){super(A),this.response=i}},AI=class extends f8{constructor(A){super(A),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(A,i,I,s){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let t=gI.get(`file:${A}`);if(t!==void 0){this.manager.itemStart(A),setTimeout(()=>{i&&i(t),this.manager.itemEnd(A)},0);return}if(_I[A]!==void 0){_I[A].push({onLoad:i,onProgress:I,onError:s});return}_I[A]=[],_I[A].push({onLoad:i,onProgress:I,onError:s});let o=new Request(A,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),h=this.mimeType,f=this.responseType;fetch(o).then(y=>{if(y.status===200||y.status===0){if(y.status===0&&UA("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||y.body===void 0||y.body.getReader===void 0)return y;let M=_I[A],g=y.body.getReader(),n=y.headers.get("X-File-Size")||y.headers.get("Content-Length"),E=n?parseInt(n):0,P=E!==0,R=0,H=new ReadableStream({start(c){S();function S(){g.read().then(({done:r,value:z})=>{if(r)c.close();else{R+=z.byteLength;let B=new ProgressEvent("progress",{lengthComputable:P,loaded:R,total:E});for(let C=0,v=M.length;C<v;C++){let Q=M[C];Q.onProgress&&Q.onProgress(B)}c.enqueue(z),S()}},r=>{c.error(r)})}}});return new Response(H)}else throw new mE(`fetch for "${y.url}" responded with ${y.status}: ${y.statusText}`,y)}).then(y=>{switch(f){case"arraybuffer":return y.arrayBuffer();case"blob":return y.blob();case"document":return y.text().then(M=>new DOMParser().parseFromString(M,h));case"json":return y.json();default:if(h==="")return y.text();{let g=/charset="?([^;"\s]*)"?/i.exec(h),n=g&&g[1]?g[1].toLowerCase():void 0,E=new TextDecoder(n);return y.arrayBuffer().then(P=>E.decode(P))}}}).then(y=>{gI.add(`file:${A}`,y);let M=_I[A];delete _I[A];for(let g=0,n=M.length;g<n;g++){let E=M[g];E.onLoad&&E.onLoad(y)}}).catch(y=>{let M=_I[A];if(M===void 0)throw this.manager.itemError(A),y;delete _I[A];for(let g=0,n=M.length;g<n;g++){let E=M[g];E.onError&&E.onError(y)}this.manager.itemError(A)}).finally(()=>{this.manager.itemEnd(A)}),this.manager.itemStart(A)}setResponseType(A){return this.responseType=A,this}setMimeType(A){return this.mimeType=A,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},hM=class extends f8{constructor(A){super(A)}load(A,i,I,s){let t=this,o=new AI(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(A,function(h){try{i(t.parse(JSON.parse(h)))}catch(f){s?s(f):ZA(f),t.manager.itemError(A)}},I,s)}parse(A){let i=[];for(let I=0;I<A.length;I++){let s=Ze.parse(A[I]);i.push(s)}return i}},fM=class extends f8{constructor(A){super(A)}load(A,i,I,s){let t=this,o=[],h=new Us,f=new AI(this.manager);f.setPath(this.path),f.setResponseType("arraybuffer"),f.setRequestHeader(this.requestHeader),f.setWithCredentials(t.withCredentials);let y=0;function M(g){f.load(A[g],function(n){let E=t.parse(n,!0);o[g]={width:E.width,height:E.height,format:E.format,mipmaps:E.mipmaps},y+=1,y===6&&(E.mipmapCount===1&&(h.minFilter=ri),h.image=o,h.format=E.format,h.needsUpdate=!0,i&&i(h))},I,s)}if(Array.isArray(A))for(let g=0,n=A.length;g<n;++g)M(g);else f.load(A,function(g){let n=t.parse(g,!0);if(n.isCubemap){let E=n.mipmaps.length/n.mipmapCount;for(let P=0;P<E;P++){o[P]={mipmaps:[]};for(let R=0;R<n.mipmapCount;R++)o[P].mipmaps.push(n.mipmaps[P*n.mipmapCount+R]),o[P].format=n.format,o[P].width=n.width,o[P].height=n.height}h.image=o}else h.image.width=n.width,h.image.height=n.height,h.mipmaps=n.mipmaps;n.mipmapCount===1&&(h.minFilter=ri),h.format=n.format,h.needsUpdate=!0,i&&i(h)},I,s);return h}},Dt=new WeakMap,We=class extends f8{constructor(A){super(A)}load(A,i,I,s){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let t=this,o=gI.get(`image:${A}`);if(o!==void 0){if(o.complete===!0)t.manager.itemStart(A),setTimeout(function(){i&&i(o),t.manager.itemEnd(A)},0);else{let g=Dt.get(o);g===void 0&&(g=[],Dt.set(o,g)),g.push({onLoad:i,onError:s})}return o}let h=ut("img");function f(){M(),i&&i(this);let g=Dt.get(this)||[];for(let n=0;n<g.length;n++){let E=g[n];E.onLoad&&E.onLoad(this)}Dt.delete(this),t.manager.itemEnd(A)}function y(g){M(),s&&s(g),gI.remove(`image:${A}`);let n=Dt.get(this)||[];for(let E=0;E<n.length;E++){let P=n[E];P.onError&&P.onError(g)}Dt.delete(this),t.manager.itemError(A),t.manager.itemEnd(A)}function M(){h.removeEventListener("load",f,!1),h.removeEventListener("error",y,!1)}return h.addEventListener("load",f,!1),h.addEventListener("error",y,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),gI.add(`image:${A}`,h),t.manager.itemStart(A),h.src=A,h}},yM=class extends f8{constructor(A){super(A)}load(A,i,I,s){let t=new pe;t.colorSpace=B8;let o=new We(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let h=0;function f(y){o.load(A[y],function(M){t.images[y]=M,h++,h===6&&(t.needsUpdate=!0,i&&i(t))},void 0,s)}for(let y=0;y<A.length;++y)f(y);return t}},MM=class extends f8{constructor(A){super(A)}load(A,i,I,s){let t=this,o=new h8,h=new AI(this.manager);return h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setPath(this.path),h.setWithCredentials(t.withCredentials),h.load(A,function(f){let y;try{y=t.parse(f)}catch(M){s!==void 0?s(M):ZA(M);return}t._applyTexData(o,y),i&&i(o,y)},I,s),o}createDataTexture(A){let i=new h8;return this._applyTexData(i,this.parse(A)),i}_applyTexData(A,i){i.image!==void 0?A.image=i.image:i.data!==void 0&&(A.image.width=i.width,A.image.height=i.height,A.image.data=i.data),A.wrapS=i.wrapS!==void 0?i.wrapS:o8,A.wrapT=i.wrapT!==void 0?i.wrapT:o8,A.magFilter=i.magFilter!==void 0?i.magFilter:ri,A.minFilter=i.minFilter!==void 0?i.minFilter:ri,A.anisotropy=i.anisotropy!==void 0?i.anisotropy:1,i.colorSpace!==void 0&&(A.colorSpace=i.colorSpace),i.flipY!==void 0&&(A.flipY=i.flipY),i.format!==void 0&&(A.format=i.format),i.type!==void 0&&(A.type=i.type),i.mipmaps!==void 0&&(A.mipmaps=i.mipmaps,A.minFilter=BI),i.mipmapCount===1&&(A.minFilter=ri),i.generateMipmaps!==void 0&&(A.generateMipmaps=i.generateMipmaps),A.needsUpdate=!0}},fe=class extends f8{constructor(A){super(A)}load(A,i,I,s){let t=new Di,o=new We(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(A,function(h){t.image=h,t.needsUpdate=!0,i!==void 0&&i(t)},I,s),t}},RI=class extends Pi{constructor(A,i=1){super(),this.isLight=!0,this.type="Light",this.color=new TA(A),this.intensity=i}copy(A,i){return super.copy(A,i),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let i=super.toJSON(A);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}},rh=class extends RI{constructor(A,i,I){super(A,I),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new TA(i)}copy(A,i){return super.copy(A,i),this.groundColor.copy(A.groundColor),this}toJSON(A){let i=super.toJSON(A);return i.object.groundColor=this.groundColor.getHex(),i}},KE=new $A,Wc=new k,qc=new k,Ts=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new cA(512,512),this.mapType=v8,this.map=null,this.mapPass=null,this.matrix=new $A,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new FI,this._frameExtents=new cA(1,1),this._viewportCount=1,this._viewports=[new Ri(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(A){let i=this.camera;Wc.setFromMatrixPosition(A.matrixWorld),i.position.copy(Wc),qc.setFromMatrixPosition(A.target.matrixWorld),i.lookAt(qc),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(A,i,I,s){KE.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),I.setFromProjectionMatrix(KE,A.coordinateSystem,A.reversedDepth);let t=this._frameExtents,o=s?s.z/t.x:1,h=s?s.w/t.y:1,f=s?s.x/t.x:0,y=s?s.y/t.y:0;A.coordinateSystem===de||A.reversedDepth?i.set(.5*o,0,0,.5*o+f,0,.5*h,0,.5*h+y,0,0,1,0,0,0,0,1):i.set(.5*o,0,0,.5*o+f,0,.5*h,0,.5*h+y,0,0,.5,.5,0,0,0,1),i.multiply(KE)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.autoUpdate=A.autoUpdate,this.needsUpdate=A.needsUpdate,this.normalBias=A.normalBias,this.blurSamples=A.blurSamples,this.mapSize.copy(A.mapSize),this.biasNode=A.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return A.intensity=this.intensity,A.bias=this.bias,A.normalBias=this.normalBias,A.radius=this.radius,A.blurSamples=this.blurSamples,A.mapSize=this.mapSize.toArray(),A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},Uy=new k,Dy=new i8,KI=new k,Ys=class extends Pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $A,this.projectionMatrix=new $A,this.projectionMatrixInverse=new $A,this.coordinateSystem=D8,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(A,i){return super.copy(A,i),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorld.decompose(Uy,Dy,KI),KI.x===1&&KI.y===1&&KI.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uy,Dy,KI.set(1,1,1)).invert()}updateWorldMatrix(A,i,I=!1){super.updateWorldMatrix(A,i,I),this.matrixWorld.decompose(Uy,Dy,KI),KI.x===1&&KI.y===1&&KI.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uy,Dy,KI.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ke=new k,_c=new cA,$c=new cA,Oi=class extends Ys{constructor(A=50,i=1,I=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=I,this.far=s,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,i){return super.copy(A,i),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let i=.5*this.getFilmHeight()/A;this.fov=vs*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,i,I){ke.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ke.x,ke.y).multiplyScalar(-A/ke.z),ke.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),I.set(ke.x,ke.y).multiplyScalar(-A/ke.z)}getViewSize(A,i){return this.getViewBounds(A,_c,$c),i.subVectors($c,_c)}setViewOffset(A,i,I,s,t,o){this.aspect=A/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=i,this.view.offsetX=I,this.view.offsetY=s,this.view.width=t,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,i=A*Math.tan(Bs*.5*this.fov)/this.zoom,I=2*i,s=this.aspect*I,t=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let f=o.fullWidth,y=o.fullHeight;t+=o.offsetX*s/f,i-=o.offsetY*I/y,s*=o.width/f,I*=o.height/y}let h=this.filmOffset;h!==0&&(t+=A*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(t,t+s,i,i-I,A,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let i=super.toJSON(A);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}},VE=class extends Ts{constructor(){super(new Oi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(A){let i=this.camera,I=vs*2*A.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,t=A.distance||i.far;(I!==i.fov||s!==i.aspect||t!==i.far)&&(i.fov=I,i.aspect=s,i.far=t,i.updateProjectionMatrix()),super.updateMatrices(A)}copy(A){return super.copy(A),this.focus=A.focus,this.aspect=A.aspect,this}toJSON(){let A=super.toJSON();return A.focus=this.focus,A.aspect=this.aspect,A}},Bh=class extends RI{constructor(A,i,I=0,s=Math.PI/3,t=0,o=2){super(A,i),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pi.DEFAULT_UP),this.updateMatrix(),this.target=new Pi,this.distance=I,this.angle=s,this.penumbra=t,this.decay=o,this.map=null,this.shadow=new VE}get power(){return this.intensity*Math.PI}set power(A){this.intensity=A/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(A,i){return super.copy(A,i),this.distance=A.distance,this.angle=A.angle,this.penumbra=A.penumbra,this.decay=A.decay,this.target=A.target.clone(),this.map=A.map,this.shadow=A.shadow.clone(),this}toJSON(A){let i=super.toJSON(A);return i.object.distance=this.distance,i.object.angle=this.angle,i.object.decay=this.decay,i.object.penumbra=this.penumbra,i.object.target=this.target.uuid,this.map&&this.map.isTexture&&(i.object.map=this.map.toJSON(A).uuid),i.object.shadow=this.shadow.toJSON(),i}},XE=class extends Ts{constructor(){super(new Oi(90,1,.5,500)),this.isPointLightShadow=!0}},xh=class extends RI{constructor(A,i,I=0,s=2){super(A,i),this.isPointLight=!0,this.type="PointLight",this.distance=I,this.decay=s,this.shadow=new XE}get power(){return this.intensity*4*Math.PI}set power(A){this.intensity=A/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(A,i){return super.copy(A,i),this.distance=A.distance,this.decay=A.decay,this.shadow=A.shadow.clone(),this}toJSON(A){let i=super.toJSON(A);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}},CI=class extends Ys{constructor(A=-1,i=1,I=1,s=-1,t=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=i,this.top=I,this.bottom=s,this.near=t,this.far=o,this.updateProjectionMatrix()}copy(A,i){return super.copy(A,i),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,i,I,s,t,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=i,this.view.offsetX=I,this.view.offsetY=s,this.view.width=t,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),I=(this.right+this.left)/2,s=(this.top+this.bottom)/2,t=I-A,o=I+A,h=s+i,f=s-i;if(this.view!==null&&this.view.enabled){let y=(this.right-this.left)/this.view.fullWidth/this.zoom,M=(this.top-this.bottom)/this.view.fullHeight/this.zoom;t+=y*this.view.offsetX,o=t+y*this.view.width,h-=M*this.view.offsetY,f=h-M*this.view.height}this.projectionMatrix.makeOrthographic(t,o,h,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let i=super.toJSON(A);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}},ZE=class extends Ts{constructor(){super(new CI(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jh=class extends RI{constructor(A,i){super(A,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pi.DEFAULT_UP),this.updateMatrix(),this.target=new Pi,this.shadow=new ZE}dispose(){super.dispose(),this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}toJSON(A){let i=super.toJSON(A);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}},vh=class extends RI{constructor(A,i){super(A,i),this.isAmbientLight=!0,this.type="AmbientLight"}},wh=class extends RI{constructor(A,i,I=10,s=10){super(A,i),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=I,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(A){this.intensity=A/(this.width*this.height*Math.PI)}copy(A){return super.copy(A),this.width=A.width,this.height=A.height,this}toJSON(A){let i=super.toJSON(A);return i.object.width=this.width,i.object.height=this.height,i}},co=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let A=0;A<9;A++)this.coefficients.push(new k)}set(A){for(let i=0;i<9;i++)this.coefficients[i].copy(A[i]);return this}zero(){for(let A=0;A<9;A++)this.coefficients[A].set(0,0,0);return this}getAt(A,i){let I=A.x,s=A.y,t=A.z,o=this.coefficients;return i.copy(o[0]).multiplyScalar(.282095),i.addScaledVector(o[1],.488603*s),i.addScaledVector(o[2],.488603*t),i.addScaledVector(o[3],.488603*I),i.addScaledVector(o[4],1.092548*(I*s)),i.addScaledVector(o[5],1.092548*(s*t)),i.addScaledVector(o[6],.315392*(3*t*t-1)),i.addScaledVector(o[7],1.092548*(I*t)),i.addScaledVector(o[8],.546274*(I*I-s*s)),i}getIrradianceAt(A,i){let I=A.x,s=A.y,t=A.z,o=this.coefficients;return i.copy(o[0]).multiplyScalar(.886227),i.addScaledVector(o[1],2*.511664*s),i.addScaledVector(o[2],2*.511664*t),i.addScaledVector(o[3],2*.511664*I),i.addScaledVector(o[4],2*.429043*I*s),i.addScaledVector(o[5],2*.429043*s*t),i.addScaledVector(o[6],.743125*t*t-.247708),i.addScaledVector(o[7],2*.429043*I*t),i.addScaledVector(o[8],.429043*(I*I-s*s)),i}add(A){for(let i=0;i<9;i++)this.coefficients[i].add(A.coefficients[i]);return this}addScaledSH(A,i){for(let I=0;I<9;I++)this.coefficients[I].addScaledVector(A.coefficients[I],i);return this}scale(A){for(let i=0;i<9;i++)this.coefficients[i].multiplyScalar(A);return this}lerp(A,i){for(let I=0;I<9;I++)this.coefficients[I].lerp(A.coefficients[I],i);return this}equals(A){for(let i=0;i<9;i++)if(!this.coefficients[i].equals(A.coefficients[i]))return!1;return!0}copy(A){return this.set(A.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(A,i=0){let I=this.coefficients;for(let s=0;s<9;s++)I[s].fromArray(A,i+s*3);return this}toArray(A=[],i=0){let I=this.coefficients;for(let s=0;s<9;s++)I[s].toArray(A,i+s*3);return A}static getBasisAt(A,i){let I=A.x,s=A.y,t=A.z;i[0]=.282095,i[1]=.488603*s,i[2]=.488603*t,i[3]=.488603*I,i[4]=1.092548*I*s,i[5]=1.092548*s*t,i[6]=.315392*(3*t*t-1),i[7]=1.092548*I*t,i[8]=.546274*(I*I-s*s)}},Lh=class extends RI{constructor(A=new co,i=1){super(void 0,i),this.isLightProbe=!0,this.sh=A}copy(A){return super.copy(A),this.sh.copy(A.sh),this}toJSON(A){let i=super.toJSON(A);return i.object.sh=this.sh.toArray(),i}},AH={},Gh=class e extends f8{constructor(A){super(A),this.textures={}}load(A,i,I,s){let t=this,o=new AI(t.manager);o.setPath(t.path),o.setRequestHeader(t.requestHeader),o.setWithCredentials(t.withCredentials),o.load(A,function(h){try{i(t.parse(JSON.parse(h)))}catch(f){s?s(f):ZA(f),t.manager.itemError(A)}},I,s)}parse(A){let i=this.createMaterialFromType(A.type);return i.fromJSON(A,this.textures),i}setTextures(A){return this.textures=A,this}createMaterialFromType(A){return e.createMaterialFromType(A)}static createMaterialFromType(A){let I={ShadowMaterial:Mh,SpriteMaterial:Vt,RawShaderMaterial:fo,ShaderMaterial:Xi,PointsMaterial:Zt,MeshPhysicalMaterial:nh,MeshStandardMaterial:yo,MeshPhongMaterial:Eh,MeshToonMaterial:gh,MeshNormalMaterial:Ph,MeshLambertMaterial:ch,MeshDepthMaterial:Xe,MeshDistanceMaterial:Mo,MeshBasicMaterial:cI,MeshMatcapMaterial:Hh,LineDashedMaterial:zh,LineBasicMaterial:e8,Material:Vi,...AH}[A],s;return I===void 0?(kI(`MaterialLoader: Unknown material type "${A}". Use .registerMaterial() before starting the deserialization process.`),s=new Vi):s=new I,s}static registerMaterial(A,i){AH[A]=i}},Ho=class{static extractUrlBase(A){let i=A.lastIndexOf("/");return i===-1?"./":A.slice(0,i+1)}static resolveURL(A,i){return typeof A!="string"||A===""?"":(/^https?:\/\//i.test(i)&&/^\//.test(A)&&(i=i.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(A)||/^data:.*,.*$/i.test(A)||/^blob:.*$/i.test(A)?A:i+A)}},ah=class extends si{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(A){return super.copy(A),this.instanceCount=A.instanceCount,this}toJSON(){let A=super.toJSON();return A.instanceCount=this.instanceCount,A.isInstancedBufferGeometry=!0,A}},Uh=class extends f8{constructor(A){super(A)}load(A,i,I,s){let t=this,o=new AI(t.manager);o.setPath(t.path),o.setRequestHeader(t.requestHeader),o.setWithCredentials(t.withCredentials),o.load(A,function(h){try{i(t.parse(JSON.parse(h)))}catch(f){s?s(f):ZA(f),t.manager.itemError(A)}},I,s)}parse(A){let i={},I={};function s(E,P){if(i[P]!==void 0)return i[P];let H=E.interleavedBuffers[P],c=t(E,H.buffer),S=Yt(H.type,c),r=new as(S,H.stride);return r.uuid=H.uuid,H.usage!==void 0&&r.setUsage(H.usage),i[P]=r,r}function t(E,P){if(I[P]!==void 0)return I[P];let H=E.arrayBuffers[P],c=new Uint32Array(H).buffer;return I[P]=c,c}let o=A.isInstancedBufferGeometry?new ah:new si,h=A.data.index;if(h!==void 0){let E=Yt(h.type,h.array);o.setIndex(new Si(E,1))}let f=A.data.attributes;for(let E in f){let P=f[E],R;if(P.isInterleavedBufferAttribute){let H=s(A.data,P.data);R=new be(H,P.itemSize,P.offset,P.normalized)}else{let H=Yt(P.type,P.array),c=P.isInstancedBufferAttribute?te:Si;R=new c(H,P.itemSize,P.normalized)}P.name!==void 0&&(R.name=P.name),P.usage!==void 0&&R.setUsage(P.usage),P.gpuType!==void 0&&(R.gpuType=P.gpuType),o.setAttribute(E,R)}let y=A.data.morphAttributes;if(y)for(let E in y){let P=y[E],R=[];for(let H=0,c=P.length;H<c;H++){let S=P[H],r;if(S.isInterleavedBufferAttribute){let z=s(A.data,S.data);r=new be(z,S.itemSize,S.offset,S.normalized)}else{let z=Yt(S.type,S.array);r=new Si(z,S.itemSize,S.normalized)}S.name!==void 0&&(r.name=S.name),S.usage!==void 0&&r.setUsage(S.usage),S.gpuType!==void 0&&(r.gpuType=S.gpuType),R.push(r)}o.morphAttributes[E]=R}A.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let g=A.data.groups||A.data.drawcalls||A.data.offsets;if(g!==void 0)for(let E=0,P=g.length;E!==P;++E){let R=g[E];o.addGroup(R.start,R.count,R.materialIndex)}let n=A.data.boundingSphere;return n!==void 0&&(o.boundingSphere=new mi().fromJSON(n)),A.name&&(o.name=A.name),A.userData&&(o.userData=A.userData),o}},kE={},nM=class extends f8{constructor(A){super(A)}load(A,i,I,s){let t=this,o=this.path===""?Ho.extractUrlBase(A):this.path;this.resourcePath=this.resourcePath||o;let h=new AI(this.manager);h.setPath(this.path),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(A,function(f){let y=null;try{y=JSON.parse(f)}catch(g){s!==void 0&&s(g),ZA("ObjectLoader: Can't parse "+A+".",g.message);return}let M=y.metadata;if(M===void 0||M.type===void 0||M.type.toLowerCase()==="geometry"){s!==void 0&&s(new Error("THREE.ObjectLoader: Can't load "+A)),ZA("ObjectLoader: Can't load "+A);return}t.parse(y,i)},I,s)}async loadAsync(A,i){let I=this,s=this.path===""?Ho.extractUrlBase(A):this.path;this.resourcePath=this.resourcePath||s;let t=new AI(this.manager);t.setPath(this.path),t.setRequestHeader(this.requestHeader),t.setWithCredentials(this.withCredentials);let o=await t.loadAsync(A,i),h;try{h=JSON.parse(o)}catch(y){throw new Error("THREE.ObjectLoader: Can't parse "+A+". "+y.message)}let f=h.metadata;if(f===void 0||f.type===void 0||f.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+A);return await I.parseAsync(h)}parse(A,i){let I=this.parseAnimations(A.animations),s=this.parseShapes(A.shapes),t=this.parseGeometries(A.geometries,s),o=this.parseImages(A.images,function(){i!==void 0&&i(y)}),h=this.parseTextures(A.textures,o),f=this.parseMaterials(A.materials,h),y=this.parseObject(A.object,t,f,h,I),M=this.parseSkeletons(A.skeletons,y);if(this.bindSkeletons(y,M),this.bindLightTargets(y),i!==void 0){let g=!1;for(let n in o)if(o[n].data instanceof HTMLImageElement){g=!0;break}g===!1&&i(y)}return y}async parseAsync(A){let i=this.parseAnimations(A.animations),I=this.parseShapes(A.shapes),s=this.parseGeometries(A.geometries,I),t=await this.parseImagesAsync(A.images),o=this.parseTextures(A.textures,t),h=this.parseMaterials(A.materials,o),f=this.parseObject(A.object,s,h,o,i),y=this.parseSkeletons(A.skeletons,f);return this.bindSkeletons(f,y),this.bindLightTargets(f),f}static registerGeometry(A,i){kE[A]=i}parseShapes(A){let i={};if(A!==void 0)for(let I=0,s=A.length;I<s;I++){let t=new Ve().fromJSON(A[I]);i[t.uuid]=t}return i}parseSkeletons(A,i){let I={},s={};if(i.traverse(function(t){t.isBone&&(s[t.uuid]=t)}),A!==void 0)for(let t=0,o=A.length;t<o;t++){let h=new k0().fromJSON(A[t],s);I[h.uuid]=h}return I}parseGeometries(A,i){let I={};if(A!==void 0){let s=new Uh;for(let t=0,o=A.length;t<o;t++){let h,f=A[t];switch(f.type){case"BufferGeometry":case"InstancedBufferGeometry":h=s.parse(f);break;default:f.type in mc?h=mc[f.type].fromJSON(f,i):f.type in kE?h=kE[f.type].fromJSON(f,i):UA(`ObjectLoader: Unknown geometry type "${f.type}". Use .registerGeometry() before starting the deserialization process.`)}h.uuid=f.uuid,f.name!==void 0&&(h.name=f.name),f.userData!==void 0&&(h.userData=f.userData),I[f.uuid]=h}}return I}parseMaterials(A,i){let I={},s={};if(A!==void 0){let t=new Gh;t.setTextures(i);for(let o=0,h=A.length;o<h;o++){let f=A[o];I[f.uuid]===void 0&&(I[f.uuid]=t.parse(f)),s[f.uuid]=I[f.uuid]}}return s}parseAnimations(A){let i={};if(A!==void 0)for(let I=0;I<A.length;I++){let s=A[I],t=Ze.parse(s);i[t.uuid]=t}return i}parseImages(A,i){let I=this,s={},t;function o(f){return f=I.manager.resolveURL(f),I.manager.itemStart(f),t.load(f,function(){I.manager.itemEnd(f)},void 0,function(){I.manager.itemError(f),I.manager.itemEnd(f)})}function h(f){if(typeof f=="string"){let y=f,M=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(y)?y:I.resourcePath+y;return o(M)}else return f.data?{data:Yt(f.type,f.data),width:f.width,height:f.height}:null}if(A!==void 0&&A.length>0){let f=new Po(i);t=new We(f),t.setCrossOrigin(this.crossOrigin);for(let y=0,M=A.length;y<M;y++){let g=A[y],n=g.url;if(Array.isArray(n)){let E=[];for(let P=0,R=n.length;P<R;P++){let H=n[P],c=h(H);c!==null&&(c instanceof HTMLImageElement?E.push(c):E.push(new h8(c.data,c.width,c.height)))}s[g.uuid]=new q8(E)}else{let E=h(g.url);s[g.uuid]=new q8(E)}}}return s}async parseImagesAsync(A){let i=this,I={},s;async function t(o){if(typeof o=="string"){let h=o,f=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(h)?h:i.resourcePath+h;return await s.loadAsync(f)}else return o.data?{data:Yt(o.type,o.data),width:o.width,height:o.height}:null}if(A!==void 0&&A.length>0){s=new We(this.manager),s.setCrossOrigin(this.crossOrigin);for(let o=0,h=A.length;o<h;o++){let f=A[o],y=f.url;if(Array.isArray(y)){let M=[];for(let g=0,n=y.length;g<n;g++){let E=y[g],P=await t(E);P!==null&&(P instanceof HTMLImageElement?M.push(P):M.push(new h8(P.data,P.width,P.height)))}I[f.uuid]=new q8(M)}else{let M=await t(f.url);I[f.uuid]=new q8(M)}}}return I}parseTextures(A,i){function I(t,o){return typeof t=="number"?t:(UA("ObjectLoader.parseTexture: Constant should be in numeric form.",t),o[t])}let s={};if(A!==void 0)for(let t=0,o=A.length;t<o;t++){let h=A[t];h.image===void 0&&UA('ObjectLoader: No "image" specified for',h.uuid),i[h.image]===void 0&&UA("ObjectLoader: Undefined image",h.image);let f=i[h.image],y=f.data,M;Array.isArray(y)?(M=new pe,y.length===6&&(M.needsUpdate=!0)):(y&&y.data?M=new h8:M=new Di,y&&(M.needsUpdate=!0)),M.source=f,M.uuid=h.uuid,h.name!==void 0&&(M.name=h.name),h.mapping!==void 0&&(M.mapping=I(h.mapping,FR)),h.channel!==void 0&&(M.channel=h.channel),h.offset!==void 0&&M.offset.fromArray(h.offset),h.repeat!==void 0&&M.repeat.fromArray(h.repeat),h.center!==void 0&&M.center.fromArray(h.center),h.rotation!==void 0&&(M.rotation=h.rotation),h.wrap!==void 0&&(M.wrapS=I(h.wrap[0],iH),M.wrapT=I(h.wrap[1],iH)),h.format!==void 0&&(M.format=h.format),h.internalFormat!==void 0&&(M.internalFormat=h.internalFormat),h.type!==void 0&&(M.type=h.type),h.colorSpace!==void 0&&(M.colorSpace=h.colorSpace),h.minFilter!==void 0&&(M.minFilter=I(h.minFilter,IH)),h.magFilter!==void 0&&(M.magFilter=I(h.magFilter,IH)),h.anisotropy!==void 0&&(M.anisotropy=h.anisotropy),h.flipY!==void 0&&(M.flipY=h.flipY),h.generateMipmaps!==void 0&&(M.generateMipmaps=h.generateMipmaps),h.premultiplyAlpha!==void 0&&(M.premultiplyAlpha=h.premultiplyAlpha),h.unpackAlignment!==void 0&&(M.unpackAlignment=h.unpackAlignment),h.compareFunction!==void 0&&(M.compareFunction=h.compareFunction),h.normalized!==void 0&&(M.normalized=h.normalized),h.userData!==void 0&&(M.userData=h.userData),s[h.uuid]=M}return s}parseObject(A,i,I,s,t){let o;function h(n){return i[n]===void 0&&UA("ObjectLoader: Undefined geometry",n),i[n]}function f(n){if(n!==void 0){if(Array.isArray(n)){let E=[];for(let P=0,R=n.length;P<R;P++){let H=n[P];I[H]===void 0&&UA("ObjectLoader: Undefined material",H),E.push(I[H])}return E}return I[n]===void 0&&UA("ObjectLoader: Undefined material",n),I[n]}}function y(n){return s[n]===void 0&&UA("ObjectLoader: Undefined texture",n),s[n]}let M,g;switch(A.type){case"Scene":o=new ee,A.background!==void 0&&(Number.isInteger(A.background)?o.background=new TA(A.background):o.background=y(A.background)),A.environment!==void 0&&(o.environment=y(A.environment)),A.fog!==void 0&&(A.fog.type==="Fog"?o.fog=new a0(A.fog.color,A.fog.near,A.fog.far):A.fog.type==="FogExp2"&&(o.fog=new G0(A.fog.color,A.fog.density)),A.fog.name!==""&&(o.fog.name=A.fog.name)),A.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=A.backgroundBlurriness),A.backgroundIntensity!==void 0&&(o.backgroundIntensity=A.backgroundIntensity),A.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(A.backgroundRotation),A.environmentIntensity!==void 0&&(o.environmentIntensity=A.environmentIntensity),A.environmentRotation!==void 0&&o.environmentRotation.fromArray(A.environmentRotation);break;case"PerspectiveCamera":o=new Oi(A.fov,A.aspect,A.near,A.far),A.focus!==void 0&&(o.focus=A.focus),A.zoom!==void 0&&(o.zoom=A.zoom),A.filmGauge!==void 0&&(o.filmGauge=A.filmGauge),A.filmOffset!==void 0&&(o.filmOffset=A.filmOffset),A.view!==void 0&&(o.view=Object.assign({},A.view));break;case"OrthographicCamera":o=new CI(A.left,A.right,A.top,A.bottom,A.near,A.far),A.zoom!==void 0&&(o.zoom=A.zoom),A.view!==void 0&&(o.view=Object.assign({},A.view));break;case"AmbientLight":o=new vh(A.color,A.intensity);break;case"DirectionalLight":o=new Jh(A.color,A.intensity),o.target=A.target||"";break;case"PointLight":o=new xh(A.color,A.intensity,A.distance,A.decay);break;case"RectAreaLight":o=new wh(A.color,A.intensity,A.width,A.height);break;case"SpotLight":o=new Bh(A.color,A.intensity,A.distance,A.angle,A.penumbra,A.decay),o.target=A.target||"";break;case"HemisphereLight":o=new rh(A.color,A.groundColor,A.intensity);break;case"LightProbe":let n=new co().fromArray(A.sh);o=new Lh(n,A.intensity);break;case"SkinnedMesh":M=h(A.geometry),g=f(A.material),o=new K0(M,g),A.bindMode!==void 0&&(o.bindMode=A.bindMode),A.bindMatrix!==void 0&&o.bindMatrix.fromArray(A.bindMatrix),A.skeleton!==void 0&&(o.skeleton=A.skeleton);break;case"Mesh":M=h(A.geometry),g=f(A.material),o=new Ji(M,g);break;case"InstancedMesh":M=h(A.geometry),g=f(A.material);let E=A.count,P=A.instanceMatrix,R=A.instanceColor;o=new F0(M,g,E),o.instanceMatrix=new te(new Float32Array(P.array),16),R!==void 0&&(o.instanceColor=new te(new Float32Array(R.array),R.itemSize));break;case"BatchedMesh":M=h(A.geometry),g=f(A.material),o=new Y0(A.maxInstanceCount,A.maxVertexCount,A.maxIndexCount,g),o.geometry=M,o.perObjectFrustumCulled=A.perObjectFrustumCulled,o.sortObjects=A.sortObjects,o._drawRanges=A.drawRanges,o._reservedRanges=A.reservedRanges,o._geometryInfo=A.geometryInfo.map(H=>{let c=null,S=null;return H.boundingBox!==void 0&&(c=new qi().fromJSON(H.boundingBox)),H.boundingSphere!==void 0&&(S=new mi().fromJSON(H.boundingSphere)),{...H,boundingBox:c,boundingSphere:S}}),o._instanceInfo=A.instanceInfo,o._availableInstanceIds=A._availableInstanceIds,o._availableGeometryIds=A._availableGeometryIds,o._nextIndexStart=A.nextIndexStart,o._nextVertexStart=A.nextVertexStart,o._geometryCount=A.geometryCount,o._maxInstanceCount=A.maxInstanceCount,o._maxVertexCount=A.maxVertexCount,o._maxIndexCount=A.maxIndexCount,o._geometryInitialized=A.geometryInitialized,o._matricesTexture=y(A.matricesTexture.uuid),o._indirectTexture=y(A.indirectTexture.uuid),A.colorsTexture!==void 0&&(o._colorsTexture=y(A.colorsTexture.uuid)),A.boundingSphere!==void 0&&(o.boundingSphere=new mi().fromJSON(A.boundingSphere)),A.boundingBox!==void 0&&(o.boundingBox=new qi().fromJSON(A.boundingBox));break;case"LOD":o=new D0;break;case"Line":o=new HI(h(A.geometry),f(A.material));break;case"LineLoop":o=new l0(h(A.geometry),f(A.material));break;case"LineSegments":o=new u8(h(A.geometry),f(A.material));break;case"PointCloud":case"Points":o=new j0(h(A.geometry),f(A.material));break;case"Sprite":o=new U0(f(A.material));break;case"Group":o=new Ae;break;case"Bone":o=new Xt;break;default:o=new Pi}if(o.uuid=A.uuid,A.name!==void 0&&(o.name=A.name),A.matrix!==void 0?(o.matrix.fromArray(A.matrix),A.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=A.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(A.position!==void 0&&o.position.fromArray(A.position),A.rotation!==void 0&&o.rotation.fromArray(A.rotation),A.quaternion!==void 0&&o.quaternion.fromArray(A.quaternion),A.scale!==void 0&&o.scale.fromArray(A.scale)),A.up!==void 0&&o.up.fromArray(A.up),A.pivot!==void 0&&(o.pivot=new k().fromArray(A.pivot)),A.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),A.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=A.morphTargetInfluences.slice()),A.castShadow!==void 0&&(o.castShadow=A.castShadow),A.receiveShadow!==void 0&&(o.receiveShadow=A.receiveShadow),A.shadow&&(A.shadow.intensity!==void 0&&(o.shadow.intensity=A.shadow.intensity),A.shadow.bias!==void 0&&(o.shadow.bias=A.shadow.bias),A.shadow.normalBias!==void 0&&(o.shadow.normalBias=A.shadow.normalBias),A.shadow.radius!==void 0&&(o.shadow.radius=A.shadow.radius),A.shadow.blurSamples!==void 0&&(o.shadow.blurSamples=A.shadow.blurSamples),A.shadow.focus!==void 0&&(o.shadow.focus=A.shadow.focus),A.shadow.aspect!==void 0&&(o.shadow.aspect=A.shadow.aspect),A.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(A.shadow.mapSize),A.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(A.shadow.camera))),A.visible!==void 0&&(o.visible=A.visible),A.frustumCulled!==void 0&&(o.frustumCulled=A.frustumCulled),A.renderOrder!==void 0&&(o.renderOrder=A.renderOrder),A.static!==void 0&&(o.static=A.static),A.userData!==void 0&&(o.userData=A.userData),A.layers!==void 0&&(o.layers.mask=A.layers),A.children!==void 0){let n=A.children;for(let E=0;E<n.length;E++)o.add(this.parseObject(n[E],i,I,s,t))}if(A.animations!==void 0){let n=A.animations;for(let E=0;E<n.length;E++){let P=n[E];o.animations.push(t[P])}}if(A.type==="LOD"){A.autoUpdate!==void 0&&(o.autoUpdate=A.autoUpdate);let n=A.levels;for(let E=0;E<n.length;E++){let P=n[E],R=o.getObjectByProperty("uuid",P.object);R!==void 0&&o.addLevel(R,P.distance,P.hysteresis)}}return o}bindSkeletons(A,i){Object.keys(i).length!==0&&A.traverse(function(I){if(I.isSkinnedMesh===!0&&I.skeleton!==void 0){let s=i[I.skeleton];s===void 0?UA("ObjectLoader: No skeleton found with UUID:",I.skeleton):I.bind(s,I.bindMatrix)}})}bindLightTargets(A){A.traverse(function(i){if(i.isDirectionalLight||i.isSpotLight){let I=i.target,s=A.getObjectByProperty("uuid",I);s!==void 0?i.target=s:i.target=new Pi}})}},FR={UVMapping:jh,CubeReflectionMapping:rI,CubeRefractionMapping:ye,EquirectangularReflectionMapping:Co,EquirectangularRefractionMapping:Qo,CubeUVReflectionMapping:Ns},iH={RepeatWrapping:le,ClampToEdgeWrapping:o8,MirroredRepeatWrapping:je},IH={NearestFilter:Ti,NearestMipmapNearestFilter:hn,NearestMipmapLinearFilter:ds,LinearFilter:ri,LinearMipmapNearestFilter:ro,LinearMipmapLinearFilter:BI},FE=new WeakMap,EM=class extends f8{constructor(A){super(A),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&UA("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&UA("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(A){return this.options=A,this}load(A,i,I,s){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let t=this,o=gI.get(`image-bitmap:${A}`);if(o!==void 0){if(t.manager.itemStart(A),o.then){o.then(y=>{FE.has(o)===!0?(s&&s(FE.get(o)),t.manager.itemError(A),t.manager.itemEnd(A)):(i&&i(y),t.manager.itemEnd(A))});return}setTimeout(function(){i&&i(o),t.manager.itemEnd(A)},0);return}let h={};h.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",h.headers=this.requestHeader,h.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let f=fetch(A,h).then(function(y){return y.blob()}).then(function(y){return createImageBitmap(y,Object.assign({},t.options,{colorSpaceConversion:"none"}))}).then(function(y){return gI.add(`image-bitmap:${A}`,y),i&&i(y),t.manager.itemEnd(A),y}).catch(function(y){s&&s(y),FE.set(f,y),gI.remove(`image-bitmap:${A}`),t.manager.itemError(A),t.manager.itemEnd(A)});gI.add(`image-bitmap:${A}`,f),t.manager.itemStart(A)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ky,zo=class{static getContext(){return Ky===void 0&&(Ky=new(window.AudioContext||window.webkitAudioContext)),Ky}static setContext(A){Ky=A}},gM=class extends f8{constructor(A){super(A)}load(A,i,I,s){let t=this,o=new AI(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(A,function(f){try{let y=f.slice(0),M=zo.getContext(),g=A+"#decode";t.manager.itemStart(g),M.decodeAudioData(y,function(n){i(n),t.manager.itemEnd(g)}).catch(function(n){h(n),t.manager.itemEnd(g)})}catch(y){h(y)}},I,s);function h(f){s?s(f):ZA(f),t.manager.itemError(A)}}},eH=new $A,sH=new $A,zs=new $A,PM=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Oi,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Oi,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(A){let i=this._cache;if(i.focus!==A.focus||i.fov!==A.fov||i.aspect!==A.aspect*this.aspect||i.near!==A.near||i.far!==A.far||i.zoom!==A.zoom||i.eyeSep!==this.eyeSep){i.focus=A.focus,i.fov=A.fov,i.aspect=A.aspect*this.aspect,i.near=A.near,i.far=A.far,i.zoom=A.zoom,i.eyeSep=this.eyeSep,zs.copy(A.projectionMatrix);let s=i.eyeSep/2,t=s*i.near/i.focus,o=i.near*Math.tan(Bs*i.fov*.5)/i.zoom,h,f;sH.elements[12]=-s,eH.elements[12]=s,h=-o*i.aspect+t,f=o*i.aspect+t,zs.elements[0]=2*i.near/(f-h),zs.elements[8]=(f+h)/(f-h),this.cameraL.projectionMatrix.copy(zs),h=-o*i.aspect-t,f=o*i.aspect-t,zs.elements[0]=2*i.near/(f-h),zs.elements[8]=(f+h)/(f-h),this.cameraR.projectionMatrix.copy(zs)}this.cameraL.matrix.copy(A.matrixWorld).multiply(sH),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(A.matrixWorld).multiply(eH),this.cameraR.matrixWorldNeedsUpdate=!0}},Kt=-90,kt=1,Dh=class extends Pi{constructor(A,i,I){super(),this.type="CubeCamera",this.renderTarget=I,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oi(Kt,kt,A,i);s.layers=this.layers,this.add(s);let t=new Oi(Kt,kt,A,i);t.layers=this.layers,this.add(t);let o=new Oi(Kt,kt,A,i);o.layers=this.layers,this.add(o);let h=new Oi(Kt,kt,A,i);h.layers=this.layers,this.add(h);let f=new Oi(Kt,kt,A,i);f.layers=this.layers,this.add(f);let y=new Oi(Kt,kt,A,i);y.layers=this.layers,this.add(y)}updateCoordinateSystem(){let A=this.coordinateSystem,i=this.children.concat(),[I,s,t,o,h,f]=i;for(let y of i)this.remove(y);if(A===D8)I.up.set(0,1,0),I.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),t.up.set(0,0,-1),t.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(A===de)I.up.set(0,-1,0),I.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),t.up.set(0,0,1),t.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let y of i)this.add(y),y.updateMatrixWorld()}update(A,i){this.parent===null&&this.updateMatrixWorld();let{renderTarget:I,activeMipmapLevel:s}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[t,o,h,f,y,M]=this.children,g=A.getRenderTarget(),n=A.getActiveCubeFace(),E=A.getActiveMipmapLevel(),P=A.xr.enabled;A.xr.enabled=!1;let R=I.texture.generateMipmaps;I.texture.generateMipmaps=!1;let H=!1;A.isWebGLRenderer===!0?H=A.state.buffers.depth.getReversed():H=A.reversedDepthBuffer,A.setRenderTarget(I,0,s),H&&A.autoClear===!1&&A.clearDepth(),A.render(i,t),A.setRenderTarget(I,1,s),H&&A.autoClear===!1&&A.clearDepth(),A.render(i,o),A.setRenderTarget(I,2,s),H&&A.autoClear===!1&&A.clearDepth(),A.render(i,h),A.setRenderTarget(I,3,s),H&&A.autoClear===!1&&A.clearDepth(),A.render(i,f),A.setRenderTarget(I,4,s),H&&A.autoClear===!1&&A.clearDepth(),A.render(i,y),I.texture.generateMipmaps=R,A.setRenderTarget(I,5,s),H&&A.autoClear===!1&&A.clearDepth(),A.render(i,M),A.setRenderTarget(g,n,E),A.xr.enabled=P,I.texture.needsPMREMUpdate=!0}},Kh=class extends Oi{constructor(A=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=A}},kh=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(A){this._document=A,A.hidden!==void 0&&(this._pageVisibilityHandler=TR.bind(this),A.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(A){return this._timescale=A,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(A){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(A!==void 0?A:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function TR(){this._document.hidden===!1&&this.reset()}var Ss=new k,TE=new i8,YR=new k,Rs=new k,Cs=new k,cM=class extends Pi{constructor(){super(),this.type="AudioListener",this.context=zo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new kh}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(A){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=A,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(A){return this.gain.gain.setTargetAtTime(A,this.context.currentTime,.01),this}updateMatrixWorld(A){super.updateMatrixWorld(A),this._timer.update();let i=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Ss,TE,YR),Rs.set(0,0,-1).applyQuaternion(TE),Cs.set(0,1,0).applyQuaternion(TE),i.positionX){let I=this.context.currentTime+this.timeDelta;i.positionX.linearRampToValueAtTime(Ss.x,I),i.positionY.linearRampToValueAtTime(Ss.y,I),i.positionZ.linearRampToValueAtTime(Ss.z,I),i.forwardX.linearRampToValueAtTime(Rs.x,I),i.forwardY.linearRampToValueAtTime(Rs.y,I),i.forwardZ.linearRampToValueAtTime(Rs.z,I),i.upX.linearRampToValueAtTime(Cs.x,I),i.upY.linearRampToValueAtTime(Cs.y,I),i.upZ.linearRampToValueAtTime(Cs.z,I)}else i.setPosition(Ss.x,Ss.y,Ss.z),i.setOrientation(Rs.x,Rs.y,Rs.z,Cs.x,Cs.y,Cs.z)}},Fh=class extends Pi{constructor(A){super(),this.type="Audio",this.listener=A,this.context=A.context,this.gain=this.context.createGain(),this.gain.connect(A.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(A){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=A,this.connect(),this}setMediaElementSource(A){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(A),this.connect(),this}setMediaStreamSource(A){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(A),this.connect(),this}setBuffer(A){return this.buffer=A,this.sourceType="buffer",this.autoplay&&this.play(),this}play(A=0){if(this.isPlaying===!0){UA("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){UA("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+A;let i=this.context.createBufferSource();return i.buffer=this.buffer,i.loop=this.loop,i.loopStart=this.loopStart,i.loopEnd=this.loopEnd,i.onended=this.onEnded.bind(this),i.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=i,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){UA("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(A=0){if(this.hasPlaybackControl===!1){UA("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+A),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let A=1,i=this.filters.length;A<i;A++)this.filters[A-1].connect(this.filters[A]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let A=1,i=this.filters.length;A<i;A++)this.filters[A-1].disconnect(this.filters[A]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(A){return A||(A=[]),this._connected===!0?(this.disconnect(),this.filters=A.slice(),this.connect()):this.filters=A.slice(),this}setDetune(A){return this.detune=A,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(A){return this.setFilters(A?[A]:[])}setPlaybackRate(A){if(this.hasPlaybackControl===!1){UA("Audio: this Audio has no playback control.");return}return this.playbackRate=A,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(UA("Audio: this Audio has no playback control."),!1):this.loop}setLoop(A){if(this.hasPlaybackControl===!1){UA("Audio: this Audio has no playback control.");return}return this.loop=A,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(A){return this.loopStart=A,this}setLoopEnd(A){return this.loopEnd=A,this}getVolume(){return this.gain.gain.value}setVolume(A){return this.gain.gain.setTargetAtTime(A,this.context.currentTime,.01),this}copy(A,i){return super.copy(A,i),A.sourceType!=="buffer"?(UA("Audio: Audio source type cannot be copied."),this):(this.autoplay=A.autoplay,this.buffer=A.buffer,this.detune=A.detune,this.loop=A.loop,this.loopStart=A.loopStart,this.loopEnd=A.loopEnd,this.offset=A.offset,this.duration=A.duration,this.playbackRate=A.playbackRate,this.hasPlaybackControl=A.hasPlaybackControl,this.sourceType=A.sourceType,this.filters=A.filters.slice(),this)}clone(A){return new this.constructor(this.listener).copy(this,A)}},Qs=new k,tH=new i8,lR=new k,rs=new k,HM=class extends Fh{constructor(A){super(A),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(A){return this.panner.refDistance=A,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(A){return this.panner.rolloffFactor=A,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(A){return this.panner.distanceModel=A,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(A){return this.panner.maxDistance=A,this}setDirectionalCone(A,i,I){return this.panner.coneInnerAngle=A,this.panner.coneOuterAngle=i,this.panner.coneOuterGain=I,this}updateMatrixWorld(A){if(super.updateMatrixWorld(A),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Qs,tH,lR),rs.set(0,0,1).applyQuaternion(tH);let i=this.panner;if(i.positionX){let I=this.context.currentTime+this.listener.timeDelta;i.positionX.linearRampToValueAtTime(Qs.x,I),i.positionY.linearRampToValueAtTime(Qs.y,I),i.positionZ.linearRampToValueAtTime(Qs.z,I),i.orientationX.linearRampToValueAtTime(rs.x,I),i.orientationY.linearRampToValueAtTime(rs.y,I),i.orientationZ.linearRampToValueAtTime(rs.z,I)}else i.setPosition(Qs.x,Qs.y,Qs.z),i.setOrientation(rs.x,rs.y,rs.z)}},zM=class{constructor(A,i=2048){this.analyser=A.context.createAnalyser(),this.analyser.fftSize=i,this.data=new Uint8Array(this.analyser.frequencyBinCount),A.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let A=0,i=this.getFrequencyData();for(let I=0;I<i.length;I++)A+=i[I];return A/i.length}},Th=class{constructor(A,i,I){this.binding=A,this.valueSize=I;let s,t,o;switch(i){case"quaternion":s=this._slerp,t=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(I*6),this._workIndex=5;break;case"string":case"bool":s=this._select,t=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(I*5);break;default:s=this._lerp,t=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(I*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=t,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(A,i){let I=this.buffer,s=this.valueSize,t=A*s+s,o=this.cumulativeWeight;if(o===0){for(let h=0;h!==s;++h)I[t+h]=I[h];o=i}else{o+=i;let h=i/o;this._mixBufferRegion(I,t,0,h,s)}this.cumulativeWeight=o}accumulateAdditive(A){let i=this.buffer,I=this.valueSize,s=I*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(i,s,0,A,I),this.cumulativeWeightAdditive+=A}apply(A){let i=this.valueSize,I=this.buffer,s=A*i+i,t=this.cumulativeWeight,o=this.cumulativeWeightAdditive,h=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,t<1){let f=i*this._origIndex;this._mixBufferRegion(I,s,f,1-t,i)}o>0&&this._mixBufferRegionAdditive(I,s,this._addIndex*i,1,i);for(let f=i,y=i+i;f!==y;++f)if(I[f]!==I[f+i]){h.setValue(I,s);break}}saveOriginalState(){let A=this.binding,i=this.buffer,I=this.valueSize,s=I*this._origIndex;A.getValue(i,s);for(let t=I,o=s;t!==o;++t)i[t]=i[s+t%I];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let A=this.valueSize*3;this.binding.setValue(this.buffer,A)}_setAdditiveIdentityNumeric(){let A=this._addIndex*this.valueSize,i=A+this.valueSize;for(let I=A;I<i;I++)this.buffer[I]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let A=this._origIndex*this.valueSize,i=this._addIndex*this.valueSize;for(let I=0;I<this.valueSize;I++)this.buffer[i+I]=this.buffer[A+I]}_select(A,i,I,s,t){if(s>=.5)for(let o=0;o!==t;++o)A[i+o]=A[I+o]}_slerp(A,i,I,s){i8.slerpFlat(A,i,A,i,A,I,s)}_slerpAdditive(A,i,I,s,t){let o=this._workIndex*t;i8.multiplyQuaternionsFlat(A,o,A,i,A,I),i8.slerpFlat(A,i,A,i,A,o,s)}_lerp(A,i,I,s,t){let o=1-s;for(let h=0;h!==t;++h){let f=i+h;A[f]=A[f]*o+A[I+h]*s}}_lerpAdditive(A,i,I,s,t){for(let o=0;o!==t;++o){let h=i+o;A[h]=A[h]+A[I+o]*s}}},dg="\\[\\]\\.:\\/",jR=new RegExp("["+dg+"]","g"),ug="[^"+dg+"]",NR="[^"+dg.replace("\\.","")+"]",dR=/((?:WC+[\/:])*)/.source.replace("WC",ug),uR=/(WCOD+)?/.source.replace("WCOD",NR),bR=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ug),pR=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ug),OR=new RegExp("^"+dR+uR+bR+pR+"$"),mR=["material","materials","bones","map"],WE=class{constructor(A,i,I){let s=I||zi.parseTrackName(i);this._targetGroup=A,this._bindings=A.subscribe_(i,s)}getValue(A,i){this.bind();let I=this._targetGroup.nCachedObjects_,s=this._bindings[I];s!==void 0&&s.getValue(A,i)}setValue(A,i){let I=this._bindings;for(let s=this._targetGroup.nCachedObjects_,t=I.length;s!==t;++s)I[s].setValue(A,i)}bind(){let A=this._bindings;for(let i=this._targetGroup.nCachedObjects_,I=A.length;i!==I;++i)A[i].bind()}unbind(){let A=this._bindings;for(let i=this._targetGroup.nCachedObjects_,I=A.length;i!==I;++i)A[i].unbind()}},zi=class e{constructor(A,i,I){this.path=i,this.parsedPath=I||e.parseTrackName(i),this.node=e.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,i,I){return A&&A.isAnimationObjectGroup?new e.Composite(A,i,I):new e(A,i,I)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(jR,"")}static parseTrackName(A){let i=OR.exec(A);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+A);let I={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},s=I.nodeName&&I.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let t=I.nodeName.substring(s+1);mR.indexOf(t)!==-1&&(I.nodeName=I.nodeName.substring(0,s),I.objectName=t)}if(I.propertyName===null||I.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+A);return I}static findNode(A,i){if(i===void 0||i===""||i==="."||i===-1||i===A.name||i===A.uuid)return A;if(A.skeleton){let I=A.skeleton.getBoneByName(i);if(I!==void 0)return I}if(A.children){let I=function(t){for(let o=0;o<t.length;o++){let h=t[o];if(h.name===i||h.uuid===i)return h;let f=I(h.children);if(f)return f}return null},s=I(A.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,i){A[i]=this.targetObject[this.propertyName]}_getValue_array(A,i){let I=this.resolvedProperty;for(let s=0,t=I.length;s!==t;++s)A[i++]=I[s]}_getValue_arrayElement(A,i){A[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,i){this.resolvedProperty.toArray(A,i)}_setValue_direct(A,i){this.targetObject[this.propertyName]=A[i]}_setValue_direct_setNeedsUpdate(A,i){this.targetObject[this.propertyName]=A[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,i){this.targetObject[this.propertyName]=A[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,i){let I=this.resolvedProperty;for(let s=0,t=I.length;s!==t;++s)I[s]=A[i++]}_setValue_array_setNeedsUpdate(A,i){let I=this.resolvedProperty;for(let s=0,t=I.length;s!==t;++s)I[s]=A[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,i){let I=this.resolvedProperty;for(let s=0,t=I.length;s!==t;++s)I[s]=A[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,i){this.resolvedProperty[this.propertyIndex]=A[i]}_setValue_arrayElement_setNeedsUpdate(A,i){this.resolvedProperty[this.propertyIndex]=A[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,i){this.resolvedProperty[this.propertyIndex]=A[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,i){this.resolvedProperty.fromArray(A,i)}_setValue_fromArray_setNeedsUpdate(A,i){this.resolvedProperty.fromArray(A,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,i){this.resolvedProperty.fromArray(A,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,i){this.bind(),this.getValue(A,i)}_setValue_unbound(A,i){this.bind(),this.setValue(A,i)}bind(){let A=this.node,i=this.parsedPath,I=i.objectName,s=i.propertyName,t=i.propertyIndex;if(A||(A=e.findNode(this.rootNode,i.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){UA("PropertyBinding: No target node found for track: "+this.path+".");return}if(I){let y=i.objectIndex;switch(I){case"materials":if(!A.material){ZA("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){ZA("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){ZA("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let M=0;M<A.length;M++)if(A[M].name===y){y=M;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){ZA("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){ZA("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[I]===void 0){ZA("PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[I]}if(y!==void 0){if(A[y]===void 0){ZA("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[y]}}let o=A[s];if(o===void 0){let y=i.nodeName;ZA("PropertyBinding: Trying to update property for track: "+y+"."+s+" but it wasn't found.",A);return}let h=this.Versioning.None;this.targetObject=A,A.isMaterial===!0?h=this.Versioning.NeedsUpdate:A.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(t!==void 0){if(s==="morphTargetInfluences"){if(!A.geometry){ZA("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){ZA("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[t]!==void 0&&(t=A.morphTargetDictionary[t])}f=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=t}else o.fromArray!==void 0&&o.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(f=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zi.Composite=WE;zi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zi.prototype.GetterByBindingType=[zi.prototype._getValue_direct,zi.prototype._getValue_array,zi.prototype._getValue_arrayElement,zi.prototype._getValue_toArray];zi.prototype.SetterByBindingTypeAndVersioning=[[zi.prototype._setValue_direct,zi.prototype._setValue_direct_setNeedsUpdate,zi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zi.prototype._setValue_array,zi.prototype._setValue_array_setNeedsUpdate,zi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zi.prototype._setValue_arrayElement,zi.prototype._setValue_arrayElement_setNeedsUpdate,zi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zi.prototype._setValue_fromArray,zi.prototype._setValue_fromArray_setNeedsUpdate,zi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SM=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=d8(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let A={};this._indicesByUUID=A;for(let I=0,s=arguments.length;I!==s;++I)A[arguments[I].uuid]=I;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let i=this;this.stats={objects:{get total(){return i._objects.length},get inUse(){return this.total-i.nCachedObjects_}},get bindingsPerObject(){return i._bindings.length}}}add(){let A=this._objects,i=this._indicesByUUID,I=this._paths,s=this._parsedPaths,t=this._bindings,o=t.length,h,f=A.length,y=this.nCachedObjects_;for(let M=0,g=arguments.length;M!==g;++M){let n=arguments[M],E=n.uuid,P=i[E];if(P===void 0){P=f++,i[E]=P,A.push(n);for(let R=0,H=o;R!==H;++R)t[R].push(new zi(n,I[R],s[R]))}else if(P<y){h=A[P];let R=--y,H=A[R];i[H.uuid]=P,A[P]=H,i[E]=R,A[R]=n;for(let c=0,S=o;c!==S;++c){let r=t[c],z=r[R],B=r[P];r[P]=z,B===void 0&&(B=new zi(n,I[c],s[c])),r[R]=B}}else A[P]!==h&&ZA("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=y}remove(){let A=this._objects,i=this._indicesByUUID,I=this._bindings,s=I.length,t=this.nCachedObjects_;for(let o=0,h=arguments.length;o!==h;++o){let f=arguments[o],y=f.uuid,M=i[y];if(M!==void 0&&M>=t){let g=t++,n=A[g];i[n.uuid]=M,A[M]=n,i[y]=g,A[g]=f;for(let E=0,P=s;E!==P;++E){let R=I[E],H=R[g],c=R[M];R[M]=H,R[g]=c}}}this.nCachedObjects_=t}uncache(){let A=this._objects,i=this._indicesByUUID,I=this._bindings,s=I.length,t=this.nCachedObjects_,o=A.length;for(let h=0,f=arguments.length;h!==f;++h){let y=arguments[h],M=y.uuid,g=i[M];if(g!==void 0)if(delete i[M],g<t){let n=--t,E=A[n],P=--o,R=A[P];g!==n&&(i[E.uuid]=g),A[g]=E,n!==P&&(i[R.uuid]=n),A[n]=R,A.pop();for(let H=0,c=s;H!==c;++H){let S=I[H],r=S[n],z=S[P];S[g]=r,S[n]=z,S.pop()}}else{let n=--o,E=A[n];g!==n&&(i[E.uuid]=g),A[g]=E,A.pop();for(let P=0,R=s;P!==R;++P){let H=I[P];H[g]=H[n],H.pop()}}}this.nCachedObjects_=t}subscribe_(A,i){let I=this._bindingsIndicesByPath,s=I[A],t=this._bindings;if(s!==void 0)return t[s];let o=this._paths,h=this._parsedPaths,f=this._objects,y=f.length,M=this.nCachedObjects_,g=new Array(y);s=t.length,I[A]=s,o.push(A),h.push(i),t.push(g);for(let n=M,E=f.length;n!==E;++n){let P=f[n];g[n]=new zi(P,A,i)}return g}unsubscribe_(A){let i=this._bindingsIndicesByPath,I=i[A];if(I!==void 0){let s=this._paths,t=this._parsedPaths,o=this._bindings,h=o.length-1,f=o[h],y=s[h];i[y]=I,o[I]=f,o.pop(),t[I]=t[h],t.pop(),s[I]=s[h],s.pop()}}},Yh=class{constructor(A,i,I=null,s=i.blendMode){this._mixer=A,this._clip=i,this._localRoot=I,this.blendMode=s;let t=i.tracks,o=t.length,h=new Array(o),f={endingStart:Te,endingEnd:Te};for(let y=0;y!==o;++y){let M=t[y].createInterpolant(null);h[y]=M,M.settings=f}this._interpolantSettings=f,this._interpolants=h,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=xg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(A){return this._startTime=A,this}setLoop(A,i){return this.loop=A,this.repetitions=i,this}setEffectiveWeight(A){return this.weight=A,this._effectiveWeight=this.enabled?A:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(A){return this._scheduleFading(A,0,1)}fadeOut(A){return this._scheduleFading(A,1,0)}crossFadeFrom(A,i,I=!1){if(A.fadeOut(i),this.fadeIn(i),I===!0){let s=this._clip.duration,t=A._clip.duration,o=t/s,h=s/t;A._restoreTimeScale=A.timeScale,this._restoreTimeScale=this.timeScale,A.warp(1,o,i),this.warp(h,1,i)}return this}crossFadeTo(A,i,I=!1){return A.crossFadeFrom(this,i,I)}stopFading(){let A=this._weightInterpolant;return A!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}setEffectiveTimeScale(A){return this.timeScale=A,this._effectiveTimeScale=this.paused?0:A,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(A){return this.timeScale=this._clip.duration/A,this.stopWarping()}syncWith(A){return this.time=A.time,this.timeScale=A.timeScale,this.stopWarping()}halt(A){return this.warp(this._effectiveTimeScale,0,A)}warp(A,i,I){let s=this._mixer,t=s.time,o=this.timeScale,h=this._timeScaleInterpolant;h===null&&(h=s._lendControlInterpolant(),this._timeScaleInterpolant=h);let f=h.parameterPositions,y=h.sampleValues;return f[0]=t,f[1]=t+I,y[0]=A/o,y[1]=i/o,this}stopWarping(){let A=this._timeScaleInterpolant;return A!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(A,i,I,s){if(!this.enabled){this._updateWeight(A);return}let t=this._startTime;if(t!==null){let f=(A-t)*I;f<0||I===0?i=0:(this._startTime=null,i=I*f)}i*=this._updateTimeScale(A);let o=this._updateTime(i),h=this._updateWeight(A);if(h>0){let f=this._interpolants,y=this._propertyBindings;switch(this.blendMode){case Pn:for(let M=0,g=f.length;M!==g;++M)f[M].evaluate(o),y[M].accumulateAdditive(h);break;case Bf:default:for(let M=0,g=f.length;M!==g;++M)f[M].evaluate(o),y[M].accumulate(s,h)}}}_updateWeight(A){let i=0;if(this.enabled){i=this.weight;let I=this._weightInterpolant;if(I!==null){let s=I.evaluate(A)[0];i*=s,A>I.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=i,i}_updateTimeScale(A){let i=0;if(!this.paused){i=this.timeScale;let I=this._timeScaleInterpolant;if(I!==null){let s=I.evaluate(A)[0];i*=s,A>I.parameterPositions[1]&&(i===0?this.paused=!0:(this._restoreTimeScale!==null&&(i=this._restoreTimeScale),this.timeScale=i),this.stopWarping())}}return this._effectiveTimeScale=i,i}_updateTime(A){let i=this._clip.duration,I=this.loop,s=this.time+A,t=this._loopCount,o=I===Jg;if(A===0)return t===-1?s:o&&(t&1)===1?i-s:s;if(I===Bg){t===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));A:{if(s>=i)s=i;else if(s<0)s=0;else{this.time=s;break A}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:A<0?-1:1})}}else{if(t===-1&&(A>=0?(t=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=i||s<0){let h=Math.floor(s/i);s-=i*h,t+=Math.abs(h);let f=this.repetitions-t;if(f<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=A>0?i:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:A>0?1:-1});else{if(f===1){let y=A<0;this._setEndings(y,!y,o)}else this._setEndings(!1,!1,o);this._loopCount=t,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:h})}}else this._loopCount=t,this.time=s;if(o&&(t&1)===1)return i-s}return s}_setEndings(A,i,I){let s=this._interpolantSettings;I?(s.endingStart=Ye,s.endingEnd=Ye):(A?s.endingStart=this.zeroSlopeAtStart?Ye:Te:s.endingStart=Nt,i?s.endingEnd=this.zeroSlopeAtEnd?Ye:Te:s.endingEnd=Nt)}_scheduleFading(A,i,I){let s=this._mixer,t=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let h=o.parameterPositions,f=o.sampleValues;return h[0]=t,f[0]=i,h[1]=t+A,f[1]=I,this}},VR=new Float32Array(1),RM=class extends K8{constructor(A){super(),this._root=A,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(A,i){let I=A._localRoot||this._root,s=A._clip.tracks,t=s.length,o=A._propertyBindings,h=A._interpolants,f=I.uuid,y=this._bindingsByRootAndName,M=y[f];M===void 0&&(M={},y[f]=M);for(let g=0;g!==t;++g){let n=s[g],E=n.name,P=M[E];if(P!==void 0)++P.referenceCount,o[g]=P;else{if(P=o[g],P!==void 0){P._cacheIndex===null&&(++P.referenceCount,this._addInactiveBinding(P,f,E));continue}let R=i&&i._propertyBindings[g].binding.parsedPath;P=new Th(zi.create(I,E,R),n.ValueTypeName,n.getValueSize()),++P.referenceCount,this._addInactiveBinding(P,f,E),o[g]=P}h[g].resultBuffer=P.buffer}}_activateAction(A){if(!this._isActiveAction(A)){if(A._cacheIndex===null){let I=(A._localRoot||this._root).uuid,s=A._clip.uuid,t=this._actionsByClip[s];this._bindAction(A,t&&t.knownActions[0]),this._addInactiveAction(A,s,I)}let i=A._propertyBindings;for(let I=0,s=i.length;I!==s;++I){let t=i[I];t.useCount++===0&&(this._lendBinding(t),t.saveOriginalState())}this._lendAction(A)}}_deactivateAction(A){if(this._isActiveAction(A)){let i=A._propertyBindings;for(let I=0,s=i.length;I!==s;++I){let t=i[I];--t.useCount===0&&(t.restoreOriginalState(),this._takeBackBinding(t))}this._takeBackAction(A)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let A=this;this.stats={actions:{get total(){return A._actions.length},get inUse(){return A._nActiveActions}},bindings:{get total(){return A._bindings.length},get inUse(){return A._nActiveBindings}},controlInterpolants:{get total(){return A._controlInterpolants.length},get inUse(){return A._nActiveControlInterpolants}}}}_isActiveAction(A){let i=A._cacheIndex;return i!==null&&i<this._nActiveActions}_addInactiveAction(A,i,I){let s=this._actions,t=this._actionsByClip,o=t[i];if(o===void 0)o={knownActions:[A],actionByRoot:{}},A._byClipCacheIndex=0,t[i]=o;else{let h=o.knownActions;A._byClipCacheIndex=h.length,h.push(A)}A._cacheIndex=s.length,s.push(A),o.actionByRoot[I]=A}_removeInactiveAction(A){let i=this._actions,I=i[i.length-1],s=A._cacheIndex;I._cacheIndex=s,i[s]=I,i.pop(),A._cacheIndex=null;let t=A._clip.uuid,o=this._actionsByClip,h=o[t],f=h.knownActions,y=f[f.length-1],M=A._byClipCacheIndex;y._byClipCacheIndex=M,f[M]=y,f.pop(),A._byClipCacheIndex=null;let g=h.actionByRoot,n=(A._localRoot||this._root).uuid;delete g[n],f.length===0&&delete o[t],this._removeInactiveBindingsForAction(A)}_removeInactiveBindingsForAction(A){let i=A._propertyBindings;for(let I=0,s=i.length;I!==s;++I){let t=i[I];--t.referenceCount===0&&this._removeInactiveBinding(t)}}_lendAction(A){let i=this._actions,I=A._cacheIndex,s=this._nActiveActions++,t=i[s];A._cacheIndex=s,i[s]=A,t._cacheIndex=I,i[I]=t}_takeBackAction(A){let i=this._actions,I=A._cacheIndex,s=--this._nActiveActions,t=i[s];A._cacheIndex=s,i[s]=A,t._cacheIndex=I,i[I]=t}_addInactiveBinding(A,i,I){let s=this._bindingsByRootAndName,t=this._bindings,o=s[i];o===void 0&&(o={},s[i]=o),o[I]=A,A._cacheIndex=t.length,t.push(A)}_removeInactiveBinding(A){let i=this._bindings,I=A.binding,s=I.rootNode.uuid,t=I.path,o=this._bindingsByRootAndName,h=o[s],f=i[i.length-1],y=A._cacheIndex;f._cacheIndex=y,i[y]=f,i.pop(),delete h[t],Object.keys(h).length===0&&delete o[s]}_lendBinding(A){let i=this._bindings,I=A._cacheIndex,s=this._nActiveBindings++,t=i[s];A._cacheIndex=s,i[s]=A,t._cacheIndex=I,i[I]=t}_takeBackBinding(A){let i=this._bindings,I=A._cacheIndex,s=--this._nActiveBindings,t=i[s];A._cacheIndex=s,i[s]=A,t._cacheIndex=I,i[I]=t}_lendControlInterpolant(){let A=this._controlInterpolants,i=this._nActiveControlInterpolants++,I=A[i];return I===void 0&&(I=new no(new Float32Array(2),new Float32Array(2),1,VR),I.__cacheIndex=i,A[i]=I),I}_takeBackControlInterpolant(A){let i=this._controlInterpolants,I=A.__cacheIndex,s=--this._nActiveControlInterpolants,t=i[s];A.__cacheIndex=s,i[s]=A,t.__cacheIndex=I,i[I]=t}clipAction(A,i,I){let s=i||this._root,t=s.uuid,o=typeof A=="string"?Ze.findByName(s,A):A,h=o!==null?o.uuid:A,f=this._actionsByClip[h],y=null;if(I===void 0&&(o!==null?I=o.blendMode:I=Bf),f!==void 0){let g=f.actionByRoot[t];if(g!==void 0&&g.blendMode===I)return g;y=f.knownActions[0],o===null&&(o=y._clip)}if(o===null)return null;let M=new Yh(this,o,i,I);return this._bindAction(M,y),this._addInactiveAction(M,h,t),M}existingAction(A,i){let I=i||this._root,s=I.uuid,t=typeof A=="string"?Ze.findByName(I,A):A,o=t?t.uuid:A,h=this._actionsByClip[o];return h!==void 0&&h.actionByRoot[s]||null}stopAllAction(){let A=this._actions,i=this._nActiveActions;for(let I=i-1;I>=0;--I)A[I].stop();return this}update(A){A*=this.timeScale;let i=this._actions,I=this._nActiveActions,s=this.time+=A,t=Math.sign(A),o=this._accuIndex^=1;for(let y=0;y!==I;++y)i[y]._update(s,A,t,o);let h=this._bindings,f=this._nActiveBindings;for(let y=0;y!==f;++y)h[y].apply(o);return this}setTime(A){this.time=0;for(let i=0;i<this._actions.length;i++)this._actions[i].time=0;return this.update(A)}getRoot(){return this._root}uncacheClip(A){let i=this._actions,I=A.uuid,s=this._actionsByClip,t=s[I];if(t!==void 0){let o=t.knownActions;for(let h=0,f=o.length;h!==f;++h){let y=o[h];this._deactivateAction(y);let M=y._cacheIndex,g=i[i.length-1];y._cacheIndex=null,y._byClipCacheIndex=null,g._cacheIndex=M,i[M]=g,i.pop(),this._removeInactiveBindingsForAction(y)}delete s[I]}}uncacheRoot(A){let i=A.uuid,I=this._actionsByClip;for(let o in I){let h=I[o].actionByRoot,f=h[i];f!==void 0&&(this._deactivateAction(f),this._removeInactiveAction(f))}let s=this._bindingsByRootAndName,t=s[i];if(t!==void 0)for(let o in t){let h=t[o];h.restoreOriginalState(),this._removeInactiveBinding(h)}}uncacheAction(A,i){let I=this.existingAction(A,i);I!==null&&(this._deactivateAction(I),this._removeInactiveAction(I))}},CM=class extends pt{constructor(A=1,i=1,I=1,s={}){super(A,i,s),this.isRenderTarget3D=!0,this.depth=I;for(let t=0;t<this.textures.length;t++){let o=new Ie(null,A,i,I);o.isRenderTargetTexture=!0,o.renderTarget=this,this.textures[t]=o}this._setTextureOptions(s)}},QM=class e{constructor(A){this.value=A}clone(){return new e(this.value.clone===void 0?this.value:this.value.clone())}},XR=0,rM=class extends K8{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:XR++}),this.name="",this.usage=vf,this.uniforms=[]}add(A){return this.uniforms.push(A),this}remove(A){let i=this.uniforms.indexOf(A);return i!==-1&&this.uniforms.splice(i,1),this}setName(A){return this.name=A,this}setUsage(A){return this.usage=A,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(A){this.name=A.name,this.usage=A.usage;let i=A.uniforms;this.uniforms.length=0;for(let I=0,s=i.length;I<s;I++){let t=Array.isArray(i[I])?i[I]:[i[I]];for(let o=0;o<t.length;o++)this.uniforms.push(t[o].clone())}return this}clone(){return new this.constructor().copy(this)}},BM=class extends as{constructor(A,i,I=1){super(A,i),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=I}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}clone(A){let i=super.clone(A);return i.meshPerAttribute=this.meshPerAttribute,i}toJSON(A){let i=super.toJSON(A);return i.isInstancedInterleavedBuffer=!0,i.meshPerAttribute=this.meshPerAttribute,i}},xM=class{constructor(A,i,I,s,t,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=A,this.type=i,this.itemSize=I,this.elementSize=s,this.count=t,this.normalized=o,this.version=0}set needsUpdate(A){A===!0&&this.version++}setBuffer(A){return this.buffer=A,this}setType(A,i){return this.type=A,this.elementSize=i,this}setItemSize(A){return this.itemSize=A,this}setCount(A){return this.count=A,this}},oH=new $A,JM=class{constructor(A,i,I=0,s=1/0){this.ray=new se(A,i),this.near=I,this.far=s,this.camera=null,this.layers=new Ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,i){this.ray.set(A,i)}setFromCamera(A,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):ZA("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(A){return oH.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oH),this}intersectObject(A,i=!0,I=[]){return qE(A,this,I,i),I.sort(hH),I}intersectObjects(A,i=!0,I=[]){for(let s=0,t=A.length;s<t;s++)qE(A[s],this,I,i);return I.sort(hH),I}};function hH(e,A){return e.distance-A.distance}function qE(e,A,i,I){let s=!0;if(e.layers.test(A.layers)&&e.raycast(A,i)===!1&&(s=!1),s===!0&&I===!0){let t=e.children;for(let o=0,h=t.length;o<h;o++)qE(t[o],A,i,!0)}}var vM=class{constructor(A=!0){this.autoStart=A,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,UA("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let A=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let i=performance.now();A=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=A}return A}},wM=class{constructor(A=1,i=0,I=0){this.radius=A,this.phi=i,this.theta=I}set(A,i,I){return this.radius=A,this.phi=i,this.theta=I,this}copy(A){return this.radius=A.radius,this.phi=A.phi,this.theta=A.theta,this}makeSafe(){return this.phi=ii(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(A){return this.setFromCartesianCoords(A.x,A.y,A.z)}setFromCartesianCoords(A,i,I){return this.radius=Math.sqrt(A*A+i*i+I*I),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(A,I),this.phi=Math.acos(ii(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},LM=class{constructor(A=1,i=0,I=0){this.radius=A,this.theta=i,this.y=I}set(A,i,I){return this.radius=A,this.theta=i,this.y=I,this}copy(A){return this.radius=A.radius,this.theta=A.theta,this.y=A.y,this}setFromVector3(A){return this.setFromCartesianCoords(A.x,A.y,A.z)}setFromCartesianCoords(A,i,I){return this.radius=Math.sqrt(A*A+I*I),this.theta=Math.atan2(A,I),this.y=i,this}clone(){return new this.constructor().copy(this)}},GM=class e{static{e.prototype.isMatrix2=!0}constructor(A,i,I,s){this.elements=[1,0,0,1],A!==void 0&&this.set(A,i,I,s)}identity(){return this.set(1,0,0,1),this}fromArray(A,i=0){for(let I=0;I<4;I++)this.elements[I]=A[I+i];return this}set(A,i,I,s){let t=this.elements;return t[0]=A,t[2]=i,t[1]=I,t[3]=s,this}},fH=new cA,lh=class{constructor(A=new cA(1/0,1/0),i=new cA(-1/0,-1/0)){this.isBox2=!0,this.min=A,this.max=i}set(A,i){return this.min.copy(A),this.max.copy(i),this}setFromPoints(A){this.makeEmpty();for(let i=0,I=A.length;i<I;i++)this.expandByPoint(A[i]);return this}setFromCenterAndSize(A,i){let I=fH.copy(i).multiplyScalar(.5);return this.min.copy(A).sub(I),this.max.copy(A).add(I),this}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(A){return this.isEmpty()?A.set(0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y}getParameter(A,i){return i.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y}clampPoint(A,i){return i.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,fH).distanceTo(A)}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}},yH=new k,ky=new k,Ft=new k,Tt=new k,YE=new k,ZR=new k,WR=new k,aM=class{constructor(A=new k,i=new k){this.start=A,this.end=i}set(A,i){return this.start.copy(A),this.end.copy(i),this}copy(A){return this.start.copy(A.start),this.end.copy(A.end),this}getCenter(A){return A.addVectors(this.start,this.end).multiplyScalar(.5)}delta(A){return A.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(A,i){return this.delta(i).multiplyScalar(A).add(this.start)}closestPointToPointParameter(A,i){yH.subVectors(A,this.start),ky.subVectors(this.end,this.start);let I=ky.dot(ky);if(I===0)return 0;let t=ky.dot(yH)/I;return i&&(t=ii(t,0,1)),t}closestPointToPoint(A,i,I){let s=this.closestPointToPointParameter(A,i);return this.delta(I).multiplyScalar(s).add(this.start)}distanceSqToLine3(A,i=ZR,I=WR){let s=10000000000000001e-32,t,o,h=this.start,f=A.start,y=this.end,M=A.end;Ft.subVectors(y,h),Tt.subVectors(M,f),YE.subVectors(h,f);let g=Ft.dot(Ft),n=Tt.dot(Tt),E=Tt.dot(YE);if(g<=s&&n<=s)return i.copy(h),I.copy(f),i.sub(I),i.dot(i);if(g<=s)t=0,o=E/n,o=ii(o,0,1);else{let P=Ft.dot(YE);if(n<=s)o=0,t=ii(-P/g,0,1);else{let R=Ft.dot(Tt),H=g*n-R*R;H!==0?t=ii((R*E-P*n)/H,0,1):t=0,o=(R*t+E)/n,o<0?(o=0,t=ii(-P/g,0,1)):o>1&&(o=1,t=ii((R-P)/g,0,1))}}return i.copy(h).addScaledVector(Ft,t),I.copy(f).addScaledVector(Tt,o),i.distanceToSquared(I)}applyMatrix4(A){return this.start.applyMatrix4(A),this.end.applyMatrix4(A),this}equals(A){return A.start.equals(this.start)&&A.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},MH=new k,UM=class extends Pi{constructor(A,i){super(),this.light=A,this.matrixAutoUpdate=!1,this.color=i,this.type="SpotLightHelper";let I=new si,s=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,h=1,f=32;o<f;o++,h++){let y=o/f*Math.PI*2,M=h/f*Math.PI*2;s.push(Math.cos(y),Math.sin(y),1,Math.cos(M),Math.sin(M),1)}I.setAttribute("position",new NA(s,3));let t=new e8({fog:!1,toneMapped:!1});this.cone=new u8(I,t),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let A=this.light.distance?this.light.distance:1e3,i=A*Math.tan(this.light.angle);this.cone.scale.set(i,i,A),MH.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(MH),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Fe=new k,Fy=new $A,lE=new $A,DM=class extends u8{constructor(A){let i=Jz(A),I=new si,s=[],t=[];for(let y=0;y<i.length;y++){let M=i[y];M.parent&&M.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),t.push(0,0,0),t.push(0,0,0))}I.setAttribute("position",new NA(s,3)),I.setAttribute("color",new NA(t,3));let o=new e8({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(I,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=A,this.bones=i,this.matrix=A.matrixWorld,this.matrixAutoUpdate=!1;let h=new TA(255),f=new TA(65280);this.setColors(h,f)}updateMatrixWorld(A){let i=this.bones,I=this.geometry,s=I.getAttribute("position");lE.copy(this.root.matrixWorld).invert();for(let t=0,o=0;t<i.length;t++){let h=i[t];h.parent&&h.parent.isBone&&(Fy.multiplyMatrices(lE,h.matrixWorld),Fe.setFromMatrixPosition(Fy),s.setXYZ(o,Fe.x,Fe.y,Fe.z),Fy.multiplyMatrices(lE,h.parent.matrixWorld),Fe.setFromMatrixPosition(Fy),s.setXYZ(o+1,Fe.x,Fe.y,Fe.z),o+=2)}I.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(A)}setColors(A,i){let s=this.geometry.getAttribute("color");for(let t=0;t<s.count;t+=2)s.setXYZ(t,A.r,A.g,A.b),s.setXYZ(t+1,i.r,i.g,i.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Jz(e){let A=[];e.isBone===!0&&A.push(e);for(let i=0;i<e.children.length;i++)A.push(...Jz(e.children[i]));return A}var KM=class extends Ji{constructor(A,i,I){let s=new ho(i,4,2),t=new cI({wireframe:!0,fog:!1,toneMapped:!1});super(s,t),this.light=A,this.color=I,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},qR=new k,nH=new TA,EH=new TA,kM=class extends Pi{constructor(A,i,I){super(),this.light=A,this.matrix=A.matrixWorld,this.matrixAutoUpdate=!1,this.color=I,this.type="HemisphereLightHelper";let s=new oo(i);s.rotateY(Math.PI*.5),this.material=new cI({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let t=s.getAttribute("position"),o=new Float32Array(t.count*3);s.setAttribute("color",new Si(o,3)),this.add(new Ji(s,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let A=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let i=A.geometry.getAttribute("color");nH.copy(this.light.color),EH.copy(this.light.groundColor);for(let I=0,s=i.count;I<s;I++){let t=I<s/2?nH:EH;i.setXYZ(I,t.r,t.g,t.b)}i.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),A.lookAt(qR.setFromMatrixPosition(this.light.matrixWorld).negate())}},FM=class extends u8{constructor(A=10,i=10,I=4473924,s=8947848){I=new TA(I),s=new TA(s);let t=i/2,o=A/i,h=A/2,f=[],y=[];for(let n=0,E=0,P=-h;n<=i;n++,P+=o){f.push(-h,0,P,h,0,P),f.push(P,0,-h,P,0,h);let R=n===t?I:s;R.toArray(y,E),E+=3,R.toArray(y,E),E+=3,R.toArray(y,E),E+=3,R.toArray(y,E),E+=3}let M=new si;M.setAttribute("position",new NA(f,3)),M.setAttribute("color",new NA(y,3));let g=new e8({vertexColors:!0,toneMapped:!1});super(M,g),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},TM=class extends u8{constructor(A=10,i=16,I=8,s=64,t=4473924,o=8947848){t=new TA(t),o=new TA(o);let h=[],f=[];if(i>1)for(let g=0;g<i;g++){let n=g/i*(Math.PI*2),E=Math.sin(n)*A,P=Math.cos(n)*A;h.push(0,0,0),h.push(E,0,P);let R=g&1?t:o;f.push(R.r,R.g,R.b),f.push(R.r,R.g,R.b)}for(let g=0;g<I;g++){let n=g&1?t:o,E=A-A/I*g;for(let P=0;P<s;P++){let R=P/s*(Math.PI*2),H=Math.sin(R)*E,c=Math.cos(R)*E;h.push(H,0,c),f.push(n.r,n.g,n.b),R=(P+1)/s*(Math.PI*2),H=Math.sin(R)*E,c=Math.cos(R)*E,h.push(H,0,c),f.push(n.r,n.g,n.b)}}let y=new si;y.setAttribute("position",new NA(h,3)),y.setAttribute("color",new NA(f,3));let M=new e8({vertexColors:!0,toneMapped:!1});super(y,M),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},gH=new k,Ty=new k,PH=new k,YM=class extends Pi{constructor(A,i,I){super(),this.light=A,this.matrix=A.matrixWorld,this.matrixAutoUpdate=!1,this.color=I,this.type="DirectionalLightHelper",i===void 0&&(i=1);let s=new si;s.setAttribute("position",new NA([-i,i,0,i,i,0,i,-i,0,-i,-i,0,-i,i,0],3));let t=new e8({fog:!1,toneMapped:!1});this.lightPlane=new HI(s,t),this.add(this.lightPlane),s=new si,s.setAttribute("position",new NA([0,0,0,0,0,1],3)),this.targetLine=new HI(s,t),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),gH.setFromMatrixPosition(this.light.matrixWorld),Ty.setFromMatrixPosition(this.light.target.matrixWorld),PH.subVectors(Ty,gH),this.lightPlane.lookAt(Ty),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Ty),this.targetLine.scale.z=PH.length()}},Yy=new k,Fi=new Ys,lM=class extends u8{constructor(A){let i=new si,I=new e8({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],t=[],o={};h("n1","n2"),h("n2","n4"),h("n4","n3"),h("n3","n1"),h("f1","f2"),h("f2","f4"),h("f4","f3"),h("f3","f1"),h("n1","f1"),h("n2","f2"),h("n3","f3"),h("n4","f4"),h("p","n1"),h("p","n2"),h("p","n3"),h("p","n4"),h("u1","u2"),h("u2","u3"),h("u3","u1"),h("c","t"),h("p","c"),h("cn1","cn2"),h("cn3","cn4"),h("cf1","cf2"),h("cf3","cf4");function h(P,R){f(P),f(R)}function f(P){s.push(0,0,0),t.push(0,0,0),o[P]===void 0&&(o[P]=[]),o[P].push(s.length/3-1)}i.setAttribute("position",new NA(s,3)),i.setAttribute("color",new NA(t,3)),super(i,I),this.type="CameraHelper",this.camera=A,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=A.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let y=new TA(16755200),M=new TA(16711680),g=new TA(43775),n=new TA(16777215),E=new TA(3355443);this.setColors(y,M,g,n,E)}setColors(A,i,I,s,t){let h=this.geometry.getAttribute("color");return h.setXYZ(0,A.r,A.g,A.b),h.setXYZ(1,A.r,A.g,A.b),h.setXYZ(2,A.r,A.g,A.b),h.setXYZ(3,A.r,A.g,A.b),h.setXYZ(4,A.r,A.g,A.b),h.setXYZ(5,A.r,A.g,A.b),h.setXYZ(6,A.r,A.g,A.b),h.setXYZ(7,A.r,A.g,A.b),h.setXYZ(8,A.r,A.g,A.b),h.setXYZ(9,A.r,A.g,A.b),h.setXYZ(10,A.r,A.g,A.b),h.setXYZ(11,A.r,A.g,A.b),h.setXYZ(12,A.r,A.g,A.b),h.setXYZ(13,A.r,A.g,A.b),h.setXYZ(14,A.r,A.g,A.b),h.setXYZ(15,A.r,A.g,A.b),h.setXYZ(16,A.r,A.g,A.b),h.setXYZ(17,A.r,A.g,A.b),h.setXYZ(18,A.r,A.g,A.b),h.setXYZ(19,A.r,A.g,A.b),h.setXYZ(20,A.r,A.g,A.b),h.setXYZ(21,A.r,A.g,A.b),h.setXYZ(22,A.r,A.g,A.b),h.setXYZ(23,A.r,A.g,A.b),h.setXYZ(24,i.r,i.g,i.b),h.setXYZ(25,i.r,i.g,i.b),h.setXYZ(26,i.r,i.g,i.b),h.setXYZ(27,i.r,i.g,i.b),h.setXYZ(28,i.r,i.g,i.b),h.setXYZ(29,i.r,i.g,i.b),h.setXYZ(30,i.r,i.g,i.b),h.setXYZ(31,i.r,i.g,i.b),h.setXYZ(32,I.r,I.g,I.b),h.setXYZ(33,I.r,I.g,I.b),h.setXYZ(34,I.r,I.g,I.b),h.setXYZ(35,I.r,I.g,I.b),h.setXYZ(36,I.r,I.g,I.b),h.setXYZ(37,I.r,I.g,I.b),h.setXYZ(38,s.r,s.g,s.b),h.setXYZ(39,s.r,s.g,s.b),h.setXYZ(40,t.r,t.g,t.b),h.setXYZ(41,t.r,t.g,t.b),h.setXYZ(42,t.r,t.g,t.b),h.setXYZ(43,t.r,t.g,t.b),h.setXYZ(44,t.r,t.g,t.b),h.setXYZ(45,t.r,t.g,t.b),h.setXYZ(46,t.r,t.g,t.b),h.setXYZ(47,t.r,t.g,t.b),h.setXYZ(48,t.r,t.g,t.b),h.setXYZ(49,t.r,t.g,t.b),h.needsUpdate=!0,this}update(){let A=this.geometry,i=this.pointMap,I=1,s=1,t,o;if(Fi.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)t=1,o=0;else if(this.camera.coordinateSystem===D8)t=-1,o=1;else if(this.camera.coordinateSystem===de)t=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);li("c",i,A,Fi,0,0,t),li("t",i,A,Fi,0,0,o),li("n1",i,A,Fi,-I,-s,t),li("n2",i,A,Fi,I,-s,t),li("n3",i,A,Fi,-I,s,t),li("n4",i,A,Fi,I,s,t),li("f1",i,A,Fi,-I,-s,o),li("f2",i,A,Fi,I,-s,o),li("f3",i,A,Fi,-I,s,o),li("f4",i,A,Fi,I,s,o),li("u1",i,A,Fi,I*.7,s*1.1,t),li("u2",i,A,Fi,-I*.7,s*1.1,t),li("u3",i,A,Fi,0,s*2,t),li("cf1",i,A,Fi,-I,0,o),li("cf2",i,A,Fi,I,0,o),li("cf3",i,A,Fi,0,-s,o),li("cf4",i,A,Fi,0,s,o),li("cn1",i,A,Fi,-I,0,t),li("cn2",i,A,Fi,I,0,t),li("cn3",i,A,Fi,0,-s,t),li("cn4",i,A,Fi,0,s,t),A.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function li(e,A,i,I,s,t,o){Yy.set(s,t,o).unproject(I);let h=A[e];if(h!==void 0){let f=i.getAttribute("position");for(let y=0,M=h.length;y<M;y++)f.setXYZ(h[y],Yy.x,Yy.y,Yy.z)}}var ly=new qi,jM=class extends u8{constructor(A,i=16776960){let I=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),t=new si;t.setIndex(new Si(I,1)),t.setAttribute("position",new Si(s,3)),super(t,new e8({color:i,toneMapped:!1})),this.object=A,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&ly.setFromObject(this.object),ly.isEmpty())return;let A=ly.min,i=ly.max,I=this.geometry.attributes.position,s=I.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=A.x,s[4]=i.y,s[5]=i.z,s[6]=A.x,s[7]=A.y,s[8]=i.z,s[9]=i.x,s[10]=A.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=A.z,s[15]=A.x,s[16]=i.y,s[17]=A.z,s[18]=A.x,s[19]=A.y,s[20]=A.z,s[21]=i.x,s[22]=A.y,s[23]=A.z,I.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(A){return this.object=A,this.update(),this}copy(A,i){return super.copy(A,i),this.object=A.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},NM=class extends u8{constructor(A,i=16776960){let I=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],t=new si;t.setIndex(new Si(I,1)),t.setAttribute("position",new NA(s,3)),super(t,new e8({color:i,toneMapped:!1})),this.box=A,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(A){let i=this.box;i.isEmpty()||(i.getCenter(this.position),i.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(A))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},dM=class extends HI{constructor(A,i=1,I=16776960){let s=I,t=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new si;o.setAttribute("position",new NA(t,3)),o.computeBoundingSphere(),super(o,new e8({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=A,this.size=i;let h=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],f=new si;f.setAttribute("position",new NA(h,3)),f.computeBoundingSphere(),this.add(new Ji(f,new cI({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(A){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(A)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},cH=new k,jy,jE,uM=class extends Pi{constructor(A=new k(0,0,1),i=new k(0,0,0),I=1,s=16776960,t=I*.2,o=t*.2){super(),this.type="ArrowHelper",jy===void 0&&(jy=new si,jy.setAttribute("position",new NA([0,0,0,0,1,0],3)),jE=new $t(.5,1,5,1),jE.translate(0,-.5,0)),this.position.copy(i),this.line=new HI(jy,new e8({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ji(jE,new cI({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(A),this.setLength(I,t,o)}setDirection(A){if(A.y>.99999)this.quaternion.set(0,0,0,1);else if(A.y<-.99999)this.quaternion.set(1,0,0,0);else{cH.set(A.z,0,-A.x).normalize();let i=Math.acos(A.y);this.quaternion.setFromAxisAngle(cH,i)}}setLength(A,i=A*.2,I=i*.2){this.line.scale.set(1,Math.max(1e-4,A-i),1),this.line.updateMatrix(),this.cone.scale.set(I,i,I),this.cone.position.y=A,this.cone.updateMatrix()}setColor(A){this.line.material.color.set(A),this.cone.material.color.set(A)}copy(A){return super.copy(A,!1),this.line.copy(A.line),this.cone.copy(A.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},bM=class extends u8{constructor(A=1){let i=[0,0,0,A,0,0,0,0,0,0,A,0,0,0,0,0,0,A],I=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new si;s.setAttribute("position",new NA(i,3)),s.setAttribute("color",new NA(I,3));let t=new e8({vertexColors:!0,toneMapped:!1});super(s,t),this.type="AxesHelper"}setColors(A,i,I){let s=new TA,t=this.geometry.attributes.color.array;return s.set(A),s.toArray(t,0),s.toArray(t,3),s.set(i),s.toArray(t,6),s.toArray(t,9),s.set(I),s.toArray(t,12),s.toArray(t,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},pM=class{constructor(){this.type="ShapePath",this.color=new TA,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(A,i){return this.currentPath=new me,this.subPaths.push(this.currentPath),this.currentPath.moveTo(A,i),this}lineTo(A,i){return this.currentPath.lineTo(A,i),this}quadraticCurveTo(A,i,I,s){return this.currentPath.quadraticCurveTo(A,i,I,s),this}bezierCurveTo(A,i,I,s,t,o){return this.currentPath.bezierCurveTo(A,i,I,s,t,o),this}splineThru(A){return this.currentPath.splineThru(A),this}toShapes(){function A(f,y){let M=!1,g=y.length;for(let n=0,E=g-1;n<g;E=n++){let P=y[n],R=y[E];P.y>f.y!=R.y>f.y&&f.x<(R.x-P.x)*(f.y-P.y)/(R.y-P.y)+P.x&&(M=!M)}return M}function i(f,y){let M=y.getCenter(new cA);if(A(M,f))return M;let g=M.y,n=[],E=f.length;for(let P=0;P<E;P++){let R=f[P],H=f[(P+1)%E];if(R.y>g!=H.y>g){let c=R.x+(g-R.y)*(H.x-R.x)/(H.y-R.y);n.push(c)}}return n.length>1&&(n.sort((P,R)=>P-R),M.x=(n[0]+n[1])/2),M}let I=this.userData.style&&this.userData.style.fillRule||"nonzero";I!=="nonzero"&&I!=="evenodd"&&(UA('Fill-rule "'+I+'" is not supported, falling back to "nonzero".'),I="nonzero");let s=I==="nonzero"?(f=>f!==0):(f=>(f&1)!==0),t=[];for(let f of this.subPaths){let y=f.getPoints();if(y.length<3)continue;let M=_8.area(y);if(M===0)continue;let g=new lh;for(let n=0;n<y.length;n++)g.expandByPoint(y[n]);t.push({subPath:f,points:y,boundingBox:g,interiorPoint:i(y,g),absArea:Math.abs(M),winding:M<0?-1:1,container:null,exclude:!1,role:null})}t.sort((f,y)=>y.absArea-f.absArea);for(let f=0;f<t.length;f++){let y=t[f],M=0;for(let g=f-1;g>=0;g--){let n=t[g];if(n.boundingBox.containsBox(y.boundingBox)&&A(y.interiorPoint,n.points)){y.container=n.exclude?n.container:n,M=n.winding,y.winding+=M;break}}s(y.winding)===s(M)&&(y.exclude=!0)}for(let f of t)f.exclude||(f.role=f.container===null||f.container.role==="hole"?"outer":"hole");let o=[],h=new Map;for(let f of t){if(f.exclude||f.role!=="outer")continue;let y=new Ve;y.curves=f.subPath.curves,o.push(y),h.set(f,y)}for(let f of t){if(f.exclude||f.role!=="hole")continue;let y=h.get(f.container);if(!y)continue;let M=new me;M.curves=f.subPath.curves,y.holes.push(M)}return o}},OM=class extends K8{constructor(A,i=null){super(),this.object=A,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(A){this.domElement!==null&&this.disconnect(),this.domElement=A}disconnect(){}dispose(){}update(){}};function _R(e,A){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>A?(e.repeat.x=1,e.repeat.y=i/A,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2):(e.repeat.x=A/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0),e}function $R(e,A){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>A?(e.repeat.x=A/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0):(e.repeat.x=1,e.repeat.y=i/A,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2),e}function AC(e){return e.repeat.x=1,e.repeat.y=1,e.offset.x=0,e.offset.y=0,e}function Hn(e,A,i,I){let s=iC(I);switch(i){case En:return e*A;case bh:return e*A/s.components*s.byteLength;case Bo:return e*A/s.components*s.byteLength;case ne:return e*A*2/s.components*s.byteLength;case ph:return e*A*2/s.components*s.byteLength;case gn:return e*A*3/s.components*s.byteLength;case I8:return e*A*4/s.components*s.byteLength;case Oh:return e*A*4/s.components*s.byteLength;case xo:case Jo:return Math.floor((e+3)/4)*Math.floor((A+3)/4)*8;case vo:case wo:return Math.floor((e+3)/4)*Math.floor((A+3)/4)*16;case Vh:case Zh:return Math.max(e,16)*Math.max(A,8)/4;case mh:case Xh:return Math.max(e,8)*Math.max(A,8)/2;case Wh:case qh:case $h:case Af:return Math.floor((e+3)/4)*Math.floor((A+3)/4)*8;case _h:case Lo:case If:return Math.floor((e+3)/4)*Math.floor((A+3)/4)*16;case ef:return Math.floor((e+3)/4)*Math.floor((A+3)/4)*16;case sf:return Math.floor((e+4)/5)*Math.floor((A+3)/4)*16;case tf:return Math.floor((e+4)/5)*Math.floor((A+4)/5)*16;case of:return Math.floor((e+5)/6)*Math.floor((A+4)/5)*16;case hf:return Math.floor((e+5)/6)*Math.floor((A+5)/6)*16;case ff:return Math.floor((e+7)/8)*Math.floor((A+4)/5)*16;case yf:return Math.floor((e+7)/8)*Math.floor((A+5)/6)*16;case Mf:return Math.floor((e+7)/8)*Math.floor((A+7)/8)*16;case nf:return Math.floor((e+9)/10)*Math.floor((A+4)/5)*16;case Ef:return Math.floor((e+9)/10)*Math.floor((A+5)/6)*16;case gf:return Math.floor((e+9)/10)*Math.floor((A+7)/8)*16;case Pf:return Math.floor((e+9)/10)*Math.floor((A+9)/10)*16;case cf:return Math.floor((e+11)/12)*Math.floor((A+9)/10)*16;case Hf:return Math.floor((e+11)/12)*Math.floor((A+11)/12)*16;case zf:case Sf:case Rf:return Math.ceil(e/4)*Math.ceil(A/4)*16;case Cf:case Qf:return Math.ceil(e/4)*Math.ceil(A/4)*8;case Go:case rf:return Math.ceil(e/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function iC(e){switch(e){case v8:case fn:return{byteLength:1,components:1};case us:case yn:case eI:return{byteLength:2,components:1};case dh:case uh:return{byteLength:2,components:4};case p8:case Nh:case H8:return{byteLength:4,components:1};case Mn:case nn:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var mM=class{static contain(A,i){return _R(A,i)}static cover(A,i){return $R(A,i)}static fill(A){return AC(A)}static getByteLength(A,i,I,s){return Hn(A,i,I,s)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?UA("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Vz(){let e=null,A=!1,i=null,I=null;function s(t,o){I=e.requestAnimationFrame(s),i(t,o)}return{start:function(){A!==!0&&i!==null&&e!==null&&(I=e.requestAnimationFrame(s),A=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(I),A=!1},setAnimationLoop:function(t){i=t},setContext:function(t){e=t}}}function IC(e){let A=new WeakMap;function i(h,f){let y=h.array,M=h.usage,g=y.byteLength,n=e.createBuffer();e.bindBuffer(f,n),e.bufferData(f,y,M),h.onUploadCallback();let E;if(y instanceof Float32Array)E=e.FLOAT;else if(typeof Float16Array<"u"&&y instanceof Float16Array)E=e.HALF_FLOAT;else if(y instanceof Uint16Array)h.isFloat16BufferAttribute?E=e.HALF_FLOAT:E=e.UNSIGNED_SHORT;else if(y instanceof Int16Array)E=e.SHORT;else if(y instanceof Uint32Array)E=e.UNSIGNED_INT;else if(y instanceof Int32Array)E=e.INT;else if(y instanceof Int8Array)E=e.BYTE;else if(y instanceof Uint8Array)E=e.UNSIGNED_BYTE;else if(y instanceof Uint8ClampedArray)E=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+y);return{buffer:n,type:E,bytesPerElement:y.BYTES_PER_ELEMENT,version:h.version,size:g}}function I(h,f,y){let M=f.array,g=f.updateRanges;if(e.bindBuffer(y,h),g.length===0)e.bufferSubData(y,0,M);else{g.sort((E,P)=>E.start-P.start);let n=0;for(let E=1;E<g.length;E++){let P=g[n],R=g[E];R.start<=P.start+P.count+1?P.count=Math.max(P.count,R.start+R.count-P.start):(++n,g[n]=R)}g.length=n+1;for(let E=0,P=g.length;E<P;E++){let R=g[E];e.bufferSubData(y,R.start*M.BYTES_PER_ELEMENT,M,R.start,R.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(h){return h.isInterleavedBufferAttribute&&(h=h.data),A.get(h)}function t(h){h.isInterleavedBufferAttribute&&(h=h.data);let f=A.get(h);f&&(e.deleteBuffer(f.buffer),A.delete(h))}function o(h,f){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let M=A.get(h);(!M||M.version<h.version)&&A.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let y=A.get(h);if(y===void 0)A.set(h,i(h,f));else if(y.version<h.version){if(y.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");I(y.buffer,h,f),y.version=h.version}}return{get:s,remove:t,update:o}}var eC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sC=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yC=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,MC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nC=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,EC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,PC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cC=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,HC=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zC=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,SC=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,RC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,CC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,QC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,BC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,JC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,vC=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wC=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,LC=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,GC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,aC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,UC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,DC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,KC="gl_FragColor = linearToOutputTexel( gl_FragColor );",kC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,FC=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,TC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,YC=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jC=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,NC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pC=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,OC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,VC=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,XC=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,ZC=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,WC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qC=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_C=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$C=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,AQ=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,iQ=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,IQ=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,eQ=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sQ=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tQ=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,oQ=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hQ=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fQ=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yQ=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,MQ=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nQ=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,EQ=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gQ=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,PQ=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cQ=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HQ=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zQ=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,SQ=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RQ=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,CQ=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QQ=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rQ=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,BQ=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xQ=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JQ=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vQ=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wQ=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LQ=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,GQ=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aQ=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UQ=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,DQ=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,KQ=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kQ=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,FQ=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TQ=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,YQ=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lQ=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jQ=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,NQ=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dQ=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,uQ=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bQ=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pQ=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,OQ=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mQ=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,VQ=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,XQ=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ZQ=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,WQ=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qQ=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_Q=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$Q=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ar=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ir=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ir=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,er=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sr=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tr=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,or=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hr=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fr=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yr=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Mr=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,nr=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Er=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,gr=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pr=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cr=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hr=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zr=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Sr=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rr=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cr=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qr=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rr=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Br=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xr=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Jr=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vr=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wr=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Lr=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gr=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ar=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ur=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Dr=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kr=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kr=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fr=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Tr=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oi={alphahash_fragment:eC,alphahash_pars_fragment:sC,alphamap_fragment:tC,alphamap_pars_fragment:oC,alphatest_fragment:hC,alphatest_pars_fragment:fC,aomap_fragment:yC,aomap_pars_fragment:MC,batching_pars_vertex:nC,batching_vertex:EC,begin_vertex:gC,beginnormal_vertex:PC,bsdfs:cC,iridescence_fragment:HC,bumpmap_pars_fragment:zC,clipping_planes_fragment:SC,clipping_planes_pars_fragment:RC,clipping_planes_pars_vertex:CC,clipping_planes_vertex:QC,color_fragment:rC,color_pars_fragment:BC,color_pars_vertex:xC,color_vertex:JC,common:vC,cube_uv_reflection_fragment:wC,defaultnormal_vertex:LC,displacementmap_pars_vertex:GC,displacementmap_vertex:aC,emissivemap_fragment:UC,emissivemap_pars_fragment:DC,colorspace_fragment:KC,colorspace_pars_fragment:kC,envmap_fragment:FC,envmap_common_pars_fragment:TC,envmap_pars_fragment:YC,envmap_pars_vertex:lC,envmap_physical_pars_fragment:ZC,envmap_vertex:jC,fog_vertex:NC,fog_pars_vertex:dC,fog_fragment:uC,fog_pars_fragment:bC,gradientmap_pars_fragment:pC,lightmap_pars_fragment:OC,lights_lambert_fragment:mC,lights_lambert_pars_fragment:VC,lights_pars_begin:XC,lights_toon_fragment:WC,lights_toon_pars_fragment:qC,lights_phong_fragment:_C,lights_phong_pars_fragment:$C,lights_physical_fragment:AQ,lights_physical_pars_fragment:iQ,lights_fragment_begin:IQ,lights_fragment_maps:eQ,lights_fragment_end:sQ,lightprobes_pars_fragment:tQ,logdepthbuf_fragment:oQ,logdepthbuf_pars_fragment:hQ,logdepthbuf_pars_vertex:fQ,logdepthbuf_vertex:yQ,map_fragment:MQ,map_pars_fragment:nQ,map_particle_fragment:EQ,map_particle_pars_fragment:gQ,metalnessmap_fragment:PQ,metalnessmap_pars_fragment:cQ,morphinstance_vertex:HQ,morphcolor_vertex:zQ,morphnormal_vertex:SQ,morphtarget_pars_vertex:RQ,morphtarget_vertex:CQ,normal_fragment_begin:QQ,normal_fragment_maps:rQ,normal_pars_fragment:BQ,normal_pars_vertex:xQ,normal_vertex:JQ,normalmap_pars_fragment:vQ,clearcoat_normal_fragment_begin:wQ,clearcoat_normal_fragment_maps:LQ,clearcoat_pars_fragment:GQ,iridescence_pars_fragment:aQ,opaque_fragment:UQ,packing:DQ,premultiplied_alpha_fragment:KQ,project_vertex:kQ,dithering_fragment:FQ,dithering_pars_fragment:TQ,roughnessmap_fragment:YQ,roughnessmap_pars_fragment:lQ,shadowmap_pars_fragment:jQ,shadowmap_pars_vertex:NQ,shadowmap_vertex:dQ,shadowmask_pars_fragment:uQ,skinbase_vertex:bQ,skinning_pars_vertex:pQ,skinning_vertex:OQ,skinnormal_vertex:mQ,specularmap_fragment:VQ,specularmap_pars_fragment:XQ,tonemapping_fragment:ZQ,tonemapping_pars_fragment:WQ,transmission_fragment:qQ,transmission_pars_fragment:_Q,uv_pars_fragment:$Q,uv_pars_vertex:Ar,uv_vertex:ir,worldpos_vertex:Ir,background_vert:er,background_frag:sr,backgroundCube_vert:tr,backgroundCube_frag:or,cube_vert:hr,cube_frag:fr,depth_vert:yr,depth_frag:Mr,distance_vert:nr,distance_frag:Er,equirect_vert:gr,equirect_frag:Pr,linedashed_vert:cr,linedashed_frag:Hr,meshbasic_vert:zr,meshbasic_frag:Sr,meshlambert_vert:Rr,meshlambert_frag:Cr,meshmatcap_vert:Qr,meshmatcap_frag:rr,meshnormal_vert:Br,meshnormal_frag:xr,meshphong_vert:Jr,meshphong_frag:vr,meshphysical_vert:wr,meshphysical_frag:Lr,meshtoon_vert:Gr,meshtoon_frag:ar,points_vert:Ur,points_frag:Dr,shadow_vert:Kr,shadow_frag:kr,sprite_vert:Fr,sprite_frag:Tr},kA={common:{diffuse:{value:new TA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ei},alphaMap:{value:null},alphaMapTransform:{value:new ei},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ei}},envmap:{envMap:{value:null},envMapRotation:{value:new ei},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ei}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ei}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ei},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ei},normalScale:{value:new cA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ei},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ei}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ei}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ei}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new TA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new TA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ei},alphaTest:{value:0},uvTransform:{value:new ei}},sprite:{diffuse:{value:new TA(16777215)},opacity:{value:1},center:{value:new cA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ei},alphaMap:{value:null},alphaMapTransform:{value:new ei},alphaTest:{value:0}}},xI={basic:{uniforms:S8([kA.common,kA.specularmap,kA.envmap,kA.aomap,kA.lightmap,kA.fog]),vertexShader:oi.meshbasic_vert,fragmentShader:oi.meshbasic_frag},lambert:{uniforms:S8([kA.common,kA.specularmap,kA.envmap,kA.aomap,kA.lightmap,kA.emissivemap,kA.bumpmap,kA.normalmap,kA.displacementmap,kA.fog,kA.lights,{emissive:{value:new TA(0)},envMapIntensity:{value:1}}]),vertexShader:oi.meshlambert_vert,fragmentShader:oi.meshlambert_frag},phong:{uniforms:S8([kA.common,kA.specularmap,kA.envmap,kA.aomap,kA.lightmap,kA.emissivemap,kA.bumpmap,kA.normalmap,kA.displacementmap,kA.fog,kA.lights,{emissive:{value:new TA(0)},specular:{value:new TA(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oi.meshphong_vert,fragmentShader:oi.meshphong_frag},standard:{uniforms:S8([kA.common,kA.envmap,kA.aomap,kA.lightmap,kA.emissivemap,kA.bumpmap,kA.normalmap,kA.displacementmap,kA.roughnessmap,kA.metalnessmap,kA.fog,kA.lights,{emissive:{value:new TA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oi.meshphysical_vert,fragmentShader:oi.meshphysical_frag},toon:{uniforms:S8([kA.common,kA.aomap,kA.lightmap,kA.emissivemap,kA.bumpmap,kA.normalmap,kA.displacementmap,kA.gradientmap,kA.fog,kA.lights,{emissive:{value:new TA(0)}}]),vertexShader:oi.meshtoon_vert,fragmentShader:oi.meshtoon_frag},matcap:{uniforms:S8([kA.common,kA.bumpmap,kA.normalmap,kA.displacementmap,kA.fog,{matcap:{value:null}}]),vertexShader:oi.meshmatcap_vert,fragmentShader:oi.meshmatcap_frag},points:{uniforms:S8([kA.points,kA.fog]),vertexShader:oi.points_vert,fragmentShader:oi.points_frag},dashed:{uniforms:S8([kA.common,kA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oi.linedashed_vert,fragmentShader:oi.linedashed_frag},depth:{uniforms:S8([kA.common,kA.displacementmap]),vertexShader:oi.depth_vert,fragmentShader:oi.depth_frag},normal:{uniforms:S8([kA.common,kA.bumpmap,kA.normalmap,kA.displacementmap,{opacity:{value:1}}]),vertexShader:oi.meshnormal_vert,fragmentShader:oi.meshnormal_frag},sprite:{uniforms:S8([kA.sprite,kA.fog]),vertexShader:oi.sprite_vert,fragmentShader:oi.sprite_frag},background:{uniforms:{uvTransform:{value:new ei},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oi.background_vert,fragmentShader:oi.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ei}},vertexShader:oi.backgroundCube_vert,fragmentShader:oi.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oi.cube_vert,fragmentShader:oi.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oi.equirect_vert,fragmentShader:oi.equirect_frag},distance:{uniforms:S8([kA.common,kA.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oi.distance_vert,fragmentShader:oi.distance_frag},shadow:{uniforms:S8([kA.lights,kA.fog,{color:{value:new TA(0)},opacity:{value:1}}]),vertexShader:oi.shadow_vert,fragmentShader:oi.shadow_frag}};xI.physical={uniforms:S8([xI.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ei},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ei},clearcoatNormalScale:{value:new cA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ei},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ei},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ei},sheen:{value:0},sheenColor:{value:new TA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ei},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ei},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ei},transmissionSamplerSize:{value:new cA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ei},attenuationDistance:{value:0},attenuationColor:{value:new TA(0)},specularColor:{value:new TA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ei},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ei},anisotropyVector:{value:new cA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ei}}]),vertexShader:oi.meshphysical_vert,fragmentShader:oi.meshphysical_frag};var zn={r:0,b:0,g:0},Yr=new $A,Xz=new ei;Xz.set(-1,0,0,0,1,0,0,0,1);function lr(e,A,i,I,s,t){let o=new TA(0),h=s===!0?0:1,f,y,M=null,g=0,n=null;function E(S){let r=S.isScene===!0?S.background:null;if(r&&r.isTexture){let z=S.backgroundBlurriness>0;r=A.get(r,z)}return r}function P(S){let r=!1,z=E(S);z===null?H(o,h):z&&z.isColor&&(H(z,1),r=!0);let B=e.xr.getEnvironmentBlendMode();B==="additive"?i.buffers.color.setClear(0,0,0,1,t):B==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,t),(e.autoClear||r)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function R(S,r){let z=E(r);z&&(z.isCubeTexture||z.mapping===Ns)?(y===void 0&&(y=new Ji(new Oe(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:ps(xI.backgroundCube.uniforms),vertexShader:xI.backgroundCube.vertexShader,fragmentShader:xI.backgroundCube.fragmentShader,side:z8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),y.geometry.deleteAttribute("normal"),y.geometry.deleteAttribute("uv"),y.onBeforeRender=function(B,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(y.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),I.update(y)),y.material.uniforms.envMap.value=z,y.material.uniforms.backgroundBlurriness.value=r.backgroundBlurriness,y.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,y.material.uniforms.backgroundRotation.value.setFromMatrix4(Yr.makeRotationFromEuler(r.backgroundRotation)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&y.material.uniforms.backgroundRotation.value.premultiply(Xz),y.material.toneMapped=yi.getTransfer(z.colorSpace)!==ci,(M!==z||g!==z.version||n!==e.toneMapping)&&(y.material.needsUpdate=!0,M=z,g=z.version,n=e.toneMapping),y.layers.enableAll(),S.unshift(y,y.geometry,y.material,0,0,null)):z&&z.isTexture&&(f===void 0&&(f=new Ji(new SI(2,2),new Xi({name:"BackgroundMaterial",uniforms:ps(xI.background.uniforms),vertexShader:xI.background.vertexShader,fragmentShader:xI.background.fragmentShader,side:iI,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),I.update(f)),f.material.uniforms.t2D.value=z,f.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,f.material.toneMapped=yi.getTransfer(z.colorSpace)!==ci,z.matrixAutoUpdate===!0&&z.updateMatrix(),f.material.uniforms.uvTransform.value.copy(z.matrix),(M!==z||g!==z.version||n!==e.toneMapping)&&(f.material.needsUpdate=!0,M=z,g=z.version,n=e.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null))}function H(S,r){S.getRGB(zn,lg(e)),i.buffers.color.setClear(zn.r,zn.g,zn.b,r,t)}function c(){y!==void 0&&(y.geometry.dispose(),y.material.dispose(),y=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,r=1){o.set(S),h=r,H(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(S){h=S,H(o,h)},render:P,addToRenderList:R,dispose:c}}function jr(e,A){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),I={},s=n(null),t=s,o=!1;function h(G,a,F,D,T){let Y=!1,b=g(G,D,F,a);t!==b&&(t=b,y(t.object)),Y=E(G,D,F,T),Y&&P(G,D,F,T),T!==null&&A.update(T,e.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,z(G,a,F,D),T!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,A.get(T).buffer))}function f(){return e.createVertexArray()}function y(G){return e.bindVertexArray(G)}function M(G){return e.deleteVertexArray(G)}function g(G,a,F,D){let T=D.wireframe===!0,Y=I[a.id];Y===void 0&&(Y={},I[a.id]=Y);let b=G.isInstancedMesh===!0?G.id:0,eA=Y[b];eA===void 0&&(eA={},Y[b]=eA);let X=eA[F.id];X===void 0&&(X={},eA[F.id]=X);let hA=X[T];return hA===void 0&&(hA=n(f()),X[T]=hA),hA}function n(G){let a=[],F=[],D=[];for(let T=0;T<i;T++)a[T]=0,F[T]=0,D[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:a,enabledAttributes:F,attributeDivisors:D,object:G,attributes:{},index:null}}function E(G,a,F,D){let T=t.attributes,Y=a.attributes,b=0,eA=F.getAttributes();for(let X in eA)if(eA[X].location>=0){let sA=T[X],yA=Y[X];if(yA===void 0&&(X==="instanceMatrix"&&G.instanceMatrix&&(yA=G.instanceMatrix),X==="instanceColor"&&G.instanceColor&&(yA=G.instanceColor)),sA===void 0||sA.attribute!==yA||yA&&sA.data!==yA.data)return!0;b++}return t.attributesNum!==b||t.index!==D}function P(G,a,F,D){let T={},Y=a.attributes,b=0,eA=F.getAttributes();for(let X in eA)if(eA[X].location>=0){let sA=Y[X];sA===void 0&&(X==="instanceMatrix"&&G.instanceMatrix&&(sA=G.instanceMatrix),X==="instanceColor"&&G.instanceColor&&(sA=G.instanceColor));let yA={};yA.attribute=sA,sA&&sA.data&&(yA.data=sA.data),T[X]=yA,b++}t.attributes=T,t.attributesNum=b,t.index=D}function R(){let G=t.newAttributes;for(let a=0,F=G.length;a<F;a++)G[a]=0}function H(G){c(G,0)}function c(G,a){let F=t.newAttributes,D=t.enabledAttributes,T=t.attributeDivisors;F[G]=1,D[G]===0&&(e.enableVertexAttribArray(G),D[G]=1),T[G]!==a&&(e.vertexAttribDivisor(G,a),T[G]=a)}function S(){let G=t.newAttributes,a=t.enabledAttributes;for(let F=0,D=a.length;F<D;F++)a[F]!==G[F]&&(e.disableVertexAttribArray(F),a[F]=0)}function r(G,a,F,D,T,Y,b){b===!0?e.vertexAttribIPointer(G,a,F,T,Y):e.vertexAttribPointer(G,a,F,D,T,Y)}function z(G,a,F,D){R();let T=D.attributes,Y=F.getAttributes(),b=a.defaultAttributeValues;for(let eA in Y){let X=Y[eA];if(X.location>=0){let hA=T[eA];if(hA===void 0&&(eA==="instanceMatrix"&&G.instanceMatrix&&(hA=G.instanceMatrix),eA==="instanceColor"&&G.instanceColor&&(hA=G.instanceColor)),hA!==void 0){let sA=hA.normalized,yA=hA.itemSize,EA=A.get(hA);if(EA===void 0)continue;let jA=EA.buffer,GA=EA.type,xA=EA.bytesPerElement,Z=GA===e.INT||GA===e.UNSIGNED_INT||hA.gpuType===Nh;if(hA.isInterleavedBufferAttribute){let p=hA.data,CA=p.stride,BA=hA.offset;if(p.isInstancedInterleavedBuffer){for(let vA=0;vA<X.locationSize;vA++)c(X.location+vA,p.meshPerAttribute);G.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=p.meshPerAttribute*p.count)}else for(let vA=0;vA<X.locationSize;vA++)H(X.location+vA);e.bindBuffer(e.ARRAY_BUFFER,jA);for(let vA=0;vA<X.locationSize;vA++)r(X.location+vA,yA/X.locationSize,GA,sA,CA*xA,(BA+yA/X.locationSize*vA)*xA,Z)}else{if(hA.isInstancedBufferAttribute){for(let p=0;p<X.locationSize;p++)c(X.location+p,hA.meshPerAttribute);G.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=hA.meshPerAttribute*hA.count)}else for(let p=0;p<X.locationSize;p++)H(X.location+p);e.bindBuffer(e.ARRAY_BUFFER,jA);for(let p=0;p<X.locationSize;p++)r(X.location+p,yA/X.locationSize,GA,sA,yA*xA,yA/X.locationSize*p*xA,Z)}}else if(b!==void 0){let sA=b[eA];if(sA!==void 0)switch(sA.length){case 2:e.vertexAttrib2fv(X.location,sA);break;case 3:e.vertexAttrib3fv(X.location,sA);break;case 4:e.vertexAttrib4fv(X.location,sA);break;default:e.vertexAttrib1fv(X.location,sA)}}}}S()}function B(){x();for(let G in I){let a=I[G];for(let F in a){let D=a[F];for(let T in D){let Y=D[T];for(let b in Y)M(Y[b].object),delete Y[b];delete D[T]}}delete I[G]}}function C(G){if(I[G.id]===void 0)return;let a=I[G.id];for(let F in a){let D=a[F];for(let T in D){let Y=D[T];for(let b in Y)M(Y[b].object),delete Y[b];delete D[T]}}delete I[G.id]}function v(G){for(let a in I){let F=I[a];for(let D in F){let T=F[D];if(T[G.id]===void 0)continue;let Y=T[G.id];for(let b in Y)M(Y[b].object),delete Y[b];delete T[G.id]}}}function Q(G){for(let a in I){let F=I[a],D=G.isInstancedMesh===!0?G.id:0,T=F[D];if(T!==void 0){for(let Y in T){let b=T[Y];for(let eA in b)M(b[eA].object),delete b[eA];delete T[Y]}delete F[D],Object.keys(F).length===0&&delete I[a]}}}function x(){w(),o=!0,t!==s&&(t=s,y(t.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:h,reset:x,resetDefaultState:w,dispose:B,releaseStatesOfGeometry:C,releaseStatesOfObject:Q,releaseStatesOfProgram:v,initAttributes:R,enableAttribute:H,disableUnusedAttributes:S}}function Nr(e,A,i){let I;function s(f){I=f}function t(f,y){e.drawArrays(I,f,y),i.update(y,I,1)}function o(f,y,M){M!==0&&(e.drawArraysInstanced(I,f,y,M),i.update(y,I,M))}function h(f,y,M){if(M===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(I,f,0,y,0,M);let n=0;for(let E=0;E<M;E++)n+=y[E];i.update(n,I,1)}this.setMode=s,this.render=t,this.renderInstances=o,this.renderMultiDraw=h}function dr(e,A,i,I){let s;function t(){if(s!==void 0)return s;if(A.has("EXT_texture_filter_anisotropic")===!0){let v=A.get("EXT_texture_filter_anisotropic");s=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==I8&&I.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(v){let Q=v===eI&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(v!==v8&&v!==H8&&!Q&&I.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function f(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let y=i.precision!==void 0?i.precision:"highp",M=f(y);M!==y&&(UA("WebGLRenderer:",y,"not supported, using",M,"instead."),y=M);let g=i.logarithmicDepthBuffer===!0,n=i.reversedDepthBuffer===!0&&A.has("EXT_clip_control");i.reversedDepthBuffer===!0&&n===!1&&UA("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let E=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),P=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_TEXTURE_SIZE),H=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),r=e.getParameter(e.MAX_VARYING_VECTORS),z=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),B=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:t,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:h,precision:y,logarithmicDepthBuffer:g,reversedDepthBuffer:n,maxTextures:E,maxVertexTextures:P,maxTextureSize:R,maxCubemapSize:H,maxAttributes:c,maxVertexUniforms:S,maxVaryings:r,maxFragmentUniforms:z,maxSamples:B,samples:C}}function ur(e){let A=this,i=null,I=0,s=!1,t=!1,o=new W8,h=new ei,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(g,n){let E=g.length!==0||n||I!==0||s;return s=n,I=g.length,E},this.beginShadows=function(){t=!0,M(null)},this.endShadows=function(){t=!1},this.setGlobalState=function(g,n){i=M(g,n,0)},this.setState=function(g,n,E){let P=g.clippingPlanes,R=g.clipIntersection,H=g.clipShadows,c=e.get(g);if(!s||P===null||P.length===0||t&&!H)t?M(null):y();else{let S=t?0:I,r=S*4,z=c.clippingState||null;f.value=z,z=M(P,n,r,E);for(let B=0;B!==r;++B)z[B]=i[B];c.clippingState=z,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=S}};function y(){f.value!==i&&(f.value=i,f.needsUpdate=I>0),A.numPlanes=I,A.numIntersection=0}function M(g,n,E,P){let R=g!==null?g.length:0,H=null;if(R!==0){if(H=f.value,P!==!0||H===null){let c=E+R*4,S=n.matrixWorldInverse;h.getNormalMatrix(S),(H===null||H.length<c)&&(H=new Float32Array(c));for(let r=0,z=E;r!==R;++r,z+=4)o.copy(g[r]).applyMatrix4(S,h),o.normal.toArray(H,z),H[z+3]=o.constant}f.value=H,f.needsUpdate=!0}return A.numPlanes=R,A.numIntersection=0,H}}var Uo=4,br=6,pr=20,Or=256,wf=new CI,vz=new TA,bg=null,pg=0,Og=0,mg=!1,mr=new k,Os=new k,af=class{constructor(A){this._renderer=A,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(A,i=0,I=.1,s=100,t={}){let{size:o=256,position:h=mr}=t;bg=this._renderer.getRenderTarget(),pg=this._renderer.getActiveCubeFace(),Og=this._renderer.getActiveMipmapLevel(),mg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(A,I,s,f,h),i>0&&this._blur(f,0,0,i),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(A,i=null){return this._fromTexture(A,i)}fromCubemap(A,i=null){return this._fromTexture(A,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gz(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lz(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(A){this._lodMax=Math.floor(Math.log2(A)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let A=0;A<this._lodMeshes.length;A++)this._lodMeshes[A].geometry.dispose()}_cleanup(A){this._renderer.setRenderTarget(bg,pg,Og),this._renderer.xr.enabled=mg,A.scissorTest=!1,ao(A,0,0,A.width,A.height)}_fromTexture(A,i){A.mapping===rI||A.mapping===ye?this._setSize(A.image.length===0?16:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4),bg=this._renderer.getRenderTarget(),pg=this._renderer.getActiveCubeFace(),Og=this._renderer.getActiveMipmapLevel(),mg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let I=i||this._allocateTargets();return this._textureToCubeUV(A,I),this._applyPMREM(I),this._cleanup(I),I}_allocateTargets(){let A=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,I={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:eI,format:I8,colorSpace:Ne,depthBuffer:!1},s=wz(A,i,I);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==A||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wz(A,i,I);let{_lodMax:t}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Vr(t)),this._blurMaterial=Zr(t,A,i),this._ggxMaterial=Xr(t,A,i)}return s}_compileMaterial(A){let i=new Ji(new si,A);this._renderer.compile(i,wf)}_sceneToCubeUV(A,i,I,s,t){let f=new Oi(90,1,i,I),y=[1,-1,1,1,1,1],M=[1,1,1,-1,-1,-1],g=this._renderer,n=g.autoClear,E=g.toneMapping;g.getClearColor(vz),g.toneMapping=II,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(s),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ji(new Oe,new cI({name:"PMREM.Background",side:z8,depthWrite:!1,depthTest:!1})));let R=this._backgroundBox,H=R.material,c=!1,S=A.background;S?S.isColor&&(H.color.copy(S),A.background=null,c=!0):(H.color.copy(vz),c=!0);for(let r=0;r<6;r++){let z=r%3;z===0?(f.up.set(0,y[r],0),f.position.set(t.x,t.y,t.z),f.lookAt(t.x+M[r],t.y,t.z)):z===1?(f.up.set(0,0,y[r]),f.position.set(t.x,t.y,t.z),f.lookAt(t.x,t.y+M[r],t.z)):(f.up.set(0,y[r],0),f.position.set(t.x,t.y,t.z),f.lookAt(t.x,t.y,t.z+M[r]));let B=this._cubeSize;ao(s,z*B,r>2?B:0,B,B),g.setRenderTarget(s),c&&g.render(R,f),g.render(A,f)}g.toneMapping=E,g.autoClear=n,A.background=S}_textureToCubeUV(A,i){let I=this._renderer,s=A.mapping===rI||A.mapping===ye;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gz()),this._cubemapMaterial.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lz());let t=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=t;let h=t.uniforms;h.envMap.value=A;let f=this._cubeSize;ao(i,0,0,3*f,2*f),I.setRenderTarget(i),I.render(o,wf)}_applyPMREM(A){let i=this._renderer,I=i.autoClear;i.autoClear=!1;let s=this._lodMeshes.length;for(let t=1;t<s;t++)this._applyGGXFilter(A,t-1,t);i.autoClear=I}_applyGGXFilter(A,i,I){let s=this._renderer,t=this._pingPongRenderTarget,o=this._ggxMaterial,h=this._lodMeshes[I];h.material=o;let f=o.uniforms,y=I/(this._lodMeshes.length-1),M=i/(this._lodMeshes.length-1),g=Math.sqrt(y*y-M*M),n=y*1.25,E=g*n,{_lodMax:P}=this,R=this._sizeLods[I],H=3*R*(I>P-Uo?I-P+Uo:0),c=4*(this._cubeSize-R);f.envMap.value=A.texture,f.roughness.value=E,f.mipInt.value=P-i,ao(t,H,c,3*R,2*R),s.setRenderTarget(t),s.render(h,wf),f.envMap.value=t.texture,f.roughness.value=0,f.mipInt.value=P-I,ao(A,H,c,3*R,2*R),s.setRenderTarget(A),s.render(h,wf)}_blur(A,i,I,s){let t=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(A,t,i,I,o),this._blurPass(t,A,I,I,o)}_blurPass(A,i,I,s,t){let o=this._renderer,h=this._blurMaterial,f=this._lodMeshes[s];f.material=h;let y=h.uniforms;y.envMap.value=A.texture,y.sigma.value=t,y.mipInt.value=this._lodMax-I;let M=this._sizeLods[s],g=3*M*(s>this._lodMax-Uo?s-this._lodMax+Uo:0),n=4*(this._cubeSize-M);ao(i,g,n,3*M,2*M),o.setRenderTarget(i),o.render(f,wf)}};function Vr(e){let A=[],i=[],I=e,s=e-Uo+1+br;for(let t=0;t<s;t++){let o=Math.pow(2,I);A.push(o);let h=1/(o-2),f=-h,y=1+h,M=[f,f,y,f,y,y,f,f,y,y,f,y],g=6,n=6,E=3,P=new Float32Array(E*n*g),R=new Float32Array(E*n*g);for(let c=0;c<g;c++){let S=c%3*2/3-1,r=c>2?0:-1,z=[S,r,0,S+2/3,r,0,S+2/3,r+1,0,S,r,0,S+2/3,r+1,0,S,r+1,0];P.set(z,E*n*c);for(let B=0;B<n;B++){let C=M[B*2]*2-1,v=M[B*2+1]*2-1;c===0?Os.set(1,v,C):c===1?Os.set(-C,1,-v):c===2?Os.set(-C,v,1):c===3?Os.set(-1,v,-C):c===4?Os.set(-C,-1,v):Os.set(C,v,-1),Os.toArray(R,(c*n+B)*E)}}let H=new si;H.setAttribute("position",new Si(P,E)),H.setAttribute("outputDirection",new Si(R,E)),i.push(new Ji(H,null)),I>Uo&&I--}return{lodMeshes:i,sizeLods:A}}function wz(e,A,i){let I=new ji(e,A,i);return I.texture.mapping=Ns,I.texture.name="PMREM.cubeUv",I.scissorTest=!0,I}function ao(e,A,i,I,s){e.viewport.set(A,i,I,s),e.scissor.set(A,i,I,s)}function Xr(e,A,i){return new Xi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Or,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Rn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:QI,depthTest:!1,depthWrite:!1})}function Zr(e,A,i){return new Xi({name:"SphericalGaussianBlur",defines:{SAMPLES:pr,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Rn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:QI,depthTest:!1,depthWrite:!1})}function Lz(){return new Xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:QI,depthTest:!1,depthWrite:!1})}function Gz(){return new Xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:QI,depthTest:!1,depthWrite:!1})}function Rn(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Uf=class extends ji{constructor(A=1,i={}){super(A,A,i),this.isWebGLCubeRenderTarget=!0;let I={width:A,height:A,depth:1},s=[I,I,I,I,I,I];this.texture=new pe(s),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(A,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;let I={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Oe(5,5,5),t=new Xi({name:"CubemapFromEquirect",uniforms:ps(I.uniforms),vertexShader:I.vertexShader,fragmentShader:I.fragmentShader,side:z8,blending:QI});t.uniforms.tEquirect.value=i;let o=new Ji(s,t),h=i.minFilter;return i.minFilter===BI&&(i.minFilter=ri),new Dh(1,10,this).update(A,o),i.minFilter=h,o.geometry.dispose(),o.material.dispose(),this}clear(A,i=!0,I=!0,s=!0){let t=A.getRenderTarget();for(let o=0;o<6;o++)A.setRenderTarget(this,o),A.clear(i,I,s);A.setRenderTarget(t)}};function Wr(e){let A=new WeakMap,i=new WeakMap,I=null;function s(n,E=!1){return n==null?null:E?o(n):t(n)}function t(n){if(n&&n.isTexture){let E=n.mapping;if(E===Co||E===Qo)if(A.has(n)){let P=A.get(n).texture;return h(P,n.mapping)}else{let P=n.image;if(P&&P.height>0){let R=new Uf(P.height);return R.fromEquirectangularTexture(e,n),A.set(n,R),n.addEventListener("dispose",y),h(R.texture,n.mapping)}else return null}}return n}function o(n){if(n&&n.isTexture){let E=n.mapping,P=E===Co||E===Qo,R=E===rI||E===ye;if(P||R){let H=i.get(n),c=H!==void 0?H.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==c)return I===null&&(I=new af(e)),H=P?I.fromEquirectangular(n,H):I.fromCubemap(n,H),H.texture.pmremVersion=n.pmremVersion,i.set(n,H),H.texture;if(H!==void 0)return H.texture;{let S=n.image;return P&&S&&S.height>0||R&&S&&f(S)?(I===null&&(I=new af(e)),H=P?I.fromEquirectangular(n):I.fromCubemap(n),H.texture.pmremVersion=n.pmremVersion,i.set(n,H),n.addEventListener("dispose",M),H.texture):null}}}return n}function h(n,E){return E===Co?n.mapping=rI:E===Qo&&(n.mapping=ye),n}function f(n){let E=0,P=6;for(let R=0;R<P;R++)n[R]!==void 0&&E++;return E===P}function y(n){let E=n.target;E.removeEventListener("dispose",y);let P=A.get(E);P!==void 0&&(A.delete(E),P.dispose())}function M(n){let E=n.target;E.removeEventListener("dispose",M);let P=i.get(E);P!==void 0&&(i.delete(E),P.dispose())}function g(){A=new WeakMap,i=new WeakMap,I!==null&&(I.dispose(),I=null)}return{get:s,dispose:g}}function qr(e){let A={};function i(I){if(A[I]!==void 0)return A[I];let s=e.getExtension(I);return A[I]=s,s}return{has:function(I){return i(I)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(I){let s=i(I);return s===null&&kI("WebGLRenderer: "+I+" extension not supported."),s}}}function _r(e,A,i,I){let s={},t=new WeakMap;function o(g){let n=g.target;n.index!==null&&A.remove(n.index);for(let P in n.attributes)A.remove(n.attributes[P]);n.removeEventListener("dispose",o),delete s[n.id];let E=t.get(n);E&&(A.remove(E),t.delete(n)),I.releaseStatesOfGeometry(n),n.isInstancedBufferGeometry===!0&&delete n._maxInstanceCount,i.memory.geometries--}function h(g,n){return s[n.id]===!0||(n.addEventListener("dispose",o),s[n.id]=!0,i.memory.geometries++),n}function f(g){let n=g.attributes;for(let E in n)A.update(n[E],e.ARRAY_BUFFER)}function y(g){let n=[],E=g.index,P=g.attributes.position,R=0;if(P===void 0)return;if(E!==null){let S=E.array;R=E.version;for(let r=0,z=S.length;r<z;r+=3){let B=S[r+0],C=S[r+1],v=S[r+2];n.push(B,C,C,v,v,B)}}else{let S=P.array;R=P.version;for(let r=0,z=S.length/3-1;r<z;r+=3){let B=r+0,C=r+1,v=r+2;n.push(B,C,C,v,v,B)}}let H=new(P.count>=65535?mt:Ot)(n,1);H.version=R;let c=t.get(g);c&&A.remove(c),t.set(g,H)}function M(g){let n=t.get(g);if(n){let E=g.index;E!==null&&n.version<E.version&&y(g)}else y(g);return t.get(g)}return{get:h,update:f,getWireframeAttribute:M}}function $r(e,A,i){let I;function s(g){I=g}let t,o;function h(g){t=g.type,o=g.bytesPerElement}function f(g,n){e.drawElements(I,n,t,g*o),i.update(n,I,1)}function y(g,n,E){E!==0&&(e.drawElementsInstanced(I,n,t,g*o,E),i.update(n,I,E))}function M(g,n,E){if(E===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(I,n,0,t,g,0,E);let R=0;for(let H=0;H<E;H++)R+=n[H];i.update(R,I,1)}this.setMode=s,this.setIndex=h,this.render=f,this.renderInstances=y,this.renderMultiDraw=M}function AB(e){let A={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function I(t,o,h){switch(i.calls++,o){case e.TRIANGLES:i.triangles+=h*(t/3);break;case e.LINES:i.lines+=h*(t/2);break;case e.LINE_STRIP:i.lines+=h*(t-1);break;case e.LINE_LOOP:i.lines+=h*t;break;case e.POINTS:i.points+=h*t;break;default:ZA("WebGLInfo: Unknown draw mode:",o);break}}function s(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:A,render:i,programs:null,autoReset:!0,reset:s,update:I}}function iB(e,A,i){let I=new WeakMap,s=new Ri;function t(o,h,f){let y=o.morphTargetInfluences,M=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=M!==void 0?M.length:0,n=I.get(h);if(n===void 0||n.count!==g){let x=function(){v.dispose(),I.delete(h),h.removeEventListener("dispose",x)};n!==void 0&&n.texture.dispose();let E=h.morphAttributes.position!==void 0,P=h.morphAttributes.normal!==void 0,R=h.morphAttributes.color!==void 0,H=h.morphAttributes.position||[],c=h.morphAttributes.normal||[],S=h.morphAttributes.color||[],r=0;E===!0&&(r=1),P===!0&&(r=2),R===!0&&(r=3);let z=h.attributes.position.count*r,B=1;z>A.maxTextureSize&&(B=Math.ceil(z/A.maxTextureSize),z=A.maxTextureSize);let C=new Float32Array(z*B*4*g),v=new ws(C,z,B,g);v.type=H8,v.needsUpdate=!0;let Q=r*4;for(let w=0;w<g;w++){let G=H[w],a=c[w],F=S[w],D=z*B*4*w;for(let T=0;T<G.count;T++){let Y=T*Q;E===!0&&(s.fromBufferAttribute(G,T),C[D+Y+0]=s.x,C[D+Y+1]=s.y,C[D+Y+2]=s.z,C[D+Y+3]=0),P===!0&&(s.fromBufferAttribute(a,T),C[D+Y+4]=s.x,C[D+Y+5]=s.y,C[D+Y+6]=s.z,C[D+Y+7]=0),R===!0&&(s.fromBufferAttribute(F,T),C[D+Y+8]=s.x,C[D+Y+9]=s.y,C[D+Y+10]=s.z,C[D+Y+11]=F.itemSize===4?s.w:1)}}n={count:g,texture:v,size:new cA(z,B)},I.set(h,n),h.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(e,"morphTexture",o.morphTexture,i);else{let E=0;for(let R=0;R<y.length;R++)E+=y[R];let P=h.morphTargetsRelative?1:1-E;f.getUniforms().setValue(e,"morphTargetBaseInfluence",P),f.getUniforms().setValue(e,"morphTargetInfluences",y)}f.getUniforms().setValue(e,"morphTargetsTexture",n.texture,i),f.getUniforms().setValue(e,"morphTargetsTextureSize",n.size)}return{update:t}}function IB(e,A,i,I,s){let t=new WeakMap;function o(y){let M=s.render.frame,g=y.geometry,n=A.get(y,g);if(t.get(n)!==M&&(A.update(n),t.set(n,M)),y.isInstancedMesh&&(y.hasEventListener("dispose",f)===!1&&y.addEventListener("dispose",f),t.get(y)!==M&&(i.update(y.instanceMatrix,e.ARRAY_BUFFER),y.instanceColor!==null&&i.update(y.instanceColor,e.ARRAY_BUFFER),t.set(y,M))),y.isSkinnedMesh){let E=y.skeleton;t.get(E)!==M&&(E.update(),t.set(E,M))}return n}function h(){t=new WeakMap}function f(y){let M=y.target;M.removeEventListener("dispose",f),I.releaseStatesOfObject(M),i.remove(M.instanceMatrix),M.instanceColor!==null&&i.remove(M.instanceColor)}return{update:o,dispose:h}}var eB={[$M]:"LINEAR_TONE_MAPPING",[An]:"REINHARD_TONE_MAPPING",[In]:"CINEON_TONE_MAPPING",[en]:"ACES_FILMIC_TONE_MAPPING",[tn]:"AGX_TONE_MAPPING",[on]:"NEUTRAL_TONE_MAPPING",[sn]:"CUSTOM_TONE_MAPPING"};function sB(e,A,i,I,s,t){let o=new ji(A,i,{type:e,depthBuffer:s,stencilBuffer:t,samples:I?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,f=null,y=new si;y.setAttribute("position",new NA([-1,3,0,-1,-1,0,3,-1,0],3)),y.setAttribute("uv",new NA([0,2,0,0,2,0],2));let M=new fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new Ji(y,M),n=new CI(-1,1,1,-1,0,1),E=null,P=null,R=!1,H,c=null,S=[],r=!1;this.setSize=function(z,B){o.setSize(z,B),h!==null&&h.setSize(z,B),f!==null&&f.setSize(z,B);for(let C=0;C<S.length;C++){let v=S[C];v.setSize&&v.setSize(z,B)}},this.setEffects=function(z){S=z,r=S.length>0&&S[0].isRenderPass===!0;let B=o.width,C=o.height;S.length>0&&h===null&&(h=new ji(B,C,{type:eI,depthBuffer:!1,stencilBuffer:!1}),f=new ji(B,C,{type:eI,depthBuffer:!1,stencilBuffer:!1}));for(let v=0;v<S.length;v++){let Q=S[v];Q.setSize&&Q.setSize(B,C)}},this.begin=function(z,B){if(R||z.toneMapping===II&&S.length===0)return!1;if(c=B,B!==null){let C=B.width,v=B.height;(o.width!==C||o.height!==v)&&this.setSize(C,v)}return r===!1&&z.setRenderTarget(o),H=z.toneMapping,z.toneMapping=II,!0},this.hasRenderPass=function(){return r},this.end=function(z,B){z.toneMapping=H,R=!0;let C=o,v=h;for(let Q=0;Q<S.length;Q++){let x=S[Q];x.enabled!==!1&&(x.render(z,v,C,B),x.needsSwap!==!1&&(C=v,v=v===h?f:h))}if(E!==z.outputColorSpace||P!==z.toneMapping){E=z.outputColorSpace,P=z.toneMapping,M.defines={},yi.getTransfer(E)===ci&&(M.defines.SRGB_TRANSFER="");let Q=eB[P];Q&&(M.defines[Q]=""),M.needsUpdate=!0}M.uniforms.tDiffuse.value=C.texture,z.setRenderTarget(c),z.render(g,n),c=null,R=!1},this.isCompositing=function(){return R},this.dispose=function(){o.dispose(),h!==null&&h.dispose(),f!==null&&f.dispose(),y.dispose(),M.dispose()}}var Zz=new Di,Zg=new zI(1,1),Wz=new ws,qz=new Ie,_z=new pe,az=[],Uz=[],Dz=new Float32Array(16),Kz=new Float32Array(9),kz=new Float32Array(4);function Ko(e,A,i){let I=e[0];if(I<=0||I>0)return e;let s=A*i,t=az[s];if(t===void 0&&(t=new Float32Array(s),az[s]=t),A!==0){I.toArray(t,0);for(let o=1,h=0;o!==A;++o)h+=i,e[o].toArray(t,h)}return t}function _i(e,A){if(e.length!==A.length)return!1;for(let i=0,I=e.length;i<I;i++)if(e[i]!==A[i])return!1;return!0}function $i(e,A){for(let i=0,I=A.length;i<I;i++)e[i]=A[i]}function Cn(e,A){let i=Uz[A];i===void 0&&(i=new Int32Array(A),Uz[A]=i);for(let I=0;I!==A;++I)i[I]=e.allocateTextureUnit();return i}function tB(e,A){let i=this.cache;i[0]!==A&&(e.uniform1f(this.addr,A),i[0]=A)}function oB(e,A){let i=this.cache;if(A.x!==void 0)(i[0]!==A.x||i[1]!==A.y)&&(e.uniform2f(this.addr,A.x,A.y),i[0]=A.x,i[1]=A.y);else{if(_i(i,A))return;e.uniform2fv(this.addr,A),$i(i,A)}}function hB(e,A){let i=this.cache;if(A.x!==void 0)(i[0]!==A.x||i[1]!==A.y||i[2]!==A.z)&&(e.uniform3f(this.addr,A.x,A.y,A.z),i[0]=A.x,i[1]=A.y,i[2]=A.z);else if(A.r!==void 0)(i[0]!==A.r||i[1]!==A.g||i[2]!==A.b)&&(e.uniform3f(this.addr,A.r,A.g,A.b),i[0]=A.r,i[1]=A.g,i[2]=A.b);else{if(_i(i,A))return;e.uniform3fv(this.addr,A),$i(i,A)}}function fB(e,A){let i=this.cache;if(A.x!==void 0)(i[0]!==A.x||i[1]!==A.y||i[2]!==A.z||i[3]!==A.w)&&(e.uniform4f(this.addr,A.x,A.y,A.z,A.w),i[0]=A.x,i[1]=A.y,i[2]=A.z,i[3]=A.w);else{if(_i(i,A))return;e.uniform4fv(this.addr,A),$i(i,A)}}function yB(e,A){let i=this.cache,I=A.elements;if(I===void 0){if(_i(i,A))return;e.uniformMatrix2fv(this.addr,!1,A),$i(i,A)}else{if(_i(i,I))return;kz.set(I),e.uniformMatrix2fv(this.addr,!1,kz),$i(i,I)}}function MB(e,A){let i=this.cache,I=A.elements;if(I===void 0){if(_i(i,A))return;e.uniformMatrix3fv(this.addr,!1,A),$i(i,A)}else{if(_i(i,I))return;Kz.set(I),e.uniformMatrix3fv(this.addr,!1,Kz),$i(i,I)}}function nB(e,A){let i=this.cache,I=A.elements;if(I===void 0){if(_i(i,A))return;e.uniformMatrix4fv(this.addr,!1,A),$i(i,A)}else{if(_i(i,I))return;Dz.set(I),e.uniformMatrix4fv(this.addr,!1,Dz),$i(i,I)}}function EB(e,A){let i=this.cache;i[0]!==A&&(e.uniform1i(this.addr,A),i[0]=A)}function gB(e,A){let i=this.cache;if(A.x!==void 0)(i[0]!==A.x||i[1]!==A.y)&&(e.uniform2i(this.addr,A.x,A.y),i[0]=A.x,i[1]=A.y);else{if(_i(i,A))return;e.uniform2iv(this.addr,A),$i(i,A)}}function PB(e,A){let i=this.cache;if(A.x!==void 0)(i[0]!==A.x||i[1]!==A.y||i[2]!==A.z)&&(e.uniform3i(this.addr,A.x,A.y,A.z),i[0]=A.x,i[1]=A.y,i[2]=A.z);else{if(_i(i,A))return;e.uniform3iv(this.addr,A),$i(i,A)}}function cB(e,A){let i=this.cache;if(A.x!==void 0)(i[0]!==A.x||i[1]!==A.y||i[2]!==A.z||i[3]!==A.w)&&(e.uniform4i(this.addr,A.x,A.y,A.z,A.w),i[0]=A.x,i[1]=A.y,i[2]=A.z,i[3]=A.w);else{if(_i(i,A))return;e.uniform4iv(this.addr,A),$i(i,A)}}function HB(e,A){let i=this.cache;i[0]!==A&&(e.uniform1ui(this.addr,A),i[0]=A)}function zB(e,A){let i=this.cache;if(A.x!==void 0)(i[0]!==A.x||i[1]!==A.y)&&(e.uniform2ui(this.addr,A.x,A.y),i[0]=A.x,i[1]=A.y);else{if(_i(i,A))return;e.uniform2uiv(this.addr,A),$i(i,A)}}function SB(e,A){let i=this.cache;if(A.x!==void 0)(i[0]!==A.x||i[1]!==A.y||i[2]!==A.z)&&(e.uniform3ui(this.addr,A.x,A.y,A.z),i[0]=A.x,i[1]=A.y,i[2]=A.z);else{if(_i(i,A))return;e.uniform3uiv(this.addr,A),$i(i,A)}}function RB(e,A){let i=this.cache;if(A.x!==void 0)(i[0]!==A.x||i[1]!==A.y||i[2]!==A.z||i[3]!==A.w)&&(e.uniform4ui(this.addr,A.x,A.y,A.z,A.w),i[0]=A.x,i[1]=A.y,i[2]=A.z,i[3]=A.w);else{if(_i(i,A))return;e.uniform4uiv(this.addr,A),$i(i,A)}}function CB(e,A,i){let I=this.cache,s=i.allocateTextureUnit();I[0]!==s&&(e.uniform1i(this.addr,s),I[0]=s);let t;this.type===e.SAMPLER_2D_SHADOW?(Zg.compareFunction=i.isReversedDepthBuffer()?Jf:xf,t=Zg):t=Zz,i.setTexture2D(A||t,s)}function QB(e,A,i){let I=this.cache,s=i.allocateTextureUnit();I[0]!==s&&(e.uniform1i(this.addr,s),I[0]=s),i.setTexture3D(A||qz,s)}function rB(e,A,i){let I=this.cache,s=i.allocateTextureUnit();I[0]!==s&&(e.uniform1i(this.addr,s),I[0]=s),i.setTextureCube(A||_z,s)}function BB(e,A,i){let I=this.cache,s=i.allocateTextureUnit();I[0]!==s&&(e.uniform1i(this.addr,s),I[0]=s),i.setTexture2DArray(A||Wz,s)}function xB(e){switch(e){case 5126:return tB;case 35664:return oB;case 35665:return hB;case 35666:return fB;case 35674:return yB;case 35675:return MB;case 35676:return nB;case 5124:case 35670:return EB;case 35667:case 35671:return gB;case 35668:case 35672:return PB;case 35669:case 35673:return cB;case 5125:return HB;case 36294:return zB;case 36295:return SB;case 36296:return RB;case 35678:case 36198:case 36298:case 36306:case 35682:return CB;case 35679:case 36299:case 36307:return QB;case 35680:case 36300:case 36308:case 36293:return rB;case 36289:case 36303:case 36311:case 36292:return BB}}function JB(e,A){e.uniform1fv(this.addr,A)}function vB(e,A){let i=Ko(A,this.size,2);e.uniform2fv(this.addr,i)}function wB(e,A){let i=Ko(A,this.size,3);e.uniform3fv(this.addr,i)}function LB(e,A){let i=Ko(A,this.size,4);e.uniform4fv(this.addr,i)}function GB(e,A){let i=Ko(A,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function aB(e,A){let i=Ko(A,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function UB(e,A){let i=Ko(A,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function DB(e,A){e.uniform1iv(this.addr,A)}function KB(e,A){e.uniform2iv(this.addr,A)}function kB(e,A){e.uniform3iv(this.addr,A)}function FB(e,A){e.uniform4iv(this.addr,A)}function TB(e,A){e.uniform1uiv(this.addr,A)}function YB(e,A){e.uniform2uiv(this.addr,A)}function lB(e,A){e.uniform3uiv(this.addr,A)}function jB(e,A){e.uniform4uiv(this.addr,A)}function NB(e,A,i){let I=this.cache,s=A.length,t=Cn(i,s);_i(I,t)||(e.uniform1iv(this.addr,t),$i(I,t));let o;this.type===e.SAMPLER_2D_SHADOW?o=Zg:o=Zz;for(let h=0;h!==s;++h)i.setTexture2D(A[h]||o,t[h])}function dB(e,A,i){let I=this.cache,s=A.length,t=Cn(i,s);_i(I,t)||(e.uniform1iv(this.addr,t),$i(I,t));for(let o=0;o!==s;++o)i.setTexture3D(A[o]||qz,t[o])}function uB(e,A,i){let I=this.cache,s=A.length,t=Cn(i,s);_i(I,t)||(e.uniform1iv(this.addr,t),$i(I,t));for(let o=0;o!==s;++o)i.setTextureCube(A[o]||_z,t[o])}function bB(e,A,i){let I=this.cache,s=A.length,t=Cn(i,s);_i(I,t)||(e.uniform1iv(this.addr,t),$i(I,t));for(let o=0;o!==s;++o)i.setTexture2DArray(A[o]||Wz,t[o])}function pB(e){switch(e){case 5126:return JB;case 35664:return vB;case 35665:return wB;case 35666:return LB;case 35674:return GB;case 35675:return aB;case 35676:return UB;case 5124:case 35670:return DB;case 35667:case 35671:return KB;case 35668:case 35672:return kB;case 35669:case 35673:return FB;case 5125:return TB;case 36294:return YB;case 36295:return lB;case 36296:return jB;case 35678:case 36198:case 36298:case 36306:case 35682:return NB;case 35679:case 36299:case 36307:return dB;case 35680:case 36300:case 36308:case 36293:return uB;case 36289:case 36303:case 36311:case 36292:return bB}}var Wg=class{constructor(A,i,I){this.id=A,this.addr=I,this.cache=[],this.type=i.type,this.setValue=xB(i.type)}},qg=class{constructor(A,i,I){this.id=A,this.addr=I,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=pB(i.type)}},_g=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,i,I){let s=this.seq;for(let t=0,o=s.length;t!==o;++t){let h=s[t];h.setValue(A,i[h.id],I)}}},Vg=/(\w+)(\])?(\[|\.)?/g;function Fz(e,A){e.seq.push(A),e.map[A.id]=A}function OB(e,A,i){let I=e.name,s=I.length;for(Vg.lastIndex=0;;){let t=Vg.exec(I),o=Vg.lastIndex,h=t[1],f=t[2]==="]",y=t[3];if(f&&(h=h|0),y===void 0||y==="["&&o+2===s){Fz(i,y===void 0?new Wg(h,e,A):new qg(h,e,A));break}else{let g=i.map[h];g===void 0&&(g=new _g(h),Fz(i,g)),i=g}}}var Do=class{constructor(A,i){this.seq=[],this.map={};let I=A.getProgramParameter(i,A.ACTIVE_UNIFORMS);for(let o=0;o<I;++o){let h=A.getActiveUniform(i,o),f=A.getUniformLocation(i,h.name);OB(h,f,this)}let s=[],t=[];for(let o of this.seq)o.type===A.SAMPLER_2D_SHADOW||o.type===A.SAMPLER_CUBE_SHADOW||o.type===A.SAMPLER_2D_ARRAY_SHADOW?s.push(o):t.push(o);s.length>0&&(this.seq=s.concat(t))}setValue(A,i,I,s){let t=this.map[i];t!==void 0&&t.setValue(A,I,s)}setOptional(A,i,I){let s=i[I];s!==void 0&&this.setValue(A,I,s)}static upload(A,i,I,s){for(let t=0,o=i.length;t!==o;++t){let h=i[t],f=I[h.id];f.needsUpdate!==!1&&h.setValue(A,f.value,s)}}static seqWithValue(A,i){let I=[];for(let s=0,t=A.length;s!==t;++s){let o=A[s];o.id in i&&I.push(o)}return I}};function Tz(e,A,i){let I=e.createShader(A);return e.shaderSource(I,i),e.compileShader(I),I}var mB=37297,VB=0;function XB(e,A){let i=e.split(`
`),I=[],s=Math.max(A-6,0),t=Math.min(A+6,i.length);for(let o=s;o<t;o++){let h=o+1;I.push(`${h===A?">":" "} ${h}: ${i[o]}`)}return I.join(`
`)}var Yz=new ei;function ZB(e){yi._getMatrix(Yz,yi.workingColorSpace,e);let A=`mat3( ${Yz.elements.map(i=>i.toFixed(4))} )`;switch(yi.getTransfer(e)){case dt:return[A,"LinearTransferOETF"];case ci:return[A,"sRGBTransferOETF"];default:return UA("WebGLProgram: Unsupported color space: ",e),[A,"LinearTransferOETF"]}}function lz(e,A,i){let I=e.getShaderParameter(A,e.COMPILE_STATUS),t=(e.getShaderInfoLog(A)||"").trim();if(I&&t==="")return"";let o=/ERROR: 0:(\d+)/.exec(t);if(o){let h=parseInt(o[1]);return i.toUpperCase()+`

`+t+`

`+XB(e.getShaderSource(A),h)}else return t}function WB(e,A){let i=ZB(A);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}var qB={[$M]:"Linear",[An]:"Reinhard",[In]:"Cineon",[en]:"ACESFilmic",[tn]:"AgX",[on]:"Neutral",[sn]:"Custom"};function _B(e,A){let i=qB[A];return i===void 0?(UA("WebGLProgram: Unsupported toneMapping:",A),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Sn=new k;function $B(){yi.getLuminanceCoefficients(Sn);let e=Sn.x.toFixed(4),A=Sn.y.toFixed(4),i=Sn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${A}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ax(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gf).join(`
`)}function ix(e){let A=[];for(let i in e){let I=e[i];I!==!1&&A.push("#define "+i+" "+I)}return A.join(`
`)}function Ix(e,A){let i={},I=e.getProgramParameter(A,e.ACTIVE_ATTRIBUTES);for(let s=0;s<I;s++){let t=e.getActiveAttrib(A,s),o=t.name,h=1;t.type===e.FLOAT_MAT2&&(h=2),t.type===e.FLOAT_MAT3&&(h=3),t.type===e.FLOAT_MAT4&&(h=4),i[o]={type:t.type,location:e.getAttribLocation(A,o),locationSize:h}}return i}function Gf(e){return e!==""}function jz(e,A){let i=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,A.numSunLights).replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,A.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function Nz(e,A){return e.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function $g(e){return e.replace(ex,tx)}var sx=new Map;function tx(e,A){let i=oi[A];if(i===void 0){let I=sx.get(A);if(I!==void 0)i=oi[I],UA('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',A,I);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+A+">")}return $g(i)}var ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dz(e){return e.replace(ox,hx)}function hx(e,A,i,I){let s="";for(let t=parseInt(A);t<parseInt(i);t++)s+=I.replace(/\[\s*i\s*\]/g,"[ "+t+" ]").replace(/UNROLLED_LOOP_INDEX/g,t);return s}function uz(e){let A=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?A+=`
#define HIGH_PRECISION`:e.precision==="mediump"?A+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(A+=`
#define LOW_PRECISION`),A}var fx={[So]:"SHADOWMAP_TYPE_PCF",[ls]:"SHADOWMAP_TYPE_VSM"};function yx(e){return fx[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mx={[rI]:"ENVMAP_TYPE_CUBE",[ye]:"ENVMAP_TYPE_CUBE",[Ns]:"ENVMAP_TYPE_CUBE_UV"};function nx(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":Mx[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var Ex={[ye]:"ENVMAP_MODE_REFRACTION"};function gx(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Ex[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Px={[Ro]:"ENVMAP_BLENDING_MULTIPLY",[Cg]:"ENVMAP_BLENDING_MIX",[Qg]:"ENVMAP_BLENDING_ADD"};function cx(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Px[e.combine]||"ENVMAP_BLENDING_NONE"}function Hx(e){let A=e.envMapCubeUVHeight;if(A===null)return null;let i=Math.log2(A)-2,I=1/A;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:I,maxMip:i}}function zx(e,A,i,I){let s=e.getContext(),t=i.defines,o=i.vertexShader,h=i.fragmentShader,f=yx(i),y=nx(i),M=gx(i),g=cx(i),n=Hx(i),E=Ax(i),P=ix(t),R=s.createProgram(),H,c,S=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(H=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,P].filter(Gf).join(`
`),H.length>0&&(H+=`
`),c=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,P].filter(Gf).join(`
`),c.length>0&&(c+=`
`)):(H=[uz(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,P,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+M:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+f:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gf).join(`
`),c=[uz(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,P,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+y:"",i.envMap?"#define "+M:"",i.envMap?"#define "+g:"",n?"#define CUBEUV_TEXEL_WIDTH "+n.texelWidth:"",n?"#define CUBEUV_TEXEL_HEIGHT "+n.texelHeight:"",n?"#define CUBEUV_MAX_MIP "+n.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+f:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==II?"#define TONE_MAPPING":"",i.toneMapping!==II?oi.tonemapping_pars_fragment:"",i.toneMapping!==II?_B("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",oi.colorspace_pars_fragment,WB("linearToOutputTexel",i.outputColorSpace),$B(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Gf).join(`
`)),o=$g(o),o=jz(o,i),o=Nz(o,i),h=$g(h),h=jz(h,i),h=Nz(h,i),o=dz(o),h=dz(h),i.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,H=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+H,c=["#define varying in",i.glslVersion===cn?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===cn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let r=S+H+o,z=S+c+h,B=Tz(s,s.VERTEX_SHADER,r),C=Tz(s,s.FRAGMENT_SHADER,z);s.attachShader(R,B),s.attachShader(R,C),i.index0AttributeName!==void 0?s.bindAttribLocation(R,0,i.index0AttributeName):i.hasPositionAttribute===!0&&s.bindAttribLocation(R,0,"position"),s.linkProgram(R);function v(G){if(e.debug.checkShaderErrors){let a=s.getProgramInfoLog(R)||"",F=s.getShaderInfoLog(B)||"",D=s.getShaderInfoLog(C)||"",T=a.trim(),Y=F.trim(),b=D.trim(),eA=!0,X=!0;if(s.getProgramParameter(R,s.LINK_STATUS)===!1)if(eA=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,R,B,C);else{let hA=lz(s,B,"vertex"),sA=lz(s,C,"fragment");ZA("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(R,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+T+`
`+hA+`
`+sA)}else T!==""?UA("WebGLProgram: Program Info Log:",T):(Y===""||b==="")&&(X=!1);X&&(G.diagnostics={runnable:eA,programLog:T,vertexShader:{log:Y,prefix:H},fragmentShader:{log:b,prefix:c}})}s.deleteShader(B),s.deleteShader(C),Q=new Do(s,R),x=Ix(s,R)}let Q;this.getUniforms=function(){return Q===void 0&&v(this),Q};let x;this.getAttributes=function(){return x===void 0&&v(this),x};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(R,mB)),w},this.destroy=function(){I.releaseStatesOfProgram(this),s.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=VB++,this.cacheKey=A,this.usedTimes=1,this.program=R,this.vertexShader=B,this.fragmentShader=C,this}var Sx=0,AP=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A,i,I){let s=this._getShaderCacheForMaterial(A);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(I)===!1&&(s.add(I),I.usedTimes++),this}remove(A){let i=this.materialCache.get(A);for(let I of i)I.usedTimes--,I.usedTimes===0&&this.shaderCache.delete(I.code);return this.materialCache.delete(A),this}getVertexShaderStage(A){return this._getShaderStage(A.vertexShader)}getFragmentShaderStage(A){return this._getShaderStage(A.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let i=this.materialCache,I=i.get(A);return I===void 0&&(I=new Set,i.set(A,I)),I}_getShaderStage(A){let i=this.shaderCache,I=i.get(A);return I===void 0&&(I=new iP(A),i.set(A,I)),I}},iP=class{constructor(A){this.id=Sx++,this.code=A,this.usedTimes=0}};function Rx(e){return e===ne||e===Lo||e===Go}function Cx(e,A,i,I,s,t){let o=new Ls,h=new AP,f=new Set,y=[],M=new Map,g=I.logarithmicDepthBuffer,n=I.precision,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function P(Q){return f.add(Q),Q===0?"uv":`uv${Q}`}function R(Q,x,w,G,a,F){let D=G.fog,T=a.geometry,Y=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?G.environment:null,b=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,eA=A.get(Q.envMap||Y,b),X=eA&&eA.mapping===Ns?eA.image.height:null,hA=E[Q.type];Q.precision!==null&&(n=I.getMaxPrecision(Q.precision),n!==Q.precision&&UA("WebGLProgram.getParameters:",Q.precision,"not supported, using",n,"instead."));let sA=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,yA=sA!==void 0?sA.length:0,EA=0;T.morphAttributes.position!==void 0&&(EA=1),T.morphAttributes.normal!==void 0&&(EA=2),T.morphAttributes.color!==void 0&&(EA=3);let jA,GA,xA,Z;if(hA){let fi=xI[hA];jA=fi.vertexShader,GA=fi.fragmentShader}else{jA=Q.vertexShader,GA=Q.fragmentShader;let fi=h.getVertexShaderStage(Q),ni=h.getFragmentShaderStage(Q);h.update(Q,fi,ni),xA=fi.id,Z=ni.id}let p=e.getRenderTarget(),CA=e.state.buffers.depth.getReversed(),BA=a.isInstancedMesh===!0,vA=a.isBatchedMesh===!0,YA=!!Q.map,Ii=!!Q.matcap,fA=!!eA,gA=!!Q.aoMap,HA=!!Q.lightMap,j=!!Q.bumpMap&&Q.wireframe===!1,_=!!Q.normalMap,IA=!!Q.displacementMap,tA=!!Q.emissiveMap,nA=!!Q.metalnessMap,V=!!Q.roughnessMap,K=Q.anisotropy>0,rA=Q.clearcoat>0,KA=Q.dispersion>0,U=Q.retroreflectivity>0,J=Q.iridescence>0,l=Q.sheen>0,u=Q.transmission>0,m=K&&!!Q.anisotropyMap,PA=rA&&!!Q.clearcoatMap,QA=rA&&!!Q.clearcoatNormalMap,iA=rA&&!!Q.clearcoatRoughnessMap,q=J&&!!Q.iridescenceMap,zA=J&&!!Q.iridescenceThicknessMap,DA=l&&!!Q.sheenColorMap,RA=l&&!!Q.sheenRoughnessMap,wA=!!Q.specularMap,bA=!!Q.specularColorMap,pA=!!Q.specularIntensityMap,Ai=u&&!!Q.transmissionMap,N=u&&!!Q.thicknessMap,JA=!!Q.gradientMap,W=!!Q.alphaMap,MA=Q.alphaTest>0,LA=!!Q.alphaHash,SA=!!Q.extensions,WA=II;Q.toneMapped&&(p===null||p.isXRRenderTarget===!0)&&(WA=e.toneMapping);let mA={shaderID:hA,shaderType:Q.type,shaderName:Q.name,vertexShader:jA,fragmentShader:GA,defines:Q.defines,customVertexShaderID:xA,customFragmentShaderID:Z,isRawShaderMaterial:Q.isRawShaderMaterial===!0,glslVersion:Q.glslVersion,precision:n,batching:vA,batchingColor:vA&&a._colorsTexture!==null,instancing:BA,instancingColor:BA&&a.instanceColor!==null,instancingMorph:BA&&a.morphTexture!==null,outputColorSpace:p===null?e.outputColorSpace:p.isXRRenderTarget===!0?p.texture.colorSpace:yi.workingColorSpace,alphaToCoverage:!!Q.alphaToCoverage,map:YA,matcap:Ii,envMap:fA,envMapMode:fA&&eA.mapping,envMapCubeUVHeight:X,aoMap:gA,lightMap:HA,bumpMap:j,normalMap:_,displacementMap:IA,emissiveMap:tA,normalMapObjectSpace:_&&Q.normalMapType===wg,normalMapTangentSpace:_&&Q.normalMapType===lI,packedNormalMap:_&&Q.normalMapType===lI&&Rx(Q.normalMap.format),metalnessMap:nA,roughnessMap:V,anisotropy:K,anisotropyMap:m,clearcoat:rA,clearcoatMap:PA,clearcoatNormalMap:QA,clearcoatRoughnessMap:iA,dispersion:KA,retroreflection:U,iridescence:J,iridescenceMap:q,iridescenceThicknessMap:zA,sheen:l,sheenColorMap:DA,sheenRoughnessMap:RA,specularMap:wA,specularColorMap:bA,specularIntensityMap:pA,transmission:u,transmissionMap:Ai,thicknessMap:N,gradientMap:JA,opaque:Q.transparent===!1&&Q.blending===js&&Q.alphaToCoverage===!1,alphaMap:W,alphaTest:MA,alphaHash:LA,combine:Q.combine,mapUv:YA&&P(Q.map.channel),aoMapUv:gA&&P(Q.aoMap.channel),lightMapUv:HA&&P(Q.lightMap.channel),bumpMapUv:j&&P(Q.bumpMap.channel),normalMapUv:_&&P(Q.normalMap.channel),displacementMapUv:IA&&P(Q.displacementMap.channel),emissiveMapUv:tA&&P(Q.emissiveMap.channel),metalnessMapUv:nA&&P(Q.metalnessMap.channel),roughnessMapUv:V&&P(Q.roughnessMap.channel),anisotropyMapUv:m&&P(Q.anisotropyMap.channel),clearcoatMapUv:PA&&P(Q.clearcoatMap.channel),clearcoatNormalMapUv:QA&&P(Q.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:iA&&P(Q.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&P(Q.iridescenceMap.channel),iridescenceThicknessMapUv:zA&&P(Q.iridescenceThicknessMap.channel),sheenColorMapUv:DA&&P(Q.sheenColorMap.channel),sheenRoughnessMapUv:RA&&P(Q.sheenRoughnessMap.channel),specularMapUv:wA&&P(Q.specularMap.channel),specularColorMapUv:bA&&P(Q.specularColorMap.channel),specularIntensityMapUv:pA&&P(Q.specularIntensityMap.channel),transmissionMapUv:Ai&&P(Q.transmissionMap.channel),thicknessMapUv:N&&P(Q.thicknessMap.channel),alphaMapUv:W&&P(Q.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(_||K),vertexNormals:!!T.attributes.normal,vertexColors:Q.vertexColors,vertexAlphas:Q.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:a.isPoints===!0&&!!T.attributes.uv&&(YA||W),fog:!!D,useFog:Q.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:Q.wireframe===!1&&(Q.flatShading===!0||T.attributes.normal===void 0&&_===!1&&(Q.isMeshLambertMaterial||Q.isMeshPhongMaterial||Q.isMeshStandardMaterial||Q.isMeshPhysicalMaterial)),sizeAttenuation:Q.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:CA,skinning:a.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:yA,morphTextureStride:EA,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:t.numPlanes,numClipIntersection:t.numIntersection,dithering:Q.dithering,shadowMapEnabled:e.shadowMap.enabled&&w.length>0,shadowMapType:e.shadowMap.type,toneMapping:WA,decodeVideoTexture:YA&&Q.map.isVideoTexture===!0&&yi.getTransfer(Q.map.colorSpace)===ci,decodeVideoTextureEmissive:tA&&Q.emissiveMap.isVideoTexture===!0&&yi.getTransfer(Q.emissiveMap.colorSpace)===ci,premultipliedAlpha:Q.premultipliedAlpha,doubleSided:Q.side===b8,flipSided:Q.side===z8,useDepthPacking:Q.depthPacking>=0,depthPacking:Q.depthPacking||0,index0AttributeName:Q.index0AttributeName,extensionClipCullDistance:SA&&Q.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(SA&&Q.extensions.multiDraw===!0||vA)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:Q.customProgramCacheKey()};return mA.vertexUv1s=f.has(1),mA.vertexUv2s=f.has(2),mA.vertexUv3s=f.has(3),f.clear(),mA}function H(Q){let x=[];if(Q.shaderID?x.push(Q.shaderID):(x.push(Q.customVertexShaderID),x.push(Q.customFragmentShaderID)),Q.defines!==void 0)for(let w in Q.defines)x.push(w),x.push(Q.defines[w]);return Q.isRawShaderMaterial===!1&&(c(x,Q),S(x,Q),x.push(e.outputColorSpace)),x.push(Q.customProgramCacheKey),x.join()}function c(Q,x){Q.push(x.precision),Q.push(x.outputColorSpace),Q.push(x.envMapMode),Q.push(x.envMapCubeUVHeight),Q.push(x.mapUv),Q.push(x.alphaMapUv),Q.push(x.lightMapUv),Q.push(x.aoMapUv),Q.push(x.bumpMapUv),Q.push(x.normalMapUv),Q.push(x.displacementMapUv),Q.push(x.emissiveMapUv),Q.push(x.metalnessMapUv),Q.push(x.roughnessMapUv),Q.push(x.anisotropyMapUv),Q.push(x.clearcoatMapUv),Q.push(x.clearcoatNormalMapUv),Q.push(x.clearcoatRoughnessMapUv),Q.push(x.iridescenceMapUv),Q.push(x.iridescenceThicknessMapUv),Q.push(x.sheenColorMapUv),Q.push(x.sheenRoughnessMapUv),Q.push(x.specularMapUv),Q.push(x.specularColorMapUv),Q.push(x.specularIntensityMapUv),Q.push(x.transmissionMapUv),Q.push(x.thicknessMapUv),Q.push(x.combine),Q.push(x.fogExp2),Q.push(x.sizeAttenuation),Q.push(x.morphTargetsCount),Q.push(x.morphAttributeCount),Q.push(x.numSunLights),Q.push(x.numDirLights),Q.push(x.numPointLights),Q.push(x.numSpotLights),Q.push(x.numSpotLightMaps),Q.push(x.numHemiLights),Q.push(x.numRectAreaLights),Q.push(x.numSunLightShadows),Q.push(x.numDirLightShadows),Q.push(x.numPointLightShadows),Q.push(x.numSpotLightShadows),Q.push(x.numSpotLightShadowsWithMaps),Q.push(x.numLightProbes),Q.push(x.shadowMapType),Q.push(x.toneMapping),Q.push(x.numClippingPlanes),Q.push(x.numClipIntersection),Q.push(x.depthPacking)}function S(Q,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),Q.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),Q.push(o.mask)}function r(Q){let x=E[Q.type],w;if(x){let G=xI[x];w=jg.clone(G.uniforms)}else w=Q.uniforms;return w}function z(Q,x){let w=M.get(x);return w!==void 0?++w.usedTimes:(w=new zx(e,x,Q,s),y.push(w),M.set(x,w)),w}function B(Q){if(--Q.usedTimes===0){let x=y.indexOf(Q);y[x]=y[y.length-1],y.pop(),M.delete(Q.cacheKey),Q.destroy()}}function C(Q){h.remove(Q)}function v(){h.dispose()}return{getParameters:R,getProgramCacheKey:H,getUniforms:r,acquireProgram:z,releaseProgram:B,releaseShaderCache:C,programs:y,dispose:v}}function Qx(){let e=new WeakMap;function A(o){return e.has(o)}function i(o){let h=e.get(o);return h===void 0&&(h={},e.set(o,h)),h}function I(o){e.delete(o)}function s(o,h,f){e.get(o)[h]=f}function t(){e=new WeakMap}return{has:A,get:i,remove:I,update:s,dispose:t}}function rx(e,A){return e.groupOrder!==A.groupOrder?e.groupOrder-A.groupOrder:e.renderOrder!==A.renderOrder?e.renderOrder-A.renderOrder:e.material.id!==A.material.id?e.material.id-A.material.id:e.materialVariant!==A.materialVariant?e.materialVariant-A.materialVariant:e.z!==A.z?e.z-A.z:e.id-A.id}function bz(e,A){return e.groupOrder!==A.groupOrder?e.groupOrder-A.groupOrder:e.renderOrder!==A.renderOrder?e.renderOrder-A.renderOrder:e.z!==A.z?A.z-e.z:e.id-A.id}function pz(){let e=[],A=0,i=[],I=[],s=[];function t(){A=0,i.length=0,I.length=0,s.length=0}function o(n){let E=0;return n.isInstancedMesh&&(E+=2),n.isSkinnedMesh&&(E+=1),E}function h(n,E,P,R,H,c){let S=e[A];return S===void 0?(S={id:n.id,object:n,geometry:E,material:P,materialVariant:o(n),groupOrder:R,renderOrder:n.renderOrder,z:H,group:c},e[A]=S):(S.id=n.id,S.object=n,S.geometry=E,S.material=P,S.materialVariant=o(n),S.groupOrder=R,S.renderOrder=n.renderOrder,S.z=H,S.group=c),A++,S}function f(n,E,P,R,H,c,S){S.reversedDepth===!0&&(H=-H);let r=h(n,E,P,R,H,c);P.transmission>0?I.push(r):P.transparent===!0?s.push(r):i.push(r)}function y(n,E,P,R,H,c){let S=h(n,E,P,R,H,c);P.transmission>0?I.unshift(S):P.transparent===!0?s.unshift(S):i.unshift(S)}function M(n,E){i.length>1&&i.sort(n||rx),I.length>1&&I.sort(E||bz),s.length>1&&s.sort(E||bz)}function g(){for(let n=A,E=e.length;n<E;n++){let P=e[n];if(P.id===null)break;P.id=null,P.object=null,P.geometry=null,P.material=null,P.group=null}}return{opaque:i,transmissive:I,transparent:s,init:t,push:f,unshift:y,finish:g,sort:M}}function Bx(){let e=new WeakMap;function A(I,s){let t=e.get(I),o;return t===void 0?(o=new pz,e.set(I,[o])):s>=t.length?(o=new pz,t.push(o)):o=t[s],o}function i(){e=new WeakMap}return{get:A,dispose:i}}function xx(){let e={};return{get:function(A){if(e[A.id]!==void 0)return e[A.id];let i;switch(A.type){case"SunLight":case"DirectionalLight":i={direction:new k,color:new TA};break;case"SpotLight":i={position:new k,direction:new k,color:new TA,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new k,color:new TA,distance:0,decay:0};break;case"HemisphereLight":i={direction:new k,skyColor:new TA,groundColor:new TA};break;case"RectAreaLight":i={color:new TA,position:new k,halfWidth:new k,halfHeight:new k};break}return e[A.id]=i,i}}}function Jx(){let e={};return{get:function(A){if(e[A.id]!==void 0)return e[A.id];let i;switch(A.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cA};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cA};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cA,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[A.id]=i,i}}}var vx=0;function wx(e,A){return(A.castShadow?2:0)-(e.castShadow?2:0)+(A.map?1:0)-(e.map?1:0)}function Lx(e){let A=new xx,i=Jx(),I={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let y=0;y<9;y++)I.probe.push(new k);let s=new k,t=new $A,o=new $A;function h(y){let M=0,g=0,n=0;for(let a=0;a<9;a++)I.probe[a].set(0,0,0);let E=0,P=0,R=0,H=0,c=0,S=0,r=0,z=0,B=0,C=0,v=0,Q=0,x=0,w=0;y.sort(wx);for(let a=0,F=y.length;a<F;a++){let D=y[a],T=D.color,Y=D.intensity,b=D.distance,eA=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ne?eA=D.shadow.map.texture:eA=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)M+=T.r*Y,g+=T.g*Y,n+=T.b*Y;else if(D.isLightProbe){for(let X=0;X<9;X++)I.probe[X].addScaledVector(D.sh.coefficients[X],Y);w++}else if(D.isSunLight){let X=A.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let hA=D.shadow,sA=i.get(D);sA.shadowIntensity=hA.intensity,sA.shadowBias=hA.bias,sA.shadowNormalBias=hA.normalBias,sA.shadowRadius=hA.radius,sA.shadowMapSize.copy(hA.mapSize).multiply(hA.getFrameExtents()),I.sunShadow[P]=sA,I.sunShadowMap[P]=eA;let yA=hA.getViewportCount();for(let EA=0;EA<yA;EA++)I.sunShadowMatrix[R+EA]=hA.getMatrix(EA),I.sunShadowCascade[R+EA]=hA._cascadeData[EA];R+=yA,P++}I.sun[E]=X,E++}else if(D.isDirectionalLight){let X=A.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let hA=D.shadow,sA=i.get(D);sA.shadowIntensity=hA.intensity,sA.shadowBias=hA.bias,sA.shadowNormalBias=hA.normalBias,sA.shadowRadius=hA.radius,sA.shadowMapSize=hA.mapSize,I.directionalShadow[H]=sA,I.directionalShadowMap[H]=eA,I.directionalShadowMatrix[H]=D.shadow.matrix,B++}I.directional[H]=X,H++}else if(D.isSpotLight){let X=A.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(T).multiplyScalar(Y),X.distance=b,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,I.spot[S]=X;let hA=D.shadow;if(D.map&&(I.spotLightMap[Q]=D.map,Q++,hA.updateMatrices(D),D.castShadow&&x++),I.spotLightMatrix[S]=hA.matrix,D.castShadow){let sA=i.get(D);sA.shadowIntensity=hA.intensity,sA.shadowBias=hA.bias,sA.shadowNormalBias=hA.normalBias,sA.shadowRadius=hA.radius,sA.shadowMapSize=hA.mapSize,I.spotShadow[S]=sA,I.spotShadowMap[S]=eA,v++}S++}else if(D.isRectAreaLight){let X=A.get(D);X.color.copy(T).multiplyScalar(Y),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),I.rectArea[r]=X,r++}else if(D.isPointLight){let X=A.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let hA=D.shadow,sA=i.get(D);sA.shadowIntensity=hA.intensity,sA.shadowBias=hA.bias,sA.shadowNormalBias=hA.normalBias,sA.shadowRadius=hA.radius,sA.shadowMapSize=hA.mapSize,sA.shadowCameraNear=hA.camera.near,sA.shadowCameraFar=hA.camera.far,I.pointShadow[c]=sA,I.pointShadowMap[c]=eA,I.pointShadowMatrix[c]=D.shadow.matrix,C++}I.point[c]=X,c++}else if(D.isHemisphereLight){let X=A.get(D);X.skyColor.copy(D.color).multiplyScalar(Y),X.groundColor.copy(D.groundColor).multiplyScalar(Y),I.hemi[z]=X,z++}}r>0&&(e.has("OES_texture_float_linear")===!0?(I.rectAreaLTC1=kA.LTC_FLOAT_1,I.rectAreaLTC2=kA.LTC_FLOAT_2):(I.rectAreaLTC1=kA.LTC_HALF_1,I.rectAreaLTC2=kA.LTC_HALF_2)),I.ambient[0]=M,I.ambient[1]=g,I.ambient[2]=n;let G=I.hash;(G.sunLength!==E||G.directionalLength!==H||G.pointLength!==c||G.spotLength!==S||G.rectAreaLength!==r||G.hemiLength!==z||G.numSunShadows!==P||G.numDirectionalShadows!==B||G.numPointShadows!==C||G.numSpotShadows!==v||G.numSpotMaps!==Q||G.numLightProbes!==w)&&(I.sun.length=E,I.directional.length=H,I.spot.length=S,I.rectArea.length=r,I.point.length=c,I.hemi.length=z,I.sunShadow.length=P,I.sunShadowMap.length=P,I.sunShadowMatrix.length=R,I.sunShadowCascade.length=R,I.directionalShadow.length=B,I.directionalShadowMap.length=B,I.directionalShadowMatrix.length=B,I.pointShadow.length=C,I.pointShadowMap.length=C,I.pointShadowMatrix.length=C,I.spotShadow.length=v,I.spotShadowMap.length=v,I.spotLightMatrix.length=v+Q-x,I.spotLightMap.length=Q,I.numSpotLightShadowsWithMaps=x,I.numLightProbes=w,G.sunLength=E,G.directionalLength=H,G.pointLength=c,G.spotLength=S,G.rectAreaLength=r,G.hemiLength=z,G.numSunShadows=P,G.numDirectionalShadows=B,G.numPointShadows=C,G.numSpotShadows=v,G.numSpotMaps=Q,G.numLightProbes=w,I.version=vx++)}function f(y,M){let g=0,n=0,E=0,P=0,R=0,H=0,c=M.matrixWorldInverse;for(let S=0,r=y.length;S<r;S++){let z=y[S];if(z.isSunLight){let B=I.sun[g];B.direction.setFromMatrixPosition(z.matrixWorld),B.direction.transformDirection(c),g++}else if(z.isDirectionalLight){let B=I.directional[n];B.direction.setFromMatrixPosition(z.matrixWorld),s.setFromMatrixPosition(z.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(c),n++}else if(z.isSpotLight){let B=I.spot[P];B.position.setFromMatrixPosition(z.matrixWorld),B.position.applyMatrix4(c),B.direction.setFromMatrixPosition(z.matrixWorld),s.setFromMatrixPosition(z.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(c),P++}else if(z.isRectAreaLight){let B=I.rectArea[R];B.position.setFromMatrixPosition(z.matrixWorld),B.position.applyMatrix4(c),o.identity(),t.copy(z.matrixWorld),t.premultiply(c),o.extractRotation(t),B.halfWidth.set(z.width*.5,0,0),B.halfHeight.set(0,z.height*.5,0),B.halfWidth.applyMatrix4(o),B.halfHeight.applyMatrix4(o),R++}else if(z.isPointLight){let B=I.point[E];B.position.setFromMatrixPosition(z.matrixWorld),B.position.applyMatrix4(c),E++}else if(z.isHemisphereLight){let B=I.hemi[H];B.direction.setFromMatrixPosition(z.matrixWorld),B.direction.transformDirection(c),H++}}}return{setup:h,setupView:f,state:I}}function Oz(e){let A=new Lx(e),i=[],I=[],s=[];function t(n){g.camera=n,i.length=0,I.length=0,s.length=0}function o(n){i.push(n)}function h(n){I.push(n)}function f(n){s.push(n)}function y(){A.setup(i)}function M(n){A.setupView(i,n)}let g={lightsArray:i,shadowsArray:I,lightProbeGridArray:s,camera:null,lights:A,transmissionRenderTarget:{},textureUnits:0};return{init:t,state:g,setupLights:y,setupLightsView:M,pushLight:o,pushShadow:h,pushLightProbeGrid:f}}function Gx(e){let A=new WeakMap;function i(s,t=0){let o=A.get(s),h;return o===void 0?(h=new Oz(e),A.set(s,[h])):t>=o.length?(h=new Oz(e),o.push(h)):h=o[t],h}function I(){A=new WeakMap}return{get:i,dispose:I}}var ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ux=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Dx=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Kx=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],mz=new $A,Lf=new k,Xg=new k;function kx(e,A,i){let I=new FI,s=new cA,t=new cA,o=new Ri,h=new Xe,f=new Mo,y={},M=i.maxTextureSize,g={[iI]:z8,[z8]:iI,[b8]:b8},n=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new cA},radius:{value:4}},vertexShader:ax,fragmentShader:Ux}),E=n.clone();E.defines.HORIZONTAL_PASS=1;let P=new si;P.setAttribute("position",new Si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new Ji(P,n),H=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=So;let c=this.type;this.render=function(C,v,Q){if(H.enabled===!1||H.autoUpdate===!1&&H.needsUpdate===!1||C.length===0)return;this.type===ig&&(UA("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=So);let x=e.getRenderTarget(),w=e.getActiveCubeFace(),G=e.getActiveMipmapLevel(),a=e.state;a.setBlending(QI),a.buffers.depth.getReversed()===!0?a.buffers.color.setClear(0,0,0,0):a.buffers.color.setClear(1,1,1,1),a.buffers.depth.setTest(!0),a.setScissorTest(!1);let F=c!==this.type;F&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(T=>T.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,T=C.length;D<T;D++){let Y=C[D],b=Y.shadow;if(b===void 0){UA("WebGLShadowMap:",Y,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;s.copy(b.mapSize);let eA=b.getFrameExtents();s.multiply(eA),t.copy(b.mapSize),(s.x>M||s.y>M)&&(s.x>M&&(t.x=Math.floor(M/eA.x),s.x=t.x*eA.x,b.mapSize.x=t.x),s.y>M&&(t.y=Math.floor(M/eA.y),s.y=t.y*eA.y,b.mapSize.y=t.y));let X=e.state.buffers.depth.getReversed();if(b.camera._reversedDepth=X,b.map===null||F===!0){if(b.map!==null&&(b.map.depthTexture!==null&&(b.map.depthTexture.dispose(),b.map.depthTexture=null),b.map.dispose()),this.type===ls){if(Y.isPointLight){UA("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new ji(s.x,s.y,{format:ne,type:eI,minFilter:ri,magFilter:ri,generateMipmaps:!1}),b.map.texture.name=Y.name+".shadowMap",b.map.depthTexture=new zI(s.x,s.y,H8),b.map.depthTexture.name=Y.name+".shadowMapDepth",b.map.depthTexture.format=PI,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=Ti,b.map.depthTexture.magFilter=Ti}else Y.isPointLight?(b.map=new Uf(s.x),b.map.depthTexture=new d0(s.x,p8)):(b.map=new ji(s.x,s.y),b.map.depthTexture=new zI(s.x,s.y,p8)),b.map.depthTexture.name=Y.name+".shadowMap",b.map.depthTexture.format=PI,this.type===So?(b.map.depthTexture.compareFunction=X?Jf:xf,b.map.depthTexture.minFilter=ri,b.map.depthTexture.magFilter=ri):(b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=Ti,b.map.depthTexture.magFilter=Ti);b.camera.updateProjectionMatrix()}b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==s.x||b.map.height!==s.y)&&b.map.setSize(s.x,s.y);let hA=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();Y.isPointLight!==!0&&b.updateMatrices(Y,Q);for(let sA=0;sA<hA;sA++){let yA=b.getCamera(sA);if(Y.isPointLight){let EA=b.camera,jA=b.matrix,GA=Y.distance||EA.far;GA!==EA.far&&(EA.far=GA,EA.updateProjectionMatrix()),Lf.setFromMatrixPosition(Y.matrixWorld),EA.position.copy(Lf),Xg.copy(EA.position),Xg.add(Dx[sA]),EA.up.copy(Kx[sA]),EA.lookAt(Xg),EA.updateMatrixWorld(),jA.makeTranslation(-Lf.x,-Lf.y,-Lf.z),mz.multiplyMatrices(EA.projectionMatrix,EA.matrixWorldInverse),b._frustum.setFromProjectionMatrix(mz,EA.coordinateSystem,EA.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)e.setRenderTarget(b.map,sA),e.clear();else{sA===0&&(e.setRenderTarget(b.map),e.clear());let EA=b.getViewport(sA);o.set(t.x*EA.x,t.y*EA.y,t.x*EA.z,t.y*EA.w),a.viewport(o)}I=b.getFrustum(sA),z(v,Q,yA,Y,this.type)}b.isPointLightShadow!==!0&&this.type===ls&&S(b,Q),b.needsUpdate=!1}c=this.type,H.needsUpdate=!1,e.setRenderTarget(x,w,G)};function S(C,v){let Q=A.update(R);n.defines.VSM_SAMPLES!==C.blurSamples&&(n.defines.VSM_SAMPLES=C.blurSamples,E.defines.VSM_SAMPLES=C.blurSamples,n.needsUpdate=!0,E.needsUpdate=!0),C.mapPass===null?C.mapPass=new ji(s.x,s.y,{format:ne,type:eI}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),n.uniforms.shadow_pass.value=C.map.depthTexture,n.uniforms.resolution.value.set(C.map.width,C.map.height),n.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(v,null,Q,n,R,null),E.uniforms.shadow_pass.value=C.mapPass.texture,E.uniforms.resolution.value.set(C.map.width,C.map.height),E.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(v,null,Q,E,R,null)}function r(C,v,Q,x){let w=null,G=Q.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(G!==void 0)w=G;else if(w=Q.isPointLight===!0?f:h,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let a=w.uuid,F=v.uuid,D=y[a];D===void 0&&(D={},y[a]=D);let T=D[F];T===void 0&&(T=w.clone(),D[F]=T,v.addEventListener("dispose",B)),w=T}if(w.visible=v.visible,w.wireframe=v.wireframe,x===ls?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:g[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,Q.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let a=e.properties.get(w);a.light=Q}return w}function z(C,v,Q,x,w){if(C.visible===!1)return;if(C.layers.test(v.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===ls)&&(!C.frustumCulled||C.intersectsFrustum(I))){C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld);let F=A.update(C),D=C.material;if(Array.isArray(D)){let T=F.groups;for(let Y=0,b=T.length;Y<b;Y++){let eA=T[Y],X=D[eA.materialIndex];if(X&&X.visible){let hA=r(C,X,x,w);C.onBeforeShadow(e,C,v,Q,F,hA,eA),e.renderBufferDirect(Q,null,F,hA,C,eA),C.onAfterShadow(e,C,v,Q,F,hA,eA)}}}else if(D.visible){let T=r(C,D,x,w);C.onBeforeShadow(e,C,v,Q,F,T,null),e.renderBufferDirect(Q,null,F,T,C,null),C.onAfterShadow(e,C,v,Q,F,T,null)}}let a=C.children;for(let F=0,D=a.length;F<D;F++)z(a[F],v,Q,x,w)}function B(C){C.target.removeEventListener("dispose",B);for(let Q in y){let x=y[Q],w=C.target.uuid;w in x&&(x[w].dispose(),delete x[w])}}}function Fx(e,A){function i(){let N=!1,JA=new Ri,W=null,MA=new Ri(0,0,0,0);return{setMask:function(LA){W!==LA&&!N&&(e.colorMask(LA,LA,LA,LA),W=LA)},setLocked:function(LA){N=LA},setClear:function(LA,SA,WA,mA,fi){fi===!0&&(LA*=mA,SA*=mA,WA*=mA),JA.set(LA,SA,WA,mA),MA.equals(JA)===!1&&(e.clearColor(LA,SA,WA,mA),MA.copy(JA))},reset:function(){N=!1,W=null,MA.set(-1,0,0,0)}}}function I(){let N=!1,JA=!1,W=null,MA=null,LA=null;return{setReversed:function(SA){if(JA!==SA){let WA=A.get("EXT_clip_control");SA?WA.clipControlEXT(WA.LOWER_LEFT_EXT,WA.ZERO_TO_ONE_EXT):WA.clipControlEXT(WA.LOWER_LEFT_EXT,WA.NEGATIVE_ONE_TO_ONE_EXT),JA=SA;let mA=LA;LA=null,this.setClear(mA)}},getReversed:function(){return JA},setTest:function(SA){SA?p(e.DEPTH_TEST):CA(e.DEPTH_TEST)},setMask:function(SA){W!==SA&&!N&&(e.depthMask(SA),W=SA)},setFunc:function(SA){if(JA&&(SA=Pz[SA]),MA!==SA){switch(SA){case Q0:e.depthFunc(e.NEVER);break;case xs:e.depthFunc(e.ALWAYS);break;case r0:e.depthFunc(e.LESS);break;case Js:e.depthFunc(e.LEQUAL);break;case B0:e.depthFunc(e.EQUAL);break;case x0:e.depthFunc(e.GEQUAL);break;case J0:e.depthFunc(e.GREATER);break;case v0:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}MA=SA}},setLocked:function(SA){N=SA},setClear:function(SA){LA!==SA&&(LA=SA,JA&&(SA=1-SA),e.clearDepth(SA))},reset:function(){N=!1,W=null,MA=null,LA=null,JA=!1}}}function s(){let N=!1,JA=null,W=null,MA=null,LA=null,SA=null,WA=null,mA=null,fi=null;return{setTest:function(ni){N||(ni?p(e.STENCIL_TEST):CA(e.STENCIL_TEST))},setMask:function(ni){JA!==ni&&!N&&(e.stencilMask(ni),JA=ni)},setFunc:function(ni,M8,O8){(W!==ni||MA!==M8||LA!==O8)&&(e.stencilFunc(ni,M8,O8),W=ni,MA=M8,LA=O8)},setOp:function(ni,M8,O8){(SA!==ni||WA!==M8||mA!==O8)&&(e.stencilOp(ni,M8,O8),SA=ni,WA=M8,mA=O8)},setLocked:function(ni){N=ni},setClear:function(ni){fi!==ni&&(e.clearStencil(ni),fi=ni)},reset:function(){N=!1,JA=null,W=null,MA=null,LA=null,SA=null,WA=null,mA=null,fi=null}}}let t=new i,o=new I,h=new s,f=new WeakMap,y=new WeakMap,M={},g={},n={},E=new WeakMap,P=[],R=null,H=!1,c=null,S=null,r=null,z=null,B=null,C=null,v=null,Q=new TA(0,0,0),x=0,w=!1,G=null,a=null,F=null,D=null,T=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),b=!1,eA=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(eA=parseFloat(/^WebGL (\d)/.exec(X)[1]),b=eA>=1):X.indexOf("OpenGL ES")!==-1&&(eA=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),b=eA>=2);let hA=null,sA={},yA=e.getParameter(e.SCISSOR_BOX),EA=e.getParameter(e.VIEWPORT),jA=new Ri().fromArray(yA),GA=new Ri().fromArray(EA);function xA(N,JA,W,MA){let LA=new Uint8Array(4),SA=e.createTexture();e.bindTexture(N,SA),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let WA=0;WA<W;WA++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(JA,0,e.RGBA,1,1,MA,0,e.RGBA,e.UNSIGNED_BYTE,LA):e.texImage2D(JA+WA,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,LA);return SA}let Z={};Z[e.TEXTURE_2D]=xA(e.TEXTURE_2D,e.TEXTURE_2D,1),Z[e.TEXTURE_CUBE_MAP]=xA(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[e.TEXTURE_2D_ARRAY]=xA(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Z[e.TEXTURE_3D]=xA(e.TEXTURE_3D,e.TEXTURE_3D,1,1),t.setClear(0,0,0,1),o.setClear(1),h.setClear(0),p(e.DEPTH_TEST),o.setFunc(Js),j(!1),_(VM),p(e.CULL_FACE),gA(QI);function p(N){M[N]!==!0&&(e.enable(N),M[N]=!0)}function CA(N){M[N]!==!1&&(e.disable(N),M[N]=!1)}function BA(N,JA){return n[N]!==JA?(e.bindFramebuffer(N,JA),n[N]=JA,N===e.DRAW_FRAMEBUFFER&&(n[e.FRAMEBUFFER]=JA),N===e.FRAMEBUFFER&&(n[e.DRAW_FRAMEBUFFER]=JA),!0):!1}function vA(N,JA){let W=P,MA=!1;if(N){W=E.get(JA),W===void 0&&(W=[],E.set(JA,W));let LA=N.textures;if(W.length!==LA.length||W[0]!==e.COLOR_ATTACHMENT0){for(let SA=0,WA=LA.length;SA<WA;SA++)W[SA]=e.COLOR_ATTACHMENT0+SA;W.length=LA.length,MA=!0}}else W[0]!==e.BACK&&(W[0]=e.BACK,MA=!0);MA&&e.drawBuffers(W)}function YA(N){return R!==N?(e.useProgram(N),R=N,!0):!1}let Ii={[qe]:e.FUNC_ADD,[eg]:e.FUNC_SUBTRACT,[sg]:e.FUNC_REVERSE_SUBTRACT};Ii[tg]=e.MIN,Ii[og]=e.MAX;let fA={[hg]:e.ZERO,[fg]:e.ONE,[yg]:e.SRC_COLOR,[qM]:e.SRC_ALPHA,[cg]:e.SRC_ALPHA_SATURATE,[gg]:e.DST_COLOR,[ng]:e.DST_ALPHA,[Mg]:e.ONE_MINUS_SRC_COLOR,[_M]:e.ONE_MINUS_SRC_ALPHA,[Pg]:e.ONE_MINUS_DST_COLOR,[Eg]:e.ONE_MINUS_DST_ALPHA,[Hg]:e.CONSTANT_COLOR,[zg]:e.ONE_MINUS_CONSTANT_COLOR,[Sg]:e.CONSTANT_ALPHA,[Rg]:e.ONE_MINUS_CONSTANT_ALPHA};function gA(N,JA,W,MA,LA,SA,WA,mA,fi,ni){if(N===QI){H===!0&&(CA(e.BLEND),H=!1);return}if(H===!1&&(p(e.BLEND),H=!0),N!==Ig){if(N!==c||ni!==w){if((S!==qe||B!==qe)&&(e.blendEquation(e.FUNC_ADD),S=qe,B=qe),ni)switch(N){case js:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case XM:e.blendFunc(e.ONE,e.ONE);break;case ZM:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case WM:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ZA("WebGLState: Invalid blending: ",N);break}else switch(N){case js:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case XM:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ZM:ZA("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case WM:ZA("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ZA("WebGLState: Invalid blending: ",N);break}r=null,z=null,C=null,v=null,Q.set(0,0,0),x=0,c=N,w=ni}return}LA=LA||JA,SA=SA||W,WA=WA||MA,(JA!==S||LA!==B)&&(e.blendEquationSeparate(Ii[JA],Ii[LA]),S=JA,B=LA),(W!==r||MA!==z||SA!==C||WA!==v)&&(e.blendFuncSeparate(fA[W],fA[MA],fA[SA],fA[WA]),r=W,z=MA,C=SA,v=WA),(mA.equals(Q)===!1||fi!==x)&&(e.blendColor(mA.r,mA.g,mA.b,fi),Q.copy(mA),x=fi),c=N,w=!1}function HA(N,JA){N.side===b8?CA(e.CULL_FACE):p(e.CULL_FACE);let W=N.side===z8;JA&&(W=!W),j(W),N.blending===js&&N.transparent===!1?gA(QI):gA(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),t.setMask(N.colorWrite);let MA=N.stencilWrite;h.setTest(MA),MA&&(h.setMask(N.stencilWriteMask),h.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),h.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),tA(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?p(e.SAMPLE_ALPHA_TO_COVERAGE):CA(e.SAMPLE_ALPHA_TO_COVERAGE)}function j(N){G!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),G=N)}function _(N){N!==$E?(p(e.CULL_FACE),N!==a&&(N===VM?e.cullFace(e.BACK):N===Ag?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):CA(e.CULL_FACE),a=N}function IA(N){N!==F&&(b&&e.lineWidth(N),F=N)}function tA(N,JA,W){N?(p(e.POLYGON_OFFSET_FILL),(D!==JA||T!==W)&&(D=JA,T=W,o.getReversed()&&(JA=-JA),e.polygonOffset(JA,W))):CA(e.POLYGON_OFFSET_FILL)}function nA(N){N?p(e.SCISSOR_TEST):CA(e.SCISSOR_TEST)}function V(N){N===void 0&&(N=e.TEXTURE0+Y-1),hA!==N&&(e.activeTexture(N),hA=N)}function K(N,JA,W){W===void 0&&(hA===null?W=e.TEXTURE0+Y-1:W=hA);let MA=sA[W];MA===void 0&&(MA={type:void 0,texture:void 0},sA[W]=MA),(MA.type!==N||MA.texture!==JA)&&(hA!==W&&(e.activeTexture(W),hA=W),e.bindTexture(N,JA||Z[N]),MA.type=N,MA.texture=JA)}function rA(){let N=sA[hA];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function KA(){try{e.compressedTexImage2D(...arguments)}catch(N){ZA("WebGLState:",N)}}function U(){try{e.compressedTexImage3D(...arguments)}catch(N){ZA("WebGLState:",N)}}function J(){try{e.texSubImage2D(...arguments)}catch(N){ZA("WebGLState:",N)}}function l(){try{e.texSubImage3D(...arguments)}catch(N){ZA("WebGLState:",N)}}function u(){try{e.compressedTexSubImage2D(...arguments)}catch(N){ZA("WebGLState:",N)}}function m(){try{e.compressedTexSubImage3D(...arguments)}catch(N){ZA("WebGLState:",N)}}function PA(){try{e.texStorage2D(...arguments)}catch(N){ZA("WebGLState:",N)}}function QA(){try{e.texStorage3D(...arguments)}catch(N){ZA("WebGLState:",N)}}function iA(){try{e.texImage2D(...arguments)}catch(N){ZA("WebGLState:",N)}}function q(){try{e.texImage3D(...arguments)}catch(N){ZA("WebGLState:",N)}}function zA(N){return g[N]!==void 0?g[N]:e.getParameter(N)}function DA(N,JA){g[N]!==JA&&(e.pixelStorei(N,JA),g[N]=JA)}function RA(N){jA.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),jA.copy(N))}function wA(N){GA.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),GA.copy(N))}function bA(N,JA){let W=y.get(JA);W===void 0&&(W=new WeakMap,y.set(JA,W));let MA=W.get(N);MA===void 0&&(MA=e.getUniformBlockIndex(JA,N.name),W.set(N,MA))}function pA(N,JA){let MA=y.get(JA).get(N);f.get(JA)!==MA&&(e.uniformBlockBinding(JA,MA,N.__bindingPointIndex),f.set(JA,MA))}function Ai(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),M={},g={},hA=null,sA={},n={},E=new WeakMap,P=[],R=null,H=!1,c=null,S=null,r=null,z=null,B=null,C=null,v=null,Q=new TA(0,0,0),x=0,w=!1,G=null,a=null,F=null,D=null,T=null,jA.set(0,0,e.canvas.width,e.canvas.height),GA.set(0,0,e.canvas.width,e.canvas.height),t.reset(),o.reset(),h.reset()}return{buffers:{color:t,depth:o,stencil:h},enable:p,disable:CA,bindFramebuffer:BA,drawBuffers:vA,useProgram:YA,setBlending:gA,setMaterial:HA,setFlipSided:j,setCullFace:_,setLineWidth:IA,setPolygonOffset:tA,setScissorTest:nA,activeTexture:V,bindTexture:K,unbindTexture:rA,compressedTexImage2D:KA,compressedTexImage3D:U,texImage2D:iA,texImage3D:q,pixelStorei:DA,getParameter:zA,updateUBOMapping:bA,uniformBlockBinding:pA,texStorage2D:PA,texStorage3D:QA,texSubImage2D:J,texSubImage3D:l,compressedTexSubImage2D:u,compressedTexSubImage3D:m,scissor:RA,viewport:wA,reset:Ai}}function Tx(e,A,i,I,s,t,o){let h=A.has("WEBGL_multisampled_render_to_texture")?A.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),y=new cA,M=new WeakMap,g=new Set,n,E=new WeakMap,P=!1;try{P=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function R(U,J){return P?new OffscreenCanvas(U,J):ut("canvas")}function H(U,J,l){let u=1,m=KA(U);if((m.width>l||m.height>l)&&(u=l/Math.max(m.width,m.height)),u<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let PA=Math.floor(u*m.width),QA=Math.floor(u*m.height);n===void 0&&(n=R(PA,QA));let iA=J?R(PA,QA):n;return iA.width=PA,iA.height=QA,iA.getContext("2d").drawImage(U,0,0,PA,QA),UA("WebGLRenderer: Texture has been resized from ("+m.width+"x"+m.height+") to ("+PA+"x"+QA+")."),iA}else return"data"in U&&UA("WebGLRenderer: Image in DataTexture is too big ("+m.width+"x"+m.height+")."),U;return U}function c(U){return U.generateMipmaps}function S(U){e.generateMipmap(U)}function r(U){return U.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?e.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function z(U,J,l,u,m,PA=!1){if(U!==null){if(e[U]!==void 0)return e[U];UA("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let QA;u&&(QA=A.get("EXT_texture_norm16"),QA||UA("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let iA=J;if(J===e.RED&&(l===e.FLOAT&&(iA=e.R32F),l===e.HALF_FLOAT&&(iA=e.R16F),l===e.UNSIGNED_BYTE&&(iA=e.R8),l===e.UNSIGNED_SHORT&&QA&&(iA=QA.R16_EXT),l===e.SHORT&&QA&&(iA=QA.R16_SNORM_EXT)),J===e.RED_INTEGER&&(l===e.UNSIGNED_BYTE&&(iA=e.R8UI),l===e.UNSIGNED_SHORT&&(iA=e.R16UI),l===e.UNSIGNED_INT&&(iA=e.R32UI),l===e.BYTE&&(iA=e.R8I),l===e.SHORT&&(iA=e.R16I),l===e.INT&&(iA=e.R32I)),J===e.RG&&(l===e.FLOAT&&(iA=e.RG32F),l===e.HALF_FLOAT&&(iA=e.RG16F),l===e.UNSIGNED_BYTE&&(iA=e.RG8),l===e.UNSIGNED_SHORT&&QA&&(iA=QA.RG16_EXT),l===e.SHORT&&QA&&(iA=QA.RG16_SNORM_EXT)),J===e.RG_INTEGER&&(l===e.UNSIGNED_BYTE&&(iA=e.RG8UI),l===e.UNSIGNED_SHORT&&(iA=e.RG16UI),l===e.UNSIGNED_INT&&(iA=e.RG32UI),l===e.BYTE&&(iA=e.RG8I),l===e.SHORT&&(iA=e.RG16I),l===e.INT&&(iA=e.RG32I)),J===e.RGB_INTEGER&&(l===e.UNSIGNED_BYTE&&(iA=e.RGB8UI),l===e.UNSIGNED_SHORT&&(iA=e.RGB16UI),l===e.UNSIGNED_INT&&(iA=e.RGB32UI),l===e.BYTE&&(iA=e.RGB8I),l===e.SHORT&&(iA=e.RGB16I),l===e.INT&&(iA=e.RGB32I)),J===e.RGBA_INTEGER&&(l===e.UNSIGNED_BYTE&&(iA=e.RGBA8UI),l===e.UNSIGNED_SHORT&&(iA=e.RGBA16UI),l===e.UNSIGNED_INT&&(iA=e.RGBA32UI),l===e.BYTE&&(iA=e.RGBA8I),l===e.SHORT&&(iA=e.RGBA16I),l===e.INT&&(iA=e.RGBA32I)),J===e.RGB&&(l===e.UNSIGNED_SHORT&&QA&&(iA=QA.RGB16_EXT),l===e.SHORT&&QA&&(iA=QA.RGB16_SNORM_EXT),l===e.UNSIGNED_INT_5_9_9_9_REV&&(iA=e.RGB9_E5),l===e.UNSIGNED_INT_10F_11F_11F_REV&&(iA=e.R11F_G11F_B10F)),J===e.RGBA){let q=PA?dt:yi.getTransfer(m);l===e.FLOAT&&(iA=e.RGBA32F),l===e.HALF_FLOAT&&(iA=e.RGBA16F),l===e.UNSIGNED_BYTE&&(iA=q===ci?e.SRGB8_ALPHA8:e.RGBA8),l===e.UNSIGNED_SHORT&&QA&&(iA=QA.RGBA16_EXT),l===e.SHORT&&QA&&(iA=QA.RGBA16_SNORM_EXT),l===e.UNSIGNED_SHORT_4_4_4_4&&(iA=e.RGBA4),l===e.UNSIGNED_SHORT_5_5_5_1&&(iA=e.RGB5_A1)}return(iA===e.R16F||iA===e.R32F||iA===e.RG16F||iA===e.RG32F||iA===e.RGBA16F||iA===e.RGBA32F)&&A.get("EXT_color_buffer_float"),iA}function B(U,J){let l;return U?J===null||J===p8||J===bs?l=e.DEPTH24_STENCIL8:J===H8?l=e.DEPTH32F_STENCIL8:J===us&&(l=e.DEPTH24_STENCIL8,UA("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):J===null||J===p8||J===bs?l=e.DEPTH_COMPONENT24:J===H8?l=e.DEPTH_COMPONENT32F:J===us&&(l=e.DEPTH_COMPONENT16),l}function C(U,J){return c(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ti&&U.minFilter!==ri?Math.log2(Math.max(J.width,J.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?J.mipmaps.length:1}function v(U){let J=U.target;J.removeEventListener("dispose",v),x(J),J.isVideoTexture&&M.delete(J),J.isHTMLTexture&&g.delete(J)}function Q(U){let J=U.target;J.removeEventListener("dispose",Q),G(J)}function x(U){let J=I.get(U);if(J.__webglInit===void 0)return;let l=U.source,u=E.get(l);if(u){let m=u[J.__cacheKey];m.usedTimes--,m.usedTimes===0&&w(U),Object.keys(u).length===0&&E.delete(l)}I.remove(U)}function w(U){let J=I.get(U);e.deleteTexture(J.__webglTexture);let l=U.source,u=E.get(l);delete u[J.__cacheKey],o.memory.textures--}function G(U){let J=I.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),I.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let u=0;u<6;u++){if(Array.isArray(J.__webglFramebuffer[u]))for(let m=0;m<J.__webglFramebuffer[u].length;m++)e.deleteFramebuffer(J.__webglFramebuffer[u][m]);else e.deleteFramebuffer(J.__webglFramebuffer[u]);J.__webglDepthbuffer&&e.deleteRenderbuffer(J.__webglDepthbuffer[u])}else{if(Array.isArray(J.__webglFramebuffer))for(let u=0;u<J.__webglFramebuffer.length;u++)e.deleteFramebuffer(J.__webglFramebuffer[u]);else e.deleteFramebuffer(J.__webglFramebuffer);if(J.__webglDepthbuffer&&e.deleteRenderbuffer(J.__webglDepthbuffer),J.__webglMultisampledFramebuffer&&e.deleteFramebuffer(J.__webglMultisampledFramebuffer),J.__webglColorRenderbuffer)for(let u=0;u<J.__webglColorRenderbuffer.length;u++)J.__webglColorRenderbuffer[u]&&e.deleteRenderbuffer(J.__webglColorRenderbuffer[u]);J.__webglDepthRenderbuffer&&e.deleteRenderbuffer(J.__webglDepthRenderbuffer)}let l=U.textures;for(let u=0,m=l.length;u<m;u++){let PA=I.get(l[u]);PA.__webglTexture&&(e.deleteTexture(PA.__webglTexture),o.memory.textures--),I.remove(l[u])}I.remove(U)}let a=0;function F(){a=0}function D(){return a}function T(U){a=U}function Y(){let U=a;return U>=s.maxTextures&&UA("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),a+=1,U}function b(U){let J=[];return J.push(U.wrapS),J.push(U.wrapT),J.push(U.wrapR||0),J.push(U.magFilter),J.push(U.minFilter),J.push(U.anisotropy),J.push(U.internalFormat),J.push(U.format),J.push(U.type),J.push(U.generateMipmaps),J.push(U.premultiplyAlpha),J.push(U.flipY),J.push(U.unpackAlignment),J.push(U.colorSpace),J.join()}function eA(U,J){let l=I.get(U);if(U.isVideoTexture&&K(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&l.__version!==U.version){let u=U.image;if(u===null)UA("WebGLRenderer: Texture marked for update but no image data found.");else if(u.complete===!1)UA("WebGLRenderer: Texture marked for update but image is incomplete");else{CA(l,U,J);return}}else U.isExternalTexture&&(l.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,l.__webglTexture,e.TEXTURE0+J)}function X(U,J){let l=I.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&l.__version!==U.version){CA(l,U,J);return}else U.isExternalTexture&&(l.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,l.__webglTexture,e.TEXTURE0+J)}function hA(U,J){let l=I.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&l.__version!==U.version){CA(l,U,J);return}i.bindTexture(e.TEXTURE_3D,l.__webglTexture,e.TEXTURE0+J)}function sA(U,J){let l=I.get(U);if(U.isCubeDepthTexture!==!0&&U.version>0&&l.__version!==U.version){BA(l,U,J);return}i.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture,e.TEXTURE0+J)}let yA={[le]:e.REPEAT,[o8]:e.CLAMP_TO_EDGE,[je]:e.MIRRORED_REPEAT},EA={[Ti]:e.NEAREST,[hn]:e.NEAREST_MIPMAP_NEAREST,[ds]:e.NEAREST_MIPMAP_LINEAR,[ri]:e.LINEAR,[ro]:e.LINEAR_MIPMAP_NEAREST,[BI]:e.LINEAR_MIPMAP_LINEAR},jA={[Gg]:e.NEVER,[kg]:e.ALWAYS,[ag]:e.LESS,[xf]:e.LEQUAL,[Ug]:e.EQUAL,[Jf]:e.GEQUAL,[Dg]:e.GREATER,[Kg]:e.NOTEQUAL};function GA(U,J){if(J.type===H8&&A.has("OES_texture_float_linear")===!1&&(J.magFilter===ri||J.magFilter===ro||J.magFilter===ds||J.magFilter===BI||J.minFilter===ri||J.minFilter===ro||J.minFilter===ds||J.minFilter===BI)&&UA("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(U,e.TEXTURE_WRAP_S,yA[J.wrapS]),e.texParameteri(U,e.TEXTURE_WRAP_T,yA[J.wrapT]),(U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY)&&e.texParameteri(U,e.TEXTURE_WRAP_R,yA[J.wrapR]),e.texParameteri(U,e.TEXTURE_MAG_FILTER,EA[J.magFilter]),e.texParameteri(U,e.TEXTURE_MIN_FILTER,EA[J.minFilter]),J.compareFunction&&(e.texParameteri(U,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(U,e.TEXTURE_COMPARE_FUNC,jA[J.compareFunction])),A.has("EXT_texture_filter_anisotropic")===!0){if(J.magFilter===Ti||J.minFilter!==ds&&J.minFilter!==BI||J.type===H8&&A.has("OES_texture_float_linear")===!1)return;if(J.anisotropy>1||I.get(J).__currentAnisotropy){let l=A.get("EXT_texture_filter_anisotropic");e.texParameterf(U,l.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(J.anisotropy,s.getMaxAnisotropy())),I.get(J).__currentAnisotropy=J.anisotropy}}}function xA(U,J){let l=!1;U.__webglInit===void 0&&(U.__webglInit=!0,J.addEventListener("dispose",v));let u=J.source,m=E.get(u);m===void 0&&(m={},E.set(u,m));let PA=b(J);if(PA!==U.__cacheKey){m[PA]===void 0&&(m[PA]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,l=!0),m[PA].usedTimes++;let QA=m[U.__cacheKey];QA!==void 0&&(m[U.__cacheKey].usedTimes--,QA.usedTimes===0&&w(J)),U.__cacheKey=PA,U.__webglTexture=m[PA].texture}return l}function Z(U,J,l){return Math.floor(Math.floor(U/l)/J)}function p(U,J,l,u){let PA=U.updateRanges;if(PA.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,J.width,J.height,l,u,J.data);else{PA.sort((DA,RA)=>DA.start-RA.start);let QA=0;for(let DA=1;DA<PA.length;DA++){let RA=PA[QA],wA=PA[DA],bA=RA.start+RA.count,pA=Z(wA.start,J.width,4),Ai=Z(RA.start,J.width,4);wA.start<=bA+1&&pA===Ai&&Z(wA.start+wA.count-1,J.width,4)===pA?RA.count=Math.max(RA.count,wA.start+wA.count-RA.start):(++QA,PA[QA]=wA)}PA.length=QA+1;let iA=i.getParameter(e.UNPACK_ROW_LENGTH),q=i.getParameter(e.UNPACK_SKIP_PIXELS),zA=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,J.width);for(let DA=0,RA=PA.length;DA<RA;DA++){let wA=PA[DA],bA=Math.floor(wA.start/4),pA=Math.ceil(wA.count/4),Ai=bA%J.width,N=Math.floor(bA/J.width),JA=pA,W=1;i.pixelStorei(e.UNPACK_SKIP_PIXELS,Ai),i.pixelStorei(e.UNPACK_SKIP_ROWS,N),i.texSubImage2D(e.TEXTURE_2D,0,Ai,N,JA,W,l,u,J.data)}U.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,iA),i.pixelStorei(e.UNPACK_SKIP_PIXELS,q),i.pixelStorei(e.UNPACK_SKIP_ROWS,zA)}}function CA(U,J,l){let u=e.TEXTURE_2D;(J.isDataArrayTexture||J.isCompressedArrayTexture)&&(u=e.TEXTURE_2D_ARRAY),J.isData3DTexture&&(u=e.TEXTURE_3D);let m=xA(U,J),PA=J.source;i.bindTexture(u,U.__webglTexture,e.TEXTURE0+l);let QA=I.get(PA);if(PA.version!==QA.__version||m===!0){if(i.activeTexture(e.TEXTURE0+l),(typeof ImageBitmap<"u"&&J.image instanceof ImageBitmap)===!1){let W=yi.getPrimaries(yi.workingColorSpace),MA=J.colorSpace===jI?null:yi.getPrimaries(J.colorSpace),LA=J.colorSpace===jI||W===MA?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,J.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,LA)}i.pixelStorei(e.UNPACK_ALIGNMENT,J.unpackAlignment);let q=H(J.image,!1,s.maxTextureSize);q=rA(J,q);let zA=t.convert(J.format,J.colorSpace),DA=t.convert(J.type),RA=z(J.internalFormat,zA,DA,J.normalized,J.colorSpace,J.isVideoTexture);GA(u,J);let wA,bA=J.mipmaps,pA=J.isVideoTexture!==!0,Ai=QA.__version===void 0||m===!0,N=PA.dataReady,JA=C(J,q);if(J.isDepthTexture)RA=B(J.format===Me,J.type),Ai&&(pA?i.texStorage2D(e.TEXTURE_2D,1,RA,q.width,q.height):i.texImage2D(e.TEXTURE_2D,0,RA,q.width,q.height,0,zA,DA,null));else if(J.isDataTexture)if(bA.length>0){pA&&Ai&&i.texStorage2D(e.TEXTURE_2D,JA,RA,bA[0].width,bA[0].height);for(let W=0,MA=bA.length;W<MA;W++)wA=bA[W],pA?N&&i.texSubImage2D(e.TEXTURE_2D,W,0,0,wA.width,wA.height,zA,DA,wA.data):i.texImage2D(e.TEXTURE_2D,W,RA,wA.width,wA.height,0,zA,DA,wA.data);J.generateMipmaps=!1}else pA?(Ai&&i.texStorage2D(e.TEXTURE_2D,JA,RA,q.width,q.height),N&&p(J,q,zA,DA)):i.texImage2D(e.TEXTURE_2D,0,RA,q.width,q.height,0,zA,DA,q.data);else if(J.isCompressedTexture)if(J.isCompressedArrayTexture){pA&&Ai&&i.texStorage3D(e.TEXTURE_2D_ARRAY,JA,RA,bA[0].width,bA[0].height,q.depth);for(let W=0,MA=bA.length;W<MA;W++)if(wA=bA[W],J.format!==I8)if(zA!==null)if(pA){if(N)if(J.layerUpdates.size>0){let LA=Hn(wA.width,wA.height,J.format,J.type);for(let SA of J.layerUpdates){let WA=wA.data.subarray(SA*LA/wA.data.BYTES_PER_ELEMENT,(SA+1)*LA/wA.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,W,0,0,SA,wA.width,wA.height,1,zA,WA)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,W,0,0,0,wA.width,wA.height,q.depth,zA,wA.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,W,RA,wA.width,wA.height,q.depth,0,wA.data,0,0);else UA("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pA?N&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,W,0,0,0,wA.width,wA.height,q.depth,zA,DA,wA.data):i.texImage3D(e.TEXTURE_2D_ARRAY,W,RA,wA.width,wA.height,q.depth,0,zA,DA,wA.data);J.layerUpdates.size>0&&J.clearLayerUpdates()}else{pA&&Ai&&i.texStorage2D(e.TEXTURE_2D,JA,RA,bA[0].width,bA[0].height);for(let W=0,MA=bA.length;W<MA;W++)wA=bA[W],J.format!==I8?zA!==null?pA?N&&i.compressedTexSubImage2D(e.TEXTURE_2D,W,0,0,wA.width,wA.height,zA,wA.data):i.compressedTexImage2D(e.TEXTURE_2D,W,RA,wA.width,wA.height,0,wA.data):UA("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pA?N&&i.texSubImage2D(e.TEXTURE_2D,W,0,0,wA.width,wA.height,zA,DA,wA.data):i.texImage2D(e.TEXTURE_2D,W,RA,wA.width,wA.height,0,zA,DA,wA.data)}else if(J.isDataArrayTexture)if(pA){if(Ai&&i.texStorage3D(e.TEXTURE_2D_ARRAY,JA,RA,q.width,q.height,q.depth),N)if(J.layerUpdates.size>0){let W=Hn(q.width,q.height,J.format,J.type);for(let MA of J.layerUpdates){let LA=q.data.subarray(MA*W/q.data.BYTES_PER_ELEMENT,(MA+1)*W/q.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,MA,q.width,q.height,1,zA,DA,LA)}J.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,zA,DA,q.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,RA,q.width,q.height,q.depth,0,zA,DA,q.data);else if(J.isData3DTexture)pA?(Ai&&i.texStorage3D(e.TEXTURE_3D,JA,RA,q.width,q.height,q.depth),N&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,zA,DA,q.data)):i.texImage3D(e.TEXTURE_3D,0,RA,q.width,q.height,q.depth,0,zA,DA,q.data);else if(J.isFramebufferTexture){if(Ai)if(pA)i.texStorage2D(e.TEXTURE_2D,JA,RA,q.width,q.height);else{let W=q.width,MA=q.height;for(let LA=0;LA<JA;LA++)i.texImage2D(e.TEXTURE_2D,LA,RA,W,MA,0,zA,DA,null),W>>=1,MA>>=1}}else if(J.isHTMLTexture){if("texElementImage2D"in e){let W=e.canvas;if(W.hasAttribute("layoutsubtree")||W.setAttribute("layoutsubtree","true"),q.parentNode!==W){W.appendChild(q),g.add(J),W.onpaint=MA=>{let LA=MA.changedElements;for(let SA of g)LA.includes(SA.image)&&(SA.needsUpdate=!0)},W.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,q);else{let LA=e.RGBA,SA=e.RGBA,WA=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,LA,SA,WA,q)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(bA.length>0){if(pA&&Ai){let W=KA(bA[0]);i.texStorage2D(e.TEXTURE_2D,JA,RA,W.width,W.height)}for(let W=0,MA=bA.length;W<MA;W++)wA=bA[W],pA?N&&i.texSubImage2D(e.TEXTURE_2D,W,0,0,zA,DA,wA):i.texImage2D(e.TEXTURE_2D,W,RA,zA,DA,wA);J.generateMipmaps=!1}else if(pA){if(Ai){let W=KA(q);i.texStorage2D(e.TEXTURE_2D,JA,RA,W.width,W.height)}N&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,zA,DA,q)}else i.texImage2D(e.TEXTURE_2D,0,RA,zA,DA,q);c(J)&&S(u),QA.__version=PA.version,J.onUpdate&&J.onUpdate(J)}U.__version=J.version}function BA(U,J,l){if(J.image.length!==6)return;let u=xA(U,J),m=J.source;i.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+l);let PA=I.get(m);if(m.version!==PA.__version||u===!0){i.activeTexture(e.TEXTURE0+l);let QA=yi.getPrimaries(yi.workingColorSpace),iA=J.colorSpace===jI?null:yi.getPrimaries(J.colorSpace),q=J.colorSpace===jI||QA===iA?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,J.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,J.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let zA=J.isCompressedTexture||J.image[0].isCompressedTexture,DA=J.image[0]&&J.image[0].isDataTexture,RA=[];for(let SA=0;SA<6;SA++)!zA&&!DA?RA[SA]=H(J.image[SA],!0,s.maxCubemapSize):RA[SA]=DA?J.image[SA].image:J.image[SA],RA[SA]=rA(J,RA[SA]);let wA=RA[0],bA=t.convert(J.format,J.colorSpace),pA=t.convert(J.type),Ai=z(J.internalFormat,bA,pA,J.normalized,J.colorSpace),N=J.isVideoTexture!==!0,JA=PA.__version===void 0||u===!0,W=m.dataReady,MA=C(J,wA);GA(e.TEXTURE_CUBE_MAP,J);let LA;if(zA){N&&JA&&i.texStorage2D(e.TEXTURE_CUBE_MAP,MA,Ai,wA.width,wA.height);for(let SA=0;SA<6;SA++){LA=RA[SA].mipmaps;for(let WA=0;WA<LA.length;WA++){let mA=LA[WA];J.format!==I8?bA!==null?N?W&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+SA,WA,0,0,mA.width,mA.height,bA,mA.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+SA,WA,Ai,mA.width,mA.height,0,mA.data):UA("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?W&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+SA,WA,0,0,mA.width,mA.height,bA,pA,mA.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+SA,WA,Ai,mA.width,mA.height,0,bA,pA,mA.data)}}}else{if(LA=J.mipmaps,N&&JA){LA.length>0&&MA++;let SA=KA(RA[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,MA,Ai,SA.width,SA.height)}for(let SA=0;SA<6;SA++)if(DA){N?W&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+SA,0,0,0,RA[SA].width,RA[SA].height,bA,pA,RA[SA].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+SA,0,Ai,RA[SA].width,RA[SA].height,0,bA,pA,RA[SA].data);for(let WA=0;WA<LA.length;WA++){let fi=LA[WA].image[SA].image;N?W&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+SA,WA+1,0,0,fi.width,fi.height,bA,pA,fi.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+SA,WA+1,Ai,fi.width,fi.height,0,bA,pA,fi.data)}}else{N?W&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+SA,0,0,0,bA,pA,RA[SA]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+SA,0,Ai,bA,pA,RA[SA]);for(let WA=0;WA<LA.length;WA++){let mA=LA[WA];N?W&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+SA,WA+1,0,0,bA,pA,mA.image[SA]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+SA,WA+1,Ai,bA,pA,mA.image[SA])}}}c(J)&&S(e.TEXTURE_CUBE_MAP),PA.__version=m.version,J.onUpdate&&J.onUpdate(J)}U.__version=J.version}function vA(U,J,l,u,m,PA){let QA=t.convert(l.format,l.colorSpace),iA=t.convert(l.type),q=z(l.internalFormat,QA,iA,l.normalized,l.colorSpace),zA=I.get(J),DA=I.get(l);if(DA.__renderTarget=J,!zA.__hasExternalTextures){let RA=Math.max(1,J.width>>PA),wA=Math.max(1,J.height>>PA);m===e.TEXTURE_3D||m===e.TEXTURE_2D_ARRAY?i.texImage3D(m,PA,q,RA,wA,J.depth,0,QA,iA,null):i.texImage2D(m,PA,q,RA,wA,0,QA,iA,null)}i.bindFramebuffer(e.FRAMEBUFFER,U),V(J)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,m,DA.__webglTexture,0,nA(J)):(m===e.TEXTURE_2D||m>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&m<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,u,m,DA.__webglTexture,PA),i.bindFramebuffer(e.FRAMEBUFFER,null)}function YA(U,J,l){if(e.bindRenderbuffer(e.RENDERBUFFER,U),J.depthBuffer){let u=J.depthTexture,m=u&&u.isDepthTexture?u.type:null,PA=B(J.stencilBuffer,m),QA=J.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;V(J)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nA(J),PA,J.width,J.height):l?e.renderbufferStorageMultisample(e.RENDERBUFFER,nA(J),PA,J.width,J.height):e.renderbufferStorage(e.RENDERBUFFER,PA,J.width,J.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,QA,e.RENDERBUFFER,U)}else{let u=J.textures;for(let m=0;m<u.length;m++){let PA=u[m],QA=t.convert(PA.format,PA.colorSpace),iA=t.convert(PA.type),q=z(PA.internalFormat,QA,iA,PA.normalized,PA.colorSpace);V(J)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nA(J),q,J.width,J.height):l?e.renderbufferStorageMultisample(e.RENDERBUFFER,nA(J),q,J.width,J.height):e.renderbufferStorage(e.RENDERBUFFER,q,J.width,J.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ii(U,J,l){let u=J.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,U),!(J.depthTexture&&J.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let m=I.get(J.depthTexture);if(m.__renderTarget=J,(!m.__webglTexture||J.depthTexture.image.width!==J.width||J.depthTexture.image.height!==J.height)&&(J.depthTexture.image.width=J.width,J.depthTexture.image.height=J.height,J.depthTexture.needsUpdate=!0),u){if(m.__webglInit===void 0&&(m.__webglInit=!0,J.depthTexture.addEventListener("dispose",v)),m.__webglTexture===void 0){m.__webglTexture=e.createTexture(),i.bindTexture(e.TEXTURE_CUBE_MAP,m.__webglTexture),GA(e.TEXTURE_CUBE_MAP,J.depthTexture);let zA=t.convert(J.depthTexture.format),DA=t.convert(J.depthTexture.type),RA;J.depthTexture.format===PI?RA=e.DEPTH_COMPONENT24:J.depthTexture.format===Me&&(RA=e.DEPTH24_STENCIL8);for(let wA=0;wA<6;wA++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+wA,0,RA,J.width,J.height,0,zA,DA,null)}}else eA(J.depthTexture,0);let PA=m.__webglTexture,QA=nA(J),iA=u?e.TEXTURE_CUBE_MAP_POSITIVE_X+l:e.TEXTURE_2D,q=J.depthTexture.format===Me?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(J.depthTexture.format===PI)V(J)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,q,iA,PA,0,QA):e.framebufferTexture2D(e.FRAMEBUFFER,q,iA,PA,0);else if(J.depthTexture.format===Me)V(J)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,q,iA,PA,0,QA):e.framebufferTexture2D(e.FRAMEBUFFER,q,iA,PA,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fA(U){let J=I.get(U),l=U.isWebGLCubeRenderTarget===!0;if(J.__boundDepthTexture!==U.depthTexture){let u=U.depthTexture;if(J.__depthDisposeCallback&&J.__depthDisposeCallback(),u){let m=()=>{delete J.__boundDepthTexture,delete J.__depthDisposeCallback,u.removeEventListener("dispose",m)};u.addEventListener("dispose",m),J.__depthDisposeCallback=m}J.__boundDepthTexture=u}if(U.depthTexture&&!J.__autoAllocateDepthBuffer)if(l)for(let u=0;u<6;u++)Ii(J.__webglFramebuffer[u],U,u);else{let u=U.texture.mipmaps;u&&u.length>0?Ii(J.__webglFramebuffer[0],U,0):Ii(J.__webglFramebuffer,U,0)}else if(l){J.__webglDepthbuffer=[];for(let u=0;u<6;u++)if(i.bindFramebuffer(e.FRAMEBUFFER,J.__webglFramebuffer[u]),J.__webglDepthbuffer[u]===void 0)J.__webglDepthbuffer[u]=e.createRenderbuffer(),YA(J.__webglDepthbuffer[u],U,!1);else{let m=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,PA=J.__webglDepthbuffer[u];e.bindRenderbuffer(e.RENDERBUFFER,PA),e.framebufferRenderbuffer(e.FRAMEBUFFER,m,e.RENDERBUFFER,PA)}}else{let u=U.texture.mipmaps;if(u&&u.length>0?i.bindFramebuffer(e.FRAMEBUFFER,J.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,J.__webglFramebuffer),J.__webglDepthbuffer===void 0)J.__webglDepthbuffer=e.createRenderbuffer(),YA(J.__webglDepthbuffer,U,!1);else{let m=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,PA=J.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,PA),e.framebufferRenderbuffer(e.FRAMEBUFFER,m,e.RENDERBUFFER,PA)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function gA(U,J,l){let u=I.get(U);J!==void 0&&vA(u.__webglFramebuffer,U,U.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),l!==void 0&&fA(U)}function HA(U){let J=U.texture,l=I.get(U),u=I.get(J);U.addEventListener("dispose",Q);let m=U.textures,PA=U.isWebGLCubeRenderTarget===!0,QA=m.length>1;if(QA||(u.__webglTexture===void 0&&(u.__webglTexture=e.createTexture()),u.__version=J.version,o.memory.textures++),PA){l.__webglFramebuffer=[];for(let iA=0;iA<6;iA++)if(J.mipmaps&&J.mipmaps.length>0){l.__webglFramebuffer[iA]=[];for(let q=0;q<J.mipmaps.length;q++)l.__webglFramebuffer[iA][q]=e.createFramebuffer()}else l.__webglFramebuffer[iA]=e.createFramebuffer()}else{if(J.mipmaps&&J.mipmaps.length>0){l.__webglFramebuffer=[];for(let iA=0;iA<J.mipmaps.length;iA++)l.__webglFramebuffer[iA]=e.createFramebuffer()}else l.__webglFramebuffer=e.createFramebuffer();if(QA)for(let iA=0,q=m.length;iA<q;iA++){let zA=I.get(m[iA]);zA.__webglTexture===void 0&&(zA.__webglTexture=e.createTexture(),o.memory.textures++)}if(U.samples>0&&V(U)===!1){l.__webglMultisampledFramebuffer=e.createFramebuffer(),l.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer);for(let iA=0;iA<m.length;iA++){let q=m[iA];l.__webglColorRenderbuffer[iA]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,l.__webglColorRenderbuffer[iA]);let zA=t.convert(q.format,q.colorSpace),DA=t.convert(q.type),RA=z(q.internalFormat,zA,DA,q.normalized,q.colorSpace,U.isXRRenderTarget===!0),wA=nA(U);e.renderbufferStorageMultisample(e.RENDERBUFFER,wA,RA,U.width,U.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+iA,e.RENDERBUFFER,l.__webglColorRenderbuffer[iA])}e.bindRenderbuffer(e.RENDERBUFFER,null),U.depthBuffer&&(l.__webglDepthRenderbuffer=e.createRenderbuffer(),YA(l.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(PA){i.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture),GA(e.TEXTURE_CUBE_MAP,J);for(let iA=0;iA<6;iA++)if(J.mipmaps&&J.mipmaps.length>0)for(let q=0;q<J.mipmaps.length;q++)vA(l.__webglFramebuffer[iA][q],U,J,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+iA,q);else vA(l.__webglFramebuffer[iA],U,J,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+iA,0);c(J)&&S(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(QA){for(let iA=0,q=m.length;iA<q;iA++){let zA=m[iA],DA=I.get(zA),RA=e.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(RA=U.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(RA,DA.__webglTexture),GA(RA,zA),vA(l.__webglFramebuffer,U,zA,e.COLOR_ATTACHMENT0+iA,RA,0),c(zA)&&S(RA)}i.unbindTexture()}else{let iA=e.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(iA=U.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(iA,u.__webglTexture),GA(iA,J),J.mipmaps&&J.mipmaps.length>0)for(let q=0;q<J.mipmaps.length;q++)vA(l.__webglFramebuffer[q],U,J,e.COLOR_ATTACHMENT0,iA,q);else vA(l.__webglFramebuffer,U,J,e.COLOR_ATTACHMENT0,iA,0);c(J)&&S(iA),i.unbindTexture()}U.depthBuffer&&fA(U)}function j(U){let J=U.textures;for(let l=0,u=J.length;l<u;l++){let m=J[l];if(c(m)){let PA=r(U),QA=I.get(m).__webglTexture;i.bindTexture(PA,QA),S(PA),i.unbindTexture()}}}let _=[],IA=[];function tA(U){if(U.samples>0){if(V(U)===!1){let J=U.textures,l=U.width,u=U.height,m=e.COLOR_BUFFER_BIT,PA=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,QA=I.get(U),iA=J.length>1;if(iA)for(let zA=0;zA<J.length;zA++)i.bindFramebuffer(e.FRAMEBUFFER,QA.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+zA,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,QA.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+zA,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,QA.__webglMultisampledFramebuffer);let q=U.texture.mipmaps;q&&q.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,QA.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,QA.__webglFramebuffer);for(let zA=0;zA<J.length;zA++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(m|=e.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(m|=e.STENCIL_BUFFER_BIT)),iA){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,QA.__webglColorRenderbuffer[zA]);let DA=I.get(J[zA]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,DA,0)}e.blitFramebuffer(0,0,l,u,0,0,l,u,m,e.NEAREST),f===!0&&(_.length=0,IA.length=0,_.push(e.COLOR_ATTACHMENT0+zA),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&(_.push(PA),IA.push(PA),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,IA)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),iA)for(let zA=0;zA<J.length;zA++){i.bindFramebuffer(e.FRAMEBUFFER,QA.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+zA,e.RENDERBUFFER,QA.__webglColorRenderbuffer[zA]);let DA=I.get(J[zA]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,QA.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+zA,e.TEXTURE_2D,DA,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,QA.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&f){let J=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[J])}}}function nA(U){return Math.min(s.maxSamples,U.samples)}function V(U){let J=I.get(U);return U.samples>0&&A.has("WEBGL_multisampled_render_to_texture")===!0&&J.__useRenderToTexture!==!1}function K(U){let J=o.render.frame;M.get(U)!==J&&(M.set(U,J),U.update())}function rA(U,J){let l=U.colorSpace,u=U.format,m=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||l!==Ne&&l!==jI&&(yi.getTransfer(l)===ci?(u!==I8||m!==v8)&&UA("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ZA("WebGLTextures: Unsupported texture color space:",l)),J}function KA(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(y.width=U.naturalWidth||U.width,y.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(y.width=U.displayWidth,y.height=U.displayHeight):(y.width=U.width,y.height=U.height),y}this.allocateTextureUnit=Y,this.resetTextureUnits=F,this.getTextureUnits=D,this.setTextureUnits=T,this.setTexture2D=eA,this.setTexture2DArray=X,this.setTexture3D=hA,this.setTextureCube=sA,this.rebindTextures=gA,this.setupRenderTarget=HA,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=tA,this.setupDepthRenderbuffer=fA,this.setupFrameBufferTexture=vA,this.useMultisampledRTT=V,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function $z(e,A){function i(I,s=jI){let t,o=yi.getTransfer(s);if(I===v8)return e.UNSIGNED_BYTE;if(I===dh)return e.UNSIGNED_SHORT_4_4_4_4;if(I===uh)return e.UNSIGNED_SHORT_5_5_5_1;if(I===Mn)return e.UNSIGNED_INT_5_9_9_9_REV;if(I===nn)return e.UNSIGNED_INT_10F_11F_11F_REV;if(I===fn)return e.BYTE;if(I===yn)return e.SHORT;if(I===us)return e.UNSIGNED_SHORT;if(I===Nh)return e.INT;if(I===p8)return e.UNSIGNED_INT;if(I===H8)return e.FLOAT;if(I===eI)return e.HALF_FLOAT;if(I===En)return e.ALPHA;if(I===gn)return e.RGB;if(I===I8)return e.RGBA;if(I===PI)return e.DEPTH_COMPONENT;if(I===Me)return e.DEPTH_STENCIL;if(I===bh)return e.RED;if(I===Bo)return e.RED_INTEGER;if(I===ne)return e.RG;if(I===ph)return e.RG_INTEGER;if(I===Oh)return e.RGBA_INTEGER;if(I===xo||I===Jo||I===vo||I===wo)if(o===ci)if(t=A.get("WEBGL_compressed_texture_s3tc_srgb"),t!==null){if(I===xo)return t.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(I===Jo)return t.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(I===vo)return t.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(I===wo)return t.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(t=A.get("WEBGL_compressed_texture_s3tc"),t!==null){if(I===xo)return t.COMPRESSED_RGB_S3TC_DXT1_EXT;if(I===Jo)return t.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(I===vo)return t.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(I===wo)return t.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(I===mh||I===Vh||I===Xh||I===Zh)if(t=A.get("WEBGL_compressed_texture_pvrtc"),t!==null){if(I===mh)return t.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(I===Vh)return t.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(I===Xh)return t.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(I===Zh)return t.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(I===Wh||I===qh||I===_h||I===$h||I===Af||I===Lo||I===If)if(t=A.get("WEBGL_compressed_texture_etc"),t!==null){if(I===Wh||I===qh)return o===ci?t.COMPRESSED_SRGB8_ETC2:t.COMPRESSED_RGB8_ETC2;if(I===_h)return o===ci?t.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:t.COMPRESSED_RGBA8_ETC2_EAC;if(I===$h)return t.COMPRESSED_R11_EAC;if(I===Af)return t.COMPRESSED_SIGNED_R11_EAC;if(I===Lo)return t.COMPRESSED_RG11_EAC;if(I===If)return t.COMPRESSED_SIGNED_RG11_EAC}else return null;if(I===ef||I===sf||I===tf||I===of||I===hf||I===ff||I===yf||I===Mf||I===nf||I===Ef||I===gf||I===Pf||I===cf||I===Hf)if(t=A.get("WEBGL_compressed_texture_astc"),t!==null){if(I===ef)return o===ci?t.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:t.COMPRESSED_RGBA_ASTC_4x4_KHR;if(I===sf)return o===ci?t.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:t.COMPRESSED_RGBA_ASTC_5x4_KHR;if(I===tf)return o===ci?t.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:t.COMPRESSED_RGBA_ASTC_5x5_KHR;if(I===of)return o===ci?t.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:t.COMPRESSED_RGBA_ASTC_6x5_KHR;if(I===hf)return o===ci?t.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:t.COMPRESSED_RGBA_ASTC_6x6_KHR;if(I===ff)return o===ci?t.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:t.COMPRESSED_RGBA_ASTC_8x5_KHR;if(I===yf)return o===ci?t.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:t.COMPRESSED_RGBA_ASTC_8x6_KHR;if(I===Mf)return o===ci?t.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:t.COMPRESSED_RGBA_ASTC_8x8_KHR;if(I===nf)return o===ci?t.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:t.COMPRESSED_RGBA_ASTC_10x5_KHR;if(I===Ef)return o===ci?t.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:t.COMPRESSED_RGBA_ASTC_10x6_KHR;if(I===gf)return o===ci?t.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:t.COMPRESSED_RGBA_ASTC_10x8_KHR;if(I===Pf)return o===ci?t.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:t.COMPRESSED_RGBA_ASTC_10x10_KHR;if(I===cf)return o===ci?t.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:t.COMPRESSED_RGBA_ASTC_12x10_KHR;if(I===Hf)return o===ci?t.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:t.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(I===zf||I===Sf||I===Rf)if(t=A.get("EXT_texture_compression_bptc"),t!==null){if(I===zf)return o===ci?t.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:t.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(I===Sf)return t.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(I===Rf)return t.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(I===Cf||I===Qf||I===Go||I===rf)if(t=A.get("EXT_texture_compression_rgtc"),t!==null){if(I===Cf)return t.COMPRESSED_RED_RGTC1_EXT;if(I===Qf)return t.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(I===Go)return t.COMPRESSED_RED_GREEN_RGTC2_EXT;if(I===rf)return t.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return I===bs?e.UNSIGNED_INT_24_8:e[I]!==void 0?e[I]:null}return{convert:i}}var Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,IP=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(A,i){if(this.texture===null){let I=new qt(A.texture);(A.depthNear!==i.depthNear||A.depthFar!==i.depthFar)&&(this.depthNear=A.depthNear,this.depthFar=A.depthFar),this.texture=I}}getMesh(A){if(this.texture!==null&&this.mesh===null){let i=A.cameras[0].viewport,I=new Xi({vertexShader:Yx,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ji(new SI(20,20),I)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eP=class extends K8{constructor(A,i){super();let I=this,s=null,t=1,o=null,h="local-floor",f=1,y=null,M=null,g=null,n=null,E=null,P=null,R=typeof XRWebGLBinding<"u",H=new IP,c={},S=i.getContextAttributes(),r=null,z=null,B=[],C=[],v=new cA,Q=null,x=null,w=new Oi;w.viewport=new Ri;let G=new Oi;G.viewport=new Ri;let a=[w,G],F=new Kh,D=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let p=B[Z];return p===void 0&&(p=new Gs,B[Z]=p),p.getTargetRaySpace()},this.getControllerGrip=function(Z){let p=B[Z];return p===void 0&&(p=new Gs,B[Z]=p),p.getGripSpace()},this.getHand=function(Z){let p=B[Z];return p===void 0&&(p=new Gs,B[Z]=p),p.getHandSpace()};function Y(Z){let p=C.indexOf(Z.inputSource);if(p===-1)return;let CA=B[p];CA!==void 0&&(CA.update(Z.inputSource,Z.frame,y||o),CA.dispatchEvent({type:Z.type,data:Z.inputSource}))}function b(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",b),s.removeEventListener("inputsourceschange",eA);for(let Z=0;Z<B.length;Z++){let p=C[Z];p!==null&&(C[Z]=null,B[Z].disconnect(p))}D=null,T=null,H.reset();for(let Z in c)delete c[Z];if(A.setRenderTarget(r),E=null,n=null,g=null,s=null,z=null,xA.stop(),I.isPresenting=!1,A.setPixelRatio(Q),A.setSize(v.width,v.height,!1),x!==null){let Z=x.camera;Z.fov=x.fov,Z.zoom=x.zoom,Z.updateProjectionMatrix(),x=null}I.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){t=Z,I.isPresenting===!0&&UA("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){h=Z,I.isPresenting===!0&&UA("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return y||o},this.setReferenceSpace=function(Z){y=Z},this.getBaseLayer=function(){return n!==null?n:E},this.getBinding=function(){return g===null&&R&&(g=new XRWebGLBinding(s,i)),g},this.getFrame=function(){return P},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(r=A.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",b),s.addEventListener("inputsourceschange",eA),S.xrCompatible!==!0&&await i.makeXRCompatible(),Q=A.getPixelRatio(),A.getSize(v),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let CA=null,BA=null,vA=null;S.depth&&(vA=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,CA=S.stencil?Me:PI,BA=S.stencil?bs:p8);let YA={colorFormat:i.RGBA8,depthFormat:vA,scaleFactor:t};g=this.getBinding(),n=g.createProjectionLayer(YA),s.updateRenderState({layers:[n]}),A.setPixelRatio(1),A.setSize(n.textureWidth,n.textureHeight,!1),z=new ji(n.textureWidth,n.textureHeight,{format:I8,type:v8,depthTexture:new zI(n.textureWidth,n.textureHeight,BA,void 0,void 0,void 0,void 0,void 0,void 0,CA),stencilBuffer:S.stencil,colorSpace:A.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:n.ignoreDepthValues===!1,resolveStencilBuffer:n.ignoreDepthValues===!1,storeMultisampledDepthBuffer:n.ignoreDepthValues===!1,storeMultisampledStencilBuffer:n.ignoreDepthValues===!1})}else{let CA={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:t};E=new XRWebGLLayer(s,i,CA),s.updateRenderState({baseLayer:E}),A.setPixelRatio(1),A.setSize(E.framebufferWidth,E.framebufferHeight,!1),z=new ji(E.framebufferWidth,E.framebufferHeight,{format:I8,type:v8,colorSpace:A.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}z.isXRRenderTarget=!0,this.setFoveation(f),y=null,o=await s.requestReferenceSpace(h),xA.setContext(s),xA.start(),I.isPresenting=!0,I.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return H.getDepthTexture()};function eA(Z){for(let p=0;p<Z.removed.length;p++){let CA=Z.removed[p],BA=C.indexOf(CA);BA>=0&&(C[BA]=null,B[BA].disconnect(CA))}for(let p=0;p<Z.added.length;p++){let CA=Z.added[p],BA=C.indexOf(CA);if(BA===-1){for(let YA=0;YA<B.length;YA++)if(YA>=C.length){C.push(CA),BA=YA;break}else if(C[YA]===null){C[YA]=CA,BA=YA;break}if(BA===-1)break}let vA=B[BA];vA&&vA.connect(CA)}}let X=new k,hA=new k;function sA(Z,p,CA){X.setFromMatrixPosition(p.matrixWorld),hA.setFromMatrixPosition(CA.matrixWorld);let BA=X.distanceTo(hA),vA=p.projectionMatrix.elements,YA=CA.projectionMatrix.elements,Ii=vA[14]/(vA[10]-1),fA=vA[14]/(vA[10]+1),gA=(vA[9]+1)/vA[5],HA=(vA[9]-1)/vA[5],j=(vA[8]-1)/vA[0],_=(YA[8]+1)/YA[0],IA=Ii*j,tA=Ii*_,nA=BA/(-j+_),V=nA*-j;if(p.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(V),Z.translateZ(nA),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),vA[10]===-1)Z.projectionMatrix.copy(p.projectionMatrix),Z.projectionMatrixInverse.copy(p.projectionMatrixInverse);else{let K=Ii+nA,rA=fA+nA,KA=IA-V,U=tA+(BA-V),J=gA*fA/rA*K,l=HA*fA/rA*K;Z.projectionMatrix.makePerspective(KA,U,J,l,K,rA),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function yA(Z,p){p===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(p.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let p=Z.near,CA=Z.far;H.texture!==null&&(H.depthNear>0&&(p=H.depthNear),H.depthFar>0&&(CA=H.depthFar)),F.near=G.near=w.near=p,F.far=G.far=w.far=CA,(D!==F.near||T!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,T=F.far),F.layers.mask=Z.layers.mask|6,w.layers.mask=F.layers.mask&-5,G.layers.mask=F.layers.mask&-3;let BA=Z.parent,vA=F.cameras;yA(F,BA);for(let YA=0;YA<vA.length;YA++)yA(vA[YA],BA);vA.length===2?sA(F,w,G):F.projectionMatrix.copy(w.projectionMatrix),x===null&&Z.isPerspectiveCamera&&(x={camera:Z,fov:Z.fov,zoom:Z.zoom}),EA(Z,F,BA)};function EA(Z,p,CA){CA===null?Z.matrix.copy(p.matrixWorld):(Z.matrix.copy(CA.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(p.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(p.projectionMatrix),Z.projectionMatrixInverse.copy(p.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(n===null&&E===null))return f},this.setFoveation=function(Z){f=Z,n!==null&&(n.fixedFoveation=Z),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=Z)},this.hasDepthSensing=function(){return H.texture!==null},this.getDepthSensingMesh=function(){return H.getMesh(F)},this.getCameraTexture=function(Z){return c[Z]};let jA=null;function GA(Z,p){if(M=p.getViewerPose(y||o),P=p,M!==null){let CA=M.views;E!==null&&(A.setRenderTargetFramebuffer(z,E.framebuffer),A.setRenderTarget(z));let BA=!1;CA.length!==F.cameras.length&&(F.cameras.length=0,BA=!0);for(let fA=0;fA<CA.length;fA++){let gA=CA[fA],HA=null;if(E!==null)HA=E.getViewport(gA);else{let _=g.getViewSubImage(n,gA);HA=_.viewport,fA===0&&(A.setRenderTargetTextures(z,_.colorTexture,_.depthStencilTexture),A.setRenderTarget(z))}let j=a[fA];j===void 0&&(j=new Oi,j.layers.enable(fA),j.viewport=new Ri,a[fA]=j),j.matrix.fromArray(gA.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(gA.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(HA.x,HA.y,HA.width,HA.height),fA===0&&(F.matrix.copy(j.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),BA===!0&&F.cameras.push(j)}let vA=s.enabledFeatures;if(vA&&vA.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){g=I.getBinding();let fA=g.getDepthInformation(CA[0]);fA&&fA.isValid&&fA.texture&&H.init(fA,s.renderState)}if(vA&&vA.includes("camera-access")&&R){A.state.unbindTexture(),g=I.getBinding();for(let fA=0;fA<CA.length;fA++){let gA=CA[fA].camera;if(gA){let HA=c[gA];HA||(HA=new qt,c[gA]=HA);let j=g.getCameraImage(gA);HA.sourceTexture=j}}}}for(let CA=0;CA<B.length;CA++){let BA=C[CA],vA=B[CA];BA!==null&&vA!==void 0&&vA.update(BA,p,y||o)}jA&&jA(Z,p),p.detectedPlanes&&I.dispatchEvent({type:"planesdetected",data:p}),P=null}let xA=new Vz;xA.setAnimationLoop(GA),this.setAnimationLoop=function(Z){jA=Z},this.dispose=function(){}}},jx=new $A,A9=new ei;A9.set(-1,0,0,0,1,0,0,0,1);function Nx(e,A){function i(H,c){H.matrixAutoUpdate===!0&&H.updateMatrix(),c.value.copy(H.matrix)}function I(H,c){c.color.getRGB(H.fogColor.value,lg(e)),c.isFog?(H.fogNear.value=c.near,H.fogFar.value=c.far):c.isFogExp2&&(H.fogDensity.value=c.density)}function s(H,c,S,r,z){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?t(H,c):c.isMeshLambertMaterial?(t(H,c),c.envMap&&(H.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(t(H,c),g(H,c)):c.isMeshPhongMaterial?(t(H,c),M(H,c),c.envMap&&(H.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(t(H,c),n(H,c),c.isMeshPhysicalMaterial&&E(H,c,z)):c.isMeshMatcapMaterial?(t(H,c),P(H,c)):c.isMeshDepthMaterial?t(H,c):c.isMeshDistanceMaterial?(t(H,c),R(H,c)):c.isMeshNormalMaterial?t(H,c):c.isLineBasicMaterial?(o(H,c),c.isLineDashedMaterial&&h(H,c)):c.isPointsMaterial?f(H,c,S,r):c.isSpriteMaterial?y(H,c):c.isShadowMaterial?(H.color.value.copy(c.color),H.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function t(H,c){H.opacity.value=c.opacity,c.color&&H.diffuse.value.copy(c.color),c.emissive&&H.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(H.map.value=c.map,i(c.map,H.mapTransform)),c.alphaMap&&(H.alphaMap.value=c.alphaMap,i(c.alphaMap,H.alphaMapTransform)),c.bumpMap&&(H.bumpMap.value=c.bumpMap,i(c.bumpMap,H.bumpMapTransform),H.bumpScale.value=c.bumpScale,c.side===z8&&(H.bumpScale.value*=-1)),c.normalMap&&(H.normalMap.value=c.normalMap,i(c.normalMap,H.normalMapTransform),H.normalScale.value.copy(c.normalScale),c.side===z8&&H.normalScale.value.negate()),c.displacementMap&&(H.displacementMap.value=c.displacementMap,i(c.displacementMap,H.displacementMapTransform),H.displacementScale.value=c.displacementScale,H.displacementBias.value=c.displacementBias),c.emissiveMap&&(H.emissiveMap.value=c.emissiveMap,i(c.emissiveMap,H.emissiveMapTransform)),c.specularMap&&(H.specularMap.value=c.specularMap,i(c.specularMap,H.specularMapTransform)),c.alphaTest>0&&(H.alphaTest.value=c.alphaTest);let S=A.get(c),r=S.envMap,z=S.envMapRotation;r&&(H.envMap.value=r,H.envMapRotation.value.setFromMatrix4(jx.makeRotationFromEuler(z)).transpose(),r.isCubeTexture&&r.isRenderTargetTexture===!1&&H.envMapRotation.value.premultiply(A9),H.reflectivity.value=c.reflectivity,H.ior.value=c.ior,H.refractionRatio.value=c.refractionRatio),c.lightMap&&(H.lightMap.value=c.lightMap,H.lightMapIntensity.value=c.lightMapIntensity,i(c.lightMap,H.lightMapTransform)),c.aoMap&&(H.aoMap.value=c.aoMap,H.aoMapIntensity.value=c.aoMapIntensity,i(c.aoMap,H.aoMapTransform))}function o(H,c){H.diffuse.value.copy(c.color),H.opacity.value=c.opacity,c.map&&(H.map.value=c.map,i(c.map,H.mapTransform))}function h(H,c){H.dashSize.value=c.dashSize,H.totalSize.value=c.dashSize+c.gapSize,H.scale.value=c.scale}function f(H,c,S,r){H.diffuse.value.copy(c.color),H.opacity.value=c.opacity,H.size.value=c.size*S,H.scale.value=r*.5,c.map&&(H.map.value=c.map,i(c.map,H.uvTransform)),c.alphaMap&&(H.alphaMap.value=c.alphaMap,i(c.alphaMap,H.alphaMapTransform)),c.alphaTest>0&&(H.alphaTest.value=c.alphaTest)}function y(H,c){H.diffuse.value.copy(c.color),H.opacity.value=c.opacity,H.rotation.value=c.rotation,c.map&&(H.map.value=c.map,i(c.map,H.mapTransform)),c.alphaMap&&(H.alphaMap.value=c.alphaMap,i(c.alphaMap,H.alphaMapTransform)),c.alphaTest>0&&(H.alphaTest.value=c.alphaTest)}function M(H,c){H.specular.value.copy(c.specular),H.shininess.value=Math.max(c.shininess,1e-4)}function g(H,c){c.gradientMap&&(H.gradientMap.value=c.gradientMap)}function n(H,c){H.metalness.value=c.metalness,c.metalnessMap&&(H.metalnessMap.value=c.metalnessMap,i(c.metalnessMap,H.metalnessMapTransform)),H.roughness.value=c.roughness,c.roughnessMap&&(H.roughnessMap.value=c.roughnessMap,i(c.roughnessMap,H.roughnessMapTransform)),c.envMap&&(H.envMapIntensity.value=c.envMapIntensity)}function E(H,c,S){H.ior.value=c.ior,c.sheen>0&&(H.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),H.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(H.sheenColorMap.value=c.sheenColorMap,i(c.sheenColorMap,H.sheenColorMapTransform)),c.sheenRoughnessMap&&(H.sheenRoughnessMap.value=c.sheenRoughnessMap,i(c.sheenRoughnessMap,H.sheenRoughnessMapTransform))),c.clearcoat>0&&(H.clearcoat.value=c.clearcoat,H.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(H.clearcoatMap.value=c.clearcoatMap,i(c.clearcoatMap,H.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(H.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,i(c.clearcoatRoughnessMap,H.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(H.clearcoatNormalMap.value=c.clearcoatNormalMap,i(c.clearcoatNormalMap,H.clearcoatNormalMapTransform),H.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===z8&&H.clearcoatNormalScale.value.negate())),c.dispersion>0&&(H.dispersion.value=c.dispersion),c.retroreflectivity>0&&(H.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(H.iridescence.value=c.iridescence,H.iridescenceIOR.value=c.iridescenceIOR,H.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],H.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(H.iridescenceMap.value=c.iridescenceMap,i(c.iridescenceMap,H.iridescenceMapTransform)),c.iridescenceThicknessMap&&(H.iridescenceThicknessMap.value=c.iridescenceThicknessMap,i(c.iridescenceThicknessMap,H.iridescenceThicknessMapTransform))),c.transmission>0&&(H.transmission.value=c.transmission,H.transmissionSamplerMap.value=S.texture,H.transmissionSamplerSize.value.set(S.width,S.height),c.transmissionMap&&(H.transmissionMap.value=c.transmissionMap,i(c.transmissionMap,H.transmissionMapTransform)),H.thickness.value=c.thickness,c.thicknessMap&&(H.thicknessMap.value=c.thicknessMap,i(c.thicknessMap,H.thicknessMapTransform)),H.attenuationDistance.value=c.attenuationDistance,H.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(H.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(H.anisotropyMap.value=c.anisotropyMap,i(c.anisotropyMap,H.anisotropyMapTransform))),H.specularIntensity.value=c.specularIntensity,H.specularColor.value.copy(c.specularColor),c.specularColorMap&&(H.specularColorMap.value=c.specularColorMap,i(c.specularColorMap,H.specularColorMapTransform)),c.specularIntensityMap&&(H.specularIntensityMap.value=c.specularIntensityMap,i(c.specularIntensityMap,H.specularIntensityMapTransform))}function P(H,c){c.matcap&&(H.matcap.value=c.matcap)}function R(H,c){let S=A.get(c).light;H.referencePosition.value.setFromMatrixPosition(S.matrixWorld),H.nearDistance.value=S.shadow.camera.near,H.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:I,refreshMaterialUniforms:s}}function dx(e,A,i,I){let s={},t={},o=[],h=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function f(z,B){let C=B.program;I.uniformBlockBinding(z,C)}function y(z,B){let C=s[z.id];C===void 0&&(H(z),C=M(z),s[z.id]=C,z.addEventListener("dispose",S));let v=B.program;I.updateUBOMapping(z,v);let Q=A.render.frame;t[z.id]!==Q&&(n(z),t[z.id]=Q)}function M(z){let B=g();z.__bindingPointIndex=B;let C=e.createBuffer(),v=z.__size,Q=z.usage;return e.bindBuffer(e.UNIFORM_BUFFER,C),e.bufferData(e.UNIFORM_BUFFER,v,Q),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,B,C),C}function g(){for(let z=0;z<h;z++)if(o.indexOf(z)===-1)return o.push(z),z;return ZA("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function n(z){let B=s[z.id],C=z.uniforms,v=z.__cache;e.bindBuffer(e.UNIFORM_BUFFER,B);for(let Q=0,x=C.length;Q<x;Q++){let w=C[Q];if(Array.isArray(w))for(let G=0,a=w.length;G<a;G++)E(w[G],Q,G,v);else E(w,Q,0,v)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function E(z,B,C,v){if(R(z,B,C,v)===!0){let Q=z.__offset,x=z.value;if(Array.isArray(x)){let w=0;for(let G=0;G<x.length;G++){let a=x[G],F=c(a);P(a,z.__data,w),typeof a!="number"&&typeof a!="boolean"&&!a.isMatrix3&&!ArrayBuffer.isView(a)&&(w+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else P(x,z.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,Q,z.__data)}}function P(z,B,C){typeof z=="number"||typeof z=="boolean"?B[0]=z:z.isMatrix3?(B[0]=z.elements[0],B[1]=z.elements[1],B[2]=z.elements[2],B[3]=0,B[4]=z.elements[3],B[5]=z.elements[4],B[6]=z.elements[5],B[7]=0,B[8]=z.elements[6],B[9]=z.elements[7],B[10]=z.elements[8],B[11]=0):ArrayBuffer.isView(z)?B.set(new z.constructor(z.buffer,z.byteOffset,B.length)):z.toArray(B,C)}function R(z,B,C,v){let Q=z.value,x=B+"_"+C;if(v[x]===void 0)return typeof Q=="number"||typeof Q=="boolean"?v[x]=Q:ArrayBuffer.isView(Q)?v[x]=Q.slice():v[x]=Q.clone(),!0;{let w=v[x];if(typeof Q=="number"||typeof Q=="boolean"){if(w!==Q)return v[x]=Q,!0}else{if(ArrayBuffer.isView(Q))return!0;if(w.equals(Q)===!1)return w.copy(Q),!0}}return!1}function H(z){let B=z.uniforms,C=0,v=16;for(let x=0,w=B.length;x<w;x++){let G=Array.isArray(B[x])?B[x]:[B[x]];for(let a=0,F=G.length;a<F;a++){let D=G[a],T=Array.isArray(D.value)?D.value:[D.value];for(let Y=0,b=T.length;Y<b;Y++){let eA=T[Y],X=c(eA),hA=C%v,sA=hA%X.boundary,yA=hA+sA;C+=sA,yA!==0&&v-yA<X.storage&&(C+=v-yA),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=C,C+=X.storage}}}let Q=C%v;return Q>0&&(C+=v-Q),z.__size=C,z.__cache={},this}function c(z){let B={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(B.boundary=4,B.storage=4):z.isVector2?(B.boundary=8,B.storage=8):z.isVector3||z.isColor?(B.boundary=16,B.storage=12):z.isVector4?(B.boundary=16,B.storage=16):z.isMatrix3?(B.boundary=48,B.storage=48):z.isMatrix4?(B.boundary=64,B.storage=64):z.isTexture?UA("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(z)?(B.boundary=16,B.storage=z.byteLength):UA("WebGLRenderer: Unsupported uniform value type.",z),B}function S(z){let B=z.target;B.removeEventListener("dispose",S);let C=o.indexOf(B.__bindingPointIndex);o.splice(C,1),e.deleteBuffer(s[B.id]),delete s[B.id],delete t[B.id]}function r(){for(let z in s)e.deleteBuffer(s[z]);o=[],s={},t={}}return{bind:f,update:y,dispose:r}}var ux=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),NI=null;function bx(){return NI===null&&(NI=new h8(ux,16,16,ne,eI),NI.name="DFG_LUT",NI.minFilter=ri,NI.magFilter=ri,NI.wrapS=o8,NI.wrapT=o8,NI.generateMipmaps=!1,NI.needsUpdate=!0),NI}var Df=class{constructor(A={}){let{canvas:i=Fg(),context:I=null,depth:s=!0,stencil:t=!1,alpha:o=!1,antialias:h=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:y=!1,powerPreference:M="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:n=!1,outputBufferType:E=v8}=A;this.isWebGLRenderer=!0;let P;if(I!==null){if(typeof WebGLRenderingContext<"u"&&I instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");P=I.getContextAttributes().alpha}else P=o;let R=E,H=new Set([Oh,ph,Bo]),c=new Set([v8,p8,us,bs,dh,uh]),S=new Uint32Array(4),r=new Int32Array(4),z=new k,B=null,C=null,v=[],Q=[],x=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=II,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,G=!1,a=null,F=null,D=null,T=null;this._outputColorSpace=B8;let Y=0,b=0,eA=null,X=-1,hA=null,sA=new Ri,yA=new Ri,EA=null,jA=new TA(0),GA=0,xA=i.width,Z=i.height,p=1,CA=null,BA=null,vA=new Ri(0,0,xA,Z),YA=new Ri(0,0,xA,Z),Ii=!1,fA=new FI,gA=!1,HA=!1,j=new $A,_=new k,IA=new Ri,tA={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nA=!1;function V(){return eA===null?p:1}let K=I;function rA(L,d){return i.getContext(L,d)}let KA,U,J,l,u,m,PA,QA,iA,q,zA,DA,RA,wA,bA,pA,Ai,N,JA,W,MA,LA,SA;try{let L={alpha:!0,depth:s,stencil:t,antialias:h,premultipliedAlpha:f,preserveDrawingBuffer:y,powerPreference:M,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${"186"}`),i.addEventListener("webglcontextlost",fi,!1),i.addEventListener("webglcontextrestored",ni,!1),i.addEventListener("webglcontextcreationerror",M8,!1),K===null){let d="webgl2";if(K=rA(d,L),K===null)throw rA(d)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}WA()}catch(L){throw i.removeEventListener("webglcontextlost",fi,!1),i.removeEventListener("webglcontextrestored",ni,!1),i.removeEventListener("webglcontextcreationerror",M8,!1),ZA("WebGLRenderer: "+L.message),L}function WA(){KA=new qr(K),KA.init(),MA=new $z(K,KA),U=new dr(K,KA,A,MA),J=new Fx(K,KA),U.reversedDepthBuffer&&n&&J.buffers.depth.setReversed(!0),F=K.createFramebuffer(),D=K.createFramebuffer(),T=K.createFramebuffer(),l=new AB(K),u=new Qx,m=new Tx(K,KA,J,u,U,MA,l),PA=new Wr(w),QA=new IC(K),LA=new jr(K,QA),iA=new _r(K,QA,l,LA),q=new IB(K,iA,QA,LA,l),N=new iB(K,U,m),bA=new ur(u),zA=new Cx(w,PA,KA,U,LA,bA),DA=new Nx(w,u),RA=new Bx,wA=new Gx(KA),Ai=new lr(w,PA,J,q,P,f),pA=new kx(w,q,U),SA=new dx(K,l,U,J),JA=new Nr(K,KA,l),W=new $r(K,KA,l),l.programs=zA.programs,w.capabilities=U,w.extensions=KA,w.properties=u,w.renderLists=RA,w.shadowMap=pA,w.state=J,w.info=l}R!==v8&&(x=new sB(R,i.width,i.height,h,s,t));let mA=new eP(w,K);this.xr=mA,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let L=KA.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=KA.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return p},this.setPixelRatio=function(L){L!==void 0&&(p=L,this.setSize(xA,Z,!1))},this.getSize=function(L){return L.set(xA,Z)},this.setSize=function(L,d,oA=!0){if(mA.isPresenting){UA("WebGLRenderer: Can't change size while VR device is presenting.");return}xA=L,Z=d,i.width=Math.floor(L*p),i.height=Math.floor(d*p),oA===!0&&(i.style.width=L+"px",i.style.height=d+"px"),x!==null&&x.setSize(i.width,i.height),this.setViewport(0,0,L,d)},this.getDrawingBufferSize=function(L){return L.set(xA*p,Z*p).floor()},this.setDrawingBufferSize=function(L,d,oA){xA=L,Z=d,p=oA,i.width=Math.floor(L*oA),i.height=Math.floor(d*oA),this.setViewport(0,0,L,d)},this.setEffects=function(L){if(R===v8){ZA("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let d=0;d<L.length;d++)if(L[d].isOutputPass===!0){UA("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(sA)},this.getViewport=function(L){return L.copy(vA)},this.setViewport=function(L,d,oA,$){L.isVector4?vA.set(L.x,L.y,L.z,L.w):vA.set(L,d,oA,$),J.viewport(sA.copy(vA).multiplyScalar(p).round())},this.getScissor=function(L){return L.copy(YA)},this.setScissor=function(L,d,oA,$){L.isVector4?YA.set(L.x,L.y,L.z,L.w):YA.set(L,d,oA,$),J.scissor(yA.copy(YA).multiplyScalar(p).round())},this.getScissorTest=function(){return Ii},this.setScissorTest=function(L){J.setScissorTest(Ii=L)},this.setOpaqueSort=function(L){CA=L},this.setTransparentSort=function(L){BA=L},this.getClearColor=function(L){return L.copy(Ai.getClearColor())},this.setClearColor=function(){Ai.setClearColor(...arguments)},this.getClearAlpha=function(){return Ai.getClearAlpha()},this.setClearAlpha=function(){Ai.setClearAlpha(...arguments)},this.clear=function(L=!0,d=!0,oA=!0){let $=0;if(L){let AA=!1;if(eA!==null){let lA=eA.texture.format;AA=H.has(lA)}if(AA){let lA=eA.texture.type,OA=c.has(lA),FA=Ai.getClearColor(),VA=Ai.getClearAlpha(),qA=FA.r,hi=FA.g,Mi=FA.b;OA?(S[0]=qA,S[1]=hi,S[2]=Mi,S[3]=VA,K.clearBufferuiv(K.COLOR,0,S)):(r[0]=qA,r[1]=hi,r[2]=Mi,r[3]=VA,K.clearBufferiv(K.COLOR,0,r))}else $|=K.COLOR_BUFFER_BIT}d&&($|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oA&&($|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&K.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),a=L},this.dispose=function(){i.removeEventListener("webglcontextlost",fi,!1),i.removeEventListener("webglcontextrestored",ni,!1),i.removeEventListener("webglcontextcreationerror",M8,!1),Ai.dispose(),RA.dispose(),wA.dispose(),u.dispose(),PA.dispose(),q.dispose(),LA.dispose(),SA.dispose(),zA.dispose(),mA.dispose(),mA.removeEventListener("sessionstart",Qe),mA.removeEventListener("sessionend",os),Y8.stop()};function fi(L){L.preventDefault(),bt("WebGLRenderer: Context Lost."),G=!0}function ni(){bt("WebGLRenderer: Context Restored."),G=!1;let L=l.autoReset,d=pA.enabled,oA=pA.autoUpdate,$=pA.needsUpdate,AA=pA.type;WA(),l.autoReset=L,pA.enabled=d,pA.autoUpdate=oA,pA.needsUpdate=$,pA.type=AA}function M8(L){ZA("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function O8(L){let d=L.target;d.removeEventListener("dispose",O8),ot(d)}function ot(L){Ce(L),u.remove(L)}function Ce(L){let d=u.get(L).programs;d!==void 0&&(d.forEach(function(oA){zA.releaseProgram(oA)}),L.isShaderMaterial&&zA.releaseShaderCache(L))}this.renderBufferDirect=function(L,d,oA,$,AA,lA){d===null&&(d=tA);let OA=AA.isMesh&&AA.matrixWorld.determinantAffine()<0,FA=X9(L,d,oA,$,AA);J.setMaterial($,OA);let VA=oA.index,qA=1;if($.wireframe===!0){if(VA=iA.getWireframeAttribute(oA),VA===void 0)return;qA=2}let hi=oA.drawRange,Mi=oA.attributes.position,XA=hi.start*qA,Hi=(hi.start+hi.count)*qA;lA!==null&&(XA=Math.max(XA,lA.start*qA),Hi=Math.min(Hi,(lA.start+lA.count)*qA)),VA!==null?(XA=Math.max(XA,0),Hi=Math.min(Hi,VA.count)):Mi!=null&&(XA=Math.max(XA,0),Hi=Math.min(Hi,Mi.count));let ui=Hi-XA;if(ui<0||ui===1/0)return;LA.setup(AA,$,FA,oA,VA);let Ui,xi=JA;if(VA!==null&&(Ui=QA.get(VA),xi=W,xi.setIndex(Ui)),AA.isMesh)$.wireframe===!0?(J.setLineWidth($.wireframeLinewidth*V()),xi.setMode(K.LINES)):xi.setMode(K.TRIANGLES);else if(AA.isLine){let n8=$.linewidth;n8===void 0&&(n8=1),J.setLineWidth(n8*V()),AA.isLineSegments?xi.setMode(K.LINES):AA.isLineLoop?xi.setMode(K.LINE_LOOP):xi.setMode(K.LINE_STRIP)}else AA.isPoints?xi.setMode(K.POINTS):AA.isSprite&&xi.setMode(K.TRIANGLES);if(AA.isBatchedMesh)if(KA.get("WEBGL_multi_draw"))xi.renderMultiDraw(AA._multiDrawStarts,AA._multiDrawCounts,AA._multiDrawCount);else{let n8=AA._multiDrawStarts,uA=AA._multiDrawCounts,C8=AA._multiDrawCount,gi=VA?QA.get(VA).bytesPerElement:1,m8=u.get($).currentProgram.getUniforms();for(let aI=0;aI<C8;aI++)m8.setValue(K,"_gl_DrawID",aI),xi.render(n8[aI]/gi,uA[aI])}else if(AA.isInstancedMesh)xi.renderInstances(XA,ui,AA.count);else if(oA.isInstancedBufferGeometry){let n8=oA._maxInstanceCount!==void 0?oA._maxInstanceCount:1/0,uA=Math.min(oA.instanceCount,n8);xi.renderInstances(XA,ui,uA)}else xi.render(XA,ui)};function ht(L,d,oA,$){a!==null&&L.isNodeMaterial&&a.setObject($,L),gA===!0&&bA.setState(L,oA,!1),L.transparent===!0&&L.side===b8&&L.forceSinglePass===!1?(L.side=z8,L.needsUpdate=!0,Of(L,d,$),L.side=iI,L.needsUpdate=!0,Of(L,d,$),L.side=b8):Of(L,d,$)}this.compile=function(L,d,oA=null){oA===null&&(oA=L),a!==null&&a.renderStart(L,d,oA),C=wA.get(oA),C.init(d),Q.push(C),oA.traverseVisible(function(AA){AA.isLight&&AA.layers.test(d.layers)&&(C.pushLight(AA),AA.castShadow&&C.pushShadow(AA))}),L!==oA&&L.traverseVisible(function(AA){AA.isLight&&AA.layers.test(d.layers)&&(C.pushLight(AA),AA.castShadow&&C.pushShadow(AA))}),C.setupLights(),a!==null&&a.updateLights(C.state.lightsArray),HA=this.localClippingEnabled,gA=bA.init(this.clippingPlanes,HA),gA===!0&&bA.setGlobalState(this.clippingPlanes,d),a!==null&&pA.render(C.state.shadowsArray,oA,d);let $=new Set;return L.traverse(function(AA){if(!(AA.isMesh||AA.isPoints||AA.isLine||AA.isSprite))return;let lA=AA.material;if(lA)if(Array.isArray(lA))for(let OA=0;OA<lA.length;OA++){let FA=lA[OA];ht(FA,oA,d,AA),$.add(FA)}else ht(lA,oA,d,AA),$.add(lA)}),C=Q.pop(),a!==null&&a.renderEnd(),$},this.compileAsync=function(L,d,oA=null){let $=this.compile(L,d,oA);return new Promise(AA=>{function lA(){if($.forEach(function(OA){let VA=u.get(OA).currentProgram;(VA===void 0||VA.isReady())&&$.delete(OA)}),$.size===0){AA(L);return}setTimeout(lA,10)}KA.get("KHR_parallel_shader_compile")!==null?lA():setTimeout(lA,10)})};let T8=null;function ts(L){T8&&T8(L)}function Qe(){Y8.stop()}function os(){Y8.start()}let Y8=new Vz;Y8.setAnimationLoop(ts),typeof self<"u"&&Y8.setContext(self),this.setAnimationLoop=function(L){T8=L,mA.setAnimationLoop(L),L===null?Y8.stop():Y8.start()},mA.addEventListener("sessionstart",Qe),mA.addEventListener("sessionend",os),this.render=function(L,d){if(d!==void 0&&d.isCamera!==!0){ZA("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;a!==null&&a.renderStart(L,d);let oA=mA.enabled===!0&&mA.isPresenting===!0,$=x!==null&&(eA===null||oA)&&x.begin(w,eA);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),d.parent===null&&d.matrixWorldAutoUpdate===!0&&d.updateMatrixWorld(),mA.enabled===!0&&mA.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(mA.cameraAutoUpdate===!0&&mA.updateCamera(d),d=mA.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,d,eA),C=wA.get(L,Q.length),C.init(d),C.state.textureUnits=m.getTextureUnits(),Q.push(C),j.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),fA.setFromProjectionMatrix(j,D8,d.reversedDepth),HA=this.localClippingEnabled,gA=bA.init(this.clippingPlanes,HA),B=RA.get(L,v.length),B.init(),v.push(B),mA.enabled===!0&&mA.isPresenting===!0){let OA=w.xr.getDepthSensingMesh();OA!==null&&re(OA,d,-1/0,w.sortObjects)}re(L,d,0,w.sortObjects),B.finish(),a!==null&&a.updateLights(C.state.lightsArray),w.sortObjects===!0&&B.sort(CA,BA),nA=mA.enabled===!1||mA.isPresenting===!1||mA.hasDepthSensing()===!1,nA&&Ai.addToRenderList(B,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),gA===!0&&bA.beginShadows();let AA=C.state.shadowsArray;if(pA.render(AA,L,d),gA===!0&&bA.endShadows(),($&&x.hasRenderPass())===!1){let OA=B.opaque,FA=B.transmissive;if(C.setupLights(),d.isArrayCamera){let VA=d.cameras;if(FA.length>0)for(let qA=0,hi=VA.length;qA<hi;qA++){let Mi=VA[qA];lP(OA,FA,L,Mi)}nA&&Ai.render(L);for(let qA=0,hi=VA.length;qA<hi;qA++){let Mi=VA[qA];YP(B,L,Mi,Mi.viewport)}}else FA.length>0&&lP(OA,FA,L,d),nA&&Ai.render(L),YP(B,L,d)}eA!==null&&b===0&&(m.updateMultisampleRenderTarget(eA),m.updateRenderTargetMipmap(eA)),$&&x.end(w),L.isScene===!0&&L.onAfterRender(w,L,d),LA.resetDefaultState(),X=-1,hA=null,Q.pop(),Q.length>0?(C=Q[Q.length-1],m.setTextureUnits(C.state.textureUnits),gA===!0&&bA.setGlobalState(w.clippingPlanes,C.state.camera)):C=null,v.pop(),v.length>0?B=v[v.length-1]:B=null,a!==null&&a.renderEnd()};function re(L,d,oA,$){if(L.visible===!1)return;if(L.layers.test(d.layers)){if(L.isGroup)oA=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(d);else if(L.isLightProbeGrid)C.pushLightProbeGrid(L);else if(L.isLight)C.pushLight(L),L.castShadow&&C.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||L.intersectsFrustum(fA)){$&&IA.setFromMatrixPosition(L.matrixWorld).applyMatrix4(j);let OA=q.update(L),FA=L.material;FA.visible&&B.push(L,OA,FA,oA,IA.z,null,d)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||L.intersectsFrustum(fA))){let OA=q.update(L),FA=L.material;if($&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),IA.copy(L.boundingSphere.center)):(OA.boundingSphere===null&&OA.computeBoundingSphere(),IA.copy(OA.boundingSphere.center)),IA.applyMatrix4(L.matrixWorld).applyMatrix4(j)),Array.isArray(FA)){let VA=OA.groups;for(let qA=0,hi=VA.length;qA<hi;qA++){let Mi=VA[qA],XA=FA[Mi.materialIndex];XA&&XA.visible&&B.push(L,OA,XA,oA,IA.z,Mi,d)}}else FA.visible&&B.push(L,OA,FA,oA,IA.z,null,d)}}let lA=L.children;for(let OA=0,FA=lA.length;OA<FA;OA++)re(lA[OA],d,oA,$)}function YP(L,d,oA,$){let{opaque:AA,transmissive:lA,transparent:OA}=L;C.setupLightsView(oA),gA===!0&&bA.setGlobalState(w.clippingPlanes,oA),$&&J.viewport(sA.copy($)),AA.length>0&&pf(AA,d,oA),lA.length>0&&pf(lA,d,oA),OA.length>0&&pf(OA,d,oA),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function lP(L,d,oA,$){if((oA.isScene===!0?oA.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[$.id]===void 0){let XA=KA.has("EXT_color_buffer_half_float")||KA.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[$.id]=new ji(1,1,{generateMipmaps:!0,type:XA?eI:v8,minFilter:BI,samples:Math.max(4,U.samples),stencilBuffer:t,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yi.workingColorSpace})}let lA=C.state.transmissionRenderTarget[$.id],OA=$.viewport||sA;lA.setSize(OA.z*w.transmissionResolutionScale,OA.w*w.transmissionResolutionScale);let FA=w.getRenderTarget(),VA=w.getActiveCubeFace(),qA=w.getActiveMipmapLevel();w.setRenderTarget(lA),w.getClearColor(jA),GA=w.getClearAlpha(),GA<1&&w.setClearColor(16777215,.5),w.clear(),nA&&Ai.render(oA);let hi=w.toneMapping;w.toneMapping=II;let Mi=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),C.setupLightsView($),gA===!0&&bA.setGlobalState(w.clippingPlanes,$),pf(L,oA,$),m.updateMultisampleRenderTarget(lA),m.updateRenderTargetMipmap(lA),KA.has("WEBGL_multisampled_render_to_texture")===!1){let XA=!1;for(let Hi=0,ui=d.length;Hi<ui;Hi++){let Ui=d[Hi],{object:xi,geometry:n8,material:uA,group:C8}=Ui;if(uA.side===b8&&xi.layers.test($.layers)){let gi=uA.side;uA.side=z8,uA.needsUpdate=!0,jP(xi,oA,$,n8,uA,C8),uA.side=gi,uA.needsUpdate=!0,XA=!0}}XA===!0&&(m.updateMultisampleRenderTarget(lA),m.updateRenderTargetMipmap(lA))}w.setRenderTarget(FA,VA,qA),w.setClearColor(jA,GA),Mi!==void 0&&($.viewport=Mi),w.toneMapping=hi}function pf(L,d,oA){let $=d.isScene===!0?d.overrideMaterial:null;for(let AA=0,lA=L.length;AA<lA;AA++){let OA=L[AA],{object:FA,geometry:VA,group:qA}=OA,hi=OA.material;hi.allowOverride===!0&&$!==null&&(hi=$),FA.layers.test(oA.layers)&&jP(FA,d,oA,VA,hi,qA)}}function jP(L,d,oA,$,AA,lA){a!==null&&AA.isNodeMaterial&&a.setObject(L,AA),L.onBeforeRender(w,d,oA,$,AA,lA),L.modelViewMatrix.multiplyMatrices(oA.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),AA.onBeforeRender(w,d,oA,$,L,lA),AA.transparent===!0&&AA.side===b8&&AA.forceSinglePass===!1?(AA.side=z8,AA.needsUpdate=!0,w.renderBufferDirect(oA,d,$,AA,L,lA),AA.side=iI,AA.needsUpdate=!0,w.renderBufferDirect(oA,d,$,AA,L,lA),AA.side=b8):w.renderBufferDirect(oA,d,$,AA,L,lA),L.onAfterRender(w,d,oA,$,AA,lA)}function Of(L,d,oA){d.isScene!==!0&&(d=tA);let $=u.get(L),AA=C.state.lights,lA=C.state.shadowsArray,OA=AA.state.version,FA=zA.getParameters(L,AA.state,lA,d,oA,C.state.lightProbeGridArray),VA=zA.getProgramCacheKey(FA),qA=$.programs;$.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?d.environment:null,$.fog=d.fog;let hi=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;$.envMap=PA.get(L.envMap||$.environment,hi),$.envMapRotation=$.environment!==null&&L.envMap===null?d.environmentRotation:L.envMapRotation,qA===void 0&&(L.addEventListener("dispose",O8),qA=new Map,$.programs=qA);let Mi=qA.get(VA);if(Mi!==void 0){if($.currentProgram===Mi&&$.lightsStateVersion===OA)return dP(L,FA),Mi}else FA.uniforms=zA.getUniforms(L),a!==null&&L.isNodeMaterial&&a.build(L,oA,FA),L.onBeforeCompile(FA,w),Mi=zA.acquireProgram(FA,VA),qA.set(VA,Mi),$.uniforms=FA.uniforms;let XA=$.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(XA.clippingPlanes=bA.uniform),dP(L,FA),$.needsLights=W9(L),$.lightsStateVersion=OA,$.needsLights&&(XA.ambientLightColor.value=AA.state.ambient,XA.lightProbe.value=AA.state.probe,XA.sunLights.value=AA.state.sun,XA.sunLightShadows.value=AA.state.sunShadow,XA.directionalLights.value=AA.state.directional,XA.directionalLightShadows.value=AA.state.directionalShadow,XA.spotLights.value=AA.state.spot,XA.spotLightShadows.value=AA.state.spotShadow,XA.rectAreaLights.value=AA.state.rectArea,XA.ltc_1.value=AA.state.rectAreaLTC1,XA.ltc_2.value=AA.state.rectAreaLTC2,XA.pointLights.value=AA.state.point,XA.pointLightShadows.value=AA.state.pointShadow,XA.hemisphereLights.value=AA.state.hemi,XA.sunShadowMatrix.value=AA.state.sunShadowMatrix,XA.sunShadowCascade.value=AA.state.sunShadowCascade,XA.directionalShadowMatrix.value=AA.state.directionalShadowMatrix,XA.spotLightMatrix.value=AA.state.spotLightMatrix,XA.spotLightMap.value=AA.state.spotLightMap,XA.pointShadowMatrix.value=AA.state.pointShadowMatrix),$.lightProbeGrid=C.state.lightProbeGridArray.length>0,$.currentProgram=Mi,$.uniformsList=null,Mi}function NP(L){if(L.uniformsList===null){let d=L.currentProgram.getUniforms();L.uniformsList=Do.seqWithValue(d.seq,L.uniforms)}return L.uniformsList}function dP(L,d){let oA=u.get(L);oA.outputColorSpace=d.outputColorSpace,oA.batching=d.batching,oA.batchingColor=d.batchingColor,oA.instancing=d.instancing,oA.instancingColor=d.instancingColor,oA.instancingMorph=d.instancingMorph,oA.skinning=d.skinning,oA.morphTargets=d.morphTargets,oA.morphNormals=d.morphNormals,oA.morphColors=d.morphColors,oA.morphTargetsCount=d.morphTargetsCount,oA.numClippingPlanes=d.numClippingPlanes,oA.numIntersection=d.numClipIntersection,oA.vertexAlphas=d.vertexAlphas,oA.vertexTangents=d.vertexTangents,oA.toneMapping=d.toneMapping}function V9(L,d){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;z.setFromMatrixPosition(d.matrixWorld);for(let oA=0,$=L.length;oA<$;oA++){let AA=L[oA];if(AA.texture!==null&&AA.boundingBox.containsPoint(z))return AA}return null}function X9(L,d,oA,$,AA){d.isScene!==!0&&(d=tA),m.resetTextureUnits();let lA=d.fog,OA=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?d.environment:null,FA=eA===null?w.outputColorSpace:eA.isXRRenderTarget===!0?eA.texture.colorSpace:yi.workingColorSpace,VA=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,qA=PA.get($.envMap||OA,VA),hi=$.vertexColors===!0&&!!oA.attributes.color&&oA.attributes.color.itemSize===4,Mi=!!oA.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),XA=!!oA.morphAttributes.position,Hi=!!oA.morphAttributes.normal,ui=!!oA.morphAttributes.color,Ui=II;$.toneMapped&&(eA===null||eA.isXRRenderTarget===!0)&&(Ui=w.toneMapping);let xi=oA.morphAttributes.position||oA.morphAttributes.normal||oA.morphAttributes.color,n8=xi!==void 0?xi.length:0,uA=u.get($),C8=C.state.lights;if(gA===!0&&(HA===!0||L!==hA)){let Li=L===hA&&$.id===X;bA.setState($,L,Li)}let gi=!1;$.version===uA.__version?(uA.needsLights&&uA.lightsStateVersion!==C8.state.version||uA.outputColorSpace!==FA||AA.isBatchedMesh&&uA.batching===!1||!AA.isBatchedMesh&&uA.batching===!0||AA.isBatchedMesh&&uA.batchingColor===!0&&AA._colorsTexture===null||AA.isBatchedMesh&&uA.batchingColor===!1&&AA._colorsTexture!==null||AA.isInstancedMesh&&uA.instancing===!1||!AA.isInstancedMesh&&uA.instancing===!0||AA.isSkinnedMesh&&uA.skinning===!1||!AA.isSkinnedMesh&&uA.skinning===!0||AA.isInstancedMesh&&uA.instancingColor===!0&&AA.instanceColor===null||AA.isInstancedMesh&&uA.instancingColor===!1&&AA.instanceColor!==null||AA.isInstancedMesh&&uA.instancingMorph===!0&&AA.morphTexture===null||AA.isInstancedMesh&&uA.instancingMorph===!1&&AA.morphTexture!==null||uA.envMap!==qA||$.fog===!0&&uA.fog!==lA||uA.numClippingPlanes!==void 0&&(uA.numClippingPlanes!==bA.numPlanes||uA.numIntersection!==bA.numIntersection)||uA.vertexAlphas!==hi||uA.vertexTangents!==Mi||uA.morphTargets!==XA||uA.morphNormals!==Hi||uA.morphColors!==ui||uA.toneMapping!==Ui||uA.morphTargetsCount!==n8||!!uA.lightProbeGrid!=C.state.lightProbeGridArray.length>0)&&(gi=!0):(gi=!0,uA.__version=$.version);let m8=uA.currentProgram;gi===!0&&(m8=Of($,d,AA),a&&$.isNodeMaterial&&a.onUpdateProgram($,m8,uA));let aI=!1,Be=!1,ft=!1,Bi=m8.getUniforms(),Yi=uA.uniforms;if(J.useProgram(m8.program)&&(aI=!0,Be=!0,ft=!0),$.id!==X&&(X=$.id,Be=!0),uA.needsLights){let Li=V9(C.state.lightProbeGridArray,AA);uA.lightProbeGrid!==Li&&(uA.lightProbeGrid=Li,Be=!0)}if(aI||hA!==L){J.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Bi.setValue(K,"projectionMatrix",L.projectionMatrix),Bi.setValue(K,"viewMatrix",L.matrixWorldInverse);let Je=Bi.map.cameraPosition;Je!==void 0&&Je.setValue(K,_.setFromMatrixPosition(L.matrixWorld)),U.logarithmicDepthBuffer&&Bi.setValue(K,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Bi.setValue(K,"isOrthographic",L.isOrthographicCamera===!0),hA!==L&&(hA=L,Be=!0,ft=!0)}if(uA.needsLights&&(C8.state.sunShadowMap.length>0&&Bi.setValue(K,"sunShadowMap",C8.state.sunShadowMap,m),C8.state.directionalShadowMap.length>0&&Bi.setValue(K,"directionalShadowMap",C8.state.directionalShadowMap,m),C8.state.spotShadowMap.length>0&&Bi.setValue(K,"spotShadowMap",C8.state.spotShadowMap,m),C8.state.pointShadowMap.length>0&&Bi.setValue(K,"pointShadowMap",C8.state.pointShadowMap,m)),AA.isSkinnedMesh){Bi.setOptional(K,AA,"bindMatrix"),Bi.setOptional(K,AA,"bindMatrixInverse");let Li=AA.skeleton;Li&&(Li.boneTexture===null&&Li.computeBoneTexture(),Bi.setValue(K,"boneTexture",Li.boneTexture,m))}AA.isBatchedMesh&&(Bi.setOptional(K,AA,"batchingTexture"),Bi.setValue(K,"batchingTexture",AA._matricesTexture,m),Bi.setOptional(K,AA,"batchingIdTexture"),Bi.setValue(K,"batchingIdTexture",AA._indirectTexture,m),Bi.setOptional(K,AA,"batchingColorTexture"),AA._colorsTexture!==null&&Bi.setValue(K,"batchingColorTexture",AA._colorsTexture,m));let xe=oA.morphAttributes;if((xe.position!==void 0||xe.normal!==void 0||xe.color!==void 0)&&N.update(AA,oA,m8),(Be||uA.receiveShadow!==AA.receiveShadow)&&(uA.receiveShadow=AA.receiveShadow,Bi.setValue(K,"receiveShadow",AA.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&d.environment!==null&&(Yi.envMapIntensity.value=d.environmentIntensity),Yi.dfgLUT!==void 0&&(Yi.dfgLUT.value=bx()),Be){if(Bi.setValue(K,"toneMappingExposure",w.toneMappingExposure),uA.needsLights&&Z9(Yi,ft),lA&&$.fog===!0&&DA.refreshFogUniforms(Yi,lA),DA.refreshMaterialUniforms(Yi,$,p,Z,C.state.transmissionRenderTarget[L.id]),uA.needsLights&&uA.lightProbeGrid){let Li=uA.lightProbeGrid;Yi.probesSH.value=Li.texture,Yi.probesMin.value.copy(Li.boundingBox.min),Yi.probesMax.value.copy(Li.boundingBox.max),Yi.probesResolution.value.copy(Li.resolution)}Do.upload(K,NP(uA),Yi,m)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Do.upload(K,NP(uA),Yi,m),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Bi.setValue(K,"center",AA.center),Bi.setValue(K,"modelViewMatrix",AA.modelViewMatrix),Bi.setValue(K,"normalMatrix",AA.normalMatrix),Bi.setValue(K,"modelMatrix",AA.matrixWorld),$.uniformsGroups!==void 0){let Li=$.uniformsGroups;for(let Je=0,yt=Li.length;Je<yt;Je++){let bP=Li[Je];SA.update(bP,m8),SA.bind(bP,m8)}}return m8}function Z9(L,d){L.ambientLightColor.needsUpdate=d,L.lightProbe.needsUpdate=d,L.sunLights.needsUpdate=d,L.sunLightShadows.needsUpdate=d,L.directionalLights.needsUpdate=d,L.directionalLightShadows.needsUpdate=d,L.pointLights.needsUpdate=d,L.pointLightShadows.needsUpdate=d,L.spotLights.needsUpdate=d,L.spotLightShadows.needsUpdate=d,L.rectAreaLights.needsUpdate=d,L.hemisphereLights.needsUpdate=d}function W9(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return eA},this.setRenderTargetTextures=function(L,d,oA){let $=u.get(L);$.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),u.get(L.texture).__webglTexture=d,u.get(L.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:oA,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,d){let oA=u.get(L);oA.__webglFramebuffer=d,oA.__useDefaultFramebuffer=d===void 0},this.setRenderTarget=function(L,d=0,oA=0){eA=L,Y=d,b=oA;let $=null,AA=!1,lA=!1;if(L){let FA=u.get(L);if(FA.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(K.FRAMEBUFFER,FA.__webglFramebuffer),sA.copy(L.viewport),yA.copy(L.scissor),EA=L.scissorTest,J.viewport(sA),J.scissor(yA),J.setScissorTest(EA),X=-1;return}else if(FA.__webglFramebuffer===void 0)m.setupRenderTarget(L);else if(FA.__hasExternalTextures)m.rebindTextures(L,u.get(L.texture).__webglTexture,u.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let hi=L.depthTexture;if(FA.__boundDepthTexture!==hi){if(hi!==null&&u.has(hi)&&(L.width!==hi.image.width||L.height!==hi.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");m.setupDepthRenderbuffer(L)}}let VA=L.texture;(VA.isData3DTexture||VA.isDataArrayTexture||VA.isCompressedArrayTexture)&&(lA=!0);let qA=u.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(qA[d])?$=qA[d][oA]:$=qA[d],AA=!0):L.samples>0&&m.useMultisampledRTT(L)===!1?$=u.get(L).__webglMultisampledFramebuffer:Array.isArray(qA)?$=qA[oA]:$=qA,sA.copy(L.viewport),yA.copy(L.scissor),EA=L.scissorTest}else sA.copy(vA).multiplyScalar(p).floor(),yA.copy(YA).multiplyScalar(p).floor(),EA=Ii;if(oA!==0&&($=F),J.bindFramebuffer(K.FRAMEBUFFER,$)&&J.drawBuffers(L,$),J.viewport(sA),J.scissor(yA),J.setScissorTest(EA),AA){let FA=u.get(L.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+d,FA.__webglTexture,oA)}else if(lA){let FA=d;for(let VA=0;VA<L.textures.length;VA++){let qA=u.get(L.textures[VA]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+VA,qA.__webglTexture,oA,FA)}}else if(L!==null&&oA!==0){let FA=u.get(L.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,FA.__webglTexture,oA)}X=-1};function uP(L){let d=u.get(L);return(d.__readFormat!==L.format||d.__readType!==L.type)&&(d.__readFormat=L.format,d.__readType=L.type,d.__formatReadable=U.textureFormatReadable(L.format),d.__typeReadable=U.textureTypeReadable(L.type)),d}this.readRenderTargetPixels=function(L,d,oA,$,AA,lA,OA,FA=0){if(!(L&&L.isWebGLRenderTarget)){ZA("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let VA=u.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&OA!==void 0&&(VA=VA[OA]),VA){J.bindFramebuffer(K.FRAMEBUFFER,VA);try{let qA=L.textures[FA],hi=qA.format,Mi=qA.type;L.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+FA);let XA=uP(qA);if(XA.__formatReadable===!1){ZA("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(XA.__typeReadable===!1){ZA("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}d>=0&&d<=L.width-$&&oA>=0&&oA<=L.height-AA&&K.readPixels(d,oA,$,AA,MA.convert(hi),MA.convert(Mi),lA)}finally{let qA=eA!==null?u.get(eA).__webglFramebuffer:null;J.bindFramebuffer(K.FRAMEBUFFER,qA)}}},this.readRenderTargetPixelsAsync=async function(L,d,oA,$,AA,lA,OA,FA=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let VA=u.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&OA!==void 0&&(VA=VA[OA]),VA)if(d>=0&&d<=L.width-$&&oA>=0&&oA<=L.height-AA){J.bindFramebuffer(K.FRAMEBUFFER,VA);let qA=L.textures[FA],hi=qA.format,Mi=qA.type;L.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+FA);let XA=uP(qA);if(XA.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(XA.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Hi=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Hi),K.bufferData(K.PIXEL_PACK_BUFFER,lA.byteLength,K.STREAM_READ),K.readPixels(d,oA,$,AA,MA.convert(hi),MA.convert(Mi),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let ui=eA!==null?u.get(eA).__webglFramebuffer:null;J.bindFramebuffer(K.FRAMEBUFFER,ui);let Ui=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await gz(K,Ui,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Hi),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,lA),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Hi),K.deleteSync(Ui),lA}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,d=null,oA=0){let $=Math.pow(2,-oA),AA=Math.floor(L.image.width*$),lA=Math.floor(L.image.height*$),OA=d!==null?d.x:0,FA=d!==null?d.y:0;m.setTexture2D(L,0),K.copyTexSubImage2D(K.TEXTURE_2D,oA,0,0,OA,FA,AA,lA),J.unbindTexture()},this.copyTextureToTexture=function(L,d,oA=null,$=null,AA=0,lA=0){let OA,FA,VA,qA,hi,Mi,XA,Hi,ui,Ui=L.isCompressedTexture?L.mipmaps[lA]:L.image;if(oA!==null)OA=oA.max.x-oA.min.x,FA=oA.max.y-oA.min.y,VA=oA.isBox3?oA.max.z-oA.min.z:1,qA=oA.min.x,hi=oA.min.y,Mi=oA.isBox3?oA.min.z:0;else{let Yi=Math.pow(2,-AA);OA=Math.floor(Ui.width*Yi),FA=Math.floor(Ui.height*Yi),L.isDataArrayTexture?VA=Ui.depth:L.isData3DTexture?VA=Math.floor(Ui.depth*Yi):VA=1,qA=0,hi=0,Mi=0}$!==null?(XA=$.x,Hi=$.y,ui=$.z):(XA=0,Hi=0,ui=0);let xi=MA.convert(d.format),n8=MA.convert(d.type),uA;d.isData3DTexture?(m.setTexture3D(d,0),uA=K.TEXTURE_3D):d.isDataArrayTexture||d.isCompressedArrayTexture?(m.setTexture2DArray(d,0),uA=K.TEXTURE_2D_ARRAY):(m.setTexture2D(d,0),uA=K.TEXTURE_2D),J.activeTexture(K.TEXTURE0),J.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,d.flipY),J.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),J.pixelStorei(K.UNPACK_ALIGNMENT,d.unpackAlignment);let C8=J.getParameter(K.UNPACK_ROW_LENGTH),gi=J.getParameter(K.UNPACK_IMAGE_HEIGHT),m8=J.getParameter(K.UNPACK_SKIP_PIXELS),aI=J.getParameter(K.UNPACK_SKIP_ROWS),Be=J.getParameter(K.UNPACK_SKIP_IMAGES);J.pixelStorei(K.UNPACK_ROW_LENGTH,Ui.width),J.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ui.height),J.pixelStorei(K.UNPACK_SKIP_PIXELS,qA),J.pixelStorei(K.UNPACK_SKIP_ROWS,hi),J.pixelStorei(K.UNPACK_SKIP_IMAGES,Mi);let ft=L.isDataArrayTexture||L.isData3DTexture,Bi=d.isDataArrayTexture||d.isData3DTexture;if(L.isDepthTexture){let Yi=u.get(L),xe=u.get(d),Li=u.get(Yi.__renderTarget),Je=u.get(xe.__renderTarget);J.bindFramebuffer(K.READ_FRAMEBUFFER,Li.__webglFramebuffer),J.bindFramebuffer(K.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let yt=0;yt<VA;yt++)ft&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,u.get(L).__webglTexture,AA,Mi+yt),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,u.get(d).__webglTexture,lA,ui+yt)),K.blitFramebuffer(qA,hi,OA,FA,XA,Hi,OA,FA,K.DEPTH_BUFFER_BIT,K.NEAREST);J.bindFramebuffer(K.READ_FRAMEBUFFER,null),J.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(AA!==0||L.isRenderTargetTexture||u.has(L)){let Yi=u.get(L),xe=u.get(d);J.bindFramebuffer(K.READ_FRAMEBUFFER,D),J.bindFramebuffer(K.DRAW_FRAMEBUFFER,T);for(let Li=0;Li<VA;Li++)ft?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Yi.__webglTexture,AA,Mi+Li):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Yi.__webglTexture,AA),Bi?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,xe.__webglTexture,lA,ui+Li):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,xe.__webglTexture,lA),AA!==0?K.blitFramebuffer(qA,hi,OA,FA,XA,Hi,OA,FA,K.COLOR_BUFFER_BIT,K.NEAREST):Bi?K.copyTexSubImage3D(uA,lA,XA,Hi,ui+Li,qA,hi,OA,FA):K.copyTexSubImage2D(uA,lA,XA,Hi,qA,hi,OA,FA);J.bindFramebuffer(K.READ_FRAMEBUFFER,null),J.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Bi?L.isDataTexture||L.isData3DTexture?K.texSubImage3D(uA,lA,XA,Hi,ui,OA,FA,VA,xi,n8,Ui.data):d.isCompressedArrayTexture?K.compressedTexSubImage3D(uA,lA,XA,Hi,ui,OA,FA,VA,xi,Ui.data):K.texSubImage3D(uA,lA,XA,Hi,ui,OA,FA,VA,xi,n8,Ui):L.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,lA,XA,Hi,OA,FA,xi,n8,Ui.data):L.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,lA,XA,Hi,Ui.width,Ui.height,xi,Ui.data):K.texSubImage2D(K.TEXTURE_2D,lA,XA,Hi,OA,FA,xi,n8,Ui);J.pixelStorei(K.UNPACK_ROW_LENGTH,C8),J.pixelStorei(K.UNPACK_IMAGE_HEIGHT,gi),J.pixelStorei(K.UNPACK_SKIP_PIXELS,m8),J.pixelStorei(K.UNPACK_SKIP_ROWS,aI),J.pixelStorei(K.UNPACK_SKIP_IMAGES,Be),lA===0&&d.generateMipmaps&&K.generateMipmap(uA),J.unbindTexture()},this.initRenderTarget=function(L){u.get(L).__webglFramebuffer===void 0&&m.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?m.setTextureCube(L,0):L.isData3DTexture?m.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?m.setTexture2DArray(L,0):m.setTexture2D(L,0),J.unbindTexture()},this.resetState=function(){Y=0,b=0,eA=null,J.reset(),LA.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return D8}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(A){this._outputColorSpace=A;let i=this.getContext();i.drawingBufferColorSpace=yi._getDrawingBufferColorSpace(A),i.unpackColorSpace=yi._getUnpackColorSpace()}};var dA=(...e)=>new k(...e);function Ni(e,A,i){let I=document.createElement("canvas");I.width=e,I.height=A,i(I.getContext("2d"),e,A);let s=new Wt(I);return s.anisotropy=4,s}var px=`
varying vec3 wp,nrm,tint,localP;
#if KIND==33
varying float bladeRow;
#endif
varying vec2 st;
uniform vec3 color;
void main(){
 vec4 q=vec4(position,1.);vec3 n=normal;
 localP=position;
 tint=color;
 #ifdef USE_INSTANCING
 q=instanceMatrix*q;
 #if KIND==33
 bladeRow=mod(floor(instanceMatrix[3].y*9.+instanceMatrix[3].x*4.),12.);
 #endif
 mat3 R=mat3(instanceMatrix);
 n=R*(n/vec3(dot(R[0],R[0]),dot(R[1],R[1]),dot(R[2],R[2])));
 #endif
 #ifdef USE_INSTANCING_COLOR
 tint=instanceColor;
 #endif
 wp=(modelMatrix*q).xyz;
 nrm=normalize(mat3(modelMatrix)*n);
 st=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,sP=`
uniform sampler2D solar;
uniform mat4 lightVP;
uniform vec3 sun;
uniform float direct;
float visible(vec3 p){
 vec3 v=(lightVP*vec4(p,1.)).xyz*.5+.5;
 if(any(lessThan(v,vec3(0.)))||any(greaterThan(v,vec3(1.))))return 0.;
 return step(v.z-.00036,texture2D(solar,v.xy).x);
}
`,Ox=sP+`
precision highp sampler3D;
uniform sampler3D probes;
uniform sampler2D albedo,grain,gloss,lightmap,swatches;
uniform float historical;
uniform mat4 reflected;
uniform vec3 sky;
uniform vec3 sunRGB;
uniform float time,west,whiteModel;
varying vec3 wp,nrm,tint,localP;
#if KIND==33
varying float bladeRow;
#endif
varying vec2 st;
vec3 sampleCloth(vec2 p,vec2 cell){
 vec2 mirror=1.-abs(mod(p,2.)-1.);
 return texture2D(swatches,cell*.5+.009+mirror*.482).rgb;
}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.139,113.41)))*4257.451);}
void main(){
 vec3 p=wp;
 vec3 n=normalize(nrm);
 if(!gl_FrontFacing)n=-n;
 vec3 eye=normalize(cameraPosition-p);
 vec3 base=tint;float spec=.03;
 // Clay comes before every emissive, graphic or textured material.
 if(whiteModel>.5){
  #if KIND==15 || KIND==20 || KIND==35 || KIND==43 || KIND==46
  discard;
  #endif
  float diffuse=max(0.,dot(n,normalize(vec3(-.52,.81,.46))));
  float shade=.33+.12*n.y+.09*n.z+.32*diffuse;
  shade*=.74+.26*visible(p+n*.022);
  gl_FragColor=vec4(vec3(shade),1.);return;
 }
 #if KIND==46
 vec2 outside=max(abs(st-.5)*vec2(.475,.334)-vec2(.185,.117),vec2(0.));
 gl_FragColor=vec4(vec3(.02,.015,.013),.65*(1.-smoothstep(.006,.037,length(outside))));return;
 #endif
 #if KIND==42
 vec3 displayColor=texture2D(albedo,st).rgb;
 vec3 ray=reflect(-eye,n);
 float paneX=ray.x*3.4+ray.z;
 float paneY=ray.y*3.1;
 vec2 mullion=fract(vec2(paneX,paneY)*vec2(4.,3.));
 float frame=smoothstep(.03,.09,mullion.x)*(1.-smoothstep(.92,.99,mullion.x));
 frame*=smoothstep(.02,.085,mullion.y)*(1.-smoothstep(.92,.99,mullion.y));
 float edge=pow(1.-max(.0,dot(n,eye)),3.);
 float pane=smoothstep(.32,.67,abs(ray.x))*(1.-smoothstep(.91,1.,abs(ray.x)));
 float reflectedLight=pane*(.022+.085*frame)*smoothstep(-.23,.63,ray.y+.26);
 gl_FragColor=vec4(displayColor*(.97-.17*edge)+vec3(.81,.88,.98)*reflectedLight*direct+vec3(.08,.089,.098)*edge,1.);
 return;
 #elif KIND==43
 vec4 letter=texture2D(albedo,st);
 if(letter.a<.05)discard;
 gl_FragColor=vec4(mix(vec3(.085),vec3(.81,.815,.79),letter.a),1.);return;
 #elif KIND==44
 float edge=pow(1.-abs(dot(eye,n)),3.);
 gl_FragColor=vec4(tint*(.57+.17*n.y+.07*direct)+vec3(.1,.09,.08)*edge,1.);return;
 #elif KIND==45
 vec2 uvSpeaker=vec2(st.x*5.,st.y*85.);
 float falloff=smoothstep(.4,1.5,max(fwidth(uvSpeaker.x),fwidth(uvSpeaker.y)));
 float holes=smoothstep(.18,.34,length(fract(uvSpeaker)-.5));
 gl_FragColor=vec4(vec3(.34,.34,.36)*mix(.16+.84*holes,.63,falloff),1.);return;
 #endif
 #if KIND==31
 vec3 leaf=texture2D(albedo,st).rgb;
 gl_FragColor=vec4((leaf+vec3(.025,.058,.012))*(.62+.57*abs(n.y)+.37*direct),1.);return;
 #elif KIND==32
 vec3 slab=texture2D(albedo,st).rgb;
 gl_FragColor=vec4(slab*vec3(1.07,1.03,.97)*(.74+.27*direct+.17*n.y-.06*n.x+.13*st.y),1.);return;
 #elif KIND==33
 vec3 unit=texture2D(albedo,vec2(st.x,(bladeRow+st.y)/12.)).rgb;
 gl_FragColor=vec4(unit*vec3(.74,.86,1.08),1.);return;
 #elif KIND==34
 float rim=pow(1.-abs(dot(n,eye)),3.);
 float light=pow(max(0.,dot(normalize(vec3(.42,.89,.38)),n)),10.);
 gl_FragColor=vec4(tint*(.45+.39*n.y)+vec3(.83,.68,.34)*(.18*rim+.46*light),1.);return;
 #elif KIND==35
 vec2 grid=st*vec2(79.,337.);
 float blur=smoothstep(.35,1.25,max(fwidth(grid.x),fwidth(grid.y)));
 grid.x+=mod(floor(grid.y),2.)*.5;
 float web=smoothstep(.33,.46,length(fract(grid)-.5));
 float sheen=.07*pow(1.-abs(dot(eye,n)),2.)+.047*smoothstep(.86,1.,st.y);
 gl_FragColor=vec4(vec3(.047,.052,.064)+sheen,mix(.08+.84*web,.30,blur));return;
 #elif KIND==36
 float led=sin(time*9.+wp.y*186.)+cos(wp.x*321.+time*5.);
 gl_FragColor=vec4(tint*(.55+smoothstep(.55,1.23,led)),1.);return;
 #endif
 #if KIND==38
 vec3 enamel=texture2D(albedo,st).rgb;
 vec3 reflectedBoard=reflect(-eye,n);
 float sheen=pow(1.-abs(dot(n,eye)),3.);
 // Intersect the glossy enamel reflection with the glazed bays.
 float sideDistance=(5.92-sign(reflectedBoard.x)*p.x)/max(.015,abs(reflectedBoard.x));
 vec3 bay=p+reflectedBoard*sideDistance;
 float pane=abs(mod(bay.z+1.5,3.)-1.5);
 float windowBand=smoothstep(.19,.58,pane)*smoothstep(1.1,1.6,bay.y)
   *(1.-smoothstep(5.4,6.6,bay.y))*(1.-smoothstep(1.8,3.6,bay.z));
 windowBand*=.8+.2*cos(12.57*bay.z);
 float edgeShade=.16*exp(-45.*(1.-st.y))+.08*exp(-32.*st.y);

 float daylight=visible(p+n*.018)*direct*max(dot(n,sun),0.);
 vec3 paperLight=mix(vec3(.47,.49,.51),vec3(.79,.77,.72),direct)+sunRGB*.23*daylight;
 paperLight+=vec3(.065,.048,.026)*(1.-st.y);
 float bevel=smoothstep(0.,.026,min(min(st.x,st.y),min(1.-st.x,1.-st.y)));
 gl_FragColor=vec4(enamel*paperLight*(.78+.22*bevel-edgeShade)+vec3(.066,.077,.089)*(sheen+windowBand*direct),1.);return;
 #elif KIND>=39 && KIND<=41
 vec2 cell=vec2(KIND==40?.5:0.,KIND==41?0.:.5);
 vec3 book=texture2D(albedo,cell+.006+st*.488).rgb;
 gl_FragColor=vec4(book*(.47+.6*direct*visible(p+n*.028)),1.);return;
 #endif
 #if KIND==28
 float light=visible(p+vec3(0.,.025,0.))*direct;
 vec3 paper=texture2D(albedo,st).rgb;
 // Recover fine graphite contrast when several texels fall inside one pixel.
 float footprint=max(length(dFdx(st)*vec2(512.,704.)),length(dFdy(st)*vec2(512.,704.)));
 float graphite=max(0.,.917-paper.r);
 paper*=1.-clamp(graphite*min(6.,.23*footprint),0.,.65);
 float fold=clamp(.86+.45*n.x-.6*n.z,.59,1.09);
 gl_FragColor=vec4(paper*fold*mix(vec3(.66,.64,.61),vec3(1.,.94,.85),light),1.);return;
 #endif
 #if KIND==26
 float inset=min(min(st.x,1.-st.x),min(st.y,1.-st.y));
 float wash=.35+.47*exp(-2.6*abs(abs(p.x)-2.2)-1.25*abs(p.y-1.84))+.18*direct;
 base*=mix(.71,1.,smoothstep(0.,.055,inset))*(.94+.12*texture2D(grain,wp.xy*.39).g);
 gl_FragColor=vec4(base*wash*vec3(1.03,.94,.82),1.);return;
 #elif KIND==27
 gl_FragColor=vec4(tint*(.79+.14*direct+.10*n.y),1.);return;
 #endif
 #if KIND==15
 vec3 city=texture2D(albedo,st).rgb;
 gl_FragColor=vec4(city*mix(vec3(.26,.32,.39),vec3(.99,.98,.94),direct)*mix(vec3(1.),vec3(1.,.91,.77),west),1.);return;
 #elif KIND>=16 && KIND<=18
 vec2 roseUV=vec2((float(KIND-16)+.5)/3.,.512)+(st-.5)*vec2(.326,.583);
 vec3 enamel=texture2D(albedo,roseUV).rgb;
 gl_FragColor=vec4(enamel*(.43+.62*direct)*vec3(1.,.978,.93),1.);return;
 #elif KIND==19
 vec3 reflectedRay=reflect(-eye,n);
 float facet=pow(abs(dot(reflectedRay,normalize(vec3(.34,.79,.5)))),6.);
 gl_FragColor=vec4(mix(vec3(.33,.31,.26),vec3(1.,.865,.58),.49+.48*reflectedRay.y)+facet*.73,1.);return;
 #elif KIND==20
 float f=pow(1.-abs(dot(n,eye)),3.);
 float haze=texture2D(grain,st*vec2(.32,.47)).g;
 gl_FragColor=vec4(mix(vec3(.53,.64,.71),sunRGB,.27+.13*haze),.055+.22*f+.048*haze);return;
 #elif KIND==21
 float rib=.5+.5*cos(st.x*125.6637);
 float fresnel=pow(1.-abs(dot(n,eye)),1.6);
 gl_FragColor=vec4(vec3(1.,.94,.73)*(.95+.062*rib)-vec3(.04,.17,.27)*fresnel,1.);return;
 #elif KIND>=22 && KIND<=25
 vec3 relief=texture2D(albedo,vec2(fract(st.x*6.),1.-(float(KIND-22)+.5)/4.+(st.y-.5)*.207)).rgb;
 gl_FragColor=vec4(relief*(.85+.22*abs(n.x))+.105*vec3(1.,.62,.19),1.);return;
 #endif
 #if KIND==9
 vec2 w=abs(n.x)>.5?p.zy:p.xy;
 vec2 tile=w*vec2(1.36,1.21);vec2 q=fract(tile);
 float panel=step(.07,q.x)*step(.14,q.y);
 float lit=step(.946,hash(floor(tile)));
 vec3 city=mix(vec3(.15,.23,.28),mix(vec3(.28,.48,.57),vec3(.61,.53,.38),lit),panel);
 gl_FragColor=vec4(mix(city*base*1.4,sky,.17+.31*smoothstep(0.,72.,distance(cameraPosition,p)))*(.28+.56*direct),1.);return;
 #endif
 #if KIND==7
 gl_FragColor=vec4(tint*(.89+.11*sin(3.*time+p.z*2.)),1.);return;
 #endif
 #if KIND==8
 gl_FragColor=vec4(texture2D(albedo,st).rgb,1.);return;
 #endif
 vec2 uv=abs(n.y)>.65?p.xz:abs(n.z)>.55?p.xy:p.zy;
 vec3 noise=texture2D(grain,uv*.41).rgb;
 #if KIND==37
 vec3 alloy=texture2D(albedo,vec2(.51,.01)+fract(wp.xz*2.8)*.48).rgb;
 base*=.8+.51*alloy;
 spec=.46;
 #elif KIND==34
 base*=.86+.14*sin(st.x*125.66);
 spec=.85;
 #elif KIND==29
 vec2 stoneUV=vec2(p.x*.71+p.z*.44,p.y*.58);
 float pore=texture2D(grain,stoneUV).g;
 float bedding=sin(18.*p.y+5.*p.z+.68*sin(p.y*4.+p.x)+.33*pore);
 float flute=1.-smoothstep(.016,.095,abs(fract(p.y/1.17)-.5));
 base*=.905+.11*(pore-.5)+.024*bedding-.078*flute;
 spec=.082;
 #elif KIND==47 || KIND==48
 vec2 timber=vec2(p.x+p.z,p.y);
 #if KIND==48
 timber=vec2(p.y+p.z*.22,p.x);
 #endif
 vec3 fibre=texture2D(albedo,timber*vec2(2.45,1.35)).rgb;
 base*=.41+fibre*vec3(1.57,2.31,2.94);
 spec=.23+.28*fibre.r;
 #elif KIND==30
 vec3 grainWood=sampleCloth(st*vec2(.76,.83),vec2(0.,1.));
 base*=.5+1.9*grainWood.r;
 base+=.19*grainWood;
 spec=.12;
 #elif KIND==1
 vec2 woodUV=vec2(uv.x*.97,uv.y*1.24);
 vec3 wood=sampleCloth(woodUV,vec2(0.,1.));
 float figure=clamp(dot(wood,vec3(1.4,1.9,.8)),.35,1.70);
 base*=.25+figure*.81;
 base+=wood*.16;
 spec=.18+wood.r*.32;
 #elif KIND==11
 vec3 leather=sampleCloth(uv*3.6,vec2(1.,1.));
 base*=.59+1.71*leather.r;
 spec=.16+.33*leather.g;
 float inset=min(min(st.x,1.-st.x),min(st.y,1.-st.y));
 base*=.66+.34*smoothstep(.0,.094,inset);
 #elif KIND==12 || KIND==13
 vec2 coords=vec2(localP.x*4.44+localP.z*.24,localP.y*3.64);
 #if KIND==13
 coords=vec2(st.x*1.45,st.y*.70);
 #endif
 vec2 fabricCell=vec2(step(.294,base.r),0.);
 vec3 cloth=sampleCloth(coords,fabricCell);
 float fiber=dot(cloth,vec3(.75,.96,.5));
 base*=.49+fiber*.72;
 #if KIND==12
 float seam=abs(localP.x);
 float stitch=(1.-smoothstep(.001,.005,seam))*.27;
 float folds=sin(localP.y*103.+localP.x*14.+sin(localP.x*21.))*(1.-smoothstep(.18,.465,localP.y));
 float yoke=localP.y-.427-.64*localP.x*localP.x;
 float join=1.-smoothstep(.001,.004,abs(yoke));
 float shoulder=sin(82.*seam+localP.y*26.)*smoothstep(.09,.19,seam);
 base*=(1.-stitch+.095*folds-.22*join+.071*shoulder)*(1.-.33*smoothstep(.45,.558,localP.y));
 #endif
 spec=.04;
 #elif KIND==14
 float flow=atan(localP.x,localP.z)+.42*localP.y+.17*sin(16.*localP.y+localP.x*9.);
 float locks=.38*sin(19.*flow+2.4*sin(flow*7.+localP.y*18.))+.23*cos(53.*flow+3.*sin(flow*5.));
 float wisps=sin(154.*flow+sin(30.*flow))*(1.-smoothstep(.009,.037,fwidth(flow)));
 base*=.96+.12*locks+.088*wisps;
 spec=.072;
 
 #elif KIND==2
 spec=.61;base*=.73+.37*noise.g;
 #elif KIND==3
 if(abs(n.y)<.85){
  float k=texture2D(grain,vec2(uv.x*.25,p.y*2.2)).b;
  k+=.15*cos(481.*p.y+sin(11.*uv.x))*exp(-.31*length(eye));
  base*=.79+.22*smoothstep(0.,.21,st.y);
  base*=.61+.67*k;
 }else base*=.95+.1*noise.g;
 #elif KIND==50
 vec4 enamel=texture2D(albedo,st);
 if(enamel.a<.48)discard;
 base=enamel.rgb;
 #elif KIND==4 || KIND==51
 base=texture2D(albedo,st).rgb;
 #elif KIND==5
 base*=.75+.33*noise.g;
 #elif KIND==6
 vec2 plank=vec2(p.x*.72,p.z*1.38);
 plank.x+=floor(plank.y)*.5;
 vec2 edge=abs(fract(plank)-.5);
 float grout=smoothstep(.484,.50,max(edge.x,edge.y));
 base*=.71+.49*noise.g+.09*hash(floor(plank));
 base*=1.-.45*grout;
 spec=.13;
 #else
 base*=.89+.20*noise.g;
 #endif
 vec3 probePos=(p+n*.169)*vec3(1.,1.,-1.)+vec3(6.,0.,4.);
 vec4 gi=texture(probes,clamp(probePos/vec3(12.,10.,32.),.001,.999));
 #if KIND==6
 vec4 ground=texture2D(lightmap,vec2((p.x+6.)/12.,(4.-p.z)/32.));
 gi=mix(gi,ground,.7);
 if(historical>.5){
  float line=clamp(round((p.z+20.1)/3.83),0.,5.);
  vec2 d=abs(vec2(abs(p.x)-3.46,p.z+20.1-line*3.83));
  float shade=1.-smoothstep(.0,.59,length(max(d-vec2(.43,1.49),0.)));
  gi=mix(gi,vec4(.38,.22,.22,.87),.76);
  gi*=1.-.74*shade*step(-6.7,p.z);
 }
 #endif
 float ao=.65+.35*gi.a;
 vec3 indirect=(.167+.64*gi.r)*mix(vec3(.5,.58,.71),vec3(.84,.97,1.13),direct)*(.93+.27*n.y);
 indirect+=vec3(.96,.67,.38)*mix(gi.g,gi.b,west)*.73*direct;
 #if KIND==50
 indirect+=vec3(.27,.24,.21);
 #elif KIND==4
 indirect+=vec3(.82,.79,.67);
 #endif
 float facing=max(dot(n,sun),0.);
 float shadowing=0.;
 if(facing>.005){
 vec3 o=p+n*.022;
 shadowing=.25*(visible(o)+visible(o+vec3(.014,.001,.01))+visible(o+vec3(-.012,.002,.014))+visible(o-vec3(.002,.001,.013)));
 }
 vec3 radiance=sunRGB*direct*shadowing;
 vec3 alight=(indirect*ao)+radiance*facing*1.48;
 vec3 highlight=radiance*pow(max(0.,dot(normalize(eye+sun),n)),29.)*spec;
 float row=clamp(round((-p.z-4.5)/3.),0.,${ct-1}.);
 vec2 lamps=p.x<0.?vec2(${A0(-1,0)}.,${A0(-1,1)}.):vec2(${A0(1,0)}.,${A0(1,1)}.);
 vec2 deskLights=mod(floor(lamps/exp2(row)),2.);
 if(historical>.5)deskLights=vec2(1.,0.);
 vec3 gold=vec3(1.,.634,.284);
 for(int seat=0;seat<2;seat++){
  vec3 lamp=vec3(sign(p.x)*(seat==0?2.47:3.764),1.246,(historical>.5?2.22:-4.5-row*3.)-(seat==0?.12:.27))-p;
  float d2=dot(lamp,lamp);
  vec3 l=normalize(lamp);
  float power=deskLights[seat]*(seat==0?1.:.72);
  float watt=power*(.09+.7*smoothstep(.05,.91,l.y))/(.10+d2*1.65);
  alight+=gold*watt*(.16+max(dot(l,n),0.));
  highlight+=gold*power*spec*pow(max(0.,dot(n,normalize(eye+l))),24.)*1.6/(.4+d2);
 }
 #if KIND==2
 vec3 r=reflect(-eye,n);
 highlight+=vec3(1.,.69,.35)*(.2+.68*pow(abs(r.x),7.)+.32*pow(abs(r.y),13.));
 #endif
 #if KIND==10
 alight=min(alight+.38,vec3(.73,.66,.59));
 #endif
 #if KIND==5 || KIND==12 || KIND==13 || KIND==14
 alight+=vec3(.32,.25,.19)*pow(1.-max(0.,dot(n,eye)),3.);
 #endif
 #if KIND==37
 alight=vec3(.46,.48,.515)+.35*alight;
 highlight=.22*highlight+vec3(.24,.23,.22)*pow(1.-abs(dot(n,eye)),4.);
 float glint=pow(max(0.,dot(n,normalize(eye+vec3(sign(p.x),.48,-.37)))),18.);
 highlight+=vec3(.16,.116,.071)*glint;
 alight*=1.-.24*smoothstep(.791,.805,p.y)*(1.-smoothstep(.797,.807,p.y));
 #elif KIND==29
 alight+=vec3(.195,.152,.109)*(.86+.14*n.y+.29*n.z);
 // Recesses beneath the abacus and the projecting lip catch less sky.
 alight*=1.-.21*exp(-abs(p.y-6.024)*23.)-.16*exp(-abs(p.y-5.69)*38.);
 #elif KIND==49
 float pool=exp(-pow(abs(p.z+25.5)*3.,2.)-pow(abs(p.y-2.5)*5.,2.));
 alight=vec3(.75,.72,.69)+.16*alight+vec3(1.35,.84,.36)*pool;
 highlight=highlight*.09+vec3(.09,.048,.013)*pool;
 #elif KIND==47 || KIND==48
 alight+=vec3(.195,.155,.125);
 highlight+=vec3(.10,.073,.046)*pow(1.-abs(dot(n,eye)),3.);
 #elif KIND==30
 alight=alight*.42+vec3(.72,.59,.45)*(.78+.22*n.z);
 #endif

 #if KIND==3
 alight+=vec3(.265,.174,.068)*(.65+.35*n.y)*(1.-.37*abs(n.x));
 #endif
 #if KIND==10
 alight=min(alight+.38,vec3(.73,.66,.59));
 #endif
 #if KIND==12 || KIND==13 || KIND==14
 vec3 rim=normalize(vec3(sign(p.x)*.83,.48,-.58));
 float edge=pow(1.-max(0.,dot(n,eye)),2.3);
 alight+=vec3(.37,.28,.20);
 highlight+=vec3(1.,.69,.37)*(.014+.30*edge)*max(0.,dot(rim,n));
 #if KIND==14
 highlight+=vec3(.075,.053,.032)*pow(max(0.,dot(n,normalize(eye+vec3(.36,1.,-.42)))),8.)*(1.+.45*locks+.22*wisps);
 #endif
 #elif KIND==5
 alight+=vec3(.23,.16,.09);
 #endif
 #if KIND==51
 // Cream paper scatters the direct light, retaining contrast under a sunbeam.
 alight=.39+.59*(alight/(.55+alight));
 highlight*=.035;
 #endif
 vec3 col=base*alight+highlight;
 #if KIND==0
 col+=vec3(.20,.11,.04)*exp(-pow(abs(abs(p.x)-2.2)*2.8,2.)-pow(abs(p.y-1.7)*1.6,2.))*smoothstep(27.,27.55,-p.z);
 #endif
 #if KIND==6
 vec4 proj=reflected*vec4(p,1.);
 vec2 coord=proj.xy/proj.w*.5+.5;
 coord+=(noise.xy-.5)*vec2(.003,.009);
 vec3 mir=texture2D(gloss,coord).rgb;
 col=mix(col,mir,clamp(.28-.32*eye.y,.065,.28))*(.94-.2*grout);
 col*=1.-.38*smoothstep(.9,1.5,abs(p.x));
 col*=mix(.64+.36*ground.a,1.,historical);
 float trim=abs(abs(p.x)-.838);
 float inlay=(1.-smoothstep(.003,.010,abs(trim-.02)));
 col=mix(col,vec3(.54,.36,.18)*(.50+alight*.62),inlay*.77);
 #endif
 float dist=length(p-cameraPosition);
 vec3 mist=mix(vec3(.14,.174,.185),vec3(.265,.359,.353),direct);
 col=mix(col,mist,1.-exp(-dist*.010));
 gl_FragColor=vec4(col,1.);
}`;function i9(e,A,i){let I=new Df({canvas:e,powerPreference:"high-performance",antialias:!1,alpha:!1}),s=I.getContext(),t=s.getExtension("WEBGL_debug_renderer_info"),o=t?s.getParameter(t.UNMASKED_RENDERER_WEBGL):"",h=!location.search.includes("gpu=full")&&/swiftshader|llvmpipe/i.test(o),f=window.libraryLight.subarray(0,192e4),y=new Ie(f,60,50,160);y.format=I8,y.magFilter=y.minFilter=ri,y.needsUpdate=!0;let M=Ni(512,512,(V,K,rA)=>{let KA=V.createImageData(K,rA);for(let U=0;U<rA;U++){let J=Math.random();for(let l=0;l<K;l++){let u=(U*K+l)*4,m=Math.random()-.5;KA.data[u]=132+m*39+24*Math.sin(U*.7+4*Math.cos(l*.021+U*.03))+17*Math.sin(U*.13+l*.04),KA.data[u+1]=129+m*73+16*Math.cos(l*.07+U*.13)+13*Math.sin(U*.55-l*.16),KA.data[u+2]=m*25+J*155+43,KA.data[u+3]=255}}V.putImageData(KA,0,0)});M.wrapT=M.wrapS=le;let g=(V,K)=>new ji(V,K,{depthTexture:new zI(V,K)}),n=h?896:3072,E=g(n,n),P=g(10,10),R=g(10,10),H=g(10,10),c=new ji(10,10);h||(H.samples=Math.min(4,I.capabilities.maxSamples)),c.texture.wrapS=c.texture.wrapT=o8;let S=new CI(-20,20,13,-13,.05,65),r=i.clone(),z=new Xe({side:iI}),B=new h8(window.libraryLight.subarray(192e4),216,576);B.minFilter=B.magFilter=ri,B.needsUpdate=!0;let C=!1,v=new fe().load("biblioteca/materiales.webp",()=>{C=!0});v.anisotropy=4;let Q=V=>{let K=new fe().load(Ge[V],()=>{C=!0});return K.anisotropy=4,K},x=Q("horizonte"),w=Q("traceria"),G=Q("orfebreria"),a=new Di,F=new Di,D=Q("mesa-materiales"),T=Q("nogal-vertical");T.wrapS=T.wrapT=je,T.anisotropy=4;let Y=!1;function b(){Y||(Y=!0,new fe().load(Ge.bastidor,V=>{F.image=V.image,F.anisotropy=4,F.needsUpdate=!0,C=!0}))}let eA=!1;function X(){eA||(eA=!0,new fe().load(Ge["kentia-folios"],V=>{a.image=V.image,a.anisotropy=4,a.needsUpdate=!0,C=!0}))}let hA={historical:0,swatches:v,lightmap:B,grain:M,probes:y,gloss:c.texture,solar:E.depthTexture,lightVP:new $A,reflected:new $A,time:0,sun:dA(),direct:1,sky:dA(),west:0,sunRGB:dA(),whiteModel:0},sA=Object.fromEntries(Object.entries(hA).map(([V,K])=>[V,{value:K}])),yA=(V,K,rA)=>new Xi({defines:{KIND:V},transparent:V===20||V===35||V===46,depthWrite:V!==20&&V!==35&&V!==46,side:V===0||V===8||V===21||V===31?b8:iI,vertexShader:px,fragmentShader:Ox,uniforms:{...sA,color:{value:K},albedo:{value:rA||(V===47||V===48?T:V>=37?D:V===31?a:V===33?F:V===15?x:V>=16&&V<=18?w:V>=22&&V<=25?G:M)}}}),EA=new ee,jA=new CI(-1,1,1,-1,0,1),GA=new ji(16,16),xA=new Xi({uniforms:{...sA,volume:{value:GA.texture},screen:{value:H.texture},zMap:{value:H.depthTexture},inv:Z(new $A),origin:Z(dA()),pixel:Z(new cA)},defines:{SOFTWARE:h?1:0},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:sP+`
 uniform float whiteModel;
 uniform sampler2D screen,zMap,volume;uniform mat4 inv;uniform vec3 origin,sunRGB;uniform vec2 pixel;
 varying vec2 v;
 void main(){
  vec3 volumeLight=texture2D(volume,v).rgb;
  float rand=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec3 col=texture2D(screen,v).rgb;
  #if SOFTWARE
  // Blend along high-contrast contours when hardware multisampling is unavailable.
  vec3 lum=vec3(.299,.587,.114);
  vec2 px=1./vec2(textureSize(screen,0));
  float nw=dot(texture2D(screen,v-px*.65).rgb,lum);
  float ne=dot(texture2D(screen,v+vec2(px.x,-px.y)*.65).rgb,lum);
  float sw=dot(texture2D(screen,v+vec2(-px.x,px.y)*.65).rgb,lum);
  float se=dot(texture2D(screen,v+px*.65).rgb,lum);
  vec2 tangent=vec2(nw+ne-sw-se,ne+se-nw-sw);
  float strength=length(tangent);
  vec2 stepUV=px*tangent/(strength+.001)*.83;
  vec3 pair=.5*(texture2D(screen,v+stepUV).rgb+texture2D(screen,v-stepUV).rgb);
  col=mix(col,pair,.57*smoothstep(.085,.33,strength));
  #endif
  if(whiteModel>.5){
   // Darken recessed edges without using any colour maps or glow.
   float depth=texture2D(zMap,v).r;
   float occlusion=0.;
   for(int i=0;i<8;i++){
    float a=float(i)*.785398;
    vec2 dir=vec2(cos(a),sin(a))*pixel;
    float delta=(depth-texture2D(zMap,v+dir*2.4).r)/max(.0001,1.-depth);
    occlusion+=smoothstep(.002,.019,delta);
   }
   gl_FragColor=vec4(col*(1.-.078*occlusion),1.);return;
  }
  vec3 halo=vec3(0.);
  for(int i=0;i<6;i++){
   float a=6.28318*float(i)/6.;
   vec2 dir=vec2(cos(a),sin(a))*pixel;
   halo+=max(texture2D(screen,v+dir*3.).rgb-.64,0.)+.55*max(texture2D(screen,v+dir*8.).rgb-.68,0.);
  }
  col+=halo*.11;
  col+=volumeLight;
  col=mix(col,vec3(.036,.127,.141),.24*(1.-smoothstep(.08,.29,col.g)));
  col=col*(1.33-.28*col);
  col+=vec3(-.037,-.013,-.002);
  col*=1.0-.63*dot(v-.5,v-.5);
  col+=(rand-.5)*.017;
  gl_FragColor=vec4(col,1.);
 }`});function Z(V){return{value:V}}EA.add(new Ji(new SI(2,2),xA));let p=new ee,CA=new Xi({defines:{STEPS:h?36:72},uniforms:xA.uniforms,vertexShader:xA.vertexShader,fragmentShader:sP+`
  uniform sampler2D screen,zMap;uniform mat4 inv;uniform vec3 origin,sunRGB;uniform vec2 pixel;
  varying vec2 v;
  void main(){
  float d=texture2D(zMap,v).x;
  vec4 w=inv*vec4(v*2.-1.,d*2.-1.,1.);vec3 ray=w.xyz/w.w-origin;
  float dist=min(length(ray),14.);
  float rand=.49;
  float intensity=0.;
  vec3 direction=normalize(ray);
  for(int i=0;i<STEPS;i++){
   vec3 p=origin+direction*((float(i)+rand)*dist/float(STEPS));
   float directLight=visible(p);
   float tt=(sign(sun.x)*5.95-p.x)/sun.x;
   vec3 wall=p+tt*sun;
   float gap=abs(mod(wall.z+1.5,3.)-1.5);
   float through=smoothstep(.23,.52,gap)*smoothstep(1.2,1.7,wall.y)*(1.-smoothstep(6.15,6.66,wall.y));
   through*=.38+.62*smoothstep(.63,1.3,gap);
   intensity+=(directLight+.30*smoothstep(2.,4.8,p.y))*through*step(abs(p.x),5.98)*step(-27.9,p.z)*(.36+.64*smoothstep(.7,3.,p.y));
  }

   vec3 col=sunRGB*direct*intensity*dist*(.071+.021*pow(max(0.,dot(direction,sun)),3.))/float(STEPS);
   vec3 bright=vec3(0.);
   for(int j=0;j<16;j++){
    float a=float(j)*2.4;
    bright+=max(texture2D(screen,v+vec2(cos(a),sin(a))*pixel*(3.+float(j)*1.6)).rgb-.62,0.);
   }
   // Broad shafts integrate light leaking between the upper window mullions.
   float ribbons=0.;
   for(int i=0;i<32;i++){
    vec3 a=origin+direction*((float(i)+.5)*min(dist,9.)/32.);
    vec3 win=a+sun*((sign(sun.x)*5.92-a.x)/sun.x);
    float z=abs(mod(win.z+1.5,3.)-1.5);
    float height=smoothstep(4.4,4.7,win.y)*(1.-smoothstep(6.,6.59,win.y))*(.71+.28*cos(win.y*11.));
    float m=smoothstep(.26,.61,z)*(.7+.3*cos(13.*z));
    if(win.x>0.&&win.z< -24.)continue;
    ribbons+=height*m*step(abs(a.x),5.9)*smoothstep(.0,.9,abs(sun.x))*smoothstep(1.4,3.1,a.y);
   }
   col+=sunRGB*ribbons*(min(dist,9.)/32.)*.133*direct;
   gl_FragColor=vec4(col+bright*.053,1.);
  }`});p.add(new Ji(new SI(2,2),CA));let BA=new ee;BA.add(new Ji(new SI(2,2),new Xi({uniforms:{base:{value:R.texture},dep:{value:R.depthTexture}},vertexShader:xA.vertexShader,depthFunc:xs,fragmentShader:"varying vec2 v; uniform sampler2D base,dep; void main(){gl_FragColor=texture2D(base,v);gl_FragDepth=texture2D(dep,v).r;}"})));let vA=xA.uniforms.inv.value,YA=!1,Ii=-1,fA=-1,gA=-1,HA=-2,j=dA(90,90,90),_=dA(),IA=1;function tA(){let V=Math.min(devicePixelRatio,Math.sqrt((h?9e5:29e5)/(innerWidth*innerHeight)))*IA,K=Math.round(innerWidth*V),rA=Math.round(innerHeight*V);I.setSize(K,rA,!1),H.setSize(K,rA),R.setSize(K,rA),P.setSize(Math.round(K*.83),Math.round(rA*.83)),gA=-1,GA.setSize(Math.floor(K/(h?5:3)),Math.floor(rA/(h?5:3))),c.setSize(Math.round(K*.43),Math.round(rA*.43)),xA.uniforms.pixel.value.set(1/K,1/rA),i.aspect=innerWidth/innerHeight,i.updateProjectionMatrix(),fA=-1}function nA(V,K,rA=!1){let KA=sA.sun.value;sA.time.value=V,sA.west.value=K;let U=Math.max(0,(K-.47)*1.95),J=Math.min(1,Math.sin(K*Math.PI)*3);KA.set(-Math.cos(K*Math.PI),.27+.57*Math.sin(K*Math.PI),-.33).normalize(),sA.direct.value=J,sA.sunRGB.value.set(1,.825-.29*U,.55-.33*U),sA.sky.value.set(.88,.9,.9),A.background=new TA(.55+.42*J,.68+.28*J,.79+.19*J,Ne),sA.whiteModel.value>.5&&A.background.setRGB(.85,.85,.85),i.updateMatrixWorld(),vA.multiplyMatrices(i.matrixWorld,i.projectionMatrixInverse),xA.uniforms.origin.value.copy(i.position),rA=rA||Math.abs(K-HA)>.009||C,C=!1;let l=Ii<0||V-Ii>(h?3:.12)||rA;if(l){HA=K;let QA=dA(0,3,-12);S.position.copy(QA).addScaledVector(KA,31),S.lookAt(QA),S.updateMatrixWorld(),sA.lightVP.value.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),I.setRenderTarget(E),A.overrideMaterial=z,I.render(A,S),A.overrideMaterial=null,Ii=V}let u=j.distanceToSquared(i.position)>1e-6||i.getWorldDirection(dA()).distanceToSquared(_)>1e-7;if(h&&u&&fA>=0&&!rA){i.getWorldDirection(_),j.copy(i.position),xA.uniforms.screen.value=P.texture,xA.uniforms.zMap.value=P.depthTexture,I.setRenderTarget(P),I.render(A,i);let QA=[I.info.render.calls,I.info.render.triangles];return I.setRenderTarget(GA),I.render(p,jA),I.setRenderTarget(null),I.render(EA,jA),YA=!0,QA}YA&&(xA.uniforms.screen.value=H.texture,xA.uniforms.zMap.value=H.depthTexture,rA=!0,YA=!1);let m=gA<0||u||l||rA||!h;if((fA<0||u||V-fA>3||rA)&&(r.copy(i),r.position.y*=-1,i.getWorldDirection(_),r.lookAt(r.position.clone().add(dA(_.x,-_.y,_.z))),r.layers.set(0),r.layers.enable(2),r.layers.enable(3),r.updateMatrixWorld(),sA.reflected.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),j.copy(i.position),sA.gloss.value=M,I.setRenderTarget(c),I.render(A,r),sA.gloss.value=c.texture,fA=V),h){let QA=i.layers.mask;m&&(gA=V,i.layers.disable(3),I.setRenderTarget(R),I.render(A,i)),I.setRenderTarget(H),I.render(BA,jA);let iA=A.background;A.background=null,I.autoClear=!1,i.layers.set(3),I.render(A,i),I.autoClear=!0,A.background=iA,i.layers.mask=QA}else I.setRenderTarget(H),I.render(A,i);let PA=[I.info.render.calls,I.info.render.triangles];return m&&(I.setRenderTarget(GA),I.render(p,jA)),I.setRenderTarget(null),I.render(EA,jA),PA}return i.layers.enable(1),i.layers.enable(2),i.layers.enable(3),S.layers.enable(3),{size:tA,render:nA,mat:yA,u:sA,sw:h,gpu:o,r:I,preparePalm:X,prepareServers:b}}var Zi={tempo:[2.2,.073,.006],duration:13,times:[.18000000000000144,.6276514380805742,1.0614428600273018,1.4814245830316854,1.8878175783203075,2.28096825811372,2.6613104844093676,3.029334865270461,3.3855647355689817,3.730537905735733,4.064793179000533,4.3888606866718245,4.703255204297294,5.008471746647581,5.304982872474936,5.59323724918818,5.873659128575969,6.146648467188051,6.41258149062871,6.671811552286945,6.9246701765001255,7.17146820619314,7.412496997689928,7.648029622336047,7.87832204714263,8.103614275918988,8.324131439120269,8.540084825524563,8.751672852347511,8.959081972861894,9.162487522286666,9.36205450384717,9.557938317638369,9.750285435358432,9.939234024205243,10.124914523305225,10.307450176018005,10.486957521365527,10.663546847694615],offset:.18,events:[[2,2],[3,3],[4,2],[5,5],[7,7],[8,2],[9,3],[11,11],[13,13],[16,2],[17,17],[19,19],[23,23],[25,5],[27,3],[29,29],[31,31],[32,2],[37,37]]};var Kf=Zi.events.filter(([e,A])=>e===A).slice(0,8).map(([e],A)=>({n:e,x:(A%2?-1:1)*(.626+.027*Math.sin(e)),z:-1.75-1.2*e,angle:.32*Math.sin(e*4.3)})),mx=[[111,126,1.07,-.07,"M8 27 C25 -3 70 3 66 26 C63 45 23 72 5 95 Q31 91 74 96"],[91,150,.89,.072,"M12 16 Q32 5 63 6 Q46 30 26 47 C75 30 79 85 42 95 Q19 100 7 87"],[99,96,1.24,-.13,"M63 9 L22 10 L11 53 C50 21 81 60 55 86 Q35 107 11 88"],[138,139,.78,.04,"M-2 18 Q24 12 67 10 Q41 47 28 99 M14 54 L57 51"],[82,160,.87,-.04,"M1 28 L21 8 L19 98 M44 30 Q59 17 63 7 L66 96"],[65,123,1.15,.035,"M-1 26 L25 6 Q22 48 17 94 M5 95 L30 93 M47 22 C80 -10 115 18 64 47 C106 39 101 90 67 94 Q54 95 44 84"],[61,104,1.02,-.087,"M4 26 Q21 17 26 6 L25 100 M45 12 L108 11 Q76 57 68 96 M61 49 L95 48"],[78,132,.92,.095,"M3 23 L23 7 L27 96 M99 25 C98 3 65 0 54 24 C34 65 83 63 99 26 Q100 70 69 98"]],tP=new Map;function Qn(e){return tP.has(e)||tP.set(e,Vx(e)),tP.get(e)}function Vx(e){let[A,i,I,s,t]=mx[e],o=Q8(921+e);return Ni(512,704,(h,f,y)=>{let M=h.createImageData(f,y);for(let E=0;E<f*y*4;E+=4){let P=o()*9;M.data.set([232+P,226+P,210+P,255],E)}h.putImageData(M,0,0),h.scale(2,2),h.translate(A,i),h.rotate(s),h.scale(I,I);let g=new Path2D(t);h.lineCap="round",h.lineJoin="round";for(let E=0;E<9;E++)h.save(),h.translate((o()-.5)*1.14/I,(o()-.5)*1.14/I),h.strokeStyle="rgba(47,46,44,.24)",h.lineWidth=1.45/I,h.stroke(g),h.restore();let n=h.getImageData(0,0,f,y);for(let E=0;E<n.data.length;E+=4)if(n.data[E]<200){let P=(o()-.4)*36;for(let R=0;R<3;R++)n.data[E+R]+=P}h.putImageData(n,0,0)})}function I9(e,A){for(let[i,{n:I,x:s,z:t,angle:o}]of Kf.entries()){let h=new O.PlaneGeometry(.223,.304,36,46),f=h.attributes.position;for(let M=0;M<f.count;M++){let g=f.getX(M)/.223+.5,n=f.getY(M)/.304+.5,E=(i%2?1-g:g)*(i%3?n:1-n),P=[.004,.019,.008,.006,.002,.015,.005,.01][i]*E**5;if([1,4,5].includes(i)){let R=n-.38-(g-.5)*Math.cos(3*i)*.51;P+=.004*Math.exp(-Math.abs(R)*27)+.0013*(1+Math.sin(i+g*29+n*21))*Math.exp(-Math.abs(g-n)*5)}f.setZ(M,P)}h.computeVertexNormals();let y=e(h,28,16777215,s,.001,t,Qn(i));y.rotation.set(-Math.PI/2,0,o),y.userData.folio=I,A("hoja-"+I,"N\xFAmero primo "+I,s,.003,t,.225,.23,0,y)}}function e9(e,A){let i=a=>document.getElementById(a),I=i("playScore"),s=i("scoreTime"),t=i("keyName"),o=i("waves"),h=Zi.events.map(([a,F],D)=>({n:a,p:F,y:stair[2*D+1][1],at:Zi.times[a-2]})),f=a=>"0:"+String(Math.floor(a)).padStart(2,"0"),y,M,g,n,E=0,P=0,R=0,H=!1;s.max=Zi.duration;function c(){if(!g)return E;let a=y.getOutputTimestamp?.(),F=a?.performanceTime>0?a.contextTime+Math.min(.04,Math.max(0,performance.now()-a.performanceTime)/1e3):y.currentTime-(y.outputLatency||0);return Math.max(E,Math.min(Zi.duration,F-n))}let S=null,r=null,z=null,B=null;function C(){let a=S??c(),F=r?h.findLast(yA=>yA.n<=r):h.findLast(yA=>yA.at<=a),D=r??F?.n;s.value=a,i("measure").textContent=f(a)+" / "+f(Zi.duration),t.textContent=D===6?"6 = 2 \xD7 3 \xB7 Sin salto":!F||a>=Zi.duration?"Piano en do menor":F.p===D?D+" \xB7 Primo":D+" = "+Array(Math.round(Math.log(D)/Math.log(F.p))).fill(F.p).join(" \xD7 "),z&&(i("measure").textContent=z,(!F||a>=Zi.duration)&&(t.textContent=document.querySelector("#lessonSteps [aria-pressed=true]")?.textContent||"Distancias"));let T=o.plot;if(!T||!o.width||!o.height||!T.background.width)return;let{c:Y,path:b,dot:eA,background:X}=T;if(Y.clearRect(0,0,o.width/2,o.height/2),Y.drawImage(X,0,0,o.width/2,o.height/2),!F||a>=Zi.duration)return;let hA=B??a-F.at,sA=D===6?"#f7e6bf":F.n===F.p?"#d7fff3":"#ffca8a";b([[D,-1],[D,42]],"#a9ebd6",1.25),!reduced.matches&&hA<.16&&(Y.globalAlpha=.34*(1-hA/.16),eA(D,F.y,7+hA*66,sA),Y.globalAlpha=1),eA(D,F.y,6,"#13362e"),eA(D,F.y,4.3,sA)}function v(){C(),g&&(P=requestAnimationFrame(v))}function Q(a=!0){R++,H=!1,E=c(),g&&(g.onended=null,g.stop(),g.disconnect(),g=null),cancelAnimationFrame(P),I.textContent=E?"\u25B6\u3000Continuar":"\u25B6\u3000Piano",a&&C()}function x(){E>=Zi.duration&&(E=0);let a=y.createBufferSource();a.buffer=M,a.connect(y.destination);let F=y.currentTime+.065;n=F-E,g=a,a.onended=()=>{g===a&&(a.disconnect(),g=null,E=Zi.duration,cancelAnimationFrame(P),C(),I.textContent="\u25B6\u3000Repetir")},a.start(F,E),I.textContent="\u2161\u3000Pausar",v()}async function w(){e();let a=++R;H=!0,I.textContent="Preparando\u2026";try{if(y??=new AudioContext({latencyHint:"interactive"}),await y.resume(),M??=await y.decodeAudioData(await(await fetch("assets/escalera.mp3")).arrayBuffer()),await A(),a!==R)return;await new Promise(F=>requestAnimationFrame(()=>requestAnimationFrame(F))),a===R&&x()}catch{a===R&&(Q(),flash("No se pudo iniciar el piano"))}finally{a===R&&(H=!1)}}function G(a){let F=!!g;Q(!1),E=a,F&&a<Zi.duration?x():(C(),I.textContent=a===Zi.duration?"\u25B6\u3000Repetir":"\u25B6\u3000Piano")}return I.onclick=()=>g||H?Q():w(),s.oninput=()=>G(Number(s.value)),o.onclick=a=>{let F=o.getBoundingClientRect(),D=Math.min(1,Math.max(0,(a.clientX-F.left-33)/(F.width-50)));G(Zi.times[Math.round(D*38)])},o.addEventListener("plotted",C),{start:w,follow(a,F=null,D=null,T=null){B=T,r=F,z=D,S=a===null?null:Math.max(0,Math.min(Zi.duration,a)),s.disabled=a!==null,C()},get playing(){return!!g||H},stop(){Q(),E=0,I.textContent="\u25B6\u3000Piano",C()}}}var s9={k0:[.06498866213151927,.13099773242630386],k1:[.25099773242630385,.13099773242630386],k2:[.43700680272108844,.13099773242630386],k3:[.623015873015873,.13099773242630386],k4:[.8090249433106576,.13099773242630386],k5:[.9950340136054422,.13099773242630386],k6:[1.1810430839002268,.13099773242630386],k7:[1.3670521541950114,.13099773242630386],k8:[1.5530612244897959,.13099773242630386],k9:[1.7390702947845804,.13099773242630386],k10:[1.9250793650793652,.13099773242630386],k11:[2.1110884353741497,.13099773242630386],space:[2.2970975056689342,.26700680272108845],bell:[2.6191156462585035,1.2180045351473923],return:[3.8921315192743764,.48099773242630384],latch:[4.428140589569161,.28798185941043086],c0:[4.771133786848073,.55],c1:[5.376145124716554,.61],c2:[6.041156462585034,.48],c3:[6.576167800453515,.29],c4:[6.921179138321995,.27],c5:[7.246190476190476,.27],c6:[7.5712018140589565,.25]};var _A,Bn,ms,Fo=!1,s8=dA();function oP(){if(!ms)return;let{source:e,gain:A}=ms;A.gain.setTargetAtTime(0,_A.currentTime,.012),e.stop(_A.currentTime+.07),ms=null}async function hP(e){if(Fo=e,!e){oP(),Xx(),fP(!1);return}_A??=new AudioContext,await _A.resume(),Fo&&(kf.length||(kf=[t9(0,1.22,-26.55,3460,.092,10.4),t9(1.08,.5,-5.36,1770,.014,3.85)]),Bn||(Bn=await _A.decodeAudioData(await(await fetch("sala/papel.mp3")).arrayBuffer())))}function Jn(e,A,i,I){if(Zx(e,A===null&&i===null),!Fo||!Bn||!A||!i||I<.32||I>2.87){oP();return}let s=_A.currentTime;if(!ms||ms.person!==A){oP();let f=_A.createBufferSource(),y=_A.createPanner(),M=_A.createGain(),g=.973+.054*(Math.abs(A[0]*19+A[1]*7)%1);f.buffer=Bn,f.playbackRate.value=g,y.panningModel="HRTF",y.distanceModel="inverse",y.refDistance=1.5,y.rolloffFactor=1.35,M.gain.value=0,f.connect(y).connect(M).connect(_A.destination),f.onended=()=>{f.disconnect(),y.disconnect(),M.disconnect()},ms={source:f,panner:y,gain:M,person:A},f.start(s,(I-.32)*g)}let{panner:t,gain:o}=ms;s8.copy(i).applyMatrix4(e.matrixWorldInverse);for(let f of["X","Y","Z"]){let y=t["position"+f],M=s8[f.toLowerCase()];y.setTargetAtTime(M,s,.025)}let h=Math.min(1,Math.max(0,(10-s8.length())/3));o.gain.setTargetAtTime(.76*h,s,.035)}var kf=[];function t9(e,A,i,I,s,t){let o=_A.createGain(),h=_A.createStereoPanner();o.gain.value=0,o.connect(h).connect(_A.destination);let f=_A.createBuffer(1,_A.sampleRate*7,_A.sampleRate),y=f.getChannelData(0);for(let E=0;E<y.length;E++)y[E]=Math.random()*2-1;let M=_A.createBufferSource(),g=_A.createBiquadFilter();M.buffer=f,M.loop=!0,g.type="lowpass",g.frequency.value=I>3e3?1430:980,M.connect(g).connect(o);let n=[M];for(let[E,P]of[[1,.032],[2.03,.021],[7,.014],[7.08,.009],[14,.004]]){let R=_A.createOscillator(),H=_A.createGain();R.frequency.value=I*E/60,H.gain.value=P,R.connect(H).connect(o),n.push(R)}for(let E of n)E.start();return{gain:o,pan:h,sources:n,position:dA(e,A,i),level:s,radius:t}}function Xx(){for(let e of kf){e.gain.gain.setTargetAtTime(0,_A.currentTime,.04);for(let A of e.sources)A.stop(_A.currentTime+.24)}kf=[]}function Zx(e,A){for(let i of kf){s8.copy(i.position).applyMatrix4(e.matrixWorldInverse);let I=s8.length(),s=A?0:Math.max(0,1-(I/i.radius)**2)**2;i.gain.gain.setTargetAtTime(i.level*s,_A.currentTime,.17),i.pan.pan.setTargetAtTime(.76*s8.x/Math.max(1,I),_A.currentTime,.13)}}var ko=[];function Wx(){let e=_A.createBuffer(1,_A.sampleRate*2,_A.sampleRate),A=e.getChannelData(0);for(let s=0;s<A.length;s++)A[s]=Math.random()*2-1;let i=_A.createBuffer(1,Math.round(.042*_A.sampleRate),_A.sampleRate),I=i.getChannelData(0);for(let s=0;s<I.length;s++){let t=s/_A.sampleRate;I[s]=(.25*A[s]+.33*Math.sin(t*2350)+.17*Math.sin(t*4530))*Math.exp(-t*119)}for(let s of[-1,1])for(let t=0;t<6;t++){if(!Xf(s,t))continue;let{x:o,z:h}=Et(s,t),f=_A.createStereoPanner(),y=_A.createGain();y.gain.value=0,y.connect(f).connect(_A.destination);let M=_A.createOscillator(),g=_A.createGain();M.type="triangle",g.gain.value=.19,M.connect(g).connect(y);let n=_A.createBufferSource(),E=_A.createBiquadFilter();n.buffer=e,n.loop=!0,n.playbackRate.value=.93+t*.027+s*.021,E.type="bandpass",E.frequency.value=475+t*47,E.Q.value=1.5,n.connect(E).connect(y),M.start(),n.start(),ko.push({j:t,side:s,pan:f,level:y,rotor:M,air:n,tap:i,last:null,at:dA(o,1,h)})}}var xn,o9=!1,Ee,qx=0,_x=dA(0,1,0),rn=new Set;function $x(){o9||xn||!window.aulaAudio||(o9=!0,_A.decodeAudioData(Uint8Array.from(atob(window.aulaAudio),e=>e.charCodeAt(0)).buffer).then(e=>{xn=e}).catch(e=>console.warn("Audio de la sala",e)))}function h9(e,A,i,I){let[s,t]=s9[e],o=_A.createBufferSource(),h=_A.createGain(),f=_A.createStereoPanner();return o.buffer=xn,o.playbackRate.value=A,h.gain.value=i,f.pan.value=I,o.connect(h).connect(f).connect(_A.destination),o.onended=()=>{rn.delete(o),o.disconnect(),h.disconnect(),f.disconnect()},o.start(0,s,t),{source:o,gain:h,stereo:f}}function AJ(e,A){let i=_A?.currentTime;if(Ee&&Ee.key!==e?.key&&(Ee.gain.gain.cancelScheduledValues(i),Ee.gain.gain.setTargetAtTime(0,i,.009),Ee.source.stop(i+.046),Ee=null),!e||Ee)return;s8.set(e.x/1536*2.588-1.294,2.6125-e.y/720*1.205,-.516).applyAxisAngle(_x,2.48),s8.x-=2.63,s8.z-=20.42,s8.applyMatrix4(A.matrixWorldInverse);let I=s8.length(),s="c"+qx++*3%7;Ee=h9(s,1,.043/(1+.026*I*I),.82*s8.x/Math.max(I,1)),Ee.key=e.key}function iJ(e,A){if(!e){for(let i of rn)i.stop();rn.clear();return}for(let{event:i,point:I,j:s}of e){s8.copy(I).applyMatrix4(A.matrixWorldInverse);let t=s8.length(),o=i.kind==="key"?"k"+(i.column*5+i.row*3+s*7)%12:i.kind,h=i.kind==="key"?s?1.017:.988:1,{source:f}=h9(o,h,.185/(1+.034*t*t),.86*s8.x/Math.max(1,t));rn.add(f)}}function fP(e,A,i,I,s){_A&&Fo&&e&&$x();let t=_A&&Fo&&e&&xn;if(iJ(t?s:null,i),AJ(t?I:null,i),!_A||!Fo||!e){if(ko.length){for(let h of ko)h.level.gain.setTargetAtTime(0,_A.currentTime,.055),h.rotor.stop(_A.currentTime+.25),h.air.stop(_A.currentTime+.25);ko=[]}return}ko.length||Wx();let o=_A.currentTime;for(let h of ko){let{speed:f,travel:y}=Vf(A,h.side,h.j);s8.copy(h.at).applyMatrix4(i.matrixWorldInverse);let M=s8.length(),g=.076/(1+.133*M*M);h.pan.pan.setTargetAtTime(.82*s8.x/Math.max(M,1),o,.055),h.level.gain.setTargetAtTime(g*f,o,.062),h.rotor.frequency.setTargetAtTime(47+f*(49+h.j*1.4),o,.055);let n=Math.floor(y+.04);if(f>.3&&h.last!==null&&n!==h.last&&M<10){let E=_A.createBufferSource();if(E.buffer=h.tap,E.playbackRate.value=.84+.04*h.j,n%26===0){let P=_A.createBufferSource();P.buffer=h.tap,P.playbackRate.value=.62,P.connect(h.level),P.start(o+.053)}E.connect(h.level),E.start()}h.last=n}}function f9(e,A){let i=c=>document.querySelector(c),I=(c,S,r)=>()=>{i(c).value=S,r()},s=(c,S)=>()=>{bits=[c,S],logic(),A.signalText()},t=c=>()=>{metric=2,showEdition(c)},o=(c,S)=>()=>document.querySelectorAll(c).forEach((r,z)=>r.classList.toggle("lit",z===S)),h=c=>()=>{sieve=(c+4)%5,i("#sieve").click(),c&&factor([0,2,3,5,7][c]),i("#numbers").classList.toggle("complete",c===4)},f=c=>()=>{position=c,machine()};i("#sieve").addEventListener("click",()=>i("#numbers").classList.toggle("complete",sieve===4));let y=(c,S,r=0)=>DI[c].beats[S]-DI[c].answer+r,M={primos:[[0,"#numbers",()=>{h(0)(),factor(7)}],[6.9,"#numbers",()=>factor(8)],[12.7,"#numbers",h(1)],[17.3,"#numbers",h(2)],[18.5,"#numbers",h(3)],[19.6,"#numbers",h(4)],[20.6,"#sieveHint"]],zeta:[[0,"article p:nth-of-type(2)"],[5.2,".math"],[12.2,"#sixDemo",o("#sixDemo div",0)],[19,"#sixDemo",o("#sixDemo div",1)],[25.9,"#euler",()=>{i("#euler").open=!0}]],ceros:[[0,"p:nth-of-type(1)"],[4.1,"p:nth-of-type(2)"],[8.1,".chartpair",I("#zero",1,redraw)],[12.3,".chartpair",I("#zero",2,redraw)],[13.6,".chartpair",I("#zero",3,redraw)],[15.9,".chartpair",I("#zero",13,redraw)],[19,"#coord"],[23.8,"#cerosConclusion"]],archivo:[[0,".storyLead p:nth-of-type(2)"],[4.4,".storyLead p:nth-of-type(3)"],[9.2,"#versions",t(0)],[13,"#versions",t(1)],[18.5,"#versions",t(2)],[24.1,".takeaway"]],consecuencias:[[0,"#sumSix"],...[1.6,2.35,3.1,3.8,6].map((c,S)=>[c,"#sumSix",o("#sumSix b",S)]),[7.8,"p:nth-of-type(2)"],[14.3,".panel",I("#integer",5041,robin)],[17.6,".panel",I("#integer",1e4,robin)],[20,"p:nth-of-type(4)"]],"lean-server":[[0,"p:nth-of-type(1)"],[5,".panel",()=>e(5)],[10,"#example"],[15,"#example",()=>e(6)],[18.6,"#example",()=>e(5)],[22,"p:nth-of-type(3)"],[26.4,"p:nth-of-type(4)"]],origenes:[[0,"h2"],...[3.9,6.8,10].map((c,S)=>[c,"#eras",o("#eras span",S)])],logica:[[0,"#proofStart"],[y("logica",2),"#pairMeaning"],[y("logica",2,5),"#evenExample"],[y("logica",3,2),"#evenExample",()=>A.pair(!0)],[y("logica",3,7),"#generalRule"],[y("logica",4),"#proofSearch"]],dartmouth:[[0,"#gameAim"],[y("dartmouth",2),"#computers1950"],[y("dartmouth",3),"#laterAI"],[y("dartmouth",4),"#questions1950"],[y("dartmouth",5),"#gameAnswer p",()=>A.reveal(-1)],[y("dartmouth",5,7),"#gameAnswer p:nth-of-type(2)"],[y("dartmouth",6),"#lastQuestion"]],neurona:[[0,"article p"],[6,".circuit",s(0,0)],[y("neurona",2),".circuit",s(1,0)],[y("neurona",3),".circuit",s(1,1)],[y("neurona",4),"#signalMeaning",s(0,1)],[y("neurona",5),"#oddExample",s(0,0)],[y("neurona",5,5),"#oddExample",()=>A.combine(!0)],[y("neurona",6),"#learning"]],turing:[[0,"p"],[4,"p:nth-of-type(2)"],[y("turing",2)-3,"#pairTape"],...[2,3,4,5].map(c=>[y("turing",c),"#pairTape",()=>A.tape(c-1)]),[y("turing",5,4),"#pairTape",()=>A.tape(5)],[y("turing",6),"#algorithm"]],llull:[[0,"#llullAim"],[y("llull",2)-3,"#dialRule"],[y("llull",2,5),"#dialDemo",I("#ring",0,wheel)],[y("llull",3),"#dialDemo",I("#ring",1,wheel)],[y("llull",4),"#searchLimit"],[y("llull",5),"#searchLimit + p"]],bombe:[[0,"#keySearch"],[y("bombe",2),"#warWork"],[y("bombe",3),"#operators p",()=>{i("#operators").open=!0}],[y("bombe",4),"#bombeQuestion"]]},g=-1,n="",E=0;function P(){i(".narrated")?.classList.remove("narrated"),g=-1,n=""}function R(c){P(),c==="logica"&&(i("#formalProof").open=!1,A.pair(!1)),c==="bombe"&&(i("#operators").open=!1,i("#originSound").open=!1),c==="turing"&&(A.tape(0,4),i("#binaryLesson").open=!1,loadBits(i("#binary").value="1011")),c==="primos"&&(h(0)(),factor(7)),c==="archivo"&&t(0)(),c==="neurona"&&(A.combine(!1),s(0,0)()),c==="lean-server"&&e(5),c==="consecuencias"&&I("#integer",5041,robin)(),c==="ceros"&&I("#zero",1,redraw)(),c==="llull"&&I("#ring",0,wheel)(),c==="dartmouth"&&A.resetGame(),c==="zeta"&&(i("#euler").open=!1),i("#"+c)?.querySelectorAll(".lit:not(#bulb)").forEach(S=>S.classList.remove("lit"))}function H(c,S,r,z){let B=M[c];if(!B)return;let C=S-DI[c].answer,v=B.findLastIndex(([F])=>F<=C);if(v<0)return;if(v!==g){v<g&&R(c);for(let F=g+1;F<=v;F++)B[F][2]?.();g=v,E=r.scrollTop,n!==B[v][1]&&(i(".narrated")?.classList.remove("narrated"),n=B[v][1],E=r.scrollTop,i("#"+c+" "+n)?.classList.add("narrated"))}let Q=i(".narrated");if(!Q||c==="origenes")return;let x=Q.getBoundingClientRect(),w=x.top-r.getBoundingClientRect().top+r.scrollTop-Math.max(84,(r.clientHeight-x.height)*.42),G=z?1:Math.min(1,(C-B[v][0])/.7),a=E+(w-E)*G*G*(3-2*G);Math.abs(a-r.scrollTop)>1&&(r.scrollTop=a)}return{reset:R,clear:P,follow:H}}var dI=e=>e==="ondas"?bi.end:DI[e].end,Ff=e=>Math.floor(Math.round(e)/60)+":"+String(Math.round(e)%60).padStart(2,"0");function y9(e,A,i){let I=document.querySelector("#contents"),s=I.querySelector("nav"),t=[document.querySelector("#index"),document.querySelector("#readingIndex")],o=Ff(e.reduce((y,M)=>y+dI(M),0)),h=document.querySelector("#listen");h.querySelector("time").textContent=o,h.setAttribute("aria-label","Escuchar todo \xB7 "+o);let f=[["01","La hip\xF3tesis de Riemann","2026",e.slice(0,e.indexOf("origenes"))],["02","Los or\xEDgenes","hacia 1274 \u2013 1956",e.slice(e.indexOf("origenes"))]];for(let[y,M,g,n]of f){let E=document.createElement("details");E.name="chapters",E.innerHTML="<summary><small>"+y+"\u3000 /\u3000 "+g+"</small>"+M+"</summary>";for(let P of n){let R=document.getElementById(P),H=document.createElement("a");H.href="#"+P;let c=P==="riemann"?"Portada e introducci\xF3n":P==="origenes"?"Introducci\xF3n a los or\xEDgenes":R.dataset.label;H.append(c);let S=document.createElement("time");S.textContent=Ff(dI(P)),H.append(S),E.append(H)}if(y==="02")for(let[P,R]of[["fuentes-origenes","Fotograf\xEDas y bibliograf\xEDa"]]){let H=document.createElement("a");H.href="#"+P,H.textContent=R,E.append(H)}s.append(E)}for(let y of t)y.onclick=()=>{let M=A();I.querySelector("#editionInfo").open=!1,i();for(let E of s.querySelectorAll("a"))E.hash==="#"+M?(E.setAttribute("aria-current","location"),E.parentElement.open=!0):E.removeAttribute("aria-current");I.showModal();let g=I.querySelector(".indexBody");g.scrollTop=0,y.setAttribute("aria-expanded","true");let n=s.querySelector("[aria-current]");n.getBoundingClientRect().bottom>g.getBoundingClientRect().bottom&&n.scrollIntoView({block:"center",behavior:"instant"})};I.onclose=()=>t.forEach(y=>y.setAttribute("aria-expanded","false")),I.querySelector("#exitIndex").onclick=()=>I.close(),I.onclick=y=>{(y.target.closest("a")||y.clientX<I.getBoundingClientRect().left)&&I.close()}}var vn=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e));function M9(e,A,i,I,s){let t=(s-.205)/.61;for(let h=0;h<=12;h++){let f=h/12,y=vn((t-.039*f)/.961),M=Math.sin(Math.PI*y),g=0,n=0;for(let E=0;E<=32;E++){if(E){let R=(E-.5)/32,H=Math.PI*y+M*(.95*(R-.5)+.33*Math.sin(Math.PI*2*y)*Math.sin(Math.PI*R));g+=Math.cos(H)*.172/32,n+=Math.sin(H)*.172/32}let P=3*((12-h)*33+E);e[P]=A+I*g,e[P+1]=.8+n,e[P+2]=i-.388-f*.258}}let o=3*428;return{x:e[o],y:e[o+1],z:e[o+2],reach:vn(s/.19)*vn((1-s)/.17),roll:Math.sin(Math.PI*vn(t))}}var{sin:sI,cos:JI,PI:yP}=Math;function n9(e,A,i,I,s,t){let h=[[0,.004],[.04,.033],[.09,.052],[.16,.067],[.24,.073],[.32,.074],[.4,.073],[.48,.069],[.54,.066],[.6,.068],[.66,.064],[.72,.061],[.78,.065],[.84,.064],[.9,.062],[.95,.061],[1,.061],[1.05,.061],[1.1,.062],[1.16,.06],[1.22,.059],[1.29,.06],[1.36,.057],[1.44,.056],[1.53,.054],[1.61,.055],[1.69,.051],[1.76,.052],[1.83,.049],[1.88,.049],[1.89,.04],[1.91,.012]],f=new O.BufferGeometry,y=[],M=[],g=new O.BufferAttribute(new Float32Array(20*h.length*3),3).setUsage(O.DynamicDrawUsage),n=h.map(([z,B],C)=>Array.from({length:20},(v,Q)=>{let x=C*20+Q,w=C*20+(Q+1)%20,G=2*yP*Q/20;C&&y.push(x-20,w-20,w,x-20,w,x),M.push(.5+.49*sI(G),z*.46);let a=.5+.5*JI(yP*(z-1)),F=B*(.97-.09*Math.exp(-((z-.18)**2)/.07))*(1+a*(.052*sI(27*z+3*JI(G)+t)+.029*JI(G*5-z*3)));return[F*JI(G),F*sI(G)*(1+.26*Math.exp(-((z-.24)**2)/.106)),.005*a*JI(2*G+z*7)]}));f.setIndex(y),f.setAttribute("position",g),f.setAttribute("uv",new O.Float32BufferAttribute(M,2)),f.boundingSphere=new O.Sphere(dA(I,1,s-.22),.81);let E=new O.Mesh(f,A.mat(13,new O.Color(i).convertLinearToSRGB()));E.layers.set(3),e.add(E);let P=dA(),R=dA(),H=dA(),c=dA(),S=dA(),r=dA();return(z,B,C)=>{S.subVectors(B,z),r.subVectors(C,B);for(let v=0;v<h.length;v++){let Q=h[v][0],x=Math.max(0,Math.min(1,(Q-.6)/.8));P.copy(B).addScaledVector(S,Q<.6?Q-1:-.4*(1-x)**2).addScaledVector(r,Q>1.4?Q-1:.4*x*x),R.copy(S).lerp(r,x).normalize(),H.set(1,0,0).addScaledVector(R,-R.x).normalize(),c.crossVectors(R,H);for(let w=0;w<20;w++){let[G,a,F]=n[v][w];g.setXYZ(v*20+w,P.x+G*H.x+a*c.x+F*R.x,P.y+G*H.y+a*c.y+F*R.y,P.z+G*H.z+a*c.z+F*R.z)}}g.needsUpdate=!0,f.computeVertexNormals()}}function Tf(e){let A=new O.BufferGeometry,i=[],I=[],s=[],t=72,o=22,h=e==="curl",f=e==="short",y=e==="tied";for(let M=0;M<=o;M++)for(let g=0;g<t;g++){let n=g*2*yP/t,E=M/o,P=(1-JI(n))*.5,R=-.091+.159*P**1.8+.016*sI(n)**2+.004*sI(7*n)+.003*JI(13*n),H=Math.asin((R+(f?.018:0))/.156)*(1-E)+E*1.57,c=n+.53*E+.09*sI(H*4+2*n),S=sI(14*c+1.6*sI(10*H+4*n))*JI(H*12+7*c),r=(h?.009:.0015)*S+65e-5*sI(c*19)+.002*JI(6*c+4*H),z=(f?.002:y?.006:.012)+r,B=JI(H)*(1-.18*Math.exp(-E*10));i.push((.091+z)*B*sI(n)-.012*E*E,(.145+z)*sI(H)+.005+.004*sI(n*3+E*3)*B,(.111+z)*B*JI(n)+.006+.006*(1-P)*(1-E)),s.push(g/t,E);let C=M*t+g,v=M*t+(g+1)%t;M&&I.push(C-t,v-t,v,C-t,v,C)}return A.setAttribute("position",new O.Float32BufferAttribute(i,3)),A.setAttribute("uv",new O.Float32BufferAttribute(s,2)),A.setIndex(I),A.computeVertexNormals(),A}var{sin:F8,cos:nP,PI:g9,max:xv,min:Jv}=Math,MP=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),sJ=15194035;function Yf(e,A=36,i=0){let I=[],s=[];for(let o=0;o<e.length;o++){let[h,f,y,M=0]=e[o];for(let g=0;g<A;g++){let n=g*2*g9/A,E=1+i*(.022*F8(7*n+o*.28)+.018*F8(4*n+o*.81));I.push(f*F8(n)*E,h+i*.006*nP(3*n+o),y*nP(n)*E+M);let P=o*A+g,R=o*A+(g+1)%A;o&&s.push(P-A,R-A,R,P-A,R,P)}}let t=new O.BufferGeometry;return t.setAttribute("position",new O.Float32BufferAttribute(I,3)),t.setIndex(s),t.computeVertexNormals(),t}function wn(e,A,i){let I=A.typing,s=!!A.operators,t=Q8(s?A.seed:873),o=Q=>Q[Math.floor(t()*Q.length)],h={belt:Yf([[-.034,.169,.127],[-.028,.187,.143],[.041,.186,.142],[.047,.174,.133]],42),skirt:Yf([[.01,.239,.166],[.032,.241,.164],[.2,.21,.145],[.39,.179,.134],[.515,.155,.123],[.544,.14,.105],[.55,.001,.001]],48,.85),collar:Yf([[-.026,.109,.1],[-.021,.11,.102],[.006,.095,.097],[.024,.084,.079],[.024,.06,.058]],36),knot:new O.SphereGeometry(1,32,20),head:Yf([[-.14,.041,.038,-.049],[-.112,.064,.074,-.024],[-.049,.083,.099],[-.018,.085,.105],[.04,.086,.103],[.077,.079,.092],[.116,.059,.069],[.133,.024,.032],[.134,.001,.001]]),body:Yf([[0,.18,.13],[.068,.166,.114],[.1,.179,.135],[.138,.17,.115],[.164,.172,.128],[.244,.17,.132],[.275,.174,.133],[.34,.192,.135],[.398,.197,.139],[.441,.213,.141],[.467,.212,.138],[.482,.205,.132],[.501,.187,.123],[.528,.148,.107],[.556,.105,.093],[.57,.072,.081]],48,.49),ball:new O.SphereGeometry(1,16,12),arm:new O.CylinderGeometry(.76,1,1,24,1),thread:new O.CylinderGeometry(1,1,1,22),circle:new O.TorusGeometry(1,.052,8,32),hair:Tf("sweep"),curl:Tf("curl"),short:Tf("short"),tied:Tf("tied")},f={},y=0,M=dA(0,1,0),g=new O.Object3D,n=new O.Quaternion,E=new O.Quaternion,P=(Q,x)=>{let w=Q+"@"+y;f[w]||(f[w]=[]);let G=f[w],a=G.length;return G.push(new O.Color(x).convertLinearToSRGB()),(F,D,T,Y,b)=>{g.position.copy(F),g.scale.set(D,T,Y),b?g.quaternion.copy(b):g.quaternion.identity(),g.updateMatrix(),G.mesh.setMatrixAt(a,g.matrix)}},R=Ni(256,320,(Q,x,w)=>{Q.fillStyle="#ead8b5",Q.fillRect(0,0,x,w),Q.fillStyle="#393021",Q.font="bold 16px Georgia",Q.fillText(A.writer?"Principia   /   2.01":s?"Station log    /    1944":"Riemann   /   Lean 4",18,28);for(let G=0;G<27;G++){Q.fillStyle=G%5===0?"#7a563d":"#534d3c";for(let a=0;a<4;a++)Q.fillRect(18+G%3*6+a*49,45+G*9,15+(a*13+G*3)%26,1.4)}}),H=null,c=A.people.map(([Q,x,w,G,a,F],D)=>{y=G;let T=t()>.6,Y=o([11957066,13998961,9789762,13672825,6701360]),b=D===0?8542009:o([2697e3,1913142,3423554,6051141,7222059,4406321,3492686,11839886,5522488]),eA=s&&a===1,X=I?3690572:eA?7833484:s?o([2502972,2371910,3357250,3293525,9800820,7240835]):G===0&&w===1?a?7947575:4216162:b,hA=eA?6832166:G===0&&w>0?a?7497048:2957594:o([2431254,1380887,3483934,2562837,9471351,4335641,1513242]),sA=I?!0:s?!eA:G===0?D===0:t()<.29,yA=G===0?w>0&&!a:t()<.22,EA=t()<.63,jA=eA?.938:s?1.005+.094*t():G===0?D===0?1.045:a?1.014:1.104:.99+.128*t(),GA=.94+t()*.16,xA=t()*21,Z=P("body",X),p=P("arm",Y),CA=P("collar",T||!a?15325625:3813929),BA=s?P("belt",1777186):null,vA=s?P("skirt",2305080):null,YA=s?sA?"tied":"curl":sA?"tied":yA?"curl":a||D%3===2?"short":"hair",Ii=P("head",Y),fA=P(YA,hA),gA=sA?P("knot",hA):null,HA=P("ball",Y),j=P("ball",6370872);for(let m=0;m<(yA?24:6);m++)t(),t();let _=!s&&(D===0||D%7===4)?P("collar",D===0?5255463:8945780):null,IA=P("collar",X),tA=[-1,1].map(m=>({a:m,sleeve:n9(e,i,X,Q,x,m),temple:EA?P("thread",6771262):null,cuff:P("thread",T?sJ:X),hand:P("ball",Y),ear:P("ball",Y),eye:P("ball",2169369),lid:P("ball",hA),ring:EA?P("circle",7100740):null,thigh:P("arm",2170652),leg:P("arm",2565157),shoe:P("ball",1644308),fingers:Array.from({length:4},()=>P("ball",Y))})),nA=new O.PlaneGeometry(1,1,32,12),V=new O.Mesh(nA,A.mat(3)),K=i.mat(10,new O.Color(16777215),R);K.side=O.DoubleSide,V.layers.set(3),V.material=K,V.frustumCulled=!1,V.visible=!1,e.add(V);let rA=-w,KA=!1,U=0,J=nA.attributes.position.setUsage(O.DynamicDrawUsage);function l(m,PA,QA,iA){let q=QA.clone().sub(PA),zA=q.length();n.setFromUnitVectors(M,q.normalize()),m(PA.clone().lerp(QA,.5),iA,zA,iA,n)}function u(m){let PA=M9(J.array,Q,x,rA,m);return J.needsUpdate=!0,nA.computeVertexNormals(),PA}return!A.writer&&!I&&!s&&!a&&G<7&&A.tag("archivo","El equipo de revisi\xF3n",Q,1.09,x,.4,.51,0),(m,PA,QA)=>{if(Math.abs(QA-x)>10&&PA<0&&m>0&&V.userData.init&&!KA)return;V.userData.init=!0;let iA=F8(m*.75+xA),q=.004*F8(m*1.85+xA);PA<0&&KA&&(U>.51&&(rA*=-1),KA=!1,u(0));let zA=PA>=0?u(PA):null;zA&&(KA=!0,U=PA,H=zA),!I&&!s&&!zA&&!V.visible&&u(0),V.visible=!I&&!s||eA,eA&&(V.scale.set(.244,.314,1),V.position.set(Q-.303,1.261+.017*iA,x-.359),V.rotation.set(-.47,-.26,.103+.02*iA),V.updateMatrix());let DA=zA?.reach||0,RA=s?MP((F8(m*.49+xA)-.3)/.67):0,wA=I?.139+.035*iA:s?.056+.017*iA+.054*RA:.222+.111*F8(xA)+.031*iA+.068*DA,bA=dA(Q,s?.886:.46,x);if(s){let W=.014*F8(m*.59+xA);bA.x+=W,vA(dA(Q+W,.371,x),GA,1,GA)}E.setFromEuler(new O.Euler(-wA,(eA?.29:0)+.035*iA,.018*nP(m*.59+xA)+w*.055*DA)),Z(bA,GA,jA,GA,E),BA&&BA(bA,GA,1,GA,E);let pA=(W,MA,LA)=>dA(W,MA*jA,LA).applyQuaternion(E).add(bA),Ai=pA(0,.698+q,-.044),N=new O.Quaternion().setFromEuler(new O.Euler(eA?-.41+.21*RA+.022*iA:s?-.06-.19*RA+.068*iA:-.34+.095*iA+.125*DA,eA?.53-.26*RA:.16*F8(m*.43+xA)+w*(.16+.19*DA),.047*F8(m*.77+xA))),JA=(W,MA,LA)=>dA(W,MA,LA).applyQuaternion(N).add(Ai);l(p,pA(0,.52,0),Ai,.069),CA(pA(0,.565,.004),.87,1,.92,E),IA(pA(0,.546,.004),1.15,.84,1.05,E),_&&_(pA(0,.545,.021),1.44,1.46,1.22,E),Ii(Ai,1,1,1,N),fA(Ai,1,1,1,N),gA&&gA(JA(0,.016,.124),.076,.069,.074,N),HA(JA(0,-.049,-.098),.015,.023,.018,N),j(JA(0,-.088,-.095),.022,.003,.004,N);for(let W of tA){let MA=W.a;W.ear(JA(MA*.084,-.039,.012),.014,.032,.022,N),W.eye(JA(MA*.034,-.024,-.095),.014,.003,.004,N),W.lid(JA(MA*.034,-.011,-.096),.022,.004,.004,N),W.ring&&W.ring(JA(MA*.037,-.028,-.104),.032,.025,.033,N),W.temple&&l(W.temple,JA(MA*.069,-.026,-.104),JA(MA*.087,-.017,.016),.0019);let LA=dA(Q+.102*MA,s?.84:.522,x),SA=s?dA(Q+.092*MA,.45,x-.025):dA(Q+.115*MA,.46,x-.37),WA=s?dA(Q+.102*MA,.054,x-.05+MA*.06):dA(Q+.139*MA,.087,x-.398);l(W.thigh,LA,SA,.084),l(W.leg,SA,WA,s?.045:.071),W.shoe(WA,.061,s?.052:.061,s?.12:.145);let mA=pA(MA*.15*GA,.515,.003),fi=dA(Q+MA*(.108+.022*F8(m*2.7+xA)),.825,x-.419+.032*F8(m*1.38+xA+MA));if(s){let T8=MA===w;fi.set(Q+MA*(.135+.072*RA)+.031*F8(xA+m*.62),T8?1.29+.157*RA+.036*iA:1.133+.023*iA,x-(T8?.399+.058*RA:.328))}if(I){let{key:T8=-1,pulse:ts=0,reach:Qe=0,shift:os=0}=I.hands||{},Y8=T8>=0&&(T8%10<5?-1:1)===MA?ts:0,re=Math.floor(T8/10);fi.set(-.271+.078*MA+.013*iA,.97-.01*Y8,.169+.008*Math.sin(m*1.7+MA)),Y8&&fi.lerp(dA(-.271+(T8%10-4.5)*.0327,.981-re*.018,.116+re*.0297),Y8),MA<0&&Qe&&fi.lerp(dA(-.483+.43*os,1.138,.012),Qe)}eA&&fi.set(MA<0?-.442:.424,MA<0?-.245:-.107+.083*iA,.038).applyMatrix4(V.matrix);let ni=zA&&MA===rA,M8=ni?DA:0,O8=ni?rA*zA.roll*.79:0,ot=new O.Quaternion().setFromEuler(new O.Euler(eA?.55:.1*M8,eA?MA<0?-.45:1.13:0,O8));ni?(fi.lerp(dA(zA.x,zA.y,zA.z).add(dA(-MA*.0085,.011,.07).applyQuaternion(ot)),DA),fi.y+=.034*F8(g9*DA)):zA&&fi.lerp(dA(Q+MA*.111,.825,x-.281),MP(PA/.17)*MP((1-PA)/.16));let Ce=dA(Q+MA*.223,.816+.005*iA,x-.105-.012*iA);I&&Ce.set(Q+MA*.21,.843,x-.19),s&&Ce.set(Q+MA*(.235+.035*RA),1.145+(MA===w?.126*RA:0),x-.168),eA&&Ce.set(Q+(MA<0?-.31:.052),1.077,x-(MA<0?.125:.235)),ni&&Ce.add(dA((zA.x-Q-MA*.16)*.41,.031+.046*zA.roll,-.035).multiplyScalar(DA));let ht=fi.clone().add(dA(.045*MA,.018,.045));W.sleeve(mA,Ce,ht),l(W.cuff,Ce.clone().lerp(ht,.83),ht,.047),W.hand(fi,.041,.022,.046,ot),W.fingers.forEach((T8,ts)=>{let Qe=Math.abs(ts-1.5-.5*MA),os=dA((ts-1.5)*.017,-.004+.004*M8,-.043+Qe*.008*M8).applyQuaternion(ot);if(I&&I.hands?.key>=0){let{key:Y8,pulse:re}=I.hands;(Y8%10<5?-1:1)===MA&&(os.y-=re*(ts===1?.012:.002))}T8(fi.clone().add(os),.008,.011,.031-Qe*.004*M8,ot)})}}});for(let[Q,x]of Object.entries(f)){let w=Q.split("@")[0],G={skirt:12,body:12,hair:14,knot:14,tied:14,curl:14,short:14}[w]||5,a=new O.InstancedMesh(h[w],A.mat(G),x.length);a.instanceMatrix.setUsage(O.DynamicDrawUsage),x.forEach((D,T)=>a.setColorAt(T,D)),a.layers.set(3);let F=Number(Q.split("@")[1]);a.boundingSphere=s||I||A.writer?new O.Sphere(dA(0,1,.65),2):new O.Sphere(dA(0,.7,-3.76-3*F),4.05),e.add(a),x.mesh=a}let S=!1,r=1.8,z=-1,B=0,C=-1,v=-1;return(Q,x,w,G)=>{let a=s?0:G.position.z;if((!w||Q<v)&&(z=-1,v=-1,r=Q+1.8),x&&!S&&z<0&&(r=Math.min(r,Q+.65)),S=x,!I&&!s&&Q>=r&&w){let F=A.people.map((D,T)=>D[1]<a-.5&&D[1]>a-8&&T!==C?T:-1).filter(D=>D>=0);z=A.writer?0:C===-1&&a>-2?A.people.findIndex(([D,,T,Y,b])=>T===1&&Y===0&&b===0):o(F)??-1,C=z,B=Q,r=Q+7+t()*6}if((Q-B>3.12||!w)&&(z=-1),!(Q-v<.012)){v=Q,H=null,c.forEach((F,D)=>F(w?Q:0,D===z?(Q-B)/3.12:-1,a)),!A.writer&&!I&&!s&&Jn(G,x&&A.people[z],H,Q-B);for(let[F,D]of Object.entries(f)){let T=a+3.76+3*Number(F.split("@")[1]);(!D.uploaded||Math.abs(T)<11)&&(D.mesh.instanceMatrix.needsUpdate=!0),D.uploaded=!0}}}}function y8(e,A=7){let i=[],I=[],s=[],t=4*(A+1);e.forEach(([y,M,g,n],E)=>{for(let P=0;P<4;P++){let R=P===0||P===3?1:-1,H=P<2?1:-1;for(let c=0;c<=A;c++){let S=(P+c/A)*Math.PI/2,r=R*(M*.5-n)+n*Math.cos(S),z=H*(g*.5-n)+n*Math.sin(S);i.push(r,y,z),s.push(r/M+.5,.5-z/g)}}if(E)for(let P=0;P<t;P++){let R=(E-1)*t+P,H=(E-1)*t+(P+1)%t;I.push(R,R+t,H,H,R+t,H+t)}});let o=i.length/3,h=o+t;i.push(...i.slice(0,3*t),...i.slice(-3*t)),s.push(...s.slice(0,2*t),...s.slice(-2*t));for(let y=1;y<t-1;y++)I.push(o,o+y,o+y+1,h,h+y+1,h+y);let f=new O.BufferGeometry;return f.setAttribute("position",new O.Float32BufferAttribute(i,3)),f.setAttribute("uv",new O.Float32BufferAttribute(s,2)),f.setIndex(I),f.computeVertexNormals(),f}function EP(e,A,i){let I=new O.Shape,s=e/2,t=A/2;I.moveTo(-s+i,-t),I.lineTo(s-i,-t),I.quadraticCurveTo(s,-t,s,-t+i),I.lineTo(s,t-i),I.quadraticCurveTo(s,t,s-i,t),I.lineTo(-s+i,t),I.quadraticCurveTo(-s,t,-s,t-i),I.lineTo(-s,-t+i),I.quadraticCurveTo(-s,-t,-s+i,-t);let o=new O.ShapeGeometry(I,6),h=o.attributes.uv;for(let f=0;f<h.count;f++)h.setXY(f,h.getX(f)/e+.5,h.getY(f)/A+.5);return o}function P9(){let e=[],A=[["esc","F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","\u25C9"],["\xBA","1","2","3","4","5","6","7","8","9","0","\u2212","+","\u232B"],["tab","Q","W","E","R","T","Y","U","I","O","P","[","]","\\"],["bloq","A","S","D","F","G","H","J","K","L","\xD1","\xB4","intro"],["\u21E7","Z","X","C","V","B","N","M",",",".","/","\u21E7"],["fn","ctrl","alt","\u2318","","\u2318","alt","\u2190","\u2195","\u2192"]];return{labels:Ni(2048,768,(I,s,t)=>{I.scale(s/.384,t/.144),I.translate(.192,.109),I.textAlign="center",I.textBaseline="middle",I.fillStyle="#e3e4e2",A.forEach((o,h)=>{let f=[Array(14).fill(1.0714285714285714),[...Array(13).fill(1),2],[1.5,...Array(12).fill(1),1.5],[1.75,...Array(11).fill(1),2.25],[2.25,...Array(10).fill(1),2.75],[1,1,1,1.3,5.4,1.3,1,1,1,1]][h];if(Math.abs(f.reduce((M,g)=>M+g,0)-15)>1e-4)throw Error("Invalid key spacing");let y=-.165;o.forEach((M,g)=>{let n=.022*f[g],E=y+n/2,P=-.098+h*.0236;e.push([E,P,n-.0024,h===0?.015:.0204]),I.save(),I.translate(E,P),I.scale(2e-4,2e-4),I.font=(h===0||M.length>1?"22":"31")+"px Arial",I.fillText(M,0,1),I.restore(),y+=n})})}),keys:e}}function c9(e=0){let A=new O.BoxGeometry(.498,.08,.044,32,6,4),i=A.attributes.position;for(let I=0;I<i.count;I++){let s=i.getX(I)/.249,t=i.getY(I)/.04,o=i.getZ(I)/.022;i.setX(I,i.getX(I)*(.969+.031*t)-.004*s**9*t**4),i.setY(I,.795+i.getY(I)+.018*s*s-.003*t*o**4);let h=e?.003*Math.exp(-(((s-e)/.07)**2)-(t-.71)**2*9):0;i.setZ(I,i.getZ(I)-.003*o*t**4-h*Math.max(o,0)),i.setZ(I,i.getZ(I)-.036*s*s)}return A.computeVertexNormals(),A}function H9({emit:e,box:A,orb:i}){let I=Q8(188),s=11371346,t=c9(),o=c9(-.52),h=y8([[.398,.454,.445,.046],[.407,.468,.455,.048],[.45,.465,.452,.053],[.464,.435,.425,.061],[.47,.358,.346,.075]],5),f=y8([[.355,.442,.421,.024],[.36,.453,.431,.028],[.404,.455,.432,.026]],4),y=y8([[.028,.026,.03,.004],[.21,.03,.034,.004],[.38,.041,.043,.006],[.46,.041,.043,.006],[.73,.036,.037,.006],[.795,.044,.039,.007]],3),M=y8([[.452,.027,.021,.004],[.504,.022,.017,.004],[.716,.021,.017,.004],[.775,.03,.024,.005]],3),g=y8([[.454,.05,.021,.006],[.492,.04,.022,.006],[.522,.031,.019,.006],[.596,.027,.018,.006],[.657,.037,.019,.007],[.711,.057,.021,.007],[.758,.064,.022,.006],[.775,.064,.022,.006]],4);for(let c of[M,g]){let S=c.attributes.position;for(let r=0;r<S.count;r++)S.setZ(r,S.getZ(r)-.014*Math.sin((S.getY(r)-.46)*Math.PI/.309));c.computeVertexNormals()}let n=y8([[.441,.468,.456,.052],[.444,.47,.458,.053],[.447,.467,.455,.053]],5),E=y8([[.028,.025,.026,.003],[.318,.037,.037,.005],[.377,.039,.04,.006]],3),P=y8([[0,.026,.029,.004],[.033,.029,.032,.004],[.037,.031,.034,.004]],3),R=new Set([2,9,15,20,25]),H=0;return(c,S)=>{let r=Math.abs(c)>3,z=(r?8608060:8016438)+(I()>.5?197379:0);e(f,48,z,c,0,S,1,1,1),e(n,11,6640953,c,0,S,1,1,1),e(h,11,r?4411714:4082749,c,0,S,1,1,1);for(let B of[-1,1]){let C=c+B*.206;e(y,47,z,C,0,S+.173,1,1,1,.081),e(E,47,z,C,0,S-.19,1,1,1);for(let v of[-.19,.175])e(P,2,s,C,0,S+v,1,1,1);i(48,6768177,C,.39,S+.226,.007,.007,.0025),i(48,6898478,C,.794,S+.255,.007,.007,.002),A(48,z,C,.213,S,.019,.023,.38)}for(let B=-2;B<=2;B++)e(B?M:g,47,z,c+.067*B,0,S+.211-.0026*B*B,1,1,1,.076);A(48,z,c,.465,S+.228,.41,.036,.05),e(H===9||H===20?o:t,48,z,c,0,S+.261,1,1,1);for(let B=-9;B<=9;B++)i(2,s,c+B*.019,.42,S+.227,.0033,.0033,.002);if(R.has(H)){let B=(I()-.5)*.305,C=.786+I()*.023;for(let v=0;v<2;v++)A(1,11634275,c+B,C+.005*v,S+.2825-.036*(B/.249)**2,.012+I()*.017,.0015,.0018,0,.072*B/.249,.25-.13*v)}H++}}var _e=Math.PI/2;function z9({box:e,pole:A,orb:i,emit:I,mesh:s,tag:t,wire:o,screens:h,ring:f}){let g=y8([[0,.384,.253,.014],[.001,.393,.261,.016],[.004,.4,.268,.016],[.007,.402,.27,.016],[.014,.402,.27,.016],[.0157,.4,.268,.015],[.016,.397,.265,.014]]),n=y8([[0,.395,.248,.013],[.001,.399,.252,.014],[.003,.401,.254,.014],[.007,.401,.254,.014],[.008,.399,.252,.014]]),E=y8([[0,.99,.99,.17],[.0021,.975,.975,.16],[.0027,.9,.9,.15],[.0028,.82,.82,.13]],3),{labels:P,keys:R}=P9(),H=new O.PlaneGeometry(.384,.144),c=y8([[0,.153,.084,.006],[4e-4,.153,.084,.006]]),S=y8([[0,.151,.082,.005],[5e-4,.151,.082,.005]]),r=EP(.397,.25,.012),z=EP(.379,.228,.006),B=new O.CylinderGeometry(1,1,1,16),C={ceros:"La hip\xF3tesis",ondas:"De ceros a primos",archivo:"Tres versiones de la prueba",consecuencias:"Los divisores",zeta:"El producto de Euler"};function v(w,G,a){if(!C[a])throw new Error("Unknown laptop topic");let F=a==="ondas"||a==="archivo",D=F?5594213:10001312,T=Math.sign(w),Y={ceros:.18,ondas:.29,archivo:.12,zeta:.27,consecuencias:.21}[a]*T,b=Math.cos(Y),eA=Math.sin(Y),X=(IA,tA)=>[w+b*IA+eA*tA,G+.14-eA*IA+b*tA],hA=(IA,tA,nA,V,K,rA,KA,U)=>{let[J,l]=X(nA,K);e(IA,tA,J,V,l,rA,KA,U,0,Y)};for(let IA of[-1,1])for(let tA of[-1,1]){let[nA,V]=X(.169*IA,.108*tA),K=IA===T?.783:.78;A(0,1184791,nA,(K+.788)/2,V,.008,.788-K)}let sA=s(new O.PlaneGeometry(.475,.334),46,328964,w,.7844,G+.14);sA.rotation.set(-_e,Y,0,"YXZ"),sA.layers.set(2),I(g,37,D,w,.788,G+.14,1,1,1,0,Y),hA(0,1184791,0,.8042,-.037,.342,.001,.144);for(let[IA,tA,nA,V]of R){let[K,rA]=X(IA,tA);I(E,44,2303531,K,.8046,rA,nA,1,V,0,Y)}let[yA,EA]=X(0,-.037);s(H,43,16777215,yA,.80753,EA,P).rotation.set(-_e,Y,0,"YXZ");for(let IA of[-1,1]){for(let rA=0;rA<2;rA++)hA(45,1184791,IA*(.177+.008*rA),.80435,-.037,.008,55e-5,.136);for(let rA of[-.084,-.06])hA(44,1184531,IA*.2011,.797,rA,6e-4,.0048,.012),hA(37,6251113,IA*.2015,.797,rA,4e-4,.001,.008);let[tA,nA]=X(IA*.201,-.024);i(0,1184791,tA,.797,nA,.0016,.0025,.0025);let[V,K]=X(.115*IA,-.122);I(B,0,1184791,V,.808,K,.006,.093,.006,0,Y,_e)}let[GA,xA]=X(0,.081);I(c,0,3619644,GA,.8041,xA,1,1,1,0,Y),I(S,37,F?4936283:8817038,GA,.80455,xA,1,1,1,0,Y),hA(44,4343627,0,.802,.134,.072,.002,.002),hA(37,D,0,.8004,.1341,.07,7e-4,.002),hA(44,1184791,0,.808,-.123,.332,.009,.013);let Z=F?.326:a==="zeta"?.245:.197,p=Math.cos(Z),CA=Math.sin(Z),BA=new O.Euler().setFromQuaternion(new O.Quaternion().setFromEuler(new O.Euler(0,Y,0)).multiply(new O.Quaternion().setFromAxisAngle(new O.Vector3(1,0,0),-Z))),[vA,YA]=X(0,-.122-.127*CA),Ii=.808+.127*p,fA=(IA,tA)=>[vA+eA*(p*IA-CA*tA),Ii+CA*IA+tA*p,YA+b*(p*IA-CA*tA)],gA=new O.Euler().setFromQuaternion(new O.Quaternion().setFromEuler(BA).multiply(new O.Quaternion().setFromAxisAngle(new O.Vector3(1,0,0),_e)));I(n,37,D,vA,Ii,YA,1,1,1,gA.x,gA.y,gA.z),s(r,44,592912,...fA(.0083,0)).rotation.copy(BA),i(44,1646891,...fA(.0088,.119),.0026,.0026,.0014),i(8,5137514,...fA(.0101,.119),.001,.001,4e-4);let j=Ni(1600,960,()=>{});j.image.getContext("2d").scale(2,2);let _=s(z,42,16777215,...fA(.00895,-.001),j);_.rotation.copy(BA),_.layers.set(3),_.userData.laptop=a,t(a,C[a],..._.position.toArray(),.15,.08,2,_),h.push({display:j,kind:a,panel:_,center:new O.Vector3(w,.921,G+.071),side:T})}function Q(){e(0,1184791,1.08,.469,-5.7-.018,.476,.89,.629);for(let T of[-1,1]){e(0,3225146,1.08+T*.232,.467,-5.7,.026,.925,.681),e(0,5330779,1.08+T*.219,.467,-5.36-.004,.009,.895,.016),e(0,1514270,1.08+T*.207,.469,-5.36-.046,.015,.87,.034);for(let Y=0;Y<14;Y++)i(0,8750468,1.08+T*.207,.086+.059*Y,-5.36-.024,.003,.003,.003);for(let Y of[-1,1])A(0,1184791,1.08+T*.195,.014,-5.7+Y*.273,.027,.028);for(let Y=0;Y<26;Y++)e(0,593425,1.08+T*.245,.176+.019*Y,-5.7+.146,.002,.009,.236)}e(0,2633008,1.08,.932,-5.7,.493,.025,.684),e(0,2303531,1.08,.043,-5.7,.493,.03,.684);for(let T=0;T<12;T++)e(0,1184791,1.08,.945,-5.7-.18+T*.01,.284,.001,.004);let F=new O.PlaneGeometry(.39,.083);for(let T=0;T<7;T++){let Y=.113+T*.091;e(0,2303531,1.08,Y,-5.36-.041,.403,.089,.047),I(F,33,16777215,1.08,Y,-5.36-.016,1,1,1);for(let b of[-1,1])e(0,4607058,1.08+b*.186,Y,-5.36-.012,.009,.061,.018);for(let b=0;b<3;b++)e(36,8435967,1.08-.167+.009*b,Y+.021,-5.36-.007,.005,.006,.004)}for(let T of[.741,.86]){e(0,4014661,1.08,T,-5.36-.049,.399,.054,.05);for(let Y=0;Y<20;Y++){let b=.91+.0177*Y;e(0,1184791,b,T,-5.36-.024,.014,.016,.009),Y%3===0&&e(36,9166791,b,T+.014,-5.36-.018,.005,.004,.003),Y%3===1&&e(0,7831174,b,T-.003,-5.36-.012,.012,.013,.022)}}for(let T=1;T<20;T+=3){let Y=.91+.0177*T,b=.008*Math.sin(T);o([[Y,.857,-5.36-.01],[Y+b,.836,-5.36+.034],[Y+b,.763,-5.36+.038],[Y,.738,-5.36-.01]],.0037,T%2?4154768:9803670)}let D=Ni(384,80,T=>{T.fillStyle="#dcd6bf",T.fillRect(0,0,384,80),T.fillStyle="#232723",T.font="bold 55px monospace",T.fillText("LEAN  /  01",12,59)});s(new O.PlaneGeometry(.134,.028),8,16777215,1.08,.899,-5.36-.004,D);for(let T=0;T<3;T++){let Y=1.1820000000000002+T*.028;e(0,1184791,Y,.043,-5.36,.019,.021,.022),o([[Y,.043,-5.36],[Y,.016,-5.36+.07],[1.15+T*.102,.011,-5.15+T*.046],[1.25+T*.14,.03,-4.87],[1.29+T*.16,.69,-4.827],[1.32+T*.16,.734,-4.76]],.007,T===1?2704465:1644826)}t("lean-server","El servidor de Lean",1.08-.115,.113+5*.091,-5.36-.016,.48,.86,3)}function x(){let a=new O.TextureLoader().load(Ge["pizarra-nogal"]);a.anisotropy=8,e(1,5387041,-1.94,1.74,-6.23,2.114,1.252,.081),e(48,8672820,-1.94,.362,-6.23,1.78,.042,.043);for(let D of[-1,1]){let T=-1.94+D*.89;for(let Y of[-1,1]){let b=-6.23+Y*.205;I(B,0,2629921,T,.035,b,.035,.026,.035,0,0,_e);for(let eA of[-1,1])I(B,2,11962962,T+eA*.016,.035,b,.021,.006,.021,0,0,_e),e(2,9659955,T+eA*.016,.056,b,.006,.045,.021);A(2,9989434,T,.082,b,.03,.016),e(47,9790530,T,.603,-6.23+Y*.122,.058,1.052,.061,-Y*.159),e(2,8873524,T,.112,b,.063,.047,.066,-Y*.19)}e(47,8869173,T,.362,-6.23,.05,.042,.329),i(2,13080658,T,.362,-6.23+.165,.009,.009,.005),e(1,8936248,-1.94+D*1.026,1.74,-6.23+.054,.052,1.24,.04),e(1,8936248,-1.94,1.74+D*.588,-6.23+.054,2,.052,.04),e(1,5648925,-1.94+D*1.008,1.74,-6.23+.075,.012,1.127,.011),e(1,6898472,-1.94,1.74+D*.566,-6.23+.075,2.028,.009,.011);for(let Y of[-1,1])i(2,8938296,-1.94+D*1.026,1.74+Y*.585,-6.23+.074,.005,.005,.002);e(2,9659955,-1.94+D*1.001,1.74,-6.23+.069,.006,1.13,.009)}e(1,8868660,-1.94,1.15,-6.23+.121,2.068,.027,.149),e(1,8868660,-1.94,1.169,-6.23+.195,2.068,.028,.013);for(let[D,T]of[1589150,1646116].entries()){let Y=-2.465+D*.212,b=-6.23+.108+D*.036;I(B,0,16381932,Y,1.176,b,.011,.107,.011,0,0,_e);for(let[eA,X]of[[-.052,.009],[.065,.034],[.032,.005]])I(B,0,T,Y+eA,1.176,b,.012,X,.012,0,0,_e);e(0,T,Y+.061,1.189,b,.042,.004,.006)}e(0,2238251,-1.94+.54,1.173,-6.23+.122,.143,.018,.066),e(37,4346198,-1.94+.54,1.195,-6.23+.122,.147,.026,.069);let F=s(new O.PlaneGeometry(2,1.125),38,16777215,-1.94,1.74,-6.23+.042,a);t("pizarra","Leer la pizarra",-1.94-.73,2.19,F.position.z,.19,.17,2,F,!0),t("primos","Los n\xFAmeros primos",-1.94+.56,1.812,F.position.z,.19,.19,3,null,!0),t("zeta","La funci\xF3n zeta",-1.94+.54,1.397,F.position.z,.19,.18,2,null,!0)}return{screen:v,edgeServer:Q,whiteboard:x}}function S9({emit:e,box:A}){let i=y=>new O.LatheGeometry(y.map(([M,g])=>new O.Vector2(M,g)),96),I=i([[.355,.18],[.355,.24],[.327,.267],[.323,.304],[.342,.342],[.344,.377],[.326,.411],[.286,.443],[.277,.484],[.276,.536],[.284,.563],[.294,.587],[.29,.607],[.267,.642],[.254,.709]]),s=i([[.219,5.56],[.239,5.59],[.245,5.616],[.245,5.646],[.229,5.676],[.23,5.7],[.233,5.736],[.242,5.78],[.254,5.815],[.272,5.852],[.295,5.887],[.328,5.927],[.366,5.965],[.391,5.986],[.405,6],[.405,6.043]]),t=s.attributes.position;for(let y=0;y<t.count;y++){let M=t.getX(y),g=t.getZ(y),n=Math.atan2(M,g),E=Math.min(1,Math.max(0,(t.getY(y)-5.69)/.31)),R=1+(Math.hypot(M,g)/Math.max(Math.abs(M),Math.abs(g))-1)*E*E-.044*Math.sin(Math.PI*E)*(.5+.5*Math.cos(24*n));t.setXYZ(y,M*R,t.getY(y),g*R)}s.computeVertexNormals();let o=i([[.255,.694],[.255,.735],[.257,.82],[.256,1.32],[.256,1.95],[.252,2.58],[.239,3.91],[.222,5.44],[.221,5.5],[.221,5.57]]),h=o.attributes.position;for(let y=0;y<h.count;y++){let M=h.getX(y),g=h.getZ(y),n=Math.atan2(M,g),E=h.getY(y),R=1-.066*Math.min(1,Math.max(0,(E-.735)/.085),Math.max(0,(5.51-E)/.07))*(.5+.5*Math.cos(16*n));h.setXYZ(y,M*R,E,g*R)}o.computeVertexNormals();let f=new O.TorusGeometry(1,.024,6,48);return(y,M)=>{let g=y*5.418,n=11838602;A(29,9864044,y*5.815,3.33,M,.35,6.66,.442);for(let E of[I,o,s])e(E,29,n,g,0,M,1,1,1);for(let[E,P,R]of[[.092,.785,.184],[6.077,.806,.1],[6.15,.849,.052],[6.212,.887,.078],[6.298,.916,.098],[6.465,.827,.24],[6.642,.907,.118]])A(29,n,g,E,M,P,R,P);for(let[E,P]of[[.273,.327],[.54,.277],[5.68,.227],[5.652,.245]])e(f,2,10847060,g,E,M,P,P,.31,Math.PI/2);A(2,9597774,g,6.248,M,.93,.017,.932)}}var R9=[-1.37,-.685,0,.685,1.37];function C9({world:e,opt:A,mesh:i,box:I,tag:s,historical:t}){let f=(C,v,Q,x,w,G,a,F)=>I(C,v,we-w,x,l8+Q,G,a,F,0,-Math.PI/2);f(49,1320996,-1.9,3.5,-.13,.8,7,.25),f(49,1320996,0,4.55,-.13,3,4.9,.25);for(let C of[-1,1]){f(49,1320996,C*.985,1.05,-.13,1.03,2.1,.25),f(49,1978410,C*.9,1.56,.016,.48,2.68,.05);for(let v of[.697,1.104])f(2,9793090,C*v,1.56,.047,.011,2.53,.014);for(let v of[.295,2.825])f(2,9793090,C*.9,v,.047,.419,.011,.014);f(30,5058590,C*.99,.105,.056,1.04,.21,.145)}for(let C of[3,5.96])f(30,5058590,0,C,.04,3,.124,.155);f(49,1978410,0,4.48,.009,2.32,2.71,.058);for(let C of[-1.08,1.08])f(2,9793090,C,4.48,.043,.014,2.57,.015);for(let C of[3.2,5.76])f(2,9793090,0,C,.043,2.17,.014,.015);f(49,1518887,0,2.614,.014,1.296,.55,.048);for(let C of[2.38,2.85])f(2,9793090,0,C,.044,1.18,.009,.013);let y=new O.CylinderGeometry(1,1,1,28),M=(C,v,Q,x,w,G)=>{let a=i(y,2,9793090,we-Q,v,l8+C);a.scale.set(x,w,x),a.rotation[G]=Math.PI/2};M(0,2.62,.055,.071,.034,"z"),M(0,2.62,.134,.014,.15,"z"),M(0,2.62,.215,.047,.61,"x");for(let C of[-1,1]){M(C*.303,2.62,.215,.052,.014,"x"),f(2,9793090,C*.59,2.615,.044,.009,.47,.013);for(let v of[.677,1.126])f(49,2636082,C*v,1.56,.053,.016,2.58,.02);f(30,7816742,C*.526,1.088,.105,.038,2.176,.054),f(30,3482390,C*.636,1.113,.092,.028,2.226,.039)}f(7,16766624,0,2.573,.215,.55,.012,.058);for(let C of[-1,1])f(30,5058590,C*.556,1.124,-.032,.18,2.248,.245),f(30,4861981,C*.589,1.086,.12,.047,2.166,.067),f(2,9793090,C*.487,1.049,.098,.012,2.098,.029),f(30,5058590,C*.502,1.054,-1.172,.074,2.108,2.17),f(30,5254684,C*.563,.118,.118,.194,.236,.17);f(30,5058590,0,2.177,-.022,1.145,.169,.253),f(30,5058590,0,2.288,.028,1.384,.083,.374),f(2,9793090,0,2.239,.148,1.32,.015,.064),f(2,9793090,0,.008,.048,.95,.016,.34),f(7,16762486,0,.022,.053,.91,.011,.015),f(30,5058590,0,-.04,-1.122,.958,.084,2.32),f(30,5058590,0,2.154,-1.172,1,.12,2.2);let g=new O.Group;g.position.set(we,0,l8+.46),e.add(g);let n=new O.BoxGeometry,E=new O.SphereGeometry(1,24,16);function P(C,v,Q,x,w,G,a,F,D,T){let Y=new O.Mesh(C,A.mat(v,new O.Color(Q).convertLinearToSRGB(),T));return Y.position.set(x-.46,w,G),Y.scale.set(a,F,D),Y.layers.set(3),g.add(Y),Y}let R=(...C)=>P(n,...C);R(30,5058590,0,1.056,-.032,.92,2.08,.064);let H=new O.PlaneGeometry(.92,2.08,96,196),c=H.attributes.position;for(let C=0;C<c.count;C++){let v=Math.abs(c.getX(C)),Q=c.getY(C)+1.056,x=Math.min(.354-v,Math.max(Math.min(1.948-Q,Q-.717),Math.min(.562-Q,Q-.151)));c.setZ(C,.004+.009*Math.exp(-(((x+.031)/.012)**2))+.011*Math.max(0,Math.min(1,x/.018)))}H.computeVertexNormals();let S=new O.Texture;P(H,32,16777215,0,1.056,0,1,1,1,S);let r=!1,z=Ni(1024,264,(C,v,Q)=>{let x=C.createLinearGradient(0,0,v,Q);["#84633d","#e3c891","#b4925d","#e0c085"].forEach((a,F)=>x.addColorStop(F/3,a)),C.fillStyle=x,C.fillRect(0,0,v,Q);let w=173,G=()=>(w=Math.imul(w,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<12e3;a++)C.fillStyle=a%3?"#3d210c19":"#fffad31c",C.fillRect(G()*v,G()*Q,G()*15,1);C.strokeStyle="#654c2e",C.lineWidth=4,C.strokeRect(12,12,v-24,Q-24),C.textAlign="center",C.fillStyle="#271b11",C.font="italic 146px Georgia",C.fillText(t?"III":document.querySelector("#origenes").dataset.label,v/2,175,v-96)});R(2,9793090,0,1.536,.022,.616,.16,.015),P(new O.PlaneGeometry(.604,.154),8,16777215,0,1.536,.031,1,1,1,z),R(2,9793090,-.393,.975,.022,.053,.185,.025),P(E,2,9793090,-.393,1.013,.069,.034,.034,.052),R(0,2497554,-.393,.927,.036,.008,.022,.005);let B=new O.CatmullRomCurve3([[-.393,1.013,.08],[-.371,1.009,.114],[-.322,1.025,.116],[-.276,1.016,.11],[-.254,1.021,.108]].map(C=>new O.Vector3(...C)));P(new O.TubeGeometry(B,20,.009,10),2,9793090,0,0,0,1,1,1),P(E,2,9793090,-.254,1.021,.108,.012,.012,.012);for(let C of[-1,1])for(let v of[-1,1])P(E,2,8610106,C*.283,1.536+v*.055,.032,.005,.005,.003);return s("origenes","Abrir la puerta a los or\xEDgenes",we-.015,1.18,l8,.85,1.77,4),(C,v)=>{!r&&v>.62&&(r=!0,new O.TextureLoader().load(Ge["puerta-patina"],Q=>{S.image=Q.image,S.needsUpdate=!0})),g.rotation.y=-Math.PI/2-C*1.51}}var{sin:ge,cos:Pe,PI:ce}=Math,gP=ce/2,w8=11764297,Yo=5587251,To=4665638;function Q9({mesh:e,box:A,emit:i}){let I=new O.Shape;I.moveTo(-1.5,0),I.lineTo(-1.5,1.66),I.lineTo(1.5,1.66),I.lineTo(1.5,0);for(let n=0;n<=60;n++)I.lineTo(1.313*Pe(n*ce/60),1.313*ge(n*ce/60));I.closePath();let s=new O.ExtrudeGeometry(I,{depth:.14,bevelEnabled:!1}),t=new O.TorusGeometry(1,.034,8,64,ce),o=new O.TorusGeometry(1,.012,6,64,ce),h=new O.CircleGeometry(1,64),f=new O.TorusGeometry(1,.055,8,56),y=new O.TorusGeometry(1,.025,6,36),M=new O.PlaneGeometry(1,1);e(new O.PlaneGeometry(32,18),15,16777215,0,8.7,-38).layers.set(2);for(let n of[-1,1]){let E=e(new O.PlaneGeometry(53,24),15,16777215,n*12,7,-14);E.rotation.y=-n*gP,E.layers.set(2)}return(n,E,P,R)=>{let H=!P||P===ce,c=H?3.18:1.16,S=5.31,r=(x,w,G,a,F,D,T,Y,b)=>i(x,w,G,n+a*Pe(P)+D*ge(P),F,E-a*ge(P)+D*Pe(P),T,Y,b,0,P),z=(x,w,G,a,F,D,T,Y)=>A(T,Y,n+x*Pe(P)+G*ge(P),w,E-x*ge(P)+G*Pe(P),a,F,D,0,P),B=[8679516,7890003,9599068][R%3];r(s,0,B,0,S,-.11,1,1,1),H&&z(0,6.98,.065,3,.16,.23,1,To);for(let x of[1.324,1.407,1.468])r(t,1,To,0,S,.061,x,x,2.4);for(let x of[1.295,1.376,1.446])r(o,2,w8,0,S,.15,x,x,1);for(let x of[-1,1]){z(x*1.416,(S+c)/2,.05,.207,S-c,.24,1,To),z(x*1.351,(S+c)/2,.18,.025,S-c,.027,2,w8);for(let w of[S,c+.058])z(x*1.405,w,.11,.265,.09,.32,1,To)}for(let x=-2;x<=2;x++){let w=x*.433,G=S;z(w,(c+G)/2,-.005,.036,G-c,.088,0,Yo),z(w,(c+G)/2,.044,.009,G-c,.015,2,w8)}let C=H?4:7;for(let x=1;x<C;x++)z(0,c+(S-c)*x/C,-.013,2.64,.023,.061,0,Yo);for(let x of[c,S])z(0,x,.05,2.83,.097,.23,1,To),z(0,x+.047,.167,2.86,.016,.031,2,w8);z(0,c-.048,.1,2.97,.125,.43,0,B),z(0,c-.114,.16,2.97,.031,.31,2,w8);let v=S+.566,Q=.529;for(let x=0;x<=12;x++){let w=x*ce/12,G=ge(w),a=Pe(w),F=Math.sqrt(1.31**2-(.566*a)**2)-.566*G,D=(Q+F)*.5;A(0,Yo,n+D*a*Pe(P),v+D*G,E-D*a*ge(P),F-Q,.027,.069,0,P,w)}for(let x of[-1,1])r(h,16+(R+(x>0?1:2))%3,16777215,x*.816,S+.294,.038,.256,.256,1),r(y,2,Yo,x*.816,S+.294,.048,.274,.274,.8),r(y,2,w8,x*.816,S+.294,.048,.245,.245,.5);r(h,16+R%3,16777215,0,v,.046,Q,Q,1),r(f,1,To,0,v,.052,Q,Q,.94),r(y,2,w8,0,v,.109,Q+.025,Q+.025,.7),r(y,2,w8,0,v,.103,Q-.028,Q-.028,.6),r(M,20,16777215,0,(c+S)/2,-.074,2.637,S-c,1)}}function r9({world:e,emit:A,pole:i,orb:I,glowMat:s}){let t=c=>new O.LatheGeometry(c.map(([S,r])=>new O.Vector2(S,r)),40),o=t([[.004,-.46],[.048,-.414],[.043,-.38],[.098,-.337],[.087,-.3],[.07,-.29],[.14,-.25],[.13,-.2],[.092,-.17],[.085,.1],[.147,.19],[.129,.235],[.09,.256],[.052,.39],[.043,.63],[.091,.69],[.043,.76],[.036,1.01],[.12,1.03],[.1,1.08],[.035,1.16]]),h=t([[.01,-.24],[.175,-.206],[.32,-.167],[.425,-.095],[.48,-.006],[.47,.022],[.396,.049],[.26,.075],[.001,.081]]),f=new O.TorusGeometry(1,.023,7,64),y=new O.CylinderGeometry(.499,.499,.127,88,1,!0),M=new O.OctahedronGeometry(1),g=t([[.026,.025],[.051,.052],[.069,.155],[.086,.189],[.082,.194],[.066,.192],[.051,.15],[.03,.048]]),n=t([[.01,-.069],[.028,-.042],[.033,-.021],[.082,0],[.079,.017],[.04,.021],[.038,.051]]),E=(c,S)=>new O.TubeGeometry(new O.CatmullRomCurve3(c.map(([r,z])=>dA(0,z,r))),24,S,7),P=E([[.085,-.17],[.302,-.25],[.577,-.199],[.663,-.093],[.66,.049],[.708,.13],[.76,.15],[.81,.135],[.825,.08],[.79,.061]],.018),R=E([[.07,1.035],[.168,.75],[.31,.409],[.49,.09]],.009),H=E([[.114,.69],[.237,.445],[.46,.262],[.69,.191]],.006);for(let c=0;c<6;c++){let S=-5.8-3.85*c,r=5.04+c%2*.55,z=[1.04,.91,.987,.92,1.03,.96][c],B=c%2?8:10;i(2,Yo,0,(r+10.4)/2,S,.023,10.4-r);let C=(v,Q,x,w,G=1,a=1,F=1,D=0,T=0)=>A(v,Q,x,0,r+w*z,S,G*z,a*z,F*z,D,T);C(o,2,w8,0),C(h,21,16768422,0),C(y,22+c%4,16777215,.046);for(let[v,Q]of[[-.32,.106],[-.165,.327],[-.021,.504],[.113,.506],[.211,.146],[.69,.092],[1.061,.116]])C(f,2,w8,v,Q,Q,.51,gP);for(let v=0;v<B;v++){let Q=v*2*ce/B+c*.29;C(P,2,w8,0,1,1,1,0,Q),v%2===0&&C(R,2,Yo,0,1,1,1,0,Q),C(H,2,w8,0,1,1,1,0,Q);let x=.719*z*ge(Q),w=S+.719*z*Pe(Q),G=r+.192*z;A(n,2,w8,x,G,w,z,z,z),A(g,21,16768938,x,G,w,z,z,z),A(f,2,w8,x,G+.191*z,w,.084*z,.084*z,.21*z,gP),I(7,16774346,x,G+.155*z,w,.04*z,.058*z,.04*z);let a=new O.Sprite(s);a.position.set(x,G+.158*z,w+.044),a.scale.set(.47,.46,1),e.add(a);for(let F=0;F<3;F++){let D=Q+F*2*ce/(3*B),T=.492*z,Y=.058+(F===0?.056:.003),b=T*ge(D),eA=S+T*Pe(D);i(2,w8,b,r-.054*z,eA,.0045,.08*z),A(M,19,16509378,b,r-(.086+Y)*z,eA,.025*z,Y*z,.025*z,0,D)}}}}function PP(e){let A=new O.BufferGeometry,i=[],I=[],s=e.map(([f,y,M,g])=>{let n=y/2,E=M/2;return[[-n+g,f,-E],[n-g,f,-E],[n,f,-E+g],[n,f,E-g],[n-g,f,E],[-n+g,f,E],[-n,f,E-g],[-n,f,-E+g]]});function t(f,y,M){i.push(...f,...y,...M),I.push(0,0,0,1,1,1)}for(let f=1;f<s.length;f++){let y=s[f-1],M=s[f];for(let g=0;g<8;g++){let n=(g+1)%8;t(y[g],M[g],M[n]),t(y[g],M[n],y[n])}}let o=s[0],h=s.at(-1);for(let f=1;f<7;f++)t(o[0],o[f],o[f+1]),t(h[0],h[f+1],h[f]);return A.setAttribute("position",new O.Float32BufferAttribute(i,3)),A.setAttribute("uv",new O.Float32BufferAttribute(I,2)),A.computeVertexNormals(),A}function J9({emit:e,box:A,pole:i,orb:I}){let h=PP([[.736,3.08-.026,1.02-.026,.013],[.736+.011,3.08-.006,1.02-.006,.015],[.736+.016,3.08,1.02,.017],[.78-.004,3.08,1.02,.017],[.78,3.08-.008,1.02-.008,.015]]),f=PP([[.021,.042,.042,.002],[_n-.041,.074-.006,.074-.006,.004],[_n-.02,.074,.074,.004],[.736,.074,.074,.004]]),y=PP([[0,.042-.003,.042-.003,.002],[.004,.042,.042,.002],[.021,.042,.042,.002]]),M=y8([[.796,.365,.251,.014],[.799,.367,.253,.016],[.802,.365,.251,.016],[.805,.359,.245,.013]]);function g(E,P){e(h,1,9526589,E,0,P,1,1,1);for(let H of _o){e(f,1,9526589,E+H.x,0,P+H.z,1,1,1);for(let[c,S,r]of[[.026,.046,.007],[.103,.051,.005],[.108,.05,.002],[.591,.072,.005],[.63,.077,.006]])A(2,11766352,E+H.x,c,P+H.z,S,r,S);e(y,2,11766352,E+H.x,0,P+H.z,1,1,1)}for(let H of Pt)A(1,7751469,E+H.x,.736-ve/2,P+H.z,H.w,ve,H.d);let R=Ic/3;for(let H of[-1,0,1]){let c=E+H*R,S=P+fs+.041/2,r=.736-ve/2;A(1,5386268,c,r,S+.004,R-.006,.082,.008),A(1,9527617,c,r,S+.01,R-.028,.065,.004);for(let z of[-1,1])A(2,11766352,c+z*.055,r,S+.024,.009,.012,.024),I(2,11766352,c+z*.055,r,S+.013,.011,.011,.003);A(2,11766352,c,r,S+.039,.118,.009,.008)}for(let H of[-1,1])A(1,5386268,E+H*(1.433+.0225),.736-.049,P,.004,.061,2*fs-.074-.021),A(2,7952693,E+H*(1.433+.025),.736-.073,P,.001,.002,2*fs-.074-.04)}function n(E,P){for(let R of[-1,1])for(let H of[-1,1])i(0,1515040,E+.151*R,.78+.0015,P+.095*H,.009,.003);A(37,7238265,E,.789,P,.363,.012,.247),A(0,1514782,E,.7955,P,.361,.001,.245),e(M,37,6645872,E,0,P,1,1,1),A(0,3685435,E,.794,P-.126,.265,.01,.004),A(0,3685435,E,.795,P+.124,.064,.003,.002);for(let R of[-1,1])for(let H=0;H<2;H++)A(0,1515554,E+R*.1817,.789,P-.08+H*.024,.001,.004,.015);i(44,4343891,E,.8054,P,.017,8e-4)}return{desk:g,closed:n}}var cP=Math.PI/2;function v9({emit:e,box:A,pole:i,orb:I,ring:s}){let t=new O.CylinderGeometry(1,1,1,6),o=new O.ConeGeometry(1,1,12),h=c=>new O.LatheGeometry(c.map(S=>new O.Vector2(...S)),36),f=h([[.034,0],[.037,.003],[.037,.009],[.045,.024],[.051,.052],[.053,.089],[.053,.098],[.049,.098],[.047,.044],[.031,.012],[0,.012]]),y=h([[.001,0],[.048,0],[.077,.012],[.08,.017],[.076,.018],[.05,.009],[.001,.008]]),M=h([[.029,0],[.044,.008],[.04,.018],[.046,.116],[.048,.119],[.048,.124],[.042,.124],[.036,.015],[0,.015]]),g=new O.TorusGeometry(1,.163,8,32),n=new O.PlaneGeometry(.22,.296);function E(c,S,r,z,B){let C=(v,Q,x,w,G,a)=>e(v,Q,x,c-Math.sin(B)*w,S+Math.cos(B)*Math.cos(z)*w,r+Math.cos(B)*Math.sin(z)*w,G,a,G,z,0,B);C(t,1,13869130,0,.0045,.156),C(o,0,14268048,.086,.00455,.016),C(o,0,3420980,.094,.00145,.0055),C(t,2,12557935,-.075,.00465,.012),C(t,0,11169372,-.085,.0042,.008)}function P(c,S,r){let z=-c*(.05+.025*(r%3)),B=c*3.765,C=39+(r+(c>0?1:0))%3,v=[8405793,3623212,3224377][C-39],Q=.78;for(let x=0;x<1+(r%3===1);x++){let w=z+x*.16*c,G=.039-.009*x;for(let a of[.0025,G+.0075])A(0,v,B,Q+a,S,.23,.005,.306,0,w);A(3,15063224,B,Q+.005+G/2,S,.219,G,.297,0,w),A(0,v,B-c*.111*Math.cos(w),Q+.005+G/2,S+c*.111*Math.sin(w),.011,G+.008,.306,0,w),Q+=G+.01,e(n,C,16777215,B,Q+45e-5,S,1,1,1,-cP,0,w)}}function R(c,S){let r=c*2.238;e(y,0,14603196,r,.78,S,1,1,1),e(f,0,15721935,r,.789,S,1,1,1),e(g,0,15064007,r+c*.056,.841,S,.022,.03,.027),e(s,2,11835222,r,.886,S,.052,.052,.031,cP),i(0,3153429,r,.862,S,.05,.002),e(s,0,7750694,r,.8631,S,.047,.047,.023,cP)}function H(c,S){let r=c*2.71;e(M,2,9987886,r,.78,S,1,1,1),i(0,2169364,r,.873,S,.039,.002);for(let z=-2;z<=2;z++)E(r+z*.012,.888+Math.cos(z*3)*.006,S+.012*Math.cos(z*2),.115*Math.cos(z*2),-z*.085)}return{books:P,coffee:R,pencils:H,pencil:E}}function w9({box:e,mesh:A,wire:i,tag:I,emit:s,orb:t}){let y=new O.PlaneGeometry(.514,1.917,18,1),M=y.attributes.position;for(let E=0;E<M.count;E++)M.setZ(E,.022*(1-(M.getX(E)/.257)**2));y.computeVertexNormals();let g=new O.PlaneGeometry(.477,1),n=.04445;for(let[E,P]of R9.entries()){let R=Q8(792+E),H=-26.538;e(0,724498,P,1.068,-27.125,.677,2.136,.896),e(0,2106152,P,.063,-27.07,.652,.123,1.04),e(0,3553601,P,.105,H-.021,.673,.014,.036),e(0,2106152,P,2.081,-27.055,.675,.114,1.034);for(let z of[-1,1]){e(0,2106152,P+z*.324,1.068,-27.038,.029,2.104,.996),e(0,3553601,P+z*.29,1.07,H-.038,.056,1.915,.076),e(0,5132372,P+z*.261,1.07,H,.006,1.91,.006),e(0,658190,P+z*.241,1.067,H-.107,.017,1.872,.03);for(let B=0;B<9;B++)t(0,6711146,P+z*.241,.182+B*.221,H-.088,.0044,.0044,.003)}e(0,395275,P-.288,1.145,H+.006,.044,.257,.021),e(0,4605511,P-.288,1.171,H+.022,.023,.176,.026),t(2,8877401,P-.288,1.051,H+.022,.011,.011,.008);let c=Ni(192,48,(z,B,C)=>{z.fillStyle="#c4bda7",z.fillRect(0,0,B,C),z.fillStyle="#11131b",z.font="bold 36px monospace",z.textAlign="center",z.fillText("R1-0"+(E+1),B/2,37)});A(new O.PlaneGeometry(.096,.024),8,16777215,P,2.083,H+.002,c);let S=0;for(;S<34;){let z=Math.min(34-S,R()<.39?4:R()<.19?1:2),B=.136+(S+z/2)*n,C=R()<.23;if(e(0,C?1645601:988188,P,B,H-.114,.481,z*n-.005,.079),!C){s(g,33,16777215,P,B,H-.072,1,z*n-.008,1);for(let Q of[-1,1])e(0,3553601,P+Q*.217,B,H-.064,.009,z*n*.58,.013);let v=R()>.39?-1:1;for(let Q=0;Q<3;Q++)e(36,Q===1?8832255:4427007,P+v*(.192-Q*.014),B+.009,H-.057,.009,.009,.006)}S+=z}for(let z of[34,36,41]){let B=.136+(z+.5)*n;e(0,3487809,P,B,H-.114,.48,n-.006,.08);for(let C=0;C<24;C++)e(0,724498,P-.202+C*.0174,B,H-.069,.014,.016,.012),C%4===0&&e(36,6660093,P-.202+C*.0174,B+.013,H-.061,.005,.004,.003)}for(let z of[-1,1])for(let B=0;B<[5,3,6,4,5][E];B++){let C=.041+.027*B,v=E===2?1.672:1.76,Q=[.022,-.016,.033,.012,-.021][E]+.006*B;i([[P+z*C,1.979,H-.07],[P+z*(C+Q*.45),1.942,H-.035],[P+z*(C+Q),1.858,H-.032],[P+z*(C+Q),v,H-.07]],.006,(E+z+B)%5===0?10068654:4353709)}let r=A(y,35,2106152,P,1.07,H+.003);r.layers.set(2),E===2&&I("lean-server","El servidor de Lean",P,r.position.y,r.position.z+.022,.64,1.56,3)}}var L9="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAcAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKCUMNAAcSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAMLTRwAMRwAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJCBUAARdZKQBsDQwOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAsQGigAJmkwBIQAOwwABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYSAB8cTg0eeDgceQVhAQMYAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABABUHB0Q1Vg+GOjpwGl8AEh0AAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEACDEAQEtsIog7YWoxSgApFQADBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIARBYVeFM9eT52WUY3AD4GAB0EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAEA0AAgAeUABfWFNrQX5KXh0NRwAZJwABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQECLxMAAgBhCz5nUGhEeE1sBDg8AEgLAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEJTwoCAEhEHnVMZ0ZxW2QAaBocVAADAAkVAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACxEAAAAkZAABGY0WZlFmTGlmTRmDAFowAAEGIwcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABDy8IAABtWwAAiEhMXGNTXXY7Q2oRdgcBAigFAA0LAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAElYQABunLABDaDphX1xofitnPEJfAABDGQAhIAUBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAIAJX8KAGeDBQtqPU1mZHN7K2QpbTYAQVAAHx0AAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAQQAZG4AIIIvAFhCPGlmfXE3UDd7DBqLCBAbAAAAFQUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkgIA4AAAMHhzoAUV8EMk46Xmt9YkVGV2IAgFMAHAAACDUPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAiV1sUAABDgg0hbS0PWjlZaXZXS0xwMjCUCCQIAA1jFwABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkfGwAAP28nAA9vUwJZXQlQPlxfaU1MWG8abkwgKAADaSkAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQguVx0AGG80AEtwICpwLjNMVV9XRVBnVC5xLlQDAFxSAAMAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAAbaisAF3wgFWlHFVtWJExUWk1JWGo7UVBnLAA9kAgBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAedS0AI20NS10jNGgnRVtWRldeXTdZXm8AIKVNAAICAAAUGA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABA4UIBEAAQBMgCkAQE4mXTwdWjc5T1ZKXV9GPliDKQyIlQwBAwAZPykOBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECQsjT1QIAA9yfSMCWjdGTiU8UC1iW1JdVzpKcHYCZ6VNAAMAOU0NAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAARW0LADuGZQojWjtQOiRbJ25UU1pIPFqHPUWegw8AAFVqAwACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIASWgFCWFzSwBKSUpJJE83Z1FXWz9Jang7jpxLAANdhQoAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAQICc10AKGtlKRhXSlE+M0w/VVRXQVd6YWaZihECXJUkAAIAAQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAIAAgAnlk0ASV1UED1OWGAnVE9YU1FKZXdYb5VTAFWcVQACAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIWJiwQAAACAQBbiD4bUlU0G1VRajZCbVZWSFVpb1ZqeQk8l4ULAQMAACRANB4VBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACHlVLCQADAB1zcCw1TkkbQFBUViCISFpHYG9hT2k6HYeYOAACAB5zZCEGAQMBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAU9xJwABAVNpUi0/RjAiVUZjJVpNVFBlbE5TVhtmj2oCAANCjEkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAACAEOGSAEAIGVbRTRAQSJDTFNDM2BDWmRgR1Y0P4CAHgAUYIMuAAIBAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8hL0A2EQABAV6XUwIBTV5MNTlEOChYOVZYUEZfYFFMSy5ogk4AJHyJNwAEAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgEACCNNOwMADXiGSAAcXk1AMT9KJ0pCPX8/VVdbTFI1U3hwCSOWnFwABAAAAAYUFQ4GAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAARLXxsAJHVrNgA+YmNAPEw9LFsegDReUVhRRjxsdjIUmamNDgEABzlnalJAMR0HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQICAgICAABRdzsAO2ZgIghjfW89R1ElTjI9TFBSVVM9VHBbEIS0rjIABD2MplYRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAQJYeUcHTVxTECx8fFpCVkIsVEVbQFtYSz1cZShfrbpqABlen44jAAACAwMDAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBBs/SkInBwAAAQxZcEMeUFhHCl17aUFRXR5LaU1BXlg+RlxFRpywmgMmao1lCQAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMEhIYLUpePxAAACJdXzowVls4GnBpUD5gPCeTL1dkUThTUDx/nrQuImt7VwMAAAAAFS8/QjQXAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABRWXTkMADdaUDFAV2EoMGJdNUpmEWgvaGNAQlY/YIytZCBrdV0EAAARRHJ2Wj8pHxsWAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQECAAVQbmAmA0lMQzFKXVgXPVlMJWkvQ0lkXjpYT0t2k5UzXnZrEQAISI+fXhcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAlidWUlFUxHODZTYEEXSV0sNmBMW2BOSmNNZH6iX1J1dSsAIGmclDsAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACABZmYVwjKkpELj5VXSgjWVILXXRMZzZlXFpukIlPcXVJADNzj3MYAAAACRogGQsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAC1jVVIiOEc/J0ZWTxY5ZSMii0JVPnFXYHeYW190XAQ/e4lUAQAROGR0XUZBQTYaAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQAAAAABAUVYT0YjP0Y3J0pYOxBXVQhYXCllaVJqk3NKbGMYPYeVWwAFPXuMYyAAAAAABhMUAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgAAAAAAAAICAQEAElVLTjsqQ0gsLU9WHSJ0IFlPIX1VW4KNRVpgMDaHmXYAE1iBdC0AAAECAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABxUZEgcAAAAAAQIALVJFUC8xREQiNFRPAk5MciNIb0R0lV1KXTk1hJaNDBhieVMJAAEBAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEkJZW1xsjIphOBEAAAIERE1LSSI2Rz4bQ2EqB2xzDnFCUZGIRF1EN3SPlSAbboFQAQACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAARMtGAIAAAYvdJuNcUgXAAASUlBMOSFASTEcVFYAPnAlaCp2n1dUTDZui487HX2TawUBAQABAQICAgIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGDgAAAAICAQAAKGp4cGM3CAAmVktLKChCShsqaygEWVcwQpp0RFU1X4iKWyOAo5MWAAICAQAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIAAAAAAAAAC05pYGFMFgA0VEpCGjdIQghQWAdiVRJ0g0FVO1CLhGg3bJyvOQAEAAAACSA4Qj80GgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAA0hKS8uHQgAAD9iVllXIQBDUUwxHEFSIw5xJHQmLohFSkQ8hohrQlJ8p18AAQALME5saEctJy86NhcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABNBWmmFo6iWd0gYADRdVFtcJApQU00aKkxKADlgXwllVDZRMm6NcFRLW3twAwAKQm57eUQIAAAAAAAEFxEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEiNxYAARtZnLCOd2hACzVdWV5fIB1bVUAOQlcoAGllI2wkUztHh3ZYSlRiahEAKXSVkHUlAAACAQECAgAABgEAAAAAAAAAAAAAAAAAAAAAAAAAAAECFxkAAAAAAAANSn97Z2ZXJjxaW11YGjJdVycYWk8BLGVOMjVTMW14XEdLXGwkAUF9mKuGFgADAgICAQEAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFAAEBAAABAgAADlVvWlxhPENbWVpNFUVcTwosZiADZ1MRYDVBeWNDQldrPwRKc4imkxQAAwAAAAAAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAQMAAURoUldmTEVXVVc8GFJaNwBRUwGIITNZImdqRjlfblcRS2p4lY0YAAAADiEtLiURAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAAEBAURsV1VlSkRXU1UsIlpREw5lJmgIYic8dk87d4p0I0NlbXmKGgAJKlFleIWDcmVSJQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICAAAAAAAAAQEBAUVzW1tjQUVYU1EcNFlCADNrTCxSEWZfQXennzs1XGVnfxwGQWBzeHNcOBYDARQ5OQwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAADBkUCQAAAAECADd2ZVthNkdaVEgUSlcYAGtdUxY5czlcj6xaK1ZaX3YuIm+LgWs/FgAAAAAAAAAOJQsBAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEvXXqVjndmTy8SAAACACx0bGVWKUxcWTUaWkMAJYREAmZTMmyJYSVQXlxtQjh9mKZ0GAAAAQIBAAABAgAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAQASQ0M8WYSIeGtkWUo0FwAAACN8dW1YIVNbWx0vahAHjhEtcCJQbl0hUmdhck1EcIC3hQsAAwICAQICAgEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAFToNAAAAAB9KYV1QS0xKPRwAACODiXtWH1lcTQdWQw1pAGU7JGVcIUh6eHdbQ2RtknkIAAMAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAABAAgnAgACAgIAAAAXRlJLSUlPUzsPACqRkIRMIV1eLQ5uJ1YlZQxTYyo5epacbzdcX3xtCAAAAAkfMj9IRTMaAgAAAQAAAAAAAAAAAAAAAAAAAAAAAAACEQEAAQABAQIDAwADME9KSEpOVEgcADSci3YyJ15aBTphUlQjI3A6K2uFp4Q+UVZxZAgAByZLZmZyeXBjVUpGMwsAAAAAAAAAAAAAAAAAAAAAAAAAAAMDAAEBAAAAAAAAAAAAHkxLRkxRSUogAECWdWQWNmo1AHF6TwBfWRtacIB7Q1BcbWQKBTFdfIJ6eF4pBgAAAAQiNhkAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAHGCQqMjYsHBIBCztOSkhUTEknAEl/YFAITmYHKJoUJW4YPGVrbE5dX3NqDBdNboONlopIBgAAAQIBAAAAFBQBAQAAAAAAAAAAAAAAAAAAAAAAAAANL1Fga3N1amJbWFxCIDJSUVNaWk0fAExqXy8Lbi8PeQBeMxZgZF5RYWiEdA8eUmh0g5+GKAAAAgAAAAAAAQAABgEAAAAAAAAAAAAAAAAAAAAAAAACGhQKAwIOLFNlY1lkcn93RDFeeHJuVkocAVBbVg8nYCBXIloBQ2BhRl5tj4cYJVBaZ2uFYwsAAgAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAABAA4PAAAAAAAAABhIbnJ0fnlyWzpSinZeVEcUB1FbQwBYTUxSHRleW0BXbJOOHytPVlZbeUYAAAQCAgEBAQICAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgABAAAAAQIBAAAobI+Id2ZmYDcxYl5NSEcNEVNWFhBxeEkASGY2QGiIkicxU11bYm42AAIAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgICAgICAgAFPoWUdFxbYz0UPUpDS0UEGldFAEydFBhsOidde5k0NlljbndpJwAAAA8nNTs+P0RDNBcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAADFKEcFZYYD4MLEZDSzkALl8OG3UATlQLUXOaRTpbZneGXQ0ADjBae350cHN2cHF1bVgrAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAETRDR0AyIhYLAAAAABldbFZUWEUKJUNCSycATEMaYRRnCzFsjUs/X2V8hD0ADj9kfpCTioJzTyQMAwIFFC4rBwAAAAAAAAAAAAAAAAAAAAAAAAAABDFIPzY9SF51d2pZOh8KAAA9bFhRXkoIID9CSA0OYTVYRjEEW39FPWJheHMdADtteXeBl6qOUxkAAAAAAAAAAAcfBQAAAAAAAAAAAAAAAAAAAAAAAAcuHgAAAAAAAB5VhYdzZ1dAHAAnaGZiX0gEHz9KPAAsZmxWADZyPjBhW3VdCBZffn9zaoKUXhQAAAEBAQAAAAECAAcUAQEAAAAAAAAAAAAAAAAAAAADFggAAQICAgIAAAAZVnVtaGVaQxUYa35iWkEAIUZUGgBqnhsHZUYaW1dsUgEqbIJ+bm18aiAAAAMDAgEAAAAAAAAAAAMBAAAAAAAAAAAAAAAAAAAAAAIAAAEAAAAAAAABAgAAI1pmYWBcUSgSYoJgXDsAJVREACt3ADxZBk1WYU4AN3p6fXl+gEIBAAMAAAAAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAQAAAQIACkVhV11bUTIJT39aWC8AKmMWH2YHZBInWFtTADOEiXSCm35DM0dNTUlBOygNAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAAAAAEAAAAAAC1aUE1TTj4JNHJZWBsAQEkmXjk8AFZbVAMpd42NkZ5xS2WDfnRxcXVzcG5UHwAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAPLUJJRDwxKiMWAAlFS0FPUkEHJ2hYTwoDVktiWgIwYlAJHGh6m6qKTkRhc4eMh3VSLhUOGThUQgoAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfUmpubWZcU1ReZnZzPwkqSz5JSj8JH2RdNgAXcIcrBF5VDwxfbZatcTlFW1tqiXtIFgAAAAAAAAAgQBAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGOEkoEAwVJUBYYFtmdYSWeCgaRD1DTUEGHVtYFQBKhQA6YhYAS2WLoVQtRlNQXGA4CAAAAgIBAQECAQAGKQkAAAAAAAAAAAAAAAAAAAAAAAAAAAAACS8aAAAAAAAAABhMa3SEkIqLhT8NP0lITEADHGFJACtuB2UiADNig4c6NUpISVpHDgAAAAAAAAABAQAAAQADHAEBAAAAAAAAAAAAAAAAAAAAAAAAAAMXBQACAQEBAQEBAAAmX4ulqpqDdj0GP1JNTjYAJGwTKVs/PwAYXYB0KDxOTktXMwAAAwoVFxQJAAAAAQEAAQALEAABAAAAAAAAAAAAAAAAAAAAAAAAAQAAAQAAAAAAAQEDAgAEK2aerYhlYDkAMFBKTiYAOlQkcVIHBEt5Yh5FWVtbVR0DFyk/Y3d6c2BKLg4AAAABAAAIAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIAAAAAAAAAACFjfl1SWi8AHENITREAVUyTIwAqdFQUUnF0b00XID9GTlp0gYSAdnJuZlIoAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAchNjwuGgsAAAAjU1JLVywAFDtSPgANf3UBCWdTCleJloJCHDlIS09TVWOEiGpPMx4eM0lAFwABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAhEaXZ4hI2Ca0gnDAAOS1ZUWSQADjpZIwBLaQBHXwFRkquMMSI/REZHSE1WX0MbAwAAAAAAAAceGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAoe3FMOjA1V3d5bGFIKgkKU2ZbVRwADEdTATJnEmgHMoyneR0nQkhGPEZVUjILAAAAAQIBAQICAAATGwEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAJUwgAAAAAAAAAiRRWVJJOhkISnFbUhcAEFomK2RIIQ17lVsQM0VIRkNKUTsSAAAEAwEAAAAAAAAAAQAPCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABABkdAAAAAQICAgIAAAUoS0xDQScGOmhYSxAAH1czhUAAVI5IB0FOT0xRSi8JAAAAAAAAAAIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAOGgACAQABAgICAgIDAQAPPk5GQzIFH1ZTRwcAOXGKCCR/QgBBW1pVVjUPEzJKVE9QQiQEAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQ0AAQAAAQAAAAAAAAAAAAAFNU5JQzoLDUNUPAECc2sBZUEAQG5pYUYYJWOHjoR5doWeoXxMEgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEzRESUg7LCEWCgAAJU5HQj4OBj1bJABDazRTADB+gW0vEEaAk4x8cXR8dF5KRldcNgUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBCo+NDA+W2pydGRWRCQCFEZIQ0AOBkRWATZ2VwoTg51rGR1YeIeUn5d7VSwJAAAAAAAeJAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEYEwAAAAAAAA8yYHZpW0kaCjtLRkEIC1ouJZknAF6qYwgrXmJynKV3NQoAAAACAwICAAAGIAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAYAAQICAgIAAAAGOGlwWUs1CidKRzsAGltHfQAwj04EP2FdZYFuJwAAAAMDAQAAAAAAAgAQEgABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAABAgAADUJhVlJDCRxJTywALIJfCHM+AE5oYWxjIgAAAAAAAAAAAQEAAAAAAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAQIAABVJV05CDBVJURMAa2JCQwBKa2tnNgAFLEJBNSgdEQEAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDAAAoUUxACxNTQQA8hEsAPHJqVBEBQn+KgnVoYmJiWkMaAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwlOVBkZVVJLgwUSU8+BhhhFTSYDBd+aTUAGFeLlpSEdWRMOzU6RE4+DQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIYHxsaHjBJY2JWUy8MOk86ACtKPnIAZmwaADBbb4+ihlUsEAAAAAAAABMrEAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQ0AAAAAAAANM05OXEUMMUwuADh4XixyDQREXl1teEUNAAAAAQEBAgIBAAASAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQECAQAAHElRW0sJKFEWAXRyYBQDT2NZVjQEAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgIAEEhWWkcEMUoAPZMhAEtmWTkJABg8TlRNOBYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEACEJaWjkASSg1fQA6dk8bACJbfGk+LSwvMyYIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMTHh4QAAAAADJeVSQFRU5lDnlMBhBIbGIrAQAAAAAAChsHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACxIXKklZPxcAABxPTg4OgFlYRwAnZGMwAgAAAgICAgIAAg0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABlCWkUYAA9HPwBRjUAANnJIDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAAAPQlUxAgxSGDSOADB4LgAACA8KAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgABNFVBBRlDSmMRdCIAMVdTPiodCQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAJVZGACR5XlEkBWFyOQoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAGVk6AGKKIgtsSgYAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAFF8QPoEAbDwAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAGz9MYT89AAIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAKGR/NwACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAaYwDAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgBLbgACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAEdqAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIARWoAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgBEawACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAERsAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAQ20AAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgBCcgACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAEJ3AAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIARn8AAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwBNigABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAE2MAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAFScAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";function HP(e){let A=atob(L9),i=86,I=132,s=[],t=[],o=[],h=new Map;function f(n){let E=n%i/(i-1),P=1-Math.floor(n/i)/(I-1);return[E,P,A.charCodeAt(n)-19]}function y([n,E]){let P=Math.round(8192*n)*8192+Math.round(8192*E);if(h.has(P))return h.get(P);let R=(n-.49)*.72,H=s.length/3;return h.set(P,H),s.push(R,E-e*E*E-1.52*R*R,.55*E*E+.15*Math.abs(R)),t.push(n,E),H}function M(n,E,P){let R=[n,E,P],H=[];for(let c=0;c<3;c++){let S=R[c],r=R[(c+1)%3];if(S[2]>0&&H.push(y(S)),S[2]>0!=r[2]>0){let z=S[2]/(S[2]-r[2]);H.push(y([S[0]+(r[0]-S[0])*z,S[1]+(r[1]-S[1])*z]))}}for(let c=2;c<H.length;c++)o.push(H[0],H[c-1],H[c])}for(let n=0;n<I-1;n++)for(let E=0;E<i-1;E++){let P=n*i+E,R=f(P),H=f(P+i),c=f(P+i+1),S=f(P+1);M(R,H,c),M(R,c,S)}let g=new O.BufferGeometry;return g.setAttribute("position",new O.Float32BufferAttribute(s,3)),g.setAttribute("uv",new O.Float32BufferAttribute(t,2)),g.setIndex(o),g.computeVertexNormals(),g}var tJ;function zP({emit:e,wire:A,pole:i,ring:I},s=-3.345,t=-26.72,o=0){let h=new O.LatheGeometry([[.238,0],[.253,.044],[.255,.078],[.303,.222],[.311,.41],[.294,.511],[.314,.535],[.311,.564],[.277,.564],[.272,.519]].map(n=>new O.Vector2(...n)),48);e(h,34,1517348,s,0,t,1,1,1),i(0,3154456,s,.522,t,.274,.02);for(let[n,E]of[[.253,.067],[.306,.537],[.302,.56]])e(I,2,11896651,s,E,t,n,n,.227,Math.PI/2);let f=tJ??=[HP(.21),HP(.54),HP(.78)],y=new O.CylinderGeometry(.022,.036,1,14),M=new O.CylinderGeometry(1.06,1,1,14),g=[];for(let n=0;n<5;n++){let E=2*Math.PI*n/5,P=.38+.072*Math.cos(n*2.4),R=dA(s+.075*Math.sin(E),.52,t+.075*Math.cos(E)),H=new O.Euler(.19*Math.cos(E),0,-.19*Math.sin(E)),c=S=>dA(0,P*S,0).applyEuler(H).add(R);e(y,1,7897145,...c(.5).toArray(),1,P,1,H.x,0,H.z);for(let S=0;S<6;S++){let r=(S+.48)/6,z=.038-.014*r;e(M,1,S<3?8676161:9801297,...c(r).toArray(),z,.022,z,H.x+.15,0,H.z),e(M,1,5652778,...c(r+.027).toArray(),z+.001,.005,z+.001,H.x+.15,0,H.z)}g.push(c(.97))}for(let n=0;n<15;n++){let E=n%3,P=o+n*2.39996,R=Math.sin(P),H=Math.cos(P),c=1.1+.13*Math.cos(n*3.62),S=.14+E*.065,r=1.58-E*.212+.105*Math.sin(n*9),z=s+S*R,B=t+S*H,C=g[Math.round(P*5/(2*Math.PI))%5];A([C.toArray(),[C.x+.012*R,C.y+.078,C.z+.012*H],[z,r,B]],.012,6845239),e(f[E],31,16777215,z,r-.025,B,.78*c,c,(H<0?.48:1)*c,0,P,0)}}function G9({box:e,pole:A,orb:i,tag:I,historical:s}){e(0,2104344,0,1.53,-27.731,11.94,3.06,.154);for(let[E,P,R,H]of[[.19,.095,.41,5715489],[.039,.212,.45,2104344],[.16,3.036,.44,5715489],[.044,2.94,.38,2104344]])e(1,H,0,P,-27.55,11.94,E,R);for(let E of[2.919,3.119])e(2,11239501,0,E,-27.334,11.94,.013,.022);e(2,11239501,0,.228,-27.334,11.94,.013,.022),e(0,2437934,0,1.206,-27.61,3.54,1.953,.11),e(26,4739143,0,2.566,-27.595,3.54,.693,.119),e(1,5715489,0,2.184,-27.438,3.74,.072,.35),e(2,11239501,0,2.217,-27.253,3.74,.014,.021);for(let E of[-1,1]){for(let P of[1.803,2.596,4.349])e(1,5715489,P*E,1.572,-27.51,.108,2.68,.295),e(2,11239501,P*E,1.572,-27.35,.018,2.68,.017);e(1,4795418,2.2*E,1.572,-27.56,.645,2.68,.194),e(1,3680281,3.47*E,1.572,-27.58,1.62,2.68,.16),e(1,6570800,3.47*E,1.572,-27.488,1.422,2.46,.045);for(let P of[2.73,4.21])e(2,11239501,P*E,1.572,-27.45,.016,2.546,.017);for(let P of[.305,2.839])e(2,11239501,3.47*E,P,-27.45,1.495,.016,.017);for(let P=0;P<18;P++){let R=E*(4.459+.084*P);A(1,P%2?6439981:5913124,R,1.572,-27.512,.038,2.68)}}if(s)return;let f=2.357,y=-1.334,M=2.668/40,g=.412/Zi.events.reduce((E,[,P])=>E+Math.log(P),0),n=(E,P)=>e(27,14399101,(y+E)/2,(f+P)/2,-27.511,Math.abs(y-E)+.011,Math.abs(f-P)+.011,.026);for(let[E,P]of Zi.events){let R=-1.334+E*M,H=f+Math.log(P)*g;n(R,f),y=R,n(y,H),f=H,E===P&&(i(27,15977610,y,f,-27.487,.017,.017,.014),E===37&&I("partitura","Escuchar los primos",y,f,-27.473,.46,.44,2))}n(1.334,f)}function a9({historical:e,world:A,box:i,pole:I,mesh:s,emit:t,ring:o,wire:h,orb:f,updates:y,tag:M,glowMat:g}){let{books:n,coffee:E,pencils:P,pencil:R}=v9({emit:t,box:i,pole:I,orb:f,ring:o}),H=11764550,c=6767399,S=Q8(989),r=Ni(384,512,(B,C,v)=>{B.fillStyle="#f4e7cc",B.fillRect(0,0,C,v),B.fillStyle="#342926",B.font="bold 18px Georgia",B.fillText("On the Riemann Hypothesis",34,46);for(let Q=0;Q<39;Q++){B.fillStyle=Q%6===0?"#9e683b":"#484040";let x=29+Q%4*11;for(;x<300;){let w=S()*32+6;B.fillRect(x,70+10*Q,w,2.1),x+=w+5}}B.font="italic 22px Georgia",B.fillText("\u03B6(s) = 0",210,484)}),z=new O.PlaneGeometry(.246,.323);if(!e)for(let B=0;B<ct;B++){let C=-4.5-B*3;for(let v of[-1,1]){for(let x of[1.82,3.24]){s(z,4,16777215,v*x,.7993,C+.2,r).rotation.set(-Math.PI/2,0,S()*.29-.145),i(11,1656119,v*x,.781,C+.12,.726,.004,.65),i(2,c,v*x,.784,C+.44,.71,.002,.004);for(let G of[-1,1])i(2,c,v*x+G*.354,.784,C+.12,.003,.002,.637);R(v*(x+.245),.7876,C+.249,Math.PI/2,-.14*v)}if(n(v,C+.213,B),B%2===0&&E(v,C+.256),P(v,C+.011),!Ht(v,B,0))continue;let Q=new O.Sprite(g);Q.position.set(v*2.47,.88,C-.03),Q.scale.set(.96,.28,1),A.add(Q)}}r9({world:A,emit:t,pole:I,orb:f,glowMat:g}),G9({box:i,pole:I,orb:f,tag:M,historical:e});for(let B of[-1,1]){let C=B*2.21;i(2,H,C,1.86,-27.381,.135,.746,.168),I(7,16772522,C,1.86,-27.29,.068,.51);for(let Q of[1.58,2.14])I(2,c,C,Q,-27.29,.108,.061);let v=new O.Sprite(g);v.position.set(C,1.86,-27.2),v.scale.set(1.15,1.75,1),A.add(v)}if(zP({emit:t,wire:h,pole:I,ring:o}),e)for(let[B,C,v]of[[-3.37,-18.14,.78],[3.27,-16.41,2.23],[-3.09,-12.31,1.85],[-3.54,-1.38,.41],[3.83,-1.46,2.9]])zP({emit:t,wire:h,pole:I,ring:o},B,C,v);e||w9({box:i,mesh:s,wire:h,tag:M,updates:y,emit:t,orb:f})}var{PI:jo,sin:Ln,cos:U9}=Math,lo=jo/2,Gn=e=>new O.Color(e).convertLinearToSRGB();function an(e,A,i=!1){let I=Q8(1232),s=j=>j[Math.floor(I()*j.length)],t=new Map,o=new Map,h=[],f=[],y=[],M=new O.BoxGeometry,g=new O.SphereGeometry(1,9,6),n=new O.CylinderGeometry(1,1,1,10),E=12421451,P=6700069,R=3614751,H=8615265,c=1516320;function S(j){return t.has(j)||t.set(j,A.mat(j,Gn(16777215))),t.get(j)}let r=new O.Object3D,z=null;function B(j,_,IA,tA,nA,V,K,rA,KA,U=0,J=0,l=0){let u=j.uuid+_+(j===M&&_===3?Math.floor(V/6):0);o.has(u)||o.set(u,{g:j,k:_,m:[],c:[]});let m=o.get(u);r.position.set(tA,nA,V),r.scale.set(K,rA,KA),r.rotation.set(U,J,l),r.updateMatrix();let PA=r.matrix.clone();z&&PA.premultiply(z.matrix),m.m.push(PA),m.c.push(Gn(IA))}let C=(...j)=>B(M,...j),v=(...j)=>B(g,...j),Q=(j,_,IA,tA,nA,V,K)=>B(n,j,_,IA,tA,nA,V,K,V);function x(j,_,IA,tA,nA,V,K){let rA=new O.Mesh(j,A.mat(_,Gn(IA),K));return rA.position.set(tA,nA,V),e.add(rA),rA}function w(j,_,IA,tA=0){return x(new O.TubeGeometry(new O.CatmullRomCurve3(j.map(nA=>dA(...nA))),j.length*4,_,6),tA,IA,0,0,0)}function G(j,_,IA,tA,nA,V,K,rA=1,KA=null,U=!1){h.push({id:j,label:_,v:dA(IA,tA,nA),w:V,h:K,priority:rA,obj:KA,board:U})}let a=x(new O.PlaneGeometry(12.2,33),6,7103064,0,0,-12);a.rotation.x=-lo,a.layers.set(1);let F=new O.CylinderGeometry(6,6,33,42,1,!0,-lo,jo),D=x(F,0,6378302,0,6,-12);D.rotation.x=-lo,D.scale.z=.736;let T=new O.TorusGeometry(1,.031,5,20),Y=new O.TorusGeometry(1,.025,7,40,jo),b=S9({emit:B,box:C}),eA=Q9({box:C,emit:B,mesh:x});for(let j=-1;j<=9;j++){let _=-j*3;for(let IA of[-1,1])j<8&&(eA(IA*5.98,_-1.5,-IA*lo,j+3+IA),C(1,R,IA*5.9,.55,_-1.5,.25,1.1,3)),b(IA,_);B(Y,0,H,0,6,_,5.7,4.14,6.9),B(Y,2,E,0,6,_+.058,5.53,4.02,1.1),B(Y,1,R,0,6,_-.12,5.79,4.26,4);for(let IA=0;IA<17;IA++){let tA=jo*(IA+.5)/17;C(1,R,5.87*U9(tA),6+4.32*Ln(tA),_-1.5,.088,.12,3,0,0,tA)}}for(let j of[-1,1])C(0,H,j*5.22,5,-28,1.5,10,.56),C(1,P,j*4.47,3.5,-27.85,.34,7,.45);C(1,R,0,1.56,-28,11.98,3.12,.38),C(0,H,0,9,-28,12,4.2,.6);for(let j=-1;j<=1;j++)eA(j*3,-27.83,0,j+1);for(let j of[-1,1])C(0,H,j*5.22,5,3.96,1.5,10,.56);C(1,R,0,1.56,3.96,11.98,3.12,.38),C(0,H,0,9,3.96,12,4.2,.6);for(let j=-1;j<=1;j++)eA(j*3,3.79,jo,j+1);let X=x(new O.PlaneGeometry(32,18),15,16777215,0,8.7,13);X.rotation.y=jo,X.layers.set(2);for(let j=0;j<62;j++){let IA=(I()<.5?-1:1)*(16+I()*60),tA=12-I()*79;j<20&&(IA=I()*28-14,tA=-49-I()*47);let nA=6+I()*27;C(9,s([10205626,12040897,6520193,7639453]),IA,-27+nA/2,tA,3+I()*6,nA+39,4+I()*3)}let hA=[15324843,16772557,14270874,15059351,12559481,16049864];function sA(j,_,IA,tA=1,nA=0){let V=I()*1.3,K=I()*.36-.18,rA=0;for(;rA<IA-.001;){let KA=Math.min(.023+I()*.095,IA-rA),U=j+(.06*I()-.03)*tA+.03*Ln(rA*4+V),J=_+.042*(I()-.5),l=K+.16*Ln(rA*4)+.3*(I()-.5);if(C(3,s(hA),U,nA+rA+KA*.5,J,.57*tA,KA,.416*tA,0,l),j===1.84&&_===-5.68&&rA<=2.54&&rA+KA>2.54){let u=.208*tA;G("archivo","La revisi\xF3n",U+u*Ln(l),nA+rA+KA*.5,J+u*U9(l),.61,1.1,3)}I()<.48&&C(3,16773068,U+.122*(I()-.5),nA+rA+KA,J,.615*tA,.0024,.43*tA,.047*I(),l+I()*.65-.326),rA+=KA}}if(!i)for(let[j,_,IA,tA]of iE)sA(j,_,IA,tA);for(let j=0;j<168;j++)I();i||I9(x,G);let yA=Ni(96,96,j=>{let _=j.createRadialGradient(48,48,0,48,48,48);_.addColorStop(0,"rgba(255,239,154,.78)"),_.addColorStop(.16,"rgba(255,176,52,.38)"),_.addColorStop(.52,"rgba(251,128,21,.085)"),_.addColorStop(1,"rgba(247,110,31,0)"),j.fillStyle=_,j.fillRect(0,0,96,96)}),EA=new O.SpriteMaterial({map:yA,blending:O.AdditiveBlending,depthWrite:!1}),jA=new O.CylinderGeometry(.105,.178,.122,22,1,!0);function GA(j,_,IA){Q(2,E,j,.794,_,.098,.028),Q(2,E,j,.816,_,.066,.022),Q(2,E,j,1.06,_,.014,.485);for(let nA of[.86,.93,1.19,1.23])v(2,E,j,nA,_,.026,.028,.026);if(v(IA?7:0,IA?16772524:9539193,j,1.246,_,.163,.024,.113),B(jA,0,IA?882513:1065780,j,1.317,_,1,1,.74),v(0,811077,j,1.377,_,.107,.025,.081),B(T,2,E,j,1.255,_,.18,.135,.153,lo),v(2,E,j,1.411,_,.025,.023,.025),!IA)return;let tA=new O.Sprite(EA);tA.scale.set(.94,.72,1),tA.position.set(j,1.22,_+.087),(z||e).add(tA)}let{screen:xA,edgeServer:Z,whiteboard:p}=i?{}:z9({box:C,pole:Q,orb:v,emit:B,mesh:x,tag:G,wire:w,screens:f,ring:T}),CA=H9({emit:B,box:C,orb:v}),{desk:BA,closed:vA}=J9({emit:B,box:C,pole:Q,orb:v}),YA=[],Ii=null,fA=null,gA=null;if(i){Ii=z=new O.Group,e.add(z),z.position.set(-2.63,0,-20.42),z.rotation.y=2.48,z.updateMatrix(),BA(0,0),CA(0,.74),GA(.58,-.08,!0),C(11,1717803,0,.783,.08,.98,.006,.78);for(let tA=0;tA<5;tA++){let nA=1.04+.008*tA;C(1,[7092007,2569777,7291691][tA%3],nA,.823+tA*.078,.083,.43,.075,.33,0,.05*tA),C(3,13942165,nA,.825+tA*.078,.081,.434,.057,.315,0,.05*tA)}for(let tA=0;tA<7;tA++)C(3,14997434,-.967+.027*tA,.792+.004*tA,.155,.304,.003,.39,0,.075*tA);let j=.22;for(let tA of[-1.18,1.18])C(1,P,tA,1.08+j/2,-.554,.058,2.16+j,.066);z.matrix.makeTranslation(-2.63,j,-20.42).multiply(new O.Matrix4().makeRotationY(2.48)),C(1,P,0,1.79,-.559,2.72,1.32,.076);for(let tA of[-1,1]){C(1,4794649,tA*1.308,1.79,-.503,.035,1.246,.041),C(1,8670247,0,1.79+tA*.617,-.504,2.633,.032,.038);for(let nA of[1.167,2.41])v(2,E,tA*1.328,nA,-.516,.009,.009,.007)}C(1,P,0,1.162,-.447,2.655,.029,.154),C(1,8671279,0,1.181,-.376,2.66,.022,.014);for(let[tA,nA,V,K]of[[-.83,.102,-.075,15394511],[-.66,.048,.29,16764792],[.36,.071,-.21,15262410]])B(n,3,K,tA,1.184,-.433,.007,nA,.007,0,V,lo);C(0,3750195,.86,1.19,-.444,.171,.028,.074,0,-.077),C(1,10315583,.86,1.215,-.444,.174,.022,.076,0,-.077);let _=Ni(1536,720,()=>{});fA=_;let IA=new O.Mesh(new O.PlaneGeometry(2.588,1.205),A.mat(4,Gn(16777215),_));IA.layers.set(3),IA.position.set(0,1.79+j,-.516),z.add(IA),z.updateMatrix();for(let tA of gt)if(z=new O.Group,e.add(z),z.position.set(tA.x,0,tA.z),z.rotation.y=tA.yaw,z.updateMatrix(),tA.id==="imitacion"){gA=z,z.scale.set(.57,1,.81),z.updateMatrix(),BA(0,0),z.scale.set(1,1,1),z.updateMatrix(),CA(-.284,.657),C(11,1652013,0,.785,0,1.17,.01,.64),GA(.693,-.135,!0);for(let nA=0;nA<6;nA++)C(3,15325362,-.726+.003*nA,.7815+.003*nA,.109,.219,.003,.279,0,-.12+.017*nA);C(2,E,.54,.7945,.191,.007,.009,.168,0,.24)}else if(tA.id==="turing"||tA.id==="ruta-corta"){C(1,7291691,0,.829,0,1.42,.072,.67);let nA=tA.scale;C(0,2169364,0,.8652,0,2.09*nA,.001,.705*nA),C(2,E,0,.813,0,1.427,.006,.678),C(1,4860957,0,.717,0,1.32,.17,.578);for(let V of[-1,1]){C(1,7884855,V*.319,.726,.296,.623,.135,.023),v(2,E,V*.319,.726,.329,.023,.023,.028),C(1,P,V*.608,.173,0,.039,.083,.467);for(let K of[-1,1])C(1,P,V*.608,.361,K*.242,.066,.698,.066),C(2,E,V*.608,.026,K*.242,.068,.05,.068)}C(1,P,0,.174,0,1.205,.068,.044)}else{let nA=tA.id==="llull",V=nA?1.18:1.51,K=tA.height;C(1,6373415,0,K-.036,0,V,.071,.612),C(2,E,0,K-.059,0,V+.012,.009,.623);for(let rA of[-1,1]){let KA=rA*V*.33;C(1,P,KA,.043,0,.097,.079,.64),Q(2,8545093,KA,K/2,0,.035,K-.05);for(let U of[.096,.139,K-.113])Q(2,E,KA,U,0,.055,.031)}C(1,P,0,.264,0,V*.665,.082,.047),nA&&C(2,E,0,.155,0,V*.665,.014,.018)}z=null}if(!i)for(let{z:j,i:_,side:IA}of AE){let tA=IA*2.51;BA(tA,j),GA(IA*2.47,j-.12,Ht(IA,_,0)),GA(IA*3.764,j-.27,Ht(IA,_,1));for(let nA=0;nA<2;nA++){let V=IA*(nA?3.24:1.82),K=sc(IA,_,nA),rA=K==="open";CA(V,j+.75),rA?xA(V-IA*.453,j+.016,eE.get(IA+":"+_)):K==="closed"?vA(V-IA*.463,j-.347):sA(V-IA*.4,j-.264,.058+I()*.12,.38,.78);for(let KA=0;KA<4;KA++)C(3,s(hA),V+(I()-.5)*.019,.785+.004*KA,j+.213,.298,.004,.319,0,(I()-.5)*.122);$n(IA,_,nA)&&YA.push([V,j+.74,IA,_,nA,rA])}}i||Z();let HA=C9({world:e,opt:A,mesh:x,box:C,historical:i,tag:i?()=>{}:G});{let j=(_,IA,tA,nA)=>C(49,1978410,-5.97,IA,-25.5+_,.23,nA,tA);j(0,4.6,3,5),i||C(30,P,-5.94,1.05,-25.5,.09,2.1,.96);for(let _ of[-1,1])j(.99*_,1.05,1.03,2.1),C(30,P,-5.85,1.07,-25.5+_*.53,.17,2.14,.116),C(2,E,-5.75,1.07,-25.5+_*.53,.02,2.14,.013);C(30,P,-5.85,2.18,-25.5,.17,.16,1.28)}i||p(),a9({historical:i,world:e,box:C,pole:Q,mesh:x,emit:B,ring:T,wire:w,orb:v,updates:y,tag:G,glowMat:EA});for(let{g:j,k:_,m:IA,c:tA}of o.values()){let nA=new O.InstancedMesh(j,S(_),IA.length);IA.forEach((V,K)=>{nA.setMatrixAt(K,V),nA.setColorAt(K,tA[K])}),(_===9||_===20)&&nA.layers.set(2),e.add(nA)}return{study:Ii,slate:fA,typingRoom:gA,door:HA,sites:h,people:YA,screens:f,updates:y,tag:G,mesh:x,mat:S}}function Un(e,A){let i=Q8(851),I=[];for(let o=0;o<4400;o++)I.push(i()*10-5,i()*5.65+.65,1-i()*28);let s=new O.BufferGeometry;s.setAttribute("position",new O.Float32BufferAttribute(I,3));let t=new O.Points(s,new O.ShaderMaterial({uniforms:{sun:A.sun,time:A.time,direct:A.direct,sunRGB:A.sunRGB},depthWrite:!1,transparent:!0,blending:O.AdditiveBlending,vertexShader:`uniform float time,direct;uniform vec3 sun;varying float v;
  void main(){
  float t=time*.42+position.x*12.+position.z;
  vec3 p=position+.088*vec3(sin(t),cos(1.1*t),sin(.62*t));
  vec4 q=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*q;
  float dist=-q.z;
  vec3 windowPos=p+sun*((sign(sun.x)*5.97-p.x)/sun.x);
  float beam=smoothstep(.4,.87,abs(mod(windowPos.z+1.5,3.)-1.5))*(1.-smoothstep(5.55,6.48,windowPos.y));
  v=direct*beam*(.32+.19*sin(2.*t))*smoothstep(.2,1.,dist)*(1.-smoothstep(2.,8.,dist));
  gl_PointSize=clamp(3./dist,.98,4.);
  }`,fragmentShader:"varying float v;uniform vec3 sunRGB;void main(){gl_FragColor=vec4(sunRGB,v*(1.-smoothstep(.1,.54,distance(gl_PointCoord,vec2(.5)))));}"}));t.layers.set(3),t.renderOrder=20,e.add(t)}function D9(e,A){let i,I,s=!1,t,o={impacts:[],id:"",step:0,elapsed:0,changedAt:0},h=new Promise(M=>{t=M}),f=new O.Group;return f.visible=!1,{show:o,load:()=>i??=h.then(()=>new Promise((M,g)=>{let n=document.createElement("script");n.src="biblioteca/gallery.js?v=1331a36783d3",n.onload=M,n.onerror=g,document.head.append(n)})).then(async()=>{let M=an(f,A,!0);Un(f,A.u),I=await window.createExhibit({T:O,world:f,opt:A,model:M,actors:wn,station:Et,drumClock:Vf,collections:gt,hasBombe:Xf,canvasMap:Ni,show:o}),M.door(0,1),e.add(f)}).catch(M=>{console.warn("Bombe",M),s=!0}),start:t,get failed(){return s},get ready(){return!!I},frame(M,g,n,E,P){f.visible=M>.021,f.position.x=P?0:Mt,f.visible&&I?.(g,n,E)}}}var oJ={ceros:"Funci\xF3n de Hardy",ondas:"Primos y potencias",archivo:"Archivo de Lean",consecuencias:"Suma de divisores",zeta:"Producto de Euler"},uI="#ffc479",Vs="#68e7de",No="#ebf7ff",Xs="#aac0ce",Dn=e=>e.toFixed(4).replace(".",","),SP=Array.from({length:32},(e,A)=>Array.from({length:A+1},(i,I)=>I+1).reduce((i,I)=>i+((A+1)%I?0:I),0));function K9(e){function A({kind:i,panel:I,display:s},t){let o=s.image.getContext("2d");function h(c,S,r,z=16,B=No,C="Arial",v="left"){o.fillStyle=B,o.textAlign=v,o.font=z+"px "+C,o.fillText(c,S,r)}function f(c,S,r,z,B="#294251",C=1){o.beginPath(),o.moveTo(c,S),o.lineTo(r,z),o.lineWidth=C,o.strokeStyle=B,o.stroke()}function y(c,S,r,z){o.fillStyle=z,o.beginPath(),o.arc(c,S,r,0,Math.PI*2),o.fill()}function M(c,S,r,z,B){o.beginPath(),c.forEach(([C,v])=>o.lineTo(S(C),r(v))),o.lineJoin="round",o.lineWidth=B,o.strokeStyle=z,o.stroke()}let g=o.createLinearGradient(0,0,0,480);g.addColorStop(0,i==="ceros"?"#10192c":"#0d212a"),g.addColorStop(1,"#06131c"),o.fillStyle=g,o.fillRect(0,0,800,480),o.fillStyle="#192d3e",o.fillRect(0,0,800,52),["#f88975","#ffc17b","#71ceaf"].forEach((c,S)=>y(22+S*18,26,5.2,c)),h(oJ[i],84,35,25),h("MATEM\xC1TICAS   /   01",774,32,14,Xs,"monospace","right"),f(0,52,800,52,"#465364");let n=c=>56+510*c,E=c=>391-265*c;function P(c,S){c.forEach((r,z)=>{let B=n(z/(c.length-1));f(B,126,B,391),h(r,B,416,15,Xs,"monospace","center")}),S.forEach((r,z)=>{let B=E(z/(S.length-1));f(56,B,566,B),h(r,43,B+5,15,Xs,"monospace","right")})}function R(c,S,r){f(591,77,591,422),h(c,614,114,15,Xs,"monospace"),h(S,614,158,30,uI,"Georgia"),r.forEach(([z,B],C)=>{let v=210+C*38;f(614,v-23,772,v-23),h(z,614,v,15,Xs),h(B,772,v,16,No,"monospace","right")})}let H="";if(i==="ceros"){let c=Math.floor(t/3)%13,S=data.zeros[c];I.userData.zero=c+1;let r=C=>n(C/60),z=C=>E((C+4)/9);h("Z(t)   \xB7   Recta cr\xEDtica",53,97,22),P([0,10,20,30,40,50,60],[-4,-1,2,5]),f(56,z(0),566,z(0),"#83a6b6",1.5),M(data.hardy.map((C,v)=>[v/20,C]),r,z,Vs,3.8),f(r(S),126,r(S),391,uI,2),data.zeros.slice(0,13).forEach((C,v)=>y(r(C),z(0),c===v?7:3.7,uI));let B=Math.min(7,Math.max(0,c-2));R("CERO "+(c+1)+" / 13",Dn(S),data.zeros.slice(B,B+6).map((C,v)=>["t"+(B+v+1),Dn(C)])),H="Altura t   \xB7   0 \u2013 60                 Re(s) = \xBD"}else if(i==="ondas"){let c=1+Math.floor(t*2.7)%50;I.userData.pairs=c;let S=B=>n((B-2)/38),r=B=>E(B/40);h("\u03C8(x)   \xB7   Cuenta ponderada",53,97,22),P([2,11.5,21,30.5,40].map(B=>String(B).replace(".",",")),[0,10,20,30,40]),M(stair,S,r,No,4),M(curves[c],S,r,uI,2.7);let z=stair.filter((B,C)=>C%2);z.forEach(([B,C])=>y(S(B),r(C),3.3,Vs)),R("PARES DE CEROS",c+" / 50",[2,5,10,20,30,40].map(B=>["\u03C8("+B+")",Dn(z.findLast(C=>C[0]<=B)[1])])),H="Escalera exacta   /   Aproximaci\xF3n con "+2*c+" ceros"}else if(i==="archivo"){let c=Math.floor(t/3)%3;h("Tres versiones de la misma prueba",46,105,24),entries.forEach(([S,r,z],B)=>{let C=170+B*94;h(S,48,C,22,B===c?uI:No),h(fmt(r),750,C,23,B===c?uI:No,"monospace","right"),f(48,C+25,750,C+25,"#263d4c",13),f(48,C+25,48+702*r/entries[0][1],C+25,B===c?uI:Vs,13)}),H="L\xEDneas de c\xF3digo   \xB7   Sin comentarios ni l\xEDneas en blanco"}else if(i==="zeta"){let c=Math.floor(t/2)%9,S=primes[c];h("\u03B6(s) = \u220F (1 \u2212 p\u207B\u02E2)\u207B\xB9",400,213,67,No,"Georgia","center"),h("p primo",331,252,19,Xs,"Georgia","center"),h("Re(s) > 1",400,311,27,uI,"Georgia","center"),primes.slice(0,9).forEach((r,z)=>h(r,92+z*73,380,26,c===z?uI:Vs,"monospace","center")),h("\u2026",749,380,26,Vs),H="Para s = 2   \xB7   Factor de "+S+"    \u2248    "+Dn(1/(1-1/(S*S)))}else{let c=Math.floor(t/1.65)%32;I.userData.integer=c+1,h("\u03C3(n)   \xB7   Divisores positivos",53,97,22),P([0,8,16,24,32],[0,20,40,60,80]),SP.forEach((r,z)=>{o.fillStyle=z===c?uI:Vs,o.fillRect(n((z+.5)/32)-5,E(r/80),10,265*r/80)});let S=Math.max(0,Math.min(26,c-2));R("ENTERO  "+(c+1),"\u03C3 = "+SP[c],SP.slice(S,S+6).map((r,z)=>["\u03C3("+(S+z+1)+")",r])),H="Suma de los divisores positivos de cada entero del 1 al 32"}f(0,441,800,441),y(25,461,4,Vs),h(H,40,467,16,Xs),s.needsUpdate=!0}return(i,I=0)=>{for(let s of e.screens){let t=Math.abs(s.panel.position.z-I);s.last!==void 0&&(t>8||i-s.last<(t<2?.14:.48))||(A(s,i),s.last=i)}}}function k9(e,A){let i,I=new Promise(yA=>{i=yA});O.DefaultLoadingManager.onLoad=()=>{O.DefaultLoadingManager.onLoad=void 0,i()};let s=new O.Scene,t=new O.PerspectiveCamera(57,innerWidth/innerHeight,.035,125),o=i9(e,s,t),h=D9(s,o),f=new O.Group;s.add(f);let y=[],M,g,n,E,P,R=Et(-1,4),H=(yA,EA,jA,GA,xA,Z)=>y.push({id:yA,label:EA,v:dA(jA,GA,xA),w:.45,h:.32,priority:2,historical:!0,at:Z});H("logica","Por qu\xE9 siempre da par",-3.09,2.2,-20.26,.456);for(let yA of gt){let[EA,jA,GA,xA]={"ruta-corta":["Ruta Corta",0,.72,.11],imitacion:["El juego de imitaci\xF3n",.63,.92,-.119],neurona:["La neurona",0,1.005,.07],turing:["La cinta de Turing",0,.74,.118],llull:["Los discos de Llull",0,.942,.164]}[yA.id],Z=dA(jA,GA,xA).multiplyScalar(yA.scale).applyAxisAngle(dA(0,1,0),yA.yaw);H(yA.id,EA,yA.x+Z.x,yA.height+Z.y,yA.z+Z.z,yA.at)}for(let[yA,EA,jA,GA,xA]of[["bombe","La Bombe",.38,1.85,.135],["operators","Las operadoras",.43,1.28,.574]]){let Z=dA(jA,GA,xA).applyAxisAngle(dA(0,1,0),R.yaw).add(dA(R.x,0,R.z));H(yA,EA,Z.x,Z.y,Z.z,.842)}function c(){return M?!1:(performance.mark("library-build"),M=an(f,o),g=wn(f,M,o),n=K9(M),Un(f,o.u),y.push(...M.sites.sort((yA,EA)=>EA.priority-yA.priority)),E=y.find(yA=>yA.id==="pizarra").obj,P=E.geometry.attributes.position,A&&o.prepareServers(),!0)}A?(o.preparePalm(),h.start(),h.load()):c();let S=dA(),r={};function z(){let yA=1/0,EA=-1/0,jA=1/0,GA=-1/0;for(let xA=0;xA<P.count;xA++){if(S.fromBufferAttribute(P,xA).add(E.position).project(t),S.z>1)return null;let Z=(S.x+1)*innerWidth/2,p=(1-S.y)*innerHeight/2;yA=Math.min(yA,Z),EA=Math.max(EA,Z),jA=Math.min(jA,p),GA=Math.max(GA,p)}return Object.assign(r,{left:yA,right:EA,top:jA,bottom:GA})}let B=new O.Raycaster,C=[];for(let[yA,EA,jA,GA,xA,Z]of IE){let p=new O.Box3(dA(yA-GA/2,EA-xA/2,jA-Z/2),dA(yA+GA/2,EA+xA/2,jA+Z/2));C.push(p)}function v(yA,EA){let jA=yA.clone().sub(t.position),GA=jA.length(),xA=new O.Ray(t.position,jA.normalize()),Z=dA();for(let p of C){if(p.containsPoint(yA))continue;let CA=xA.intersectBox(p,Z);if(CA&&t.position.distanceTo(CA)<GA-EA)return!0}return!1}let Q=!1,x=!0,w=0,G=0,a=()=>{t.fov=innerHeight>innerWidth?73:56,o.size()};a();let F=null,D=0,T=new O.PerspectiveCamera,Y=dA(),b=dA(),eA=0;function X(yA,EA,jA,GA,xA,Z,p,CA,BA=0,vA="",YA=!1){xA||(yA=0);let Ii=Math.max(0,(EA-.13)/.87),fA=Ii*Ii*(3-2*Ii),gA=YA?0:1-Math.exp(-CA*3.6);w+=(Z-w)*gA,G+=(p-G)*gA;let HA=Math.max(0,1-t.aspect),j=(q,zA)=>Math.exp(-(((EA-q)/zA)**2)),_=HA*(.58*j(.18,.075)-.68*j(.286,.053)-.53*j(.585,.048)+.51*j(.674,.044)-.56*j(.785,.057));t.position.set(-.26*Math.sin(fA*Math.PI*2)+w*.725,1.6+.082*Math.sin(fA*9)-G*.023,.42-EA*.62-21.81*fA),t.rotation.order="YXZ",t.rotation.set(.046-G*.017-.09*Math.sin(EA*Math.PI),_-w*.26,0);let IA=(q,zA,DA)=>{let RA=Math.min(1,Math.max(0,(q-zA)/(DA-zA)));return RA*RA*(3-2*RA)};EA>.14&&o.preparePalm(),EA>.72&&h.load(),h.ready||(BA=0);let tA=IA(BA,.015,.136);!M&&BA<.22&&c(),M&&EA>.32&&BA<.22&&o.prepareServers(),M?.door(tA,EA);let nA=IA(EA,Le,1),V=IA(EA,Le,.984);t.position.z+=(l8-t.position.z)*V;let K=innerHeight>innerWidth?3.33:2.52;t.position.x+=(K-t.position.x)*IA(EA,.946,1),t.position.y+=(1.42-t.position.y)*nA,t.rotation.y+=(-Math.PI/2-t.rotation.y)*nA;let rA=innerHeight>innerWidth?.123:.072;t.rotation.x+=(-rA-t.rotation.x)*nA;let KA=nA*(1-IA(BA,0,.083));t.position.z+=w*.23*KA,t.rotation.y-=w*.113*KA,t.rotation.x-=G*.015*KA;let U=IA(BA,.016,.375),J=K+(Mt-K)*U,l=J>we+.87,u=IA(BA,.228,.364),m=IA(BA,.859,1);if(BA>0){let q=Math.min(5.31,Math.max(3.52,3.22/(Math.max(.38,t.aspect)*(HA?1.31:.94)))),zA=[[.395,0,l8,0,.053,1.59],[.456,-.52,-23.37-.47*HA,-.64,-.075,1.53],...mn.map(W=>{let MA=W.distance+HA*1.24,LA=W.id==="imitacion"?.84:0;return[W.at,W.x+Math.sin(W.yaw)*MA+Math.cos(W.yaw)*LA,W.z+Math.cos(W.yaw)*MA-Math.sin(W.yaw)*LA,Math.sign(W.x)*(Math.PI-Math.abs(W.yaw))+Math.atan2(LA,MA),W.tilt,W.eye]}),[.842,R.x+q,R.z,-Math.PI/2,-.077,1.355]].sort((W,MA)=>W[0]-MA[0]),DA=Math.max(1,zA.findIndex(W=>W[0]>=BA)),RA=zA[DA-1],wA=zA[DA],bA=IA(BA,RA[0],wA[0]),pA=W=>RA[W]+(wA[W]-RA[W])*bA,Ai=IA(BA,.405,.456)*(1-IA(BA,.855,.996)),N=(innerWidth<=890||t.aspect<=1.1)&&!(innerHeight<=625&&t.aspect>1),JA=h.show.finished&&N?IA(BA,.935,.999):0;if(eA+=(JA-eA)*(xA?1-Math.exp(-CA*3.4):1),N)t.position.x=J-(l?Mt:0)+pA(1)-w*(.32-.21*Ai)*u,t.position.y=1.42+(pA(5)-1.42)*u-G*.037*u,t.position.z+=pA(2)-l8+m*w*.18,t.rotation.y=-Math.PI/2-Math.PI/2*u+pA(3)-w*.115*u,t.rotation.x=-rA*(1-u)+pA(4)*u-G*.018*u-Ai*.018,eA>.001&&(t.position.lerp(b.set(0,1.65,-1.18-Math.max(4.6,3.06/Math.max(.36,t.aspect))),eA),t.rotation.y+=(-Math.PI-t.rotation.y)*eA,t.rotation.x+=(-.065-t.rotation.x)*eA);else{let MA=17.66*IA(BA,.39,1.07)+(3.56-Math.max(0,1.7-t.aspect)*2.05)*m,LA=(.074+.29*Math.max(0,1.72-t.aspect))*Math.sin((BA-.493)*29.4)*Ai-.24*IA(BA,.78,.842)*(1-m)+.024*m;t.position.x=J-(l?Mt:0)-w*.46*u,t.position.y=1.42+.16*u-G*.023*u,t.position.z+=MA,t.rotation.y=-Math.PI/2-Math.PI/2*u+LA-w*.115*u,t.rotation.x=-rA*(1-u)+(.053-.11*IA(BA,.395,.51)-G*.017)*u}}f.visible===l&&(x=!0),f.visible=!l,o.u.historical.value=l?1:0,BA>.04&&!l?t.layers.disable(2):t.layers.enable(2),h.frame(BA,yA,xA,t,l),vA&&(F=M?.screens.find(q=>q.kind===vA)),D=xA?Math.max(0,Math.min(1,D+(vA?1:-1)*CA/.93)):+!!vA;let PA=IA(D,0,1);if(F&&PA){let{kind:q,side:zA,center:DA}=F,RA=q==="ondas"||q==="zeta",wA=RA?.52:.615,bA=Math.max(RA?1.35:1.28,1.2/t.aspect),pA=RA?.231:.174;b.set(-zA*pA+w*.028,RA?.393:.234,wA).multiplyScalar(bA).add(DA),Y.copy(DA),Y.y-=RA?.062:.052,t.position.lerp(b,PA),t.position.y+=.26*Math.sin(PA*Math.PI),T.position.copy(b),T.lookAt(Y),t.quaternion.slerp(T.quaternion,PA)}let QA=O.MathUtils.lerp(innerHeight>innerWidth?73:56,39,PA);if(QA!==t.fov&&(t.fov=QA,t.updateProjectionMatrix()),t.updateMatrixWorld(),fP(l&&GA,yA,t,h.show.scratch,h.show.paused?null:h.show.impacts),!l&&M){n(yA,t.position.z),g(yA,GA,xA,t);for(let q of M.updates)q(yA)}else Jn(t,null,null,0);for(let q of y){q.obj?.userData.laptop&&q.obj.getWorldPosition(q.v);let zA=q.v.clone().project(t),DA=t.position.distanceTo(q.v);q.x=(zA.x+1)*innerWidth/2,q.y=(1-zA.y)*innerHeight/2;let RA=innerHeight/(2*DA*Math.tan(t.fov*Math.PI/360));q.width=Math.min(156,RA*q.w),q.height=Math.min(148,RA*q.h),q.show=(q.historical?BA>.432&&Math.abs(BA-q.at)<(q.at===1?.066:BA>q.at?.064:.117):BA===0)&&(q.id!=="origenes"||EA>.96)&&zA.z<1&&zA.z>0&&q.x>24&&q.x<innerWidth-24&&q.y>87&&q.y<innerHeight-76&&DA<(q.historical?8.2:q.id==="origenes"?7.25:6.88)&&DA>.49&&q.priority>0&&(l||!v(q.v,.012)),q.obj&&q.obj.rotation.x<0&&t.position.z<q.v.z&&(q.show=!1)}let iA=o.render(yA,jA,x);x=!1,e.dataset.stats=iA.join(",")}function hA(yA,EA){if(!f.visible)return y.find(p=>p.historical&&p.show&&Math.abs(yA-p.x)<p.width/2&&Math.abs(EA-p.y)<p.height/2);B.setFromCamera({x:2*yA/innerWidth-1,y:1-2*EA/innerHeight},t);let jA=y.find(p=>p.id==="origenes");if(jA?.show){let p=B.ray.at((we-.04-t.position.x)/B.ray.direction.x,dA());if(Math.abs(p.z-l8)<.465&&p.y>0&&p.y<2.08)return jA}let GA=y.find(p=>p.id==="lean-server"&&p.v.z<-26);if(GA?.show){let p=B.ray.at((-26.52-t.position.z)/B.ray.direction.z,dA());if(Math.abs(p.x)<1.705&&p.y>.04&&p.y<2.14)return GA}let xA=y.find(p=>p.id==="partitura");if(xA?.show){let p=B.ray.at((-27.5-t.position.z)/B.ray.direction.z,dA());if(Math.abs(p.x)<1.76&&p.y>2.24&&p.y<2.9)return xA}let Z=B.intersectObjects(y.filter(p=>p.obj).map(p=>p.obj),!1)[0];return Z&&Z.distance<7&&!v(Z.point,.1)?y.find(p=>p.obj===Z.object):y.find(p=>(p.show||p.priority===0&&p.v.distanceTo(t.position)<5&&p.v.clone().project(t).z<1&&!v(p.v,.12))&&Math.abs(yA-p.x)<p.width/2&&Math.abs(EA-p.y)<p.height/2)}async function sA(){let yA=o.r.getContext(),EA=yA.fenceSync(yA.SYNC_GPU_COMMANDS_COMPLETE,0);if(EA){yA.flush();try{for(;!yA.isContextLost()&&yA.clientWaitSync(EA,0,0)===yA.TIMEOUT_EXPIRED;)await new Promise(jA=>requestAnimationFrame(jA))}finally{yA.deleteSync(EA)}}}return{lab:h,prepareFirst:c,texturesReady:I,frame:X,projectBoard:z,soundFrame:(yA,EA,jA)=>g?.(yA,EA,jA,t),sites:y,size:a,pick:hA,settle:sA,software:o.sw,solid(){return Q=!Q,o.u.whiteModel.value=+Q,s.traverse(yA=>{(yA.isSprite||yA.isPoints)&&(yA.visible=!Q)}),x=!0,Q}}}var aA=e=>document.querySelector(e),Vo=e=>Array.from(document.querySelectorAll(e)),es=e=>Math.max(0,Math.min(1,e)),is=e=>es(e)**2*(3-2*es(e)),T9=aA("#hall"),fL=aA("#stage"),di=aA("#readerBody"),BP=aA("#outside"),He=window.inOrigins??/^#(pasillo-bombe|fila-[1-5]|laboratorio|origenes|dartmouth|imitacion|turing|parada|neurona|llull|logica|bombe|operators|originSound|ruta-corta|fuentes-origenes)$/.test(location.hash),Ei;try{Ei=k9(aA("#scene"),He)}catch(e){throw console.error(e),aA("#fallback").hidden=!1,e}var RP=0,Ws=.146,kn=!0,CP=!1,ki=!1,t8="",hJ,Y9,L8=matchMedia("(prefers-reduced-motion:reduce)"),Qi=new Audio,ai=["riemann",...Vo("#readerBody section:not([data-silent])").map(e=>e.id)],Oo="",qs=!1,fJ=pP(Ei.lab.show),Fn=aA("#originsCover"),dn=e=>VP[e]??.36,lf=nt[0],df=()=>Math.max(1,document.body.scrollHeight-innerHeight),vI=()=>df()*.52,Se=()=>es((scrollY-vI())/(df()-vI())),_s=()=>["#pasillo-bombe","#laboratorio"].includes(location.hash)||/^#fila-[1-5]$/.test(location.hash),uf=e=>e<=.002?"#puerta":On[nt.findIndex(A=>e<=A+.002)]||"#fila-2",l9=()=>nt[On.indexOf(location.hash)]||lf,pI=document.createElement("div");pI.id="passageYear";pI.hidden=!0;pI.setAttribute("aria-hidden","true");T9.append(pI);var xP=[0,.16,.212,.278,.585,.674,.785,Le,1],j9=[0,-1,-1,1,1,-1,1,0],As=f9(O9,OP()),bI=aA("#explainPlay"),ln=document.createElement("span");ln.id="speaking";var QP=aA("#narration"),uo=aA("#listen"),It=aA("#stop"),yJ='<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="4" y="4" width="12" height="12" rx="2" fill="currentColor" stroke="none"/></svg>';It.hidden=!0;It.setAttribute("aria-label","Detener narraci\xF3n");It.title="Detener narraci\xF3n";It.innerHTML=aA("#explainEnd").innerHTML=yJ;QP.append(It);var et=document.createElement("div");et.className="segments";et.setAttribute("role","group");et.setAttribute("aria-label","Explicaci\xF3n");bI.before(et);et.append(bI,aA("#explainEnd"));et.after(ln);var MJ=ai.reduce((e,A)=>e+dI(A),0),tI=ai.indexOf("origenes"),nJ=ai.slice(tI).reduce((e,A)=>e+dI(A),0),mo=He,Tn=0;function JP(){let e=wi?Qi.paused?"paused":"playing":"ready",A=wi?(LI?dI(ai[Ci]):ai.slice(Ci).reduce((o,h)=>o+dI(h),0))-Qi.currentTime:mo?nJ:MJ,i=uo.querySelector("time"),I=Ff(Math.max(0,A));if(i.textContent!==I&&(i.textContent=I),QP.dataset.state===e&&e!=="ready")return;let s=aA("#originsPlay");s.textContent=wi?e==="paused"?"Continuar":"Pausar":"Escuchar la sala";let t=wi?Qi.paused?"Continuar":"Pausar":"Escuchar todo";QP.dataset.state=e,uo.querySelector("span").textContent=t,uo.setAttribute("aria-label",wi?t+" narraci\xF3n":t+" \xB7 "+I),uo.title=t,It.hidden=!wi}function N9(e,A){return e==="ondas"?A<bi.answer||A>=bi.question&&A<bi.rule||A>=bi.link&&A<bi.waves?"Brian CM":"Norah":A<DI[e].answer?"Brian CM":"Norah"}function $s(){JP();let e=wi&&(!LI||ai[Ci]===Oo),A=e?Qi.paused?"paused":"playing":"ready",I=A==="ready"?"Reproducir explicaci\xF3n":A==="playing"?"Pausar":"Continuar",s=Ff(e?Math.max(0,dI(ai[Ci])-Qi.currentTime):dI(Oo||"riemann"));(bI.dataset.state!==A||bI.getAttribute("aria-label")!==I)&&(bI.dataset.state=A,bI.querySelector("span").textContent=I,bI.setAttribute("aria-label",I),aA("#explainEnd").hidden=!e);let t=e?N9(ai[Ci],Qi.currentTime):"";ln.textContent!==t&&(ln.textContent=t);let o=bI.querySelector("time");o.textContent!==s&&(o.textContent=s),bI.style.setProperty("--played",e?Qi.currentTime/dI(ai[Ci]):0)}bI.onclick=()=>wi?wP():bf(ai.indexOf(Oo),!0);aA("#explainEnd").onclick=()=>Wi();aA("#copyHere").onclick=()=>copy(location.href.split("#")[0]+(location.hash&&location.hash!=="#sala"?location.hash:"#"+t8));var At=!1,vP=!1,Is=!1,wi=!1,Ci=-1,LI=!1,Yn=0,Zs=!1;function Wi(){wI=!1,At&&(At=!1,mI.follow(null)),wi=!1,qs=!1,Qi.pause(),Ci=-1,pn(),document.body.classList.remove("tour"),As.clear(),$s()}window.stopTour=Wi;var mI=e9(Wi,Ei.settle);Ac(()=>{Wi(),mI.stop()});function bf(e,A=!1){if(wi||(vP=!1),Re(),e<0||e>=ai.length)return;At&&(At=!1,mI.follow(null)),mI.stop(),As.clear(),wI=!1,qs=!1,Ci=e,wi=!0,LI=A,Zs=!1;let i=ai[e];A||(e===0&&history.replaceState(null,"","#riemann"),Yn=GI(),Tn=Se(),OI(!1),document.body.classList.add("tour")),A&&ki&&(i==="ondas"?d9():(i===t8&&(di.scrollTop=0),As.reset(i))),Qi.src=i==="ondas"?"assets/distancias-primos.mp3":"assets/guia-"+(DI[i].beats?"historia-":"")+i+".mp3",$s(),Qi.play().catch(I=>{I.name!=="AbortError"&&Ci===e&&($s(),flash("Toc\xE1 Continuar para seguir escuchando"))}),pn()}function EJ(){if(!wi||Qi.paused||!Number.isFinite(Qi.duration))return;let e=Qi.currentTime;if(LI){if(Ci===0&&!L8.matches){let n=.105*is(e/Qi.duration)*vI();window.scrollTo({top:n,behavior:"instant"})}ki&&As.follow(Oo,e,di,L8.matches);return}let A=xP[Ci]??1,i=ai[Ci]==="ondas"?3.55:ai[Ci]==="origenes"?1.55:5.6,I=L8.matches?0:Math.min(i,1.35+Math.abs(A-Yn)*12),s=I?is(e/I):1,t=Ci===0,o=t&&e>I?.109*is((e-I)/(Qi.duration-I)):Yn+(A-Yn)*s,h=ai[Ci],f=dn(h),y=Ci===tI&&Tn<.01?2.25:1.3,M=Ci<tI?0:L8.matches?f:Tn+(f-Tn)*is((e-I)/y);Ci>=tI&&Ei.lab.ready&&(vi=M);let g=Math.round(vI()*o+M*(df()-vI()));if(Math.abs(scrollY-g)>.6&&window.scrollTo({top:g,behavior:"instant"}),Ci>=tI){if(!Zs&&e>=I+y){if(Zs=!0,h==="origenes"){history.replaceState(null,"",uf(f));return}let n=Ei.sites.find(P=>P.historical&&P.id===(h==="dartmouth"?"imitacion":h)),E=n?.show?n.x:innerWidth*(n?.v.x<0?.75:.25);it(h,E,!1,!0,n?.show?jn[Ei.sites.indexOf(n)]:null),As.reset(h),history.replaceState(null,"","#"+h)}Zs&&ki&&As.follow(h,e,di,L8.matches);return}if(!Zs&&!t&&e>=I+.28){let n=ai[Ci],E=Ei.sites.find(R=>R.show&&R.id===n&&R.priority>0),P=E?.x??innerWidth*(j9[Ci]<0?.22:.78);if(E?.obj?.userData.zero&&(aA("#zero").value=E.obj.userData.zero),it(n,P,!1,!0,E?jn[Ei.sites.indexOf(E)]:null),history.replaceState(null,"","#"+n),Zs=!0,n==="ondas")return d9();As.reset(n)}Zs&&ki&&As.follow(ai[Ci],e,di,L8.matches)}function d9(){qn(),cancel(),At=!0;let e=aA("#waves"),A=0;for(let i=e;i&&i!==di;i=i.offsetParent)A+=i.offsetTop;di.scrollTo({top:Math.max(0,A-di.clientHeight*.38),behavior:"instant"}),aA("#pairs").value=0,waves()}function gJ(e){$P(e);let A=e<bi.question&&bi.cues.findLast(([I])=>I<=e),i=N9("ondas",e);mI.follow(e-bi.piano,A?A[1]:null,i,A?e-A[0]:null)}Qi.onplay=Qi.onpause=()=>{pn(),$s()};Qi.ontimeupdate=$s;Qi.onerror=()=>{wi&&(Wi(),flash("No se pudo cargar la explicaci\xF3n"))};Qi.onended=()=>{if(Ci===ai.length-1&&!LI){Wi(),vi=1,tt(1,!1),history.replaceState(null,"","#ruta-corta"),it("ruta-corta",innerWidth*.78,!1,!1);return}wi&&!LI&&Ci+1<ai.length?bf(Ci+1):Wi()};function wP(){Qi.paused?(qs=!1,Qi.play().catch(()=>flash("No se pudo reanudar el audio"))):Qi.pause()}It.onclick=()=>{Wi(),uo.focus({preventScroll:!0})};aA("#sharePage").onclick=async()=>{let e=document.querySelector('meta[property="og:url"]').content+(mo?uf(Se()):""),A=document.title;try{if(navigator.share){await navigator.share({title:A,url:e});return}}catch(i){if(i.name==="AbortError")return}copy(e)};uo.onclick=()=>{ss(!1),wi?wP():bf(mo||_s()?tI:0)};aA("#deskVisit").onclick=()=>{Wi(),tt(dn("logica"))};aA("#originsPlay").onclick=()=>wi?wP():bf(tI);aA("#narrate").onclick=()=>bf(0,!0);function LP(){!wi||LI||ki||(qs=!0,Qi.paused||Qi.pause(),$s())}addEventListener("wheel",e=>{!e.ctrlKey&&Math.abs(e.deltaY)>2&&!e.target.closest("#sunbox,dialog")&&LP()},{passive:!0});var u9=0;addEventListener("touchstart",e=>{u9=e.touches[0].clientY},{passive:!0});addEventListener("touchmove",e=>{Math.abs(e.touches[0].clientY-u9)>12&&!e.target.closest("button,a,input,dialog")&&LP()},{passive:!0});var jf=XP(Ei.sites,aP),jn=jf.buttons,wI=!1,vi=0,R8="",po=[];function Nn(){if(Ei.prepareFirst(),!po.length){He&&!aA("#folioList").childElementCount&&b9(),po.push(...Ei.sites.filter(e=>e.obj?.userData.laptop));for(let e of po){let A=aA("#"+e.id+" .nextread");A&&A.prepend(button(A,"Ver laptop",()=>un(e,!0)))}}}He||Nn();var st=document.createElement("div");st.id="detailBar";st.hidden=!0;T9.append(st);var yL=button(st,"\u2190 Volver al pasillo",()=>{wI=!1,Re(!0)}),F9=button(st,"Leer",()=>{let e=po.find(A=>A.id===R8);e&&aP(e,jn[Ei.sites.indexOf(e)])});function Re(e=!1){R8&&(R8="",st.hidden=!0,document.body.classList.remove("looking"),e&&history.pushState(null,"","#sala"))}function un(e,A){Wi(),OI(!1),ss(!1),R8=e.id;let i="laptop-"+R8;A?history.pushState(null,"","#"+i):window.scrollTo({top:vI()*{ceros:.264,zeta:.455,ondas:.583,archivo:.679,consecuencias:.778}[R8],behavior:"instant"}),document.body.classList.add("looking"),st.hidden=!1,F9.textContent=e.label+" \u2192",A&&F9.focus({preventScroll:!0})}addEventListener("wheel",()=>{wI=!1,Re(!0)},{passive:!0});addEventListener("touchmove",()=>{wI=!1,Re(!0)},{passive:!0});function GP(){wI||(Ei.lab.load(),tt(vi<lf-.01?lf:1),wI=!0,ss(!1))}function aP(e,A){if(Wi(),Re(),e.id==="origenes"&&!e.historical)return GP();e.id==="ceros"&&(aA("#zero").value=e.obj?.userData.zero||1),e.id==="ondas"&&(aA("#pairs").value=e.obj?.userData.pairs??0),it(e.id,e.x,!0,!1,A?.hidden?null:A)}y9(ai,()=>t8||R8||(mo?"origenes":"")||ai[xP.findLastIndex(e=>e<=GI()+.01)],()=>{Wi(),mI.stop(),ss(!1)});aA("#readerBody").addEventListener("pointerdown",e=>{wi&&!e.target.closest("#readingTools,#questions1950 button")&&e.target.closest("button,input,summary,canvas,a")&&Wi()});function b9(){for(let[e,{n:A}]of Kf.entries()){let i=document.createElement("a");i.setAttribute("aria-label","Hoja "+A);let I=document.createElement("canvas");I.width=96,I.height=132;let s=I.getContext("2d");s.imageSmoothingQuality="high",s.drawImage(Qn(e).image,0,0,96,132),I.setAttribute("aria-hidden","true"),i.append(I),i.dataset.index=e,i.id="hoja-"+A,i.href="#"+i.id,aA("#folioList").append(i)}}He||b9();var rP=Vo("#readerBody section");for(let[e,A]of rP.entries()){let i=document.createElement("div");i.className="nextread";let I=po.find(t=>t.id===A.id);I&&button(i,"Ver laptop",()=>un(I,!0));let s=rP[e+1];s?button(i,s.dataset.label+" \u2192",()=>{Wi(),s.id==="origenes"&&GI()>.84&&!L8.matches?(OI(!1),GP()):UP(s.id,!0)}):button(i,"Volver a la biblioteca \u2192",()=>{Wi(),OI(!1),history.pushState(null,"","#inicio"),ze(0)}),A.append(i)}function it(e,A=innerWidth*.75,i=!1,I=!1,s){let t=document.getElementById(e),o=t?.closest("section");if(!o)return;Re(),ki||(Y9=document.activeElement),hJ=A,i&&location.hash!=="#"+e&&history.pushState(null,"","#"+e),t8==="ondas"&&o.id!=="ondas"&&(cancel(),mI.stop()),t8==="turing"&&o.id!=="turing"&&halt(),ss(!1);let h=t8!==o.id;ki=!0,t8=o.id;let f=o.hasAttribute("data-silent");Oo=f?"":t8,et.hidden=f,di.classList.toggle("closing",f),$s(),document.body.classList.add("reading"),BP.hidden=di.hidden=!1,di.classList.toggle("left",A>innerWidth*.5),rP.forEach(M=>M.hidden=M!==o);for(let M=t;M&&M!==o;M=M.parentElement)M.tagName==="DETAILS"&&(M.open=!0);aA("#folioPreview").hidden=!0;for(let M of aA("#folioList").children)M.classList.toggle("current",M===t);if(t.parentElement===aA("#folioList")){let M=Number(t.dataset.index),g=Kf[M].n;factor(g);let n=aA("#folioPreview");n.hidden=!1,n.querySelector("canvas").getContext("2d").drawImage(Qn(M).image,0,0),n.querySelector("p").textContent=g+" es primo. Solo lo dividen exactamente 1 y "+g+"."}let y=versions.indexOf(t);if(o.id==="archivo"&&(metric=2,showEdition(Math.max(0,y))),charts(),di.scrollTop=0,t!==o){let M=t.parentElement===aA("#folioList")?t.parentElement.parentElement:t,g=()=>{if(!ki||t8!==o.id)return;let E=0;for(let P=M;P&&P!==di;P=P.offsetParent)E+=P.offsetTop;di.scrollTop=Math.max(0,E-(e==="partitura"?68:90))};g();let n=di.scrollTop;document.fonts.ready.then(()=>{di.scrollTop===n&&location.hash==="#"+e&&g()})}if(I||aA("#dismiss").focus({preventScroll:!0}),h&&!L8.matches){let M=di.getBoundingClientRect(),g=s?s.getBoundingClientRect().top+s.offsetHeight/2:innerHeight*.5,n=A-M.left-M.width*.5,E=g-M.top-M.height*.5;di.animate([{transform:"translate("+n+"px,"+E+"px) scale(.08) rotate(-3deg)",opacity:0,borderRadius:"55px"},{opacity:1,offset:.42},{transform:"none",opacity:1,borderRadius:"0"}],{duration:640,easing:"cubic-bezier(.17,.84,.23,1)"}),o.animate([{opacity:0,transform:"translateY(25px)"},{opacity:1,transform:"none"}],{duration:430,delay:165,fill:"backwards"})}}function OI(e=!0){if(e&&Wi(),!!ki){if(t8==="ondas"&&(cancel(),mI.stop(),qn()),t8==="turing"&&halt(),e&&history.pushState(null,"",t8==="ruta-corta"||ai.indexOf(t8)>=tI?uf(Math.max(lf,Se())):scrollY<10?"#inicio":"#sala"),ki=!1,t8="",Oo="",document.body.classList.remove("reading"),BP.hidden=!0,L8.matches)di.hidden=!0;else{let A=di.animate([{opacity:1},{opacity:0,transform:"translateX("+(di.classList.contains("left")?"-":"")+"9%) scale(.965)"}],{duration:230,easing:"ease-out"});A.onfinish=()=>{ki||(di.hidden=!0)}}Y9?.focus({preventScroll:!0})}}aA("#dismiss").onclick=BP.onclick=()=>OI();addEventListener("keydown",e=>{if(e.key==="Escape"&&!document.querySelector("dialog[open]")&&(wI=!1,Re(!0),OI(),ss(!1)),!document.querySelector("dialog[open]")){if(e.key==="Tab"&&ki){let A=Vo("#readerBody :is(button,a,input,summary)").filter(i=>i.getClientRects().length);e.shiftKey&&e.target===A[0]&&(A.at(-1).focus(),e.preventDefault()),!e.shiftKey&&e.target===A.at(-1)&&(A[0].focus(),e.preventDefault())}wi&&["ArrowUp","ArrowDown","PageDown","PageUp","Home","End"].includes(e.key)&&LP()}});function UP(e,A){let i=document.getElementById(e)?.closest("section"),I=i?.hasAttribute("data-silent")?tI:ai.indexOf(i?.id);if(I<1)return;let s=Kf.find(({n:h})=>e==="hoja-"+h);I>=ai.indexOf("origenes")&&Ei.lab.load();let t=s?GI():e==="partitura"?Le:xP[I]??1;I>=tI?tt(dn(e),!1):ze(t);let o=Ei.sites.find(h=>h.historical&&h.id===(e==="dartmouth"?"imitacion":e));it(e,innerWidth*(o?o.v.x<0?.75:.25:j9[I]<0?.25:.75),A)}function bn(){Wi();let e=location.hash.slice(1);for(let i of Vo("dialog[open]"))i.close();e.startsWith("laptop-")&&Nn();let A=po.find(i=>e==="laptop-"+i.id);if(A)return un(A,!1);if(Re(),e==="servidores"){OI(!1),ze(Le);return}if(_s()){OI(!1),tt(l9(),!1),Ei.lab.load().then(()=>{Ei.lab.failed&&_s()&&it("origenes",innerWidth*.75,!1)});return}if(e==="puerta"){OI(!1),ze(1);return}if(["inicio","riemann","sala",""].includes(e)){OI(!1),e!=="sala"?ze(0):GI()<.135&&ze(.18);return}UP(e,!1)}window.onhashchange=bn;document.addEventListener("click",e=>{let A=e.target.closest('a[href^="#"]');if(!A||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||A.target==="_blank")return;let i=A.hash;i&&(e.preventDefault(),location.hash!==i&&history.pushState(null,"",i),bn())});for(let e of[5,6])aA(e===5?"#five":"#six").onclick=()=>O9(e);var DP=Vo("[data-factor]");function p9(e){let A=Number(e.dataset.factor),i={6:[2,3],10:[2,5],12:[2,2,3]}[A];for(let I of DP)I.setAttribute("aria-pressed",String(I===e));aA("#factorPath").textContent=A+" = "+i.join(" \xD7 ")+". En la suma aparece 1/"+A*A+". Al multiplicar "+i.map(I=>"1/"+I*I).join(" \xD7 ")+" obten\xE9s la misma fracci\xF3n."+(A===12?" El 2 aparece dos veces, as\xED que su aporte es 1/4 \xD7 1/4 = 1/16.":"")}DP.forEach(e=>e.onclick=()=>p9(e));p9(DP[0]);function O9(e){aA("#five").setAttribute("aria-pressed",String(e===5)),aA("#six").setAttribute("aria-pressed",String(e===6)),aA("#example").textContent="example : 2 + 3 = "+e+" := by rfl",aA("#result").textContent=e===5?"Aceptada. Al calcular 2 + 3 queda 5 a ambos lados.":"Rechazada. A la izquierda queda 5 y a la derecha, 6. Los resultados son distintos.",aA("#result").animate([{opacity:0},{opacity:1}],{duration:420})}Vo('a[href^="https:"]').forEach(e=>{e.target="_blank",e.rel="noopener noreferrer"});function ze(e){window.scrollTo({top:e*vI(),behavior:TP||L8.matches?"instant":"smooth"})}aA("#enter").onclick=()=>{Wi(),history.pushState(null,"","#sala"),ze(.18)};var KP=[0,.18,.35,.57,.8,Le,1],GI=()=>es(scrollY/vI());function tt(e,A=!0){A&&history.pushState(null,"",uf(e)),window.scrollTo({top:vI()+(df()-vI())*e,behavior:TP||L8.matches?"instant":"smooth"})}aA("#forward").onclick=()=>{if(Wi(),Se()>.995)return UP("imitacion",!0);if(Se()>.005)return tt(nt.find(e=>e>Se()+.006)??1);if(GI()>.995)return GP();ze(KP.find(e=>e>GI()+.01)??1)};aA("#back").onclick=()=>{if(Wi(),Se()>.005)return tt(nt.findLast(e=>e<Se()-.006)??0);ze(KP.findLast(e=>e<GI()-.01)??0)};function pn(){let e=LI&&["logica","dartmouth"].includes(ai[Ci]),A=wi&&(!LI||e)&&!Qi.paused&&!vP,i=CP||A;i!==Is&&(Is=i,aA("#ambient").setAttribute("aria-pressed",String(i)),aA("#ambient").title=(i?"Desactivar":"Activar")+" sonido ambiente",hP(i).catch(()=>{Is=CP=!1,hP(!1),aA("#ambient").setAttribute("aria-pressed","false"),aA("#ambient").title="Activar sonido ambiente",flash("No se pudo iniciar el ambiente")}))}aA("#ambient").onclick=()=>{vP=Is,CP=!Is,pn()};function ss(e){aA("#sunbox").hidden=!e,aA("#time").setAttribute("aria-expanded",String(e))}aA("#time").onclick=()=>ss(aA("#sunbox").hidden);document.addEventListener("pointerdown",e=>{!aA("#sunbox").hidden&&!e.target.closest("#sunbox,#time")&&ss(!1)});aA("#hour").oninput=e=>Ws=+e.target.value/1200;aA("#auto").onclick=e=>{kn=!kn,e.target.textContent=kn?"Pausar ciclo":"Continuar ciclo"};var kP=0,FP=0,bo=null,Nf=aA("#scene");aA("#hall").addEventListener("pointermove",e=>{ki||e.pointerType!=="mouse"||e.buttons||(jf.aim(e.clientX,e.clientY),kP=es(e.clientX/innerWidth)-.5,FP=es(e.clientY/innerHeight)-.5,e.target===Nf&&(Nf.style.cursor=Ei.pick(e.clientX,e.clientY)?"pointer":"default"))});aA("#hall").addEventListener("pointerleave",()=>{jf.aim(null),kP=FP=0});Nf.onpointerdown=e=>{bo={x:e.clientX,y:e.clientY}};Nf.onpointerup=e=>{if(bo&&Math.hypot(e.clientX-bo.x,e.clientY-bo.y)<6){let A=Ei.pick(e.clientX,e.clientY);A?.obj?.userData.laptop&&!R8?un(A,!0):A&&(!R8||A.id===R8)?aP(A,jn[Ei.sites.indexOf(A)]):R8&&Re(!0)}bo=null};Nf.onpointercancel=()=>bo=null;aA("#solid").onclick=e=>e.target.textContent=Ei.solid()?"Ver materiales":"Ver geometr\xEDa";addEventListener("resize",()=>{charts(),Ei.size(),(t8==="ruta-corta"||t8==="dartmouth"||location.hash==="#fila-2")&&window.scrollTo({top:df(),behavior:"instant"})});var Kn=0,PJ=["El archivo","Las mesas","El pasillo","Los c\xE1lculos","La revisi\xF3n","Lean","Los or\xEDgenes"];function m9(e){if(requestAnimationFrame(m9),e-Kn<14)return;let A=Kn?(e-Kn)/1e3:0;Kn=e;let i=Math.min(.3,A);RP+=i,kn&&(Ws=(Ws+A/1200)%1);let I=Math.floor((Ws*12+6)*60);if(aA("#day").textContent=String(Math.floor(I/60)).padStart(2,"0")+":"+String(I%60).padStart(2,"0"),document.activeElement!==aA("#hour")&&(aA("#hour").value=Ws*1200),mI.playing&&ki&&t8==="ondas"&&!Is)return;if(At?Qi.paused||gJ(Qi.currentTime):EJ(),Ei.software&&(mI.playing||At)&&ki&&t8==="ondas"){Ei.soundFrame(RP,Is,!L8.matches);return}let s=GI(),t=is((vi>0?1:s)/.135);!ki&&_s()&&vi>.01&&s<.995&&scrollY<vI()-4&&history.replaceState(null,"","#sala");let o=R8?0:1-t;aA("#cover").style.opacity=o,aA("#wash").style.opacity=o,aA("#cover").style.visibility=o<.04?"hidden":"visible",aA("#mast").classList.toggle("away",s>.135),aA("#back").disabled=s<.001&&vi===0,aA("#here").textContent=wi&&!LI?["Riemann","Primos","Zeta","Ceros","Ondas","Revisi\xF3n","Divisores","Lean","Or\xEDgenes","Prueba","Llull","Turing","Neurona","Bombe","Juego"][Ci]:PJ[KP.findLastIndex(n=>n<=s+.012)];let h=L8.matches;wI&&(aA("#here").textContent="Los or\xEDgenes");let f=Se(),y=f>.998?1:f<.002?0:f;if(y>0&&(aA("#here").textContent=y<.436?"Or\xEDgenes":y<.493?"Demostrar":y<.58?"1308 \xB7 Discos":y<.684?"1936 \xB7 Cinta":y<.79?"1943 \xB7 L\xF3gica":y<.91?"1944 \xB7 Bombe":"1950 \xB7 Juego"),Ei.lab.failed&&y>.01&&!ki&&it("origenes",innerWidth*.75,!0),!Ei.lab.ready)vi=0;else if(h)vi=y;else if(qs||!(wi&&!LI&&Ci>=tI)){let n=y-vi;vi=Math.abs(n)<.001?y:vi+Math.sign(n)*Math.min(Math.abs(n),i*(vi<.33?.192:n<0?.255:.14))}if(mo!==vi>.31&&(mo=vi>.31,JP()),!ki&&!wi&&vi===y&&(y>0||_s()&&s<.995)){let n=s<.995?"#sala":uf(y);location.hash!==n&&history.replaceState(null,"",n)}let M=es((vi-.006)/.328);pI.hidden=M===0||M===1||ki,pI.hidden||(pI.textContent=String(Math.round(2026-752*is(es((M-.1)/.76)))),pI.style.setProperty("--sweep",String(100-M*100)+"%"),pI.style.setProperty("--push",String(.85+.22*M)),pI.style.opacity=Math.min(1,M*7,(1-M)*6));let g=ki?0:is((vi-.328)/.03)*(1-is((vi-.399)/.041));Fn.hidden=g<.01,Fn.style.opacity=g,Fn.style.translate="0 "+(1-g)*14+"px",aA("#wash").style.opacity=Math.max(o,g),Ei.lab.show.finished=location.hash==="#ruta-corta"||!aA("#gameAnswer").hidden&&vi>.91,fJ(vi,ki,wi&&!qs&&Ci>=tI?ai[Ci]:"",Qi.currentTime,h,wi&&Qi.paused&&!qs),Ei.frame(RP,vi>0?1:s,Ws,Is,!h,h?0:kP,h?0:FP,i,vi,R8,!R8&&!ki&&!wi&&jf.locked()),wI&&vi>=lf-.002&&(wI=!1),jf.layout(o,R8||vi>0&&vi<.433||ki,Ei.projectBoard)}history.scrollRestoration="manual";var TP=!0;location.hash&&bn();TP=!1;window.addEventListener("pageshow",e=>{e.persisted&&bn()});async function cJ(){let e=aA("#arrival");if(He&&(JP(),location.hash==="#pasillo-bombe"&&(Fn.hidden=!1,aA("#wash").style.opacity=1)),(_s()&&location.hash!=="#pasillo-bombe"||location.hash==="#puerta")&&(aA("#wash").style.opacity=0,aA("#cover").style.visibility="hidden"),He){if(await Ei.lab.load(),Ei.lab.failed)throw Error("Laboratorio no disponible");vi=_s()?l9():dn(location.hash.slice(1))}await Ei.texturesReady,performance.mark("textures-ready"),await new Promise(i=>requestAnimationFrame(i)),Ei.frame(0,GI(),Ws,!1,!L8.matches,0,0,0,vi,R8),await Ei.settle(),performance.mark(He?"origins-ready":"library-ready"),Ei.lab.start(),performance.mark("room-ready");let A=aA("#lens");if(!L8.matches){A.classList.add("focusing");let i=A.getAnimations({subtree:!0}),I=()=>i.forEach(s=>s.updatePlaybackRate(3));(GI()>0||wi)&&I(),window.addEventListener("scroll",I,{once:!0}),await Promise.allSettled(i.map(s=>s.finished)),window.removeEventListener("scroll",I)}e.remove(),A.classList.remove("waiting","focusing"),performance.mark("room-focused"),document.documentElement.classList.remove("origins-first","origins-door"),He&&(window.requestIdleCallback?requestIdleCallback(Nn,{timeout:850}):setTimeout(Nn,24)),requestAnimationFrame(m9)}cJ().catch(e=>{console.error(e),aA("#fallback").hidden=!1});})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
}).catch(e=>{console.error(e);window.loadIssue()})