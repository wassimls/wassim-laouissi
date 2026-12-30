{
const $=i=>document.getElementById(i),q=(s,e=document)=>[...e.querySelectorAll(s)],P=PROJECTS,N=P.length;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,seg=(x,a,b)=>clamp((x-a)/(b-a)),ease=x=>x*x*(3-2*x),img=n=>`img/${n}.webp`,mod=(a,b)=>((a%b)+b)%b;
let lang='ar',view='home',cur=0,pos=0,W=innerWidth,H=innerHeight,aw=400,busy=false,homeY=0,small=false;
const M={x:0,y:0,sx:0,sy:0,px:W/2,py:H/2};
const prog=e=>{const r=e.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-H))},near=e=>{const r=e.getBoundingClientRect();return r.top<H*1.2&&r.bottom>-H*.2};

/* ---------- arcade ---------- */
const cx=271,cy=275,F=617;
function ring(light){const n=17,r0=209,r1=light?255:251;let s='';const p=(r,a)=>`${(cx+r*Math.cos(a)).toFixed(1)} ${(cy+r*Math.sin(a)).toFixed(1)}`;
 for(let k=0;k<n;k++){const a=Math.PI*(1+(k+.05)/n),b=Math.PI*(1+(k+.95)/n),key=k===8,r=key?271:r1;s+=`<path class="st" data-k="${k}" fill="${key?'#d9b26a':light?(k%2?'#f6f2ea':'#e4dccb'):(k%2?'#2f5384':'#264673')}" d="M${p(r0,a)}A${r0} ${r0} 0 0 1 ${p(r0,b)}L${p(r,b)}A${r} ${r} 0 0 0 ${p(r,a)}Z"/>`}
 for(const x of[cx-r1-5,cx+r0-5])s+=`<rect class="st" x="${x}" y="${cy+5}" width="${r1-r0+10}" height="17" fill="${light?'#f6f2ea':'#2f5384'}"/>`;return s}
$('arches').innerHTML=P.map((p,i)=>`<div class="arch"><svg viewBox="0 0 542 617"><g class="dk">${ring(0)}</g><g class="lt">${ring(1)}</g></svg><button class="win" data-i="${i}"><span><img src="${img(p.id+'-door')}" alt=""></span></button><div class="refl"><img src="${img(p.id+'-floor')}" alt=""></div></div>`).join('');
$('labels').innerHTML=P.map(()=>'<div class="lab"></div>').join('');
$('row').innerHTML=P.map(p=>`<span><img src="${img(p.id+'-door')}" alt="" loading="lazy"></span>`).join('');
const A=q('.arch').map(e=>({e,win:q('.win',e)[0],sp:q('.win>span',e)[0],im:q('.win img',e)[0],lt:q('.lt',e)[0],rise:1})),L=q('.lab');
const slot=o=>{const a=Math.abs(o),s=Math.sign(o),k=small?[0,.9,1.5,2]:[0,1.06,1.7,2.35],x=a<1?lerp(k[0],k[1],a):a<2?lerp(k[1],k[2],a-1):lerp(k[2],k[3],(a-2)*2);return{x:s*x*aw,s:a<1?lerp(1,.5,a):a<2?lerp(.5,.44,a-1):.44}};
const sum={g:1};
function arcade(){for(let i=0;i<N;i++){const o=mod(i-pos+N/2,N)-N/2,a=Math.abs(o),{x,s}=slot(o),A1=A[i];
 const dr=calm?0:M.sx*-14*s;A1.e.style.transform=`translate3d(${x+dr}px,${(1-A1.rise)*H*.7}px,0) scale(${s})`;A1.e.style.zIndex=a<.5?3:a<1.5?2:1;A1.lt.style.opacity=clamp(1-a*1.4);
 const d=clamp(x/(aw*1.7),-1,1);A1.sp.style.transform=`translate3d(${-d*aw*.075-M.sx*6}px,0,0)`;A1.im.style.transform=`translate3d(${d*aw*.05+M.sx*aw*.045}px,${M.sy*aw*.02}px,0) scale(${sum.g})`;
 L[i].style.transform=`translate3d(${x+dr}px,0,0) scale(${lerp(1,.62,clamp(a))})`;L[i].style.opacity=A1.rise*(small?clamp(1-a*2.2):clamp(2.6-a))}}
