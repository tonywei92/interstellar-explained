// A 3D star map of references. The film is the centre star; drag to turn it, pick a star to read about it.
(()=>{
 const $=s=>document.querySelector(s),c=$('#sky'),x=c.getContext('2d'),card=$('#eCard'),list=$('#eList'),calm=()=>window.site.isPaused();
 const ks=Object.keys(KINDS),HOW={said:'The makers said so',seen:'It\'s in the film',ours:'Our own comparison',after:'What came after'};let kind='all',sel=0,seen=false,raf=0,yaw=.4,pitch=.18,ty=null,tp=null,down=null,last=0,W=0,H=0,pts=[],moved=0;
 // each kind gets its own patch of sky, so the groups read as constellations
 const P=ECHOES.map((e,i)=>{const k=ks.indexOf(e[0]),same=ECHOES.filter(q=>q[0]===e[0]),j=same.indexOf(e),a=k/ks.length*6.283,t=j*2.4,r=.62*Math.sqrt((j+.6)/same.length),u=Math.cos(t)*r,v=Math.sin(t)*r*1.25,l=a+u,b=v;return{i,k:e[0],x:Math.sin(l)*Math.cos(b),y:Math.sin(b),z:Math.cos(l)*Math.cos(b),l,b}});
 const dust=Array.from({length:260},(_,i)=>{const y=1-2*(i+.5)/260,a=i*2.39996,r=Math.sqrt(1-y*y),d=1.5+((i*7919)%100)/90;return[Math.cos(a)*r*d,y*d,Math.sin(a)*r*d]});
 const show=i=>{sel=i;const e=ECHOES[i],K=KINDS[e[0]];card.style.setProperty('--k',K[1]);card.innerHTML=`<p class="kind">${K[0]}</p><h3>${e[1]}</h3><p class="when">${e[2]}</p><p class="link">${e[3]}</p><p>${e[4]}</p><p class="how how-${e[5]}">${HOW[e[5]]}</p>`;
  card.getAnimations().forEach(a=>a.cancel());if(!calm())card.animate([{opacity:0,transform:'perspective(900px) rotateY(-16deg) translateX(30px)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.2,.8,.2,1)'});
  [...list.children].forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));ty=-P[i].l+.52;tp=P[i].b*.8-.2;if(calm()){yaw=ty;pitch=tp}kick()};
 const rows=()=>{list.innerHTML=ECHOES.map((e,i)=>kind==='all'||e[0]===kind?`<button data-i="${i}" aria-pressed="${i===sel}" style="--k:${KINDS[e[0]][1]}">${e[1]}</button>`:'').join('')};
 const proj=(a,b,d)=>{const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),X=a*cy+d*sy,Z=-a*sy+d*cy,Y=b*cp-Z*sp,z=b*sp+Z*cp,s=2.9/(4.1-z),R=Math.min(W*.47,H*.5);return[W/2+X*R*s,H/2-Y*R*s,z,s]};
 const draw=()=>{const d=Math.min(devicePixelRatio,2);x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);x.lineCap='round';
  x.fillStyle='#e9e2d3';for(const q of dust){const[a,b,z,s]=proj(...q);if(s<0||z>3.4)continue;x.globalAlpha=Math.min(.75,.2+s*.24);x.fillRect(a,b,1.9*s,1.9*s)}
  pts=P.map(p=>{const[a,b,z,s]=proj(p.x,p.y,p.z);return{p,a,b,z,s,on:kind==='all'||p.k===kind}});const o=[W/2,H/2];
  for(const k of ks){const g=pts.filter(q=>q.p.k===k);x.strokeStyle=KINDS[k][1];for(let i=1;i<g.length;i++){x.globalAlpha=(g[i].on?.6:.07)*(.55+.45*(g[i].z+g[i-1].z)/2);x.lineWidth=1.2;x.beginPath();x.moveTo(g[i-1].a,g[i-1].b);x.lineTo(g[i].a,g[i].b);x.stroke()}}
  const S=pts[sel];if(S.on){x.globalAlpha=.9;x.strokeStyle=KINDS[S.p.k][1];x.lineWidth=2;x.beginPath();x.moveTo(...o);x.lineTo(S.a,S.b);x.stroke()}
  x.globalAlpha=1;const g=x.createRadialGradient(...o,0,...o,34);g.addColorStop(0,'#fff');g.addColorStop(.16,'#ffe2b8');g.addColorStop(1,'#ffb86000');x.fillStyle=g;x.beginPath();x.arc(...o,34,0,7);x.fill();x.font='600 15px Archivo,sans-serif';x.textBaseline='middle';x.textAlign='center';x.fillStyle='#ffe2b8';x.fillText('Interstellar',o[0],o[1]-32);
  const used=[[o[0]-52,o[1]-44,o[0]+52,o[1]+14]];x.textBaseline='middle';x.textAlign='center';
  for(const q of[...pts].sort((a,b)=>a.z-b.z)){const me=q.p.i===sel,r=(me?8:4.6)*q.s;x.globalAlpha=q.on?Math.max(.3,.62+q.z*.4):.12;x.fillStyle=KINDS[q.p.k][1];x.beginPath();x.arc(q.a,q.b,r,0,7);x.fill();if(me){x.lineWidth=2;x.strokeStyle='#fff';x.beginPath();x.arc(q.a,q.b,r+6,0,7);x.stroke()}}
  for(const q of[...pts].filter(q=>q.on&&(q.z>.1||q.p.i===sel)).sort((a,b)=>(b.p.i===sel)-(a.p.i===sel)||b.z-a.z)){const me=q.p.i===sel,f=me?17:14;x.font=`${me?700:500} ${f}px Archivo,sans-serif`;const t=ECHOES[q.p.i][1],w=x.measureText(t).width/2+6,X=Math.max(w,Math.min(W-w,q.a)),Y=q.b+(me?30:20)*Math.max(.8,q.s),B=[X-w,Y-f*.7,X+w,Y+f*.7];if(used.some(u=>B[0]<u[2]&&B[2]>u[0]&&B[1]<u[3]&&B[3]>u[1]))continue;used.push(B);x.globalAlpha=me?1:Math.min(1,.5+q.z*.5);x.fillStyle='#07090c';x.globalAlpha*=.55;x.fillRect(B[0],B[1],w*2,f*1.4);x.globalAlpha=me?1:Math.min(1,.5+q.z*.5);x.fillStyle=me?'#fff':'#e9e2d3';x.fillText(t,X,Y)}
  x.globalAlpha=1};
 const near=(a,b)=>{const d=Math.atan2(Math.sin(a-b),Math.cos(a-b));return d};
 const tick=t=>{raf=0;const dt=Math.min(.05,(t-last)/1000||.016);last=t;let go=false;if(!down){if(ty!==null){const e=1-Math.exp(-4.5*dt),dy=near(ty,yaw);yaw+=dy*e;pitch+=(tp-pitch)*e;if(Math.abs(dy)<.002&&Math.abs(tp-pitch)<.002)ty=null;go=true}if(!calm()&&ty===null){yaw+=Math.sin(t/4200)*.0009;go=true}}else go=true;draw();if(go&&seen)kick()};
 const kick=()=>{if(!raf&&seen)raf=requestAnimationFrame(tick)};
 const size=()=>{const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);W=r.width;H=r.height;c.width=W*d;c.height=H*d;draw()};new ResizeObserver(size).observe(c);
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;kick()}).observe(c);
 c.onpointerdown=e=>{down=[e.clientX,e.clientY];moved=0;ty=null;kick()};
 addEventListener('pointermove',e=>{if(!down)return;const a=e.clientX-down[0],b=e.clientY-down[1];moved+=Math.abs(a)+Math.abs(b);down=[e.clientX,e.clientY];yaw+=a*.006;pitch=Math.max(-.9,Math.min(.9,pitch+b*.005))});
 addEventListener('pointercancel',()=>down=null);
 addEventListener('pointerup',e=>{if(!down)return;down=null;if(moved<8){const r=c.getBoundingClientRect(),a=e.clientX-r.left,b=e.clientY-r.top,q=pts.filter(q=>q.on).map(q=>[Math.hypot(q.a-a,q.b-b)-q.z*6,q]).sort((m,n)=>m[0]-n[0])[0];if(q&&q[0]<30)show(q[1].p.i)}kick()});
 const chips=document.querySelectorAll('[data-e]');chips.forEach(b=>b.onclick=()=>{kind=b.dataset.e;chips.forEach(q=>q.setAttribute('aria-pressed',q===b));const ok=kind==='all'||ECHOES[sel][0]===kind;rows();show(ok?sel:ECHOES.findIndex(e=>e[0]===kind))});
 list.onclick=e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);if(innerWidth<=820)card.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'})}};
 const step=n=>{const a=P.filter(p=>kind==='all'||p.k===kind).map(p=>p.i);show(a[(a.indexOf(sel)+n+a.length)%a.length])};$('#ePrev').onclick=()=>step(-1);$('#eNext').onclick=()=>step(1);
 rows();show(0);
})();
