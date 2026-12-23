// name, what it is and where, how it works, why it matters
const D={"m":["Motor",""],"s":["Agitator shaft",""],"i":["Impeller",""],"v":["Vessel",""],"e":["Top and bottom plates","Dished ends that close the vessel."],"med":["Sterile nutrient medium","The liquid culture medium in which the organisms grow."],"j":["Cooling jacket",""],"ci":["Cold-water inlet",""],"co":["Cold-water outlet",""],"do":["Oxygen concentration probe",""],"ph":["pH probe",""],"t":["Temperature probe",""],"g":["Sparger",""],"a":["Compressed air",""],"x":["Filtered waste gases",""],"pg":["Pressure gauge","Shows the pressure inside the vessel."],"af":["Antifoam",""],"ab":["Acid/base",""],"st":["Steam",""],"n":["Nutrient or inoculant","Sterile entry for nutrients or the starting culture."],"h":["Harvest pipe","Bottom outlet for collecting the fermented broth."],"l":["Support legs and base","Hold the vessel upright."]};
const $=id=>document.getElementById(id),box=$("view");
try{
const R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));box.appendChild(R.domElement);
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,1,.1,100);
S.add(new THREE.HemisphereLight(0xcfeaff,0x102040,.9));const L=new THREE.DirectionalLight(0xffffff,.8);L.position.set(4,6,5);S.add(L);
const P={},spin=new THREE.Group();S.add(spin);
function add(k,g,x,y,z,col,ex,par){
const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:col||0xbac8d6,metalness:.55,roughness:.35,side:2}));
m.position.set(x,y,z);m.userData={k,base:m.position.clone(),ex:new THREE.Vector3(...(ex||[0,0,0]))};(par||S).add(m);(P[k]=P[k]||[]).push(m);return m}
const cy=(r,h,o)=>new THREE.CylinderGeometry(r,r,h,32,1,o),bx=(a,b,c)=>new THREE.BoxGeometry(a,b,c),to=(r,t,a)=>new THREE.TorusGeometry(r,t,10,48,a);
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z),ST=0xc3ccd4;
function tube(k,pts,col,ex,r=.07){const c=new THREE.CurvePath();for(let i=1;i<pts.length;i++)c.add(new THREE.LineCurve3(V(...pts[i-1]),V(...pts[i])));add(k,new THREE.TubeGeometry(c,pts.length*20,r,10),0,0,0,col||ST,ex);for(const p of pts.slice(1,-1))add(k,new THREE.SphereGeometry(r*1.15,10,8),...p,col||ST,ex)}
const shell=(r,h)=>new THREE.CylinderGeometry(r,r,h,48,1,true,.85,6.2832-1.7);
add("v",shell(1.3,3),0,0,0,ST);add("j",shell(1.45,3),0,0,0,0x9aa7b3,[-3,0,0]);
for(const y of[1.5,-1.5])add("v",to(1.38,.08),0,y,0,ST).rotation.x=1.5708;
add("med",cy(1.25,2.55),0,-.22,0,0x1fa8e8);
const dome=new THREE.SphereGeometry(1.45,40,12,0,6.2832,0,1.5708);
add("e",dome,0,1.5,0,ST,[0,1.6,0]).scale.y=.38;
const d2=add("e",dome,0,-1.5,0,ST,[0,-1.2,0]);d2.scale.y=.3;d2.rotation.x=Math.PI;
add("m",cy(.3,.55),0,2.75,0,0x1d6fe0,[0,2,0]);add("m",cy(.22,.12),0,3.08,0,0x1d6fe0,[0,2,0]);add("m",cy(.16,.45),0,2.25,0,ST,[0,2,0]);
add("s",cy(.07,3.1),0,.6,0,ST,[0,.6,1.8],spin);
for(const y of[.6,-.17,-.87])for(const k of[-1,1]){add("i",bx(.3,.04,.06),k*.18,y,0,ST,[0,0,1.8],spin);const d=add("i",cy(.2,.07),k*.5,y,0,0xdbe2e8,[0,0,1.8],spin);d.scale.set(1.5,1,.8)}
add("g",cy(.09,1.6),0,-1.38,0,0xeef3f7,[0,-1.7,0]).rotation.z=1.5708;
tube("a",[[.75,-1.38,0],[.75,-1.8,.9],[2.4,-1.8,.9]],ST,[1.8,-1,0]);add("a",bx(.4,.36,.36),1.8,-1.8,.9,0xaab4be,[1.8,-1,0]);
const probe=(k,sx,y,col)=>{const ex=[sx*1.8,0,1];add(k,cy(.035,1.1),sx*1.45,y,.85,ST,ex).rotation.z=1.5708;add(k,cy(.075,.35),sx*.9,y,.85,col,ex).rotation.z=1.5708};
probe("do",-1,.25,0x222a33);probe("ph",1,.3,0x222a33);probe("t",1,-.12,0x222a33);
tube("n",[[-.75,1.9,.2],[-.75,2.25,.2],[-2,2.25,.2]],ST,[-1.6,1,0]);add("n",bx(.18,.1,.18),-1.8,2.42,.2,0x1d6fe0,[-1.6,1,0]);add("n",bx(.18,.1,.18),-1,2.42,.2,0x1d6fe0,[-1.6,1,0]);
tube("st",[[-1.15,2.25,.2],[-1.15,2.65,.2],[-1.7,2.65,.2]],ST,[-1.6,1.8,0]);add("st",bx(.24,.1,.2),-1.45,2.85,.2,0xd8322f,[-1.6,1.8,0]);
tube("st",[[0,-2.3,0],[-.75,-2.3,0]],ST,[-1.5,-1.4,0]);add("st",cy(.12,.22),-.6,-2.3,0,0xd8322f,[-1.5,-1.4,0]).rotation.z=1.5708;
const port=(k,sx,col)=>{const ex=[sx*1.4,1.8,0];tube(k,[[sx*.45,2,0],[sx*.5,2.45,0],[sx*.85,2.8,0]],ST,ex);add(k,cy(.14,.24),sx*.9,2.85,0,col,ex).rotation.z=-sx*.8};
port("af",-1,0x1d6fe0);port("ab",1,0x8a3fd1);
tube("x",[[.9,1.9,0],[1.35,2.15,0],[1.35,1.6,0],[2.5,1.6,0]],ST,[1.8,1,0]);add("x",bx(.42,.4,.4),2,1.6,0,0xaab4be,[1.8,1,0]);
tube("pg",[[1.3,2.15,0],[1.65,2.15,0],[1.65,2.5,0]],ST,[1.6,2,0],.05);add("pg",cy(.25,.1),1.65,2.65,0,0xffffff,[1.6,2,0]).rotation.x=1.5708;add("pg",bx(.03,.2,.02),1.68,2.7,.07,0xd8322f,[1.6,2,0]).rotation.z=-.7;
tube("co",[[1.45,1.15,0],[2,1.15,0],[2,.75,0]],ST,[2.2,0,0]);add("co",cy(.1,.16),2,.72,0,0x38d6f5,[2.2,0,0]);
tube("ci",[[-1.45,-1.15,0],[-1.8,-1.15,0]],ST,[-2.5,-.5,0]);add("ci",cy(.11,.18),-1.85,-1.15,0,0x1d6fe0,[-2.5,-.5,0]).rotation.z=1.5708;
tube("h",[[0,-1.9,0],[0,-2.85,0]],ST,[0,-2,0],.11);add("h",cy(.16,.12),0,-2.5,0,ST,[0,-2,0]);
for(const x of[-1.05,1.05])for(const z of[-.8,.8])add("l",cy(.1,1.45),x,-2.2,z,ST,[x,-1,z]);add("l",bx(2.7,.14,2.1),0,-2.99,0,0x6d747c,[0,-1.8,0]);
const lbl=document.createElement("div");lbl.id="lb";lbl.innerHTML='<svg></svg>';box.append(lbl);let labels=box.clientWidth>=600;
const Lb=[["af",-.9,2.85,0,0,5],["st",-1.6,2.65,.2,0,13],["n",-1.95,2.25,.2,0,21],["med",-1,.9,.7,0,32],["i",-.55,.6,0,0,41],["do",-1.6,.25,.85,0,50],["j",-1.45,-.35,0,0,60],["ci",-1.85,-1.15,0,0,70],["st",-.65,-2.3,0,0,81],["h",0,-2.8,0,0,91],["m",0,2.95,.3,1,4],["ab",.9,2.85,0,1,11],["pg",1.65,2.65,0,1,18],["x",2.4,1.6,0,1,27],["co",2,.75,0,1,38],["ph",1.6,.3,.85,1,49],["t",1.6,-.12,.85,1,59],["g",.6,-1.38,0,1,70],["a",2.3,-1.8,.9,1,82]].map(([k,x,y,z,side,row])=>{const t=document.createElement("button");t.textContent=D[k][0];t.onclick=()=>choose(k);t.style.top=row+"%";t.style[side?"right":"left"]="6px";lbl.append(t);const n=document.createElementNS("http://www.w3.org/2000/svg","line");lbl.firstChild.append(n);return{k,p:V(x,y,z),t,n,side}});
function drawLabels(){const on=labels&&!expl&&amt<.02;lbl.hidden=!on;if(!on)return;const w=box.clientWidth,h=box.clientHeight;C.updateMatrixWorld();for(const L of Lb){const q=L.p.clone().project(C),show=P[L.k][0].visible;L.t.hidden=!show;L.n.style.display=show?"":"none";L.n.setAttribute("x1",L.side?L.t.offsetLeft:L.t.offsetLeft+L.t.offsetWidth);L.n.setAttribute("y1",L.t.offsetTop+L.t.offsetHeight/2);L.n.setAttribute("x2",(q.x+1)/2*w);L.n.setAttribute("y2",(1-q.y)/2*h)}}
$("bl").setAttribute("aria-pressed",labels);$("bl").onclick=e=>{labels=!labels;e.currentTarget.setAttribute("aria-pressed",labels)};
const bub=[];for(let j=0;j<60;j++){const b=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),new THREE.MeshBasicMaterial({color:0xbdf3ff}));b.userData={r:.2+Math.random()*.8,a:Math.random()*7,y:Math.random()*2.7};S.add(b);bub.push(b)}
let th=0,ph=1.45,rad=12,tg=new THREE.Vector3(0,.2,0),sel=null,expl=false,amt=0,clear=false,run=false;
function paint(){for(const k in P)for(const m of P[k]){const M=m.material;M.emissive.setHex(k===sel?0x1b8fb0:0);
const see=k==="med"||(clear&&(k==="v"||k==="j"||k==="e"));M.transparent=see;M.opacity=see?(k==="med"?(k===sel?.5:.32):k===sel?.45:k==="e"?.3:.16):1;M.depthWrite=!see;M.needsUpdate=true}}
function choose(k){sel=k;paint();$("pick").value=k||"";const d=D[k];$("tag").textContent=d?d[0]:"Select a part";
note(k,d)}
function note(k,d){const n={v:"3.1",i:"3.2",s:"3.2",b:"3.3",g:"3.4",a:"3.4",j:"3.5",t:"3.5",ci:"3.5",co:"3.5",af:"3.8",ab:"3.6",st:"3.12",ph:"3.6",do:"3.7",f:"3.8",m:"3.9",q:"3.10",x:"3.11"}[k];let h=d?`<h2>${d[0]}</h2>`:"<p>Tap any part of the model, or choose it from the list.</p>";const t=n&&[...document.querySelectorAll(".notes h3")].find(e=>e.textContent.startsWith(n+" "));if(t){h="";for(let e=t;e&&(e===t||!/^H[23]$/.test(e.tagName));e=e.nextElementSibling)h+=e.outerHTML}else if(d)h+=`<p>${d[1]}</p>`;$("info").innerHTML=h}
$("pick").innerHTML='<option value="">Choose a component</option>'+Object.keys(D).map(k=>`<option value="${k}">${D[k][0]}</option>`).join("");
$("pick").onchange=e=>choose(e.target.value||null);
const tog=(id,f)=>$(id).onclick=e=>e.target.setAttribute("aria-pressed",f());
tog("bx",()=>{expl=!expl;rad=expl?18:12;return expl});
tog("bt",()=>{clear=!clear;paint();return clear});
tog("br",()=>{run=!run;return run});
$("bf").onclick=()=>{th=0;ph=1.5708};$("bp").onclick=()=>{th=0;ph=.05};
$("bh").onclick=()=>{if(sel)P[sel].forEach(m=>m.visible=false)};
$("bz").onclick=()=>{th=0;ph=1.45;tg.set(0,.2,0);expl=false;rad=12;clear=false;run=false;for(const k in P)P[k].forEach(m=>m.visible=true);$("bx").setAttribute("aria-pressed",false);$("bt").setAttribute("aria-pressed",false);$("br").setAttribute("aria-pressed",false);choose(null)};
const el=R.domElement,pts=new Map();let moved=0,btn=0;const ray=new THREE.Raycaster();
const zoom=f=>rad=Math.max(4,Math.min(25,rad*f));
function pan(dx,dy){const r=new THREE.Vector3().setFromMatrixColumn(C.matrix,0),u=new THREE.Vector3().setFromMatrixColumn(C.matrix,1);tg.addScaledVector(r,-dx*rad*.0012).addScaledVector(u,dy*rad*.0012)}
el.oncontextmenu=e=>e.preventDefault();
el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);if(!pts.size)moved=0;pts.set(e.pointerId,[e.clientX,e.clientY]);btn=e.button};
el.onpointermove=e=>{const o=pts.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];moved+=Math.abs(dx)+Math.abs(dy);
if(pts.size===1){if(btn===2)pan(dx,dy);else{th-=dx*.008;ph=Math.max(.05,Math.min(3.1,ph-dy*.008))}}
else{const q=[...pts].find(p=>p[0]!==e.pointerId)[1],was=Math.hypot(o[0]-q[0],o[1]-q[1]),now=Math.hypot(e.clientX-q[0],e.clientY-q[1]);if(now)zoom(was/now);pan(dx/2,dy/2);moved+=9}
pts.set(e.pointerId,[e.clientX,e.clientY])};
el.onpointerup=e=>{pts.delete(e.pointerId);if(moved<8&&btn===0){const r=el.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},C);
const hits=ray.intersectObjects(Object.values(P).flat().filter(m=>m.visible));const h=hits.find(h=>!h.object.material.transparent)||hits[0];if(h)choose(h.object.userData.k)}};
el.onpointercancel=e=>pts.delete(e.pointerId);
el.addEventListener("wheel",e=>{e.preventDefault();zoom(e.deltaY>0?1.08:.93)},{passive:false});
const size=()=>{const w=box.clientWidth,h=box.clientHeight;R.setSize(w,h);C.aspect=w/h;C.fov=w<h?52:40;C.updateProjectionMatrix()};addEventListener("resize",size);size();paint();
(function loop(){requestAnimationFrame(loop);amt+=((expl?1:0)-amt)*.08;
for(const k in P)for(const m of P[k])m.position.copy(m.userData.base).addScaledVector(m.userData.ex,amt);
// shaft group spins only when assembled so exploded parts stay put
if(run&&!expl&&amt<.02)spin.rotation.y+=.06;else if(expl)spin.rotation.y=0;
for(const b of bub){const u=b.userData;b.visible=!expl;u.y=(u.y+(run?.018:0))%2.3;u.a+=run?.02:0;b.position.set(Math.cos(u.a)*u.r,-1.3+u.y,Math.sin(u.a)*u.r)}
C.position.set(tg.x+rad*Math.sin(ph)*Math.sin(th),tg.y+rad*Math.cos(ph),tg.z+rad*Math.sin(ph)*Math.cos(th));C.lookAt(tg);R.render(S,C);drawLabels()})();
}catch(err){box.textContent="The 3D view could not start. Check your connection and that WebGL is enabled, then reload."}
;
(function(){
const r=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`,p=d=>`<path d="${d}"/>`,o=(a,n=4)=>a.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${n}" stroke="#3dff8b"/>`).join("");
const grid=(y,g)=>{const a=[];for(let i=0;i<4;i++)for(let j=0;j<5;j++)a.push([48+j*16+(i%2)*4,y+i*g]);return a};
const T=[
["Stirred tank",r(40,30,90,130)+p("M85 12V125M65 80H105M65 125H105M65 148H105M48 45V145M122 45V145")+o([[70,138],[95,135],[105,105],[62,100]]),["Motor shaft","Impeller","Sparger"],[20,80,148],"Mechanical impellers mix the broth while a sparger supplies air.","Flexible, good oxygen transfer.","High power use and shear.","Antibiotics, enzymes, organic acids."],
["Bubble column",r(55,10,60,160)+p("M62 155H108")+o([[70,140],[95,120],[80,95],[100,70],[72,50],[90,30]]),["Gas outlet","Rising bubbles","Gas distributor"],[20,80,155],"Gas rising from a distributor mixes the liquid; there is no impeller.","Simple, low shear and cost.","Poor mixing of viscous broths, foaming.","Baker's yeast, beer, vinegar."],
["Airlift",r(45,10,80,160)+p("M68 45V140M102 45V140M85 135V60M80 68L85 60L90 68M56 60V135M51 127L56 135L61 127M75 158H95"),["Gas separator","Riser inside draft tube","Downcomer and air inlet"],[25,90,150],"Aerated liquid rises in the riser and denser liquid sinks in the downcomer. Internal-loop types use a draft tube; external-loop types use a separate pipe.","Gentle, defined circulation.","Needs enough air and height.","Single-cell protein, plant cell culture."],
["Packed bed",r(40,20,90,145)+o(grid(65,22),8)+p("M85 180V165M85 20V4"),["Product outlet","Immobilised cells","Nutrient inlet"],[10,95,175],"Medium flows through a fixed bed of support particles carrying cells.","High cell density, continuous use.","Clogging and poor oxygen transfer.","Immobilised enzymes, wastewater treatment."],
["Fluidized bed",r(40,20,90,145)+o(grid(70,26))+p("M85 180V150M78 160L85 150L92 160M85 20V4"),["Outlet","Suspended particles","Liquid inlet"],[10,105,175],"Upward flow suspends particles carrying immobilised cells.","Good mass transfer, little clogging.","Particle wear and washout.","Wastewater treatment, ethanol."],
["Photobioreactor",p("M20 60H115a16 16 0 010 32H45a16 16 0 000 32H130")+o([[55,60],[90,92],[75,124]])+`<circle cx="70" cy="25" r="13" fill="#e8ff7a"/>`,["Light source","Transparent tube","Algal cells"],[25,70,124],"Algae circulate through clear tubes or panels, using light and CO₂.","Controlled, high biomass.","Costly; light shading and fouling.","Spirulina, pigments, biofuel research."],
["Solid-state",p("M30 35H120M30 60H120M30 85H120")+o([[45,28],[70,53],[100,78]])+`<ellipse cx="75" cy="140" rx="50" ry="24"/>`+p("M40 150Q75 135 110 150"),["Trays","Moist substrate","Rotating drum"],[35,85,140],"Fungi grow on moist solids with little free water, in trays, rotating drums or aerated packed beds.","Low water use and cheap substrates.","Heat removal and monitoring are difficult.","Enzymes, mushroom spawn, biofertilisers."]];
document.getElementById("types").innerHTML=T.map(([n,s,l,y,w,a,d,u])=>`<article class="panel type"><figure><svg viewBox="0 0 270 190" role="img" aria-label="${n} fermentor diagram"><g fill="none" stroke="#fff" stroke-width="2">${s}</g><g fill="#3dff8b" font-size="11">${l.map((t,i)=>`<text x="140" y="${y[i]}">${t}</text>`).join("")}</g></svg></figure><div>${document.querySelectorAll("template.tn")[T.findIndex(t=>t[0]===n)].innerHTML}</div></article>`).join("");
const $=i=>document.getElementById(i),still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const main=document.querySelector("main");main.inert=true;
$("no").onclick=()=>$("why").textContent="You need to accept the terms to enter the website.";
const enter=fx=>{$("terms").remove();main.inert=false;if(fx&&!still)setInterval(()=>{document.body.classList.add("glitch");setTimeout(()=>document.body.classList.remove("glitch"),1200)},60000)};
$("ok").onclick=()=>enter(true);
})();
;
(function(){
const main=document.querySelector("main"),el=(t,h)=>{const e=document.createElement(t);e.innerHTML=h;return e};
const bar=el("div",'<span aria-live="polite">Parts unlocked: 0. Tap the model to start 👇</span><progress value="0" max="22" aria-label="Parts unlocked"></progress>');bar.id="xp";main.prepend(bar);
const seen=new Set(),tag=document.getElementById("tag");
new MutationObserver(()=>{const n=tag.textContent;if(n==="Select a part")return;seen.add(n);bar.querySelector("progress").value=seen.size;bar.querySelector("span").textContent=seen.size>=22?"All 22 parts unlocked. You ate that 🏆":`Parts unlocked: ${seen.size}/22 🔓`}).observe(tag,{childList:true});
const box=document.getElementById("types"),cards=[...box.children],row=el("div","");row.className="row";box.before(row);
const show=i=>{cards.forEach((c,j)=>{c.hidden=j!==i;c.style.display=j===i?"":"none"});cards[i].classList.add("pop");[...row.children].forEach((b,j)=>b.setAttribute("aria-pressed",j===i))};
cards.forEach((c,i)=>{const b=el("button",c.querySelector("h2").textContent);b.onclick=()=>show(i);row.append(b)});show(0);
const Q=[["Which part breaks air into tiny bubbles?",["Rushton impeller","Pressure gauge","Sampling port"]],["What stops the broth from forming a vortex?",["Baffles","Cooling jacket","pH probe"]],["Which type mixes using only rising gas in an open column?",["Bubble column","Stirred tank","Packed bed"]],["Which type has a riser and a downcomer?",["Airlift","Solid-state","Packed bed"]],["Which type needs light?",["Photobioreactor","Fluidized bed","Stirred tank"]],["In OTR = kLa (C* − CL), what is C*?",["Saturation oxygen concentration","Cell concentration","Carbon dioxide level"]]];
const quiz=el("section",'<h2>Vibe check quiz 🎯</h2><div id="quiz" class="panel"></div>');main.append(quiz);
const z=quiz.querySelector("#quiz");let n=0,score=0;
function ask(){z.innerHTML="";z.classList.remove("pop");void z.offsetWidth;z.classList.add("pop");
if(n===Q.length){z.append(el("h3",`Score: ${score}/${Q.length} ${score===Q.length?"Main character energy 👑":"Run it back, you got this 💪"}`));const b=el("button","Play again");b.onclick=()=>{n=score=0;ask()};z.append(b);return}
const [q,a]=Q[n];z.append(el("h3",`${n+1}/${Q.length}. ${q}`));const out=el("p","");out.setAttribute("aria-live","polite");
[...a].sort(()=>Math.random()-.5).forEach(t=>{const b=el("button",t);b.onclick=()=>{const ok=t===a[0];if(ok)score++;out.textContent=ok?"W answer ✅":`Not quite ❌ It's ${a[0]}.`;z.querySelectorAll("button").forEach(x=>x.disabled=true);const nx=el("button","Next");nx.onclick=()=>{n++;ask()};z.append(nx)};z.append(b)});z.append(out)}
ask();
})();
;
(function(){
const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
let c,hum,on=true;
const btn=document.createElement("button");btn.id="snd";btn.textContent="🔊 Sound on";document.body.append(btn);
function init(){if(!c){c=new A();const o=c.createOscillator(),f=c.createBiquadFilter();hum=c.createGain();o.type="sawtooth";o.frequency.value=55;f.type="lowpass";f.frequency.value=180;hum.gain.value=0;o.connect(f).connect(hum).connect(c.destination);o.start()}if(c.state==="suspended")c.resume()}
function tone(type,f1,f2,dur,vol,delay=0){if(!c||!on)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+delay;o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(c.destination);o.start(t);o.stop(t+dur)}
window.zap=()=>{for(let i=0;i<14;i++)tone(i%2?"square":"sawtooth",60+Math.random()*2400,40+Math.random()*600,.05,.07,i*.045);tone("sine",900,35,.7,.18)};
addEventListener("click",e=>{init();if(e.target.closest("button")&&e.target!==btn){tone("sine",520,1250,.09,.12);tone("triangle",1300,900,.18,.05,.06)}},true);
btn.onclick=()=>{on=!on;btn.textContent=on?"🔊 Sound on":"🔇 Sound off"};
setInterval(()=>{if(!c)return;const mix=on&&!document.hidden&&document.getElementById("br").getAttribute("aria-pressed")==="true";hum.gain.setTargetAtTime(mix?.09:0,c.currentTime,.2);if(mix)for(let i=0;i<2;i++){const f=180+Math.random()*420;tone("sine",f,f*2.6,.07,.09,Math.random()*.12)}},130);
})();
;
(function(){const I=["assets/stirred-tank.jpg","assets/bubble-column.jpg","assets/airlift.jpg","assets/packed-bed.jpg","assets/fluidized-bed.jpg","assets/photobioreactor.jpg","assets/solid-state.jpg"];document.querySelectorAll("#types article figure").forEach((f,i)=>{const n=document.querySelectorAll("#types article h2")[i].textContent;f.innerHTML=`<img class="ref" src="${I[i]}" alt="Reference picture: ${n}">`})})();
(function(){
const box0=document.getElementById("types");if(!box0||!window.THREE)return;
const T3=THREE,cards=[...box0.querySelectorAll("article")],chips=[...box0.previousElementSibling.children];
const stage=document.createElement("div");stage.className="stage";stage.innerHTML='<span class="nm">Drag to rotate, pinch or scroll to zoom</span>';
const keys=document.createElement("div");keys.className="row";
let R;try{R=new T3.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
R.setPixelRatio(Math.min(devicePixelRatio,2));stage.prepend(R.domElement);
const C=new T3.PerspectiveCamera(40,1,.1,200),ST=0xc8d0d6,DK=0x4b545c,BL=0x2f6fd0,RD=0xc0473f,YL=0xd9b640,V=(x,y,z=0)=>new T3.Vector3(x,y,z);
let S,G,M,moving,th,ph,rad,mid,sel;
function mat(n,col,a){const k=n+col+(a||"");if(!M[k]){M[k]=new T3.MeshStandardMaterial({color:col,metalness:.4,roughness:.38,side:2,transparent:!!a,opacity:a||1,depthWrite:!a});M[k].userData.n=n}return M[k]}
function put(n,geo,p,col=ST,a,rot){const m=new T3.Mesh(geo,mat(n,col,a));m.position.set(...p);if(rot)m.rotation.set(...rot);m.userData.n=n;G.add(m);return m}
const cyl=(n,r,h,p,col,a,rot,open)=>put(n,new T3.CylinderGeometry(r,r,h,32,1,!!open),p,col,a,rot);
const cut=(n,r,h,p,col)=>put(n,new T3.CylinderGeometry(r,r,h,48,1,true,.9,6.2832-1.8),p,col);
const bx=(n,w,h,d,p,col,a,rot)=>put(n,new T3.BoxGeometry(w,h,d),p,col,a,rot);
const ball=(n,r,p,col,a)=>put(n,new T3.SphereGeometry(r,14,10),p,col,a);
const ring=(n,r,t,p,col,rot=[1.5708,0,0],arc)=>put(n,new T3.TorusGeometry(r,t,10,40,arc),p,col,0,rot);
function dome(n,r,y,up,col=ST,x=0){const m=put(n,new T3.SphereGeometry(r,40,12,0,6.2832,0,1.5708),[x,y,0],col);m.scale.y=up*.45;return m}
function pipe(n,pts,r=.09,col=ST,a){for(let i=1;i<pts.length;i++){const p=V(...pts[i-1]),q=V(...pts[i]),d=q.clone().sub(p),m=cyl(n,r,d.length(),p.clone().add(q).multiplyScalar(.5).toArray(),col,a);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())}pts.slice(1,-1).forEach(p=>ball(n,r,p,col,a))}
function flow(n,count,col,size,fn,geo){const g=geo||new T3.SphereGeometry(size,8,6);for(let i=0;i<count;i++){const m=put(n,g,[0,0,0],col),s=[Math.random(),Math.random(),Math.random()];moving.push(t=>fn(m,s,t))}}
const rise=(x0,r,y0,h,v)=>(m,s,t)=>{const a=s[0]*6.283,q=Math.sqrt(s[1])*r;m.position.set(x0+Math.cos(a)*q,y0+((s[2]*h+t*v*(.7+s[1]))%h),Math.sin(a)*q)};
const gauge=(x,y,z=0)=>{cyl("Pressure gauge",.22,.1,[x,y,z],0xffffff,0,[1.5708,0,0]);ring("Pressure gauge",.22,.035,[x,y,z],DK,[0,0,0])};
const legs=(x,z,y,h)=>{for(const a of[-x,x])for(const b of[-z,z])cyl("Support legs",.08,h,[a,y,b])};
const BUILD=[
()=>{ // stirred tank
cut("Cooling jacket",1.6,2.7,[0,-.35,0],0x5b8fc4);cut("Vessel",1.3,3,[0,-.2,0]);cyl("Culture broth",1.26,2.5,[0,-.45,0],0xd08a1c,.35);
dome("Vessel base",1.3,-1.7,-1);ring("Top flange",1.35,.1,[0,1.3,0]);const d=put("Top plate",new T3.SphereGeometry(1.32,40,10,.0+2.3,4.82,0,1.5708),[0,1.35,0]);d.scale.y=.4;
cyl("Shaft",.08,4,[0,.75,0]);cyl("Motor",.34,.7,[0,3.05,0],0x77708f);for(let y=2.8;y<3.4;y+=.14)ring("Motor",.35,.025,[0,y,0],0x77708f);bx("Motor",.2,.35,.25,[.4,3.05,0],0x77708f);
cyl("Sterile seal",.3,.25,[0,1.95,0],RD);
for(const y of[.35,-.45,-1.15]){cyl("Impeller",.2,.22,[0,y,0]);for(let i=0;i<6;i++){const a=i*1.047;bx("Impeller",.45,.3,.05,[Math.cos(a)*.6,y,Math.sin(a)*.6],0x9a8f7a,0,[0,-a,0]);pipe("Impeller",[[0,y,0],[Math.cos(a)*.4,y,Math.sin(a)*.4]],.04)}}
ring("Sparger",1,.07,[0,-1.55,0]);pipe("Sterile air",[[.9,-1.55,.4],[.9,-2.3,.4],[2.2,-2.3,.4]]);
pipe("Cooling water in",[[-1.55,-1.35,0],[-2.2,-1.35,0]],.11,0x5b8fc4);pipe("Cooling water out",[[1.55,.6,0],[2,.6,0],[2,0,0]],.11,0x5b8fc4);
pipe("Steam inlet",[[-.85,1.7,0],[-.85,2.8,0],[-1.9,2.8,0]],.08,YL);ring("Viewing port",.3,.07,[-.6,1.82,.65],RD,[1.1,0,0]);
cyl("Acid-base reservoir",.2,.55,[.55,2.35,0],0xdfeaf0,.7);pipe("Acid-base reservoir",[[.55,1.6,0],[.55,2.1,0]],.05);bx("pH controller",.75,.45,.18,[1.15,3.15,0],DK);bx("pH controller",.45,.18,.02,[1.15,3.2,.11],0x9fc9a0);pipe("pH controller",[[.55,2.62,0],[.55,3.1,0],[.8,3.15,0]],.03,DK);
pipe("Exhaust pipe",[[1,1.65,0],[1,2.3,0],[2,2.3,0],[2,1.75,0]]);cyl("Exhaust filter",.3,.14,[2,1.65,0],0xf2f2f2);
pipe("Harvest outlet",[[0,-2.1,0],[0,-2.9,0]],.13);ball("Harvest valve",.2,[0,-2.45,0]);pipe("Steam inlet",[[-1,-2.45,0],[-.2,-2.45,0]],.08,YL);ball("Harvest valve",.13,[-.25,-2.45,.1],RD);
flow("Air bubbles",70,0xfff0c0,.03,rise(0,1,-1.5,2.2,.8))},
()=>{ // bubble column
cut("Column",.95,5,[0,0,0]);cyl("Culture medium",.91,4,[0,-.45,0],0x2b86b5,.35);dome("Top dome",.95,2.5,1);for(const y of[2.5,-2.5])ring("Flange",1,.1,[0,y,0]);dome("Base",.95,-2.5,-1);
pipe("Gas outlet",[[0,2.9,0],[0,3.7,0]],.14);ring("Gas outlet",.22,.05,[0,3.3,0]);pipe("Pressure gauge",[[-.6,2.8,0],[-.6,3.15,0]],.05);gauge(-.6,3.35);cyl("Top port",.15,.2,[.55,2.9,0]);
pipe("Liquid inlet",[[.35,1.55,0],[.65,1.9,0],[1.9,1.9,0]],.11);ball("Liquid inlet valve",.2,[1.45,1.9,0]);bx("Liquid inlet valve",.5,.05,.08,[1.6,2.2,0],DK);
pipe("Liquid outlet",[[.9,-1.7,0],[1.9,-1.7,0]],.11);ball("Liquid outlet valve",.2,[1.45,-1.7,0]);bx("Liquid outlet valve",.5,.05,.08,[1.6,-1.4,0],DK);
cyl("Sparger",.7,.1,[0,-2.15,0]);for(let i=0;i<19;i++){const a=i*2.4,q=.14*Math.sqrt(i);cyl("Sparger",.04,.02,[Math.cos(a)*q,-2.09,Math.sin(a)*q],DK)}
pipe("Gas inlet",[[-.7,-2.15,0],[-1.3,-2.15,0]]);pipe("Gas inlet",[[-1.3,-2.15,0],[-2,-2.15,0]],.12,YL);legs(.65,.65,-3.3,1.3);
flow("Rising gas bubbles",150,0xe6f7ff,.028,rise(0,.65,-2,3.5,1.1))},
()=>{ // airlift
for(const[x,ext]of[[-2,0],[2,1]]){const n=ext?" (external loop)":" (internal loop)";
cut("Vessel"+n,.95,4.2,[x,0,0]);cyl("Culture medium",.9,3.5,[x,-.3,0],0x3f8fb8,.32);dome("Vessel"+n,.95,-2.1,-1,ST,x);cyl("Lid",1.15,.2,[x,2.2,0]);for(let i=0;i<10;i++)cyl("Lid",.06,.14,[x+Math.cos(i*.628),2.36,Math.sin(i*.628)]);
pipe("Exhaust gas outlet",[[x,2.3,0],[x,3.1,0]],.17);
put("Sparger",new T3.CylinderGeometry(.3,.07,.3,24),[x,-2.05,0]);pipe("Air inlet",[[x,-2.2,0],[x,-3,0],[x-1.3,-3,0]]);ring("Air valve",.16,.04,[x-.75,-2.65,0],BL);pipe("Air valve",[[x-.75,-3,0],[x-.75,-2.65,0]],.04);gauge(x+.7,-2.8,.2);
for(const s of[-1,1]){pipe("Stand",[[x+s,-1.2,0],[x+s,-3.4,0]],.1,0x9aa3aa);}bx("Stand",2.3,.16,1.2,[x,-3.45,0],0x9aa3aa);
if(ext){pipe("External draft tube",[[x+.9,1.55,0],[x+1.7,1,0],[x+1.7,-1.1,0],[x+1.35,-1.45,0],[x+.9,-1.45,0]],.2,0x9fc4d8)}else cyl("Internal draft tube",.42,2.7,[x,-.25,0],0xeef6fa,.45,0,true);
flow("Air bubbles",70,0xf0fbff,.03,rise(x,.32,-1.9,3.2,1.2));
flow("Liquid circulation",16,0x0b4f7a,.05,(m,s,t)=>{const k=(s[0]+t*.25)%1,side=s[1]<.5?-1:1;if(ext){m.position.set(x+1.7,1-k*2.1,0)}else m.position.set(x+side*.68,1.1-k*2.7,.2)})}},
()=>{ // packed bed
cut("Glass column",1.25,4.4,[0,0,0],0xbfd8e4);M["Glass column"+0xbfd8e4].opacity=.55;M["Glass column"+0xbfd8e4].transparent=true;
for(const y of[2.3,-2.2]){ring("Flange",1.3,.13,[0,y,0]);for(let i=0;i<8;i++)ball("Flange",.09,[Math.cos(i*.785)*1.35,y+.16,Math.sin(i*.785)*1.35])}
for(const a of[0,2.09,4.19])bx("Top plate",2.6,.16,.45,[0,2.42,0],ST,0,[0,a,0]);
cyl("Culture medium",1.2,1,[0,1.2,0],0xd98a55,.35);cyl("Bottom plenum",1.18,.8,[0,-2.2,0],0xc9713c,.55);dome("Bottom plenum",1.25,-2.55,-1);
pipe("Central medium inlet tube",[[0,3.4,0],[0,-2.3,0]],.13);pipe("Medium out",[[-.6,.9,0],[-.6,3.1,0]],.11);
for(const[y,n]of[[.75,"Perforated top disk"],[-1.75,"Perforated bottom disk"]]){cyl(n,1.18,.08,[0,y,0]);for(let i=1;i<34;i++){const a=i*2.4,q=.19*Math.sqrt(i);cyl(n,.05,.02,[Math.cos(a)*q,y+.05,Math.sin(a)*q],DK)}}
const bead=new T3.SphereGeometry(.14,10,8);for(let y=-1.57,l=0;y<.65;y+=.24,l++)for(const[r,c]of[[1.03,23],[.75,17],[.45,10]])for(let i=0;i<c;i++){const a=(i+l*.5)/c*6.283;if(Math.cos(a)<.93)put("Macroporous carriers (fixed bed)",bead,[Math.sin(a)*r,y,Math.cos(a)*r],0xe6dcc6)}
pipe("Drain valve",[[-.5,-2.9,.3],[-.8,-3.3,.6],[-1.3,-3.3,.9]]);for(const a of[1.05,3.14,5.24]){const x=Math.sin(a)*1.35,z=Math.cos(a)*1.35;pipe("Stand",[[x,-2.3,z],[x,-3.7,z]],.1);pipe("Stand",[[x,-3.7,z],[Math.sin(a+2.09)*1.35,-3.7,Math.cos(a+2.09)*1.35]],.1)}
flow("Upward medium flow",40,0xa8481c,.04,rise(0,1,-2.3,3.6,.6))},
()=>{ // fluidized bed
cut("Vessel",1.25,4,[0,0,0]);dome("Top dome",1.25,2,1);dome("Base",1.25,-2,-1);ring("Flange",1.3,.1,[0,1.8,0]);
pipe("Gas outlet",[[0,2.5,0],[0,3.4,0]],.25);pipe("Solid inlet",[[-2.3,2,0],[-1,.8,0]],.25);pipe("Solid outlet",[[1.1,.6,0],[2.4,-.7,0]],.25);pipe("Gas inlet",[[-2.3,-1.75,0],[-1.1,-1.75,0]],.25);
cyl("Liquid",1.2,2.5,[0,-.2,0],0x8fb4c4,.3);cyl("Distributor",1.22,.1,[0,-1.45,0],0x8aa878);for(let i=1;i<45;i++){const a=i*2.4,q=.17*Math.sqrt(i);cyl("Distributor",.05,.02,[Math.cos(a)*q,-1.39,Math.sin(a)*q],DK)}
for(const a of[1.05,3.14,5.24]){const x=Math.sin(a)*1.3,z=Math.cos(a)*1.3;pipe("Support legs",[[x,-1.8,z],[x,-3.4,z]],.12)}ring("Support legs",1.3,.07,[0,-3,0]);
flow("Solid particles (immobilised cells)",55,0xe4e0d8,0,(m,s,t)=>{const a=s[0]*6.283,q=Math.sqrt(s[1])*1.05;m.position.set(Math.cos(a)*q,-1.2+s[2]*2.1+Math.sin(t*2+s[0]*20)*.18,Math.sin(a)*q);m.rotation.set(t+s[0]*6,t,0)},new T3.OctahedronGeometry(.13));
flow("Gas bubbles",80,0xf2fdff,.045,rise(0,1.05,-1.35,2.9,.9))},
()=>{ // photobioreactor
for(const x of[-2.3,1.6])for(const z of[-1,1]){pipe("Support frame",[[x,-2.8,z],[x,2.4,z]],.07,0xaab2b8);}
for(const y of[2.4,-2.6]){for(const z of[-1,1])pipe("Support frame",[[-2.3,y,z],[2.9,y,z]],.07,0xaab2b8);for(const x of[-2.3,1.6,2.9])pipe("Support frame",[[x,y>0?y:-2.6,-1],[x,y>0?y:-2.6,1]],.07,0xaab2b8)}
for(let i=0;i<8;i++){const y=1.95-i*.55;for(const z of[-.75,.75]){cyl("Glass tubes (algae culture)",.19,3.9,[-.35,y,z],0x5f9e22,.82,[0,0,1.5708]);for(const x of[-2.3,1.6])ring("Tube couplings",.2,.04,[x,y,z],ST,[0,1.5708,0])}}
for(let i=0;i<8;i+=2){const y=1.95-i*.55-.275;for(const z of[-.75,.75]){ring("U-bend connectors",.275,.17,[-2.35,y,z],0x8fbf55,[0,0,1.5708],3.1416)}}
pipe("Riser manifold",[[1.9,-2.2,.75],[1.9,2.7,.75],[2.2,3,.5],[2.4,2.8,0],[2.4,-1.4,0]],.14);gauge(2.2,3.35,.5);
cyl("Degassing column",.33,2.3,[2.5,.8,-.7]);dome("Degassing column",.33,1.95,1,ST,2.5).position.z=-.7;pipe("Ventilation exhaust",[[2.5,2.1,-.7],[2.5,2.9,-.7]],.11);
pipe("CO2 and nutrient feed inlet",[[2.5,-.4,-.7],[2.5,-1.3,0],[2.4,-1.5,.4]],.11);cyl("Circulation pump",.38,.3,[2.2,-2.15,.75],DK,0,[0,0,1.5708]);cyl("Circulation pump",.28,.65,[2.65,-2.15,.75],0x7c868e,0,[0,0,1.5708]);
pipe("Harvest outlet",[[-2.5,-2.3,.9],[1.8,-2.3,.9]],.13);ball("Harvest valve",.2,[.3,-2.3,1.05],BL);
flow("Flowing algal cells",80,0xc8f56a,.045,(m,s,t)=>{const i=Math.floor(s[0]*8),d=i%2?-1:1,k=(s[1]+t*.12)%1;m.position.set(-2.2+3.7*(d>0?k:1-k),1.95-i*.55,(s[2]<.5?-.75:.75)+.19)})},
()=>{ // solid state tray
const n="Insulated incubation chamber";bx(n,4.6,3.8,.15,[0,0,-1.3]);for(const x of[-2.3,2.3])bx(n,.18,3.8,2.6,[x,0,0]);for(const y of[-1.9,1.9])bx(n,4.78,.18,2.6,[0,y,0]);for(const y of[-1.75,1.75])pipe("Door seal",[[-2.15,y,1.32],[2.15,y,1.32]],.06,DK);for(const x of[-2.15,2.15])pipe("Door seal",[[x,-1.75,1.32],[x,1.75,1.32]],.06,DK);
bx("Control panel",2.6,.7,1.4,[0,2.34,0]);bx("Control panel",2.4,.5,.03,[0,2.34,.72],DK);for(const x of[-.75,.75])bx("Control panel",.6,.3,.02,[x,2.34,.75],0xff4a35);
for(const y of[.35,-.85]){bx("Shelf",4.3,.07,2.1,[0,y,0],0x9aa3aa);for(const x of[-2.18,2.18])bx("Shelf support rails",.07,.14,2.3,[x,y-.08,0],DK);
for(let i=0;i<5;i++)for(const z of[-.5,.55]){const x=-1.7+i*.85;bx("Removable trays",.76,.16,.85,[x,y+.12,z]);bx("Solid substrate beds",.68,.06,.77,[x,y+.22,z],0x9a6a32)}}
for(const x of[-1,1]){bx("Air circulation fans",1.1,.05,1.1,[x,-1.78,.3],0x8d969d);for(const r of[.15,.3,.45])ring("Air circulation fans",r,.025,[x,-1.73,.3],DK)}
for(const y of[1.2,.8])pipe("Air inlet / exhaust ports",[[2.35,y,0],[2.8,y,0]],.13);for(const y of[-.9,-1.35])pipe("Humidification lines",[[2.35,y,0],[2.8,y,0]],.11);
pipe("Humidity / temperature sensor",[[2,.28,.9],[2,-.15,.9]],.05,DK);pipe("Humidifier",[[2,-1.8,.7],[2,-1.2,.7],[2.25,-1.1,.7]],.1);
for(const x of[-1.9,1.9])for(const z of[-.9,.9])cyl("Feet",.18,.3,[x,-2.14,z],DK)}
];
function mount(i){
S=new T3.Scene();G=new T3.Group();S.add(G);M={};moving=[];sel=null;S.add(new T3.HemisphereLight(0xffffff,0x52606a,.9));const L=new T3.DirectionalLight(0xffffff,.65);L.position.set(3,5,6);S.add(L);
BUILD[i]();const b=new T3.Box3().setFromObject(G),z=b.getSize(V(0,0,0));mid=b.getCenter(V(0,0,0));
const fig=cards[i].querySelector("figure"),ref=fig.querySelector("img");fig.prepend(stage,keys);
const w=stage.clientWidth||320,h=stage.clientHeight||420;R.setSize(w,h);C.aspect=w/h;C.updateProjectionMatrix();
th=[.12,.15,0,0,0,-.55,-.3][i];ph=1.4;rad=Math.max(z.y,z.x/C.aspect)*1.45+z.z/2;
stage.querySelector(".nm").textContent="Drag to rotate, pinch or scroll to zoom";keys.innerHTML="";
[...new Set(G.children.map(m=>m.userData.n))].forEach(n=>{const k=document.createElement("button");k.textContent=n;k.onclick=()=>pick(n);keys.append(k)})}
function pick(n){sel=n;for(const k in M)M[k].emissive.setHex(M[k].userData.n===n?0x0f9d58:0);stage.querySelector(".nm").textContent=n;[...keys.children].forEach(k=>k.setAttribute("aria-pressed",k.textContent===n))}
const el=R.domElement,pts=new Map(),ray=new T3.Raycaster();let moved=0;
const zoom=f=>rad=Math.max(5,Math.min(45,rad*f));
el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);if(!pts.size)moved=0;pts.set(e.pointerId,[e.clientX,e.clientY])};
el.onpointermove=e=>{const o=pts.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];moved+=Math.abs(dx)+Math.abs(dy);if(pts.size===1){th-=dx*.008;ph=Math.max(.2,Math.min(2.9,ph-dy*.008))}else{const q=[...pts].find(p=>p[0]!==e.pointerId)[1],now=Math.hypot(e.clientX-q[0],e.clientY-q[1]);if(now)zoom(Math.hypot(o[0]-q[0],o[1]-q[1])/now);moved+=9}pts.set(e.pointerId,[e.clientX,e.clientY])};
el.onpointerup=e=>{pts.delete(e.pointerId);if(moved<8){const r=el.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},C);const hs=ray.intersectObjects(G.children),h=hs.find(h=>!h.object.material.transparent)||hs[0];if(h)pick(h.object.userData.n)}};
el.onpointercancel=e=>pts.delete(e.pointerId);el.addEventListener("wheel",e=>{e.preventDefault();zoom(e.deltaY>0?1.08:.93)},{passive:false});
let cur=0;chips.forEach((c,i)=>c.addEventListener("click",()=>{cur=i;mount(i)}));mount(0);
addEventListener("resize",()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;R.setSize(w,h);C.aspect=w/h;C.updateProjectionMatrix()});
const t0=Date.now();(function loop(){requestAnimationFrame(loop);const r=stage.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const t=(Date.now()-t0)/1000;moving.forEach(f=>f(t));C.position.set(mid.x+rad*Math.sin(ph)*Math.sin(th),mid.y+rad*Math.cos(ph),mid.z+rad*Math.sin(ph)*Math.cos(th));C.lookAt(mid);R.render(S,C)})();
})();
;
(function(){
const bar=document.createElement("div"),th=document.createElement("i");bar.id="side";bar.tabIndex=0;bar.setAttribute("role","scrollbar");bar.setAttribute("aria-label","Scroll the page");bar.append(th);document.body.append(bar);
const root=document.scrollingElement,max=()=>root.scrollHeight-innerHeight;
const draw=()=>{const k=max()>0?scrollY/max():0;th.style.top=k*(bar.clientHeight-th.offsetHeight)+"px";bar.setAttribute("aria-valuenow",Math.round(k*100))};
const go=e=>{const r=bar.getBoundingClientRect(),k=Math.max(0,Math.min(1,(e.clientY-r.top-28)/(r.height-56)));scrollTo(0,k*max())};
bar.onpointerdown=e=>{bar.setPointerCapture(e.pointerId);go(e)};bar.onpointermove=e=>{if(bar.hasPointerCapture(e.pointerId))go(e)};
bar.onkeydown=e=>{const d={ArrowUp:-80,ArrowDown:80,PageUp:-innerHeight,PageDown:innerHeight}[e.key];if(d){e.preventDefault();scrollBy(0,d)}};
addEventListener("scroll",draw,{passive:true});addEventListener("resize",draw);new ResizeObserver(draw).observe(document.body);draw();
let open=null;
function toggle(box,btn){const on=!open;if(on){const mark=document.createComment(""),y=scrollY;box.before(mark);document.body.append(box);open={box,btn,mark,y}}
box.classList.toggle("full",on);btn.textContent=on?"Exit full screen":"Full screen";document.body.style.overflow=on?"hidden":"";bar.hidden=on;bar.style.display=on?"none":"";
if(!on){open.mark.replaceWith(box);scrollTo(0,open.y);open=null}dispatchEvent(new Event("resize"))}
[document.getElementById("view"),document.querySelector(".stage")].forEach(box=>{if(!box)return;const b=document.createElement("button");b.className="fsb";b.textContent="Full screen";b.onclick=()=>toggle(box,b);box.append(b)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&open)toggle(open.box,open.btn)});
})();