function setFact(){const p=P[cur];gsap.killTweensOf('#fact');gsap.fromTo('#fact',{autoAlpha:0,y:12},{autoAlpha:1,y:0,duration:.5});$('fact').textContent=lang==='ar'?p.far:p.ffr;A.forEach((a,i)=>a.win.tabIndex=i===cur?0:-1)}
const track=$('riwaq'),span=()=>track.offsetHeight-H;
function goTo(i){const y=track.offsetTop+span()*clamp(i,0,N-1)/(N-1);scrollTo({top:y,behavior:calm?'auto':'smooth'})}
$('next').onclick=()=>goTo(mod(cur+1,N));$('prev').onclick=()=>goTo(mod(cur-1,N));$('enter').onclick=()=>enter(cur);
A.forEach((a,i)=>a.win.onclick=()=>{if(moved)return;i===cur?enter(i):goTo(i)});
addEventListener('keydown',e=>{if(view!=='home'||scrollY>track.offsetTop+span()+5||$('box').open)return;if(e.key==='ArrowRight')goTo(mod(cur+1,N));if(e.key==='ArrowLeft')goTo(mod(cur-1,N))});
let dn=null,moved=false;$('stage').addEventListener('pointerdown',e=>{dn=[e.clientX,scrollY];moved=false});addEventListener('pointermove',e=>{if(dn&&view==='home'){const d=e.clientX-dn[0];if(Math.abs(d)>9)moved=true;if(moved)scrollTo(0,clamp(dn[1]-d*span()/(N-1)/(aw*1.05),track.offsetTop,track.offsetTop+span()))}});
addEventListener('pointerup',()=>{if(dn&&moved)goTo(Math.round(clamp((scrollY-track.offsetTop)/span())*(N-1)));dn=null;setTimeout(()=>moved=false,30)});addEventListener('pointercancel',()=>dn=null);
/* dust in the light */
const dc=$('dust'),dx=dc.getContext('2d'),dust=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:.6+Math.random()*1.9,v:.2+Math.random()*.8,p:Math.random()*7}));
function drawDust(t){dx.clearRect(0,0,dc.width,dc.height);for(const d of dust){const y=mod(d.y-t*.000012*d.v,1),x=d.x+Math.sin(t*.0002*d.v+d.p)*.02+M.sx*.012*d.r,l=Math.hypot((x*W-M.px)/W,(y*H-M.py)/H);dx.globalAlpha=clamp(.62-l)*(.5+.5*Math.sin(t*.0009+d.p));dx.fillStyle='#f3dca8';dx.beginPath();dx.arc(x*W,y*H,d.r,0,7);dx.fill()}}

/* ---------- opening: the arch is built stone by stone ---------- */
function intro(){A.forEach((a,i)=>a.rise=i?0:1);const st=q('.lt .st',A[0].e),key=st[8],rest=st.filter(s=>s!==key),lt=A[0].lt;
 if(calm){A.forEach(a=>a.rise=1);document.body.classList.remove('wait');return}
 q('.dk',A[0].e)[0].style.opacity=0;const order=rest.slice().sort((a,b)=>Math.abs((b.dataset.k??9)-8)-Math.abs((a.dataset.k??9)-8));
 gsap.set('#lamp,.floor',{opacity:0});gsap.set([A[0].win,q('.refl',A[0].e)[0]],{opacity:0});gsap.set('.fact,.keys',{autoAlpha:0});
 gsap.timeline({onComplete(){document.body.classList.remove('wait');q('.dk',A[0].e)[0].style.opacity=''}})
 .to('.floor',{opacity:1,duration:.5})
 .from(order,{x:()=>gsap.utils.random(-420,420),y:()=>gsap.utils.random(-520,-260),rotation:()=>gsap.utils.random(-120,120),opacity:0,transformOrigin:'50% 50%',duration:.85,ease:'power3.out',stagger:.055},.1)
 .from(key,{y:-430,duration:.5,ease:'power3.in'},1.35).to(A[0].e.querySelector('svg'),{y:7,duration:.07,yoyo:true,repeat:3},1.85)
 .fromTo(A[0].win,{opacity:1,clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:.9,ease:'power3.inOut',clearProps:'clipPath'},1.85).fromTo(sum,{g:1.35},{g:1,duration:1.5,ease:'power3.out'},1.85)
 .to(['#lamp',q('.refl',A[0].e)[0]],{opacity:1,duration:.9},2.1).from('.title .up',{yPercent:110,duration:.9,ease:'power4.out'},2).from('.title .up2',{y:20,opacity:0,duration:.6},2.35)
 .to([A[1],A[4]],{rise:1,duration:.9,ease:'power3.out'},2.2).to([A[2],A[3]],{rise:1,duration:.9,ease:'power3.out'},2.35).to('.fact,.keys',{autoAlpha:1,duration:.5},2.8)}

/* ---------- walking through an arch ---------- */
const load=s=>{const i=new Image;i.src=s;return i.decode().catch(()=>{})};
function through(p,from,done){busy=true;const r=from.getBoundingClientRect(),d=document.createElement('div');d.className='portal';d.innerHTML=`<img src="${img(p.id+'-hero')}" style="inset:0;width:100%;height:112%"><img class="pd" src="${img(p.id+'-door')}" style="left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px">`;document.body.append(d);
 const rr=r.width/2,c0=`inset(${r.top}px ${W-r.right}px ${H-r.bottom}px ${r.left}px round ${rr}px ${rr}px 0px 0px)`;
 gsap.set(d,{clipPath:c0});const T=calm?.01:1.15;
 return gsap.timeline({onComplete(){done();requestAnimationFrame(()=>{d.remove();busy=false})}}).to(d,{clipPath:'inset(0px 0px 0px 0px round 0px 0px 0px 0px)',duration:T,ease:'power3.inOut'},0).to('.pd',{scale:Math.max(W/r.width,H/r.height)*.8,transformOrigin:'50% 70%',duration:T,ease:'power3.inOut'},0).to('.pd',{opacity:0,duration:T*.2},T*.34).from(d.firstChild,{scale:1.35,duration:T,ease:'power3.inOut'},0)}
async function enter(i){if(busy)return;busy=true;cur=i;homeY=track.offsetTop+span()*i/(N-1);curOff();const p=P[i];await Promise.race([load(img(p.id+'-hero')),new Promise(r=>setTimeout(r,2500))]);
 if(!calm)gsap.to('#stage',{scale:2.3,transformOrigin:`50% ${100-(H*(small?.25:.185)+aw*.6)/H*100}%`,duration:1.15,ease:'power3.inOut'});
 through(p,A[i].win,()=>{gsap.set('#stage',{clearProps:'transform'});history.pushState(0,'','#'+p.id);show(p)})}
function show(p){view='project';document.body.classList.add('inproject');$('home').hidden=true;$('project').hidden=false;fill(p);scrollTo(0,0);measure();if(!calm){gsap.fromTo('.ht .up',{yPercent:112},{yPercent:0,duration:1,ease:'power4.out'});gsap.fromTo('.ht .up2',{opacity:0,y:24},{opacity:1,y:0,duration:.7,delay:.25})}}
function home(y,push=true){if(push)history.pushState(0,'','#');const sw=()=>{view='home';document.body.classList.remove('inproject');$('project').hidden=true;$('home').hidden=false;measure();scrollTo(0,y);pos=clamp((y-track.offsetTop)/span())*(N-1);arcade()};
 if(view==='home'){scrollTo({top:y,behavior:'smooth'});return}if(calm||busy)return sw();busy=true;const d=document.createElement('div');d.className='portal';d.style.background='#13243b';document.body.append(d);
 gsap.timeline({onComplete(){d.remove();busy=false}}).fromTo(d,{clipPath:'inset(100% 0% 0% 0% round 50vw 50vw 0px 0px)'},{clipPath:'inset(0% 0% 0% 0% round 0vw 0vw 0px 0px)',duration:.6,ease:'power3.inOut'}).add(sw).to(d,{opacity:0,duration:.45},'+=.05')}
addEventListener('popstate',()=>{const p=P.find(p=>'#'+p.id===location.hash);p?show(p):home(homeY,false)});
q('header a').forEach(a=>a.onclick=e=>{e.preventDefault();const g=a.dataset.go;if(view==='home')scrollTo({top:g&&g!=='riwaq'?$(g).offsetTop:0,behavior:'smooth'});else{$('home').hidden=false;const y=g&&g!=='riwaq'?$(g).offsetTop-$('home').offsetTop:homeY;$('home').hidden=true;home(y)}});

/* ---------- project ---------- */
const trace=n=>new Promise(r=>{if(window.TRACE?.[n])return r(TRACE[n]);const s=document.createElement("script");s.src=`data/${n}.js`;s.onload=()=>r(TRACE[n]);document.head.append(s)});
let S=null;const sk=$('sk'),sx=sk.getContext('2d'),ln=document.createElement('canvas'),lx=ln.getContext('2d'),mk=document.createElement('canvas'),mx=mk.getContext('2d');
const dab=document.createElement('canvas');dab.width=dab.height=256;{const d=dab.getContext('2d');for(let i=0;i<260;i++){const a=i*2.4,r=Math.sqrt(i/260)*92;d.globalAlpha=.9-r/190;d.beginPath();d.ellipse(128+Math.cos(a)*r,128+Math.sin(a)*r,10+(i*7%17),5+(i*5%9),a,0,7);d.fill()}}
function t(p,k){return p[(lang==='ar'?k+'ar':k+'fr')]}
const words=p=>{const f=lang==='ar';$('pT').textContent=f?p.ar:p.fr;$('pS').textContent=f?p.far:p.ffr;$('iT').textContent=f?p.tar:p.tfr;$('iP').textContent=f?p.par:p.pfr;$('lP').textContent=f?p.lar:p.lfr;$('eT').textContent=f?p.ear:p.efr;$('iD').innerHTML=p.d.map(d=>`<div><dt>${d[f?0:1]}</dt><dd><bdi>${d[f?2:3]}</bdi></dd></div>`).join('');const n=P[mod(P.indexOf(p)+1,N)];$('nxT').textContent=f?n.ar:n.fr;$('pdf').textContent=f?'حمّل لوحات المشروع PDF':'Télécharger les planches (PDF)';$('heroImg').alt=f?p.ar:p.fr};
function fill(p){S={p,seq:[],tot:0,v:-1,i:0,auto:0,user:[],lens:{x:.5,y:.5,r:0,on:0},ink:[],gx:0,vel:0};words(p);const b=p.id;$('heroImg').src=$('skImg').src=img(b+'-hero');const house=b==='casbah';$('objImg').src=img(house?'casbah-door':b+'-axo');$('obj').classList.toggle('pic',house);$('lA').src=img(b+'-plan');$('lB').src=img(b+'-plan2');q('#cut img').forEach(i=>i.src=img(b+'-elev'));$('cut').style.setProperty('--r',RATIO[b+'-elev']);
 $('strip').innerHTML=p.g.map(n=>`<button style="--r:${RATIO[b+'-'+n]}"><img src="${img(b+'-'+n)}" alt="" loading="lazy"></button>`).join('');q('#strip button').forEach((e,i)=>{e.setAttribute('aria-label',(lang==='ar'?'صورة ':'Image ')+(i+1));e.onclick=()=>{q('#box img')[0].src=img(b+'-'+p.g[i]);$('box').showModal();gsap.from('#box img',{scale:.86,opacity:0,duration:.45,ease:'power3.out'})}});
 const n=P[mod(P.indexOf(p)+1,N)];$('nxI').src=img(n.id+'-door');$('nx').onclick=async()=>{if(busy)return;busy=true;await Promise.race([load(img(n.id+'-hero')),new Promise(r=>setTimeout(r,2500))]);curOff();through(n,q('.nw')[0],()=>{history.pushState(0,'','#'+n.id);cur=P.indexOf(n);homeY=track.offsetTop+0;show(n)})};$('pdf').href=`pdf/${b}.pdf`;pen(false);
 const me=S;trace(b).then(D=>{if(S!==me)return;const l=D.l.map(l=>({n:l[4],p:[[l[0],l[1]],[l[2],l[3]]]})),c=D.c.map(s=>{const v=s.slice(1).split(' ').map(Number),p=[];for(let i=0;i<v.length;i+=2)p.push([v[i],v[i+1]]);let n=0;for(let i=1;i<p.length;i++)n+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return{n,p}});const s=l.slice(0,220),r=l.slice(220),k=Math.max(1,Math.round(r.length/c.length));for(let i=0,j=0;i<Math.max(r.length,c.length*k);i+=k){s.push(...r.slice(i,i+k));if(c[j])s.push(c[j++])}let T=0;s.forEach((e,i)=>{e.s=T;e.w=i<60?3:i<220?2.2:1.5;T+=e.n+10});S.seq=s;S.tot=T;S.v=-1})}
const AUTO=[];for(let r=0;r<6;r++)for(let i=0;i<15;i++)AUTO.push([(r%2?1-i/14:i/14),.06+r*.18+Math.sin(i*.9+r)*.03,i+r*3]);
function stamp(x,y,s,a){mx.save();mx.translate(x*mk.width,y*mk.height);mx.rotate(a);const z=s*Math.max(mk.width,mk.height*1.1);mx.drawImage(dab,-z/2,-z/2,z,z);mx.restore()}
function sketch(){const e=$('sketch');if(!S||!near(e))return;const p=prog(e),v=clamp(seg(p,.02,.5)),n=Math.round(seg(p,.62,.96)*AUTO.length);
 if(n<S.auto){mx.clearRect(0,0,mk.width,mk.height);S.auto=0;S.user.forEach(u=>stamp(...u));S.dirty=1}while(S.auto<n){const a=AUTO[S.auto++];stamp(a[0],a[1],.36,a[2]);S.dirty=1}
 if(v===S.v&&!S.dirty)return;const w=sk.width,h=sk.height,k=Math.max(w/1920,h/1080),z=Math.max(1,.7/k);
 if(S.tot&&v!==S.v){if(v<S.v||S.v<0){lx.setTransform(1,0,0,1,0,0);lx.clearRect(0,0,w,h);S.i=0}S.v=v;lx.setTransform(k,0,0,k,(w-1920*k)/2,(h-1080*k)/2);lx.strokeStyle='#e3ebf5';lx.lineCap='round';const E=v*S.tot;for(;S.i<S.seq.length;S.i++){const s=S.seq[S.i];if(s.s>=E)break;let left=E-s.s;const end=left>=s.n;lx.lineWidth=s.w*z;lx.beginPath();lx.moveTo(...s.p[0]);for(let i=1;i<s.p.length&&left>0;i++){const[a,b]=s.p[i-1],[c,d]=s.p[i],m=Math.hypot(c-a,d-b)||1,f=Math.min(1,left/m);lx.lineTo(a+(c-a)*f,b+(d-b)*f);left-=m}lx.stroke();if(!end)break}}
 S.dirty=0;sx.globalCompositeOperation='source-over';const g=sx.createRadialGradient(w*.5,h*.45,0,w*.5,h*.45,w*.7);g.addColorStop(0,'#28588f');g.addColorStop(1,'#13243b');sx.fillStyle=g;sx.fillRect(0,0,w,h);sx.drawImage(ln,0,0);sx.globalCompositeOperation='destination-out';sx.drawImage(mk,0,0,w,h);q('.tip')[0].style.opacity=S.user.length>6||p>.8?0:clamp(v*3)}
sk.addEventListener('pointermove',e=>{if(!S||S.v<.12)return;const r=sk.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,l=S.user[S.user.length-1];if(l&&Math.hypot(l[0]-x,l[1]-y)<.018)return;const u=[x,y,small?.34:.2,x*40+y*17];S.user.push(u);stamp(...u);S.dirty=1});
/* loupe and pen on the plan */
const sh=$('sheet'),pc=$('pen'),px=pc.getContext('2d');let over=false,ink=null;
function pen(on){document.body.classList.toggle('penon',on);$('undo').hidden=$('save').hidden=!on;$('penB').classList.toggle('line',on);$('penB').textContent=on?(lang==='ar'?'ارجع إلى العدسة':'Revenir à la loupe'):$('penB').dataset[lang];if(S)drawInk()}
function drawInk(c=px,w=pc.width,h=pc.height){if(c===px)c.clearRect(0,0,w,h);c.strokeStyle='#c4452d';c.lineWidth=w/170;c.lineCap=c.lineJoin='round';for(const s of S.ink){c.beginPath();s.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0]*w,p[1]*h));c.stroke()}}
const at=(e,r=sh.getBoundingClientRect())=>[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];
sh.onpointerenter=()=>over=true;sh.onpointerleave=()=>over=false;sh.onpointermove=e=>{over=true;[S.lens.tx,S.lens.ty]=at(e);if(ink){(e.getCoalescedEvents?.()||[e]).forEach(x=>ink.push(at(x)));drawInk()}};
pc.onpointerdown=e=>{ink=[at(e)];S.ink.push(ink);pc.setPointerCapture(e.pointerId)};pc.onpointerup=pc.onpointercancel=()=>ink=null;
$('penB').onclick=()=>pen(!document.body.classList.contains('penon'));$('undo').onclick=()=>{S.ink.pop();drawInk()};
$('save').onclick=()=>{const i=$('lA'),c=document.createElement('canvas');c.width=1400;c.height=1400*i.naturalHeight/i.naturalWidth;const x=c.getContext('2d');x.drawImage(i,0,0,c.width,c.height);drawInk(x,c.width,c.height);const a=document.createElement('a');a.download='mon-idee.jpg';a.href=c.toDataURL('image/jpeg',.9);a.click()};
function lens(t){const e=$('lens');if(!S||!near(e))return;const p=prog(e),l=S.lens,w=sh.offsetWidth,h=sh.offsetHeight,on=document.body.classList.contains('penon');let tx=l.tx,ty=l.ty;if(!over||tx==null){tx=.5+Math.cos(t*.0005)*.27;ty=.5+Math.sin(t*.00083)*.3}
 l.x=lerp(l.x,tx,.13);l.y=lerp(l.y,ty,.13);const full=ease(seg(p,.8,.98)),R=on?0:lerp(Math.min(w,h)*.21*ease(seg(p,.02,.14)),Math.hypot(w,h),full);l.r=on?lerp(l.r,0,.2):R;const x=l.x*w,y=l.y*h;
 $('lB').style.clipPath=`circle(${l.r}px at ${x}px ${y}px)`;const g=$('ringl');g.style.width=g.style.height=2*l.r+'px';g.style.transform=`translate(${x-l.r}px,${y-l.r}px)`;g.style.opacity=on?0:1-full;const u=ease(seg(p,0,.1));$('lA').style.opacity=.25+.75*u}
function elev(){const e=$('elev');if(!S||!near(e))return;const p=ease(seg(prog(e),.08,.82)),d=lang==='ar'?1:0;q('#cut .c')[0].style.clipPath=d?`inset(0 0 0 ${(1-p)*100}%)`:`inset(0 ${(1-p)*100}% 0 0)`;const b=q('#cut i')[0];b.style.left=(d?1-p:p)*100+'%';b.style.opacity=p>.995?0:1;const c=$('cut'),o=Math.max(0,c.offsetWidth-W+40)/2;c.style.transform=small&&o?`translateX(${(d?1:-1)*(p*2-1)*o}px)`:''}
function gal(){const e=$('gal');if(!S||!near(e))return;const s=$('strip'),dist=Math.max(0,s.offsetWidth-W),d=lang==='ar'?1:-1,x=prog(e)*dist;S.vel=lerp(S.vel,x-S.gx,.12);S.gx=x;s.style.transform=`translate3d(${d*x}px,0,0) skewX(${clamp(S.vel*-.05*d,-4,4)}deg)`;q('button',s).forEach(b=>{const r=b.getBoundingClientRect();b.firstChild.style.transform=`translate3d(${clamp((r.left+r.width/2-W/2)/W,-1,1)*-7}%,0,0)`})}
$('obj').onpointermove=e=>{if(!fine||calm)return;const r=$('obj').getBoundingClientRect();gsap.to('#objImg',{rotationY:((e.clientX-r.left)/r.width-.5)*26,rotationX:-((e.clientY-r.top)/r.height-.5)*20,duration:.7})};$('obj').onpointerleave=()=>gsap.to('#objImg',{rotationY:0,rotationX:0,duration:1.2,ease:'elastic.out(1,.6)'});
function obj(){const e=$('obj');if(near(e)&&!calm){const r=e.getBoundingClientRect(),v=ease(seg(r.top,H,H*.2));e.style.transform=`translateY(${(1-v)*130}px) scale(${lerp(.78,1,v)})`;e.style.opacity=v}}

/* ---------- about: the story, from the plan to the picture ---------- */
$('sring').innerHTML=ring(1).replaceAll('#f6f2ea','#13243b').replaceAll('#e4dccb','#24518a');const SI=q('.swin img'),ST=q('.steps article'),SK=q('#sring [data-k="8"]')[0];
function story(){const e=$('story');if(!near(e))return;const v=ST.map(a=>{const r=a.getBoundingClientRect();return small?seg(r.top,H*.95,H*.55):seg(r.top+r.height/2,H*1.05,H*.55)}),wipe=(i,x)=>SI[i].style.clipPath=`inset(${(1-ease(x))*100}% 0 0 0)`;wipe(1,v[1]);wipe(2,v[3]);
 const k=calm?+(v[2]>.5):v[2]*v[2];SK.setAttribute('transform',`translate(0 ${-(1-k)*H*.5})`);SK.style.opacity=clamp(k*4);ST.forEach((a,i)=>a.style.opacity=calm?1:clamp(.18+v[i]*1.1-(small?0:(v[i+1]||0)*.7)))}
/* ---------- about: seven stones, seven services ---------- */
const OX=500,OY=530,G=[];{let s='';for(let k=0;k<7;k++){const a=Math.PI*(1+(k+.03)/7),b=Math.PI*(1+(k+.97)/7),m=(a+b)/2,key=k===3,r0=300,r1=key?492:458,p=(r,a)=>`${OX+r*Math.cos(a)} ${OY+r*Math.sin(a)}`;s+=`<g data-k="${k}" tabindex="0" role="button"><path fill="${key?'#d9b26a':k%2?'#13243b':'#24518a'}" d="M${p(r0,a)}A${r0} ${r0} 0 0 1 ${p(r0,b)}L${p(r1,b)}A${r1} ${r1} 0 0 0 ${p(r1,a)}Z"/><text x="${OX+382*Math.cos(m)}" y="${OY+382*Math.sin(m)}" fill="${key?'#0f1d31':'#f6f2ea'}"></text></g>`}$('stones').innerHTML=s;q('#stones g').forEach((g,k)=>{G.push(g);g.onpointerenter=g.onfocus=g.onclick=()=>say(k,1)})}
let said=-1,hold=0;function say(k,u){if(u)hold=performance.now()+4000;if(k===said)return;said=k;const s=STONES[k],f=lang==='ar';$('sayT').textContent=f?s[0]:s[1];$('sayP').textContent=f?s[2]:s[3];gsap.fromTo('.say>*',{opacity:0,y:14},{opacity:1,y:0,duration:.4,stagger:.06})}
const ORD=[0,6,1,5,2,4,3],Z=Array(7).fill(1);function stones(){const e=$('build');if(!near(e))return;const p=calm?1:prog(e);ORD.forEach((k,i)=>{const v=ease(seg(p,i*.075,i*.075+.13)),m=Math.PI*(1+(k+.5)/7);const x=OX+382*Math.cos(m),y=OY+382*Math.sin(m),z=Z[k]=lerp(Z[k],k===said?1.08:1,.14);G[k].setAttribute('transform',`translate(${x+Math.cos(m)*(1-v)*260} ${y-(1-v)*420}) rotate(${(1-v)*(k%2?50:-50)}) scale(${z}) translate(${-x} ${-y})`);G[k].style.opacity=v});if(performance.now()>hold){const i=Math.floor(seg(p,.02,1)*13.99);say(i<7?ORD[Math.min(6,i)]:mod(i-7,7))}}

/* ---------- cursor, reveals, language, sizes ---------- */
const curOff=()=>$('cur').classList.remove('on');addEventListener('pointermove',e=>{M.px=e.clientX;M.py=e.clientY;if(e.pointerType==='mouse'){M.x=e.clientX/W*2-1;M.y=e.clientY/H*2-1;$('cur').style.opacity=1;$('cur').style.transform=`translate(${e.clientX}px,${e.clientY}px)`;const w=e.target.closest?.('.win,#strip button,.nw'),s=q('#cur span')[0];$('cur').classList.toggle('on',!!w&&!busy);if(w){const a=lang==='ar';s.textContent=w.matches('.win')&&+w.dataset.i!==cur?(a?'اختر':'Choisir'):w.closest('#strip')?(a?'كبّر':'Agrandir'):(a?'ادخل':'Entrer')}}});
const seen=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){seen.unobserve(e.target);gsap.to(e.target,{y:0,opacity:1,duration:.9,ease:'power3.out'})}}),{rootMargin:'0px 0px -8% 0px'});if(!calm)q('.rise').forEach(e=>{gsap.set(e,{y:46,opacity:0});seen.observe(e)});
new IntersectionObserver(l=>{if(l[0].isIntersecting)gsap.to('#row span',{y:0,duration:1.1,stagger:.1,ease:'power3.out'})},{threshold:.15}).observe($('row'));gsap.set('#row span',{yPercent:0});
function tr(){const f=lang==='ar',r=document.documentElement;r.lang=lang;r.dir=f?'rtl':'ltr';q('[data-ar]').forEach(e=>e.textContent=e.dataset[lang]);q('[data-la]').forEach(e=>e.setAttribute('aria-label',f?e.dataset.la:e.dataset.lf));$('lang').textContent=f?'Français':'العربية';document.title=f?'وسيم لعويسي':'Wassim Laouissi';P.forEach((p,i)=>{L[i].textContent=f?p.ar:p.fr;A[i].win.setAttribute('aria-label',f?p.ar:p.fr)});G.forEach((g,k)=>{q('text',g)[0].textContent=STONES[k][f?0:1]});const k=said;said=-1;if(k>=0)say(k);setFact();if(S){words(S.p);pen(document.body.classList.contains('penon'))}measure()}
$('lang').onclick=()=>{lang=lang==='ar'?'fr':'ar';try{localStorage.lang=lang}catch{}tr()};
function measure(){W=document.documentElement.clientWidth;H=innerHeight;small=W<860||W/H<1;aw=small?Math.min(H*.42,W*(W>600?.48:.6)):Math.min(H*.485,W*.285);const r=document.documentElement.style;r.setProperty('--aw',aw+'px');r.setProperty('--gh',H*.62+'px');const d=Math.min(devicePixelRatio||1,1.5);if(dc.width!==W||dc.height!==H){dc.width=W;dc.height=H}
 if(S){if(sk.width!==Math.round(W*d)||sk.height!==Math.round(H*d)){for(const c of[sk,ln]){c.width=Math.round(W*d);c.height=Math.round(H*d)}mk.width=sk.width>>1;mk.height=sk.height>>1}else mx.clearRect(0,0,mk.width,mk.height);S.v=-1;S.auto=0;S.dirty=1;S.user.forEach(u=>stamp(...u));const R=RATIO[S.p.id+'-plan'],mh=small?H-250:H-104,mw=small?W-40:W*.62,h=Math.min(mh,mw/R);r.setProperty('--sh',h+'px');r.setProperty('--sw',h*R+'px');pc.width=h*R*d;pc.height=h*d;drawInk()}}
let lw=0;addEventListener('resize',()=>{if(innerWidth===lw&&small)return;lw=innerWidth;measure()});lw=innerWidth;
let ly=0;addEventListener('scroll',()=>{const y=scrollY,h=q('header')[0],lim=view==='home'?track.offsetTop+span()+H*.6:H*.7;h.classList.toggle('solid',y>lim);h.classList.toggle('off',y>lim&&y>ly+2);ly=y},{passive:true});
$('box').onclick=()=>$('box').close();
function frame(t){requestAnimationFrame(frame);M.sx=lerp(M.sx,calm?0:M.x,.06);M.sy=lerp(M.sy,calm?0:M.y,.06);
 if(view==='home'){if(scrollY<track.offsetTop+track.offsetHeight){const g=clamp((scrollY-track.offsetTop)/span())*(N-1);pos=calm?g:lerp(pos,g,.12);const c=Math.round(g);if(c!==cur&&!busy){cur=c;setFact()}arcade();if(!calm)drawDust(t);$('lamp').style.transform=`translate(${lerp(W/2,(M.sx+1)/2*W,.8)}px,${lerp(H*.5,(M.sy+1)/2*H,.7)}px)`}stones();story()}
 else{const y=scrollY;if(y<H)$('heroImg').style.transform=`translateY(${y*.25-H*.06}px) scale(${1+y/H*.12})`;sketch();obj();lens(t);elev();gal()}}
try{lang=localStorage.lang==='fr'?'fr':'ar'}catch{}history.scrollRestoration='manual';tr();requestAnimationFrame(frame);
const first=P.find(p=>'#'+p.id===location.hash);if(first){document.body.classList.remove('wait');cur=P.indexOf(first);show(first)}else{scrollTo(0,0);Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))]).then(intro)}
window.__t={enter,home,get S(){return S},get pos(){return pos}}
}
