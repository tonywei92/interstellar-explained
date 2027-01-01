// Scroll choreography. Scrolling stays native; the values that drive the visuals are eased, which gives them weight.
// Only transforms, opacity and clip-path change, and only for what is on screen.
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
if(calm)root.classList.add('calm');
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),seg=(v,a,b)=>cl((v-a)/(b-a)),out=t=>1-(1-t)**3,io=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
let vw=innerWidth,vh=innerHeight,y=scrollY,force=true;const items=[];
// fn(p, top): p is 0 when the element's top meets the viewport's bottom, 1 when its bottom leaves the top
const on=(el,fn)=>el&&items.push({el,fn,t:0,h:0});
const measure=()=>{vw=innerWidth;vh=innerHeight;rail();for(const i of items){let t=0,e=i.el;while(e){t+=e.offsetTop;e=e.offsetParent}i.t=t;i.h=i.el.offsetHeight}force=true};
const pin=(i,y)=>cl((y-i.t)/Math.max(1,i.h-vh));

/* split headings into words that rise out of a mask */
const split=(el,by)=>{const s=el.textContent;el.setAttribute('aria-label',s);if(!/^H/.test(el.tagName))el.setAttribute('role','paragraph');
 el.innerHTML=s.split(' ').map(w=>`<span class="w" aria-hidden="true">${by==='char'?[...w].map(c=>`<i>${c}</i>`).join(''):`<i>${w}</i>`}</span>`).join(' ');return[...el.querySelectorAll('i')]};
$$('main h2,footer h2').forEach(h=>{const w=split(h);if(calm)return;on(h,(i,y)=>{const v=(y+vh-i.t)/vh;w.forEach((e,k)=>{const t=out(seg(v,.06+k*.045,.42+k*.045));e.style.transform=t===1?'none':`translateY(${(1-t)*115}%) rotate(${(1-t)*9}deg)`})})});

/* each band arrives as a curved horizon that flattens */
$$('.band').forEach(b=>{const e=document.createElement('div');e.className='edge';e.setAttribute('aria-hidden','true');b.prepend(e);if(!calm)on(b,(i,y)=>{e.style.transform=`scaleY(${1-io(seg((y+vh-i.t)/vh,.1,1))})`})});

/* opening: the title's letters drift apart as the planet scatters */
const title=split($('.cap h1'),'char');
if(!calm)on($('.flight'),(i,y)=>{const t=seg(y-i.t,0,vh*.62);title.forEach((e,k)=>{const a=k*2.4;e.style.transform=t?`translate(${Math.cos(a)*t*t*vw*.16}px,${(Math.sin(a*1.7)-.7)*t*t*vh*.34}px) rotate(${Math.sin(a*3)*t*t*70}deg)`:'none'})});

/* the one-minute version lights up as you read */
const lit=split($('#short .big'));
if(!calm)on($('#short .big'),(i,y)=>{const t=seg(y+vh*.82-i.t,0,i.h+vh*.22)*(lit.length+6);lit.forEach((e,k)=>{e.style.opacity=mix(.2,1,cl((t-k)/6))})});

/* story: one pinned stage, each scene opens through the last with its own shape */
const AGE=[10,10,12,12,35,35,87,87,99,99],L=$$('.scene'),C=$$('.beat-c'),N=L.length,st=$('.reel');
const slats=(e,n)=>{let s=[];for(let k=0;k<n;k++){const a=k/n*100,b=(k+e)/n*100;s.push(`${a}% 100%`,`${a}% 0%`,`${b}% 0%`,`${b}% 100%`)}return`polygon(${s.join(',')})`};
const wave=e=>{const s=['0% 101%'],top=mix(112,-12,e);for(let k=0;k<=24;k++)s.push(`${k/24*100}% ${top+Math.sin(k*.62+e*9)*7*(1-e*.4)}%`);return`polygon(${s.join(',')},100% 101%)`};
const SHAPE=[()=>'none',e=>`inset(0 ${(1-e)*50}%)`,e=>`circle(${e*78}% at 62% 46%)`,wave,e=>`inset(${(1-e)*50}% 0)`,e=>`polygon(0 0,${e*160}% 0,${e*160-60}% 100%,0 100%)`,e=>`circle(${e*78}% at 50% 50%)`,e=>slats(e,vw<700?6:12),e=>`ellipse(${40+e*90}% ${e*130}% at 50% 110%)`,e=>`inset(${(1-e)*42}% ${(1-e)*42}% round ${(1-e)*40}px)`];
// most scenes get equal time. The 23 years of messages get far more, and the wave, the spin and the slats open slowest
const LONG=4,EXTRA=1.9,WIDE={3:.5,6:.5,7:.5},open=k=>WIDE[k]||.28;
const beatAt=p=>{const u=p*(N-.3+EXTRA);return u<LONG?u:u<LONG+1+EXTRA?LONG+(u-LONG)/(1+EXTRA):u-EXTRA};
let clip=-1;
on(st,(i,y)=>{const v=beatAt(pin(i,y)),a=Math.min(N-1,Math.floor(v+.16));
 L.forEach((l,k)=>{const e=k?io(seg(v,k-open(k),k)):1,gone=k<N-1&&v>=k+1,show=e>0&&!gone;l.style.visibility=show?'visible':'hidden';if(!show)return;
  const t=seg(v,k-.36,k+1),m=l.firstElementChild;
  if(calm){l.style.opacity=e;return}
  l.style.clipPath=e===1?'none':SHAPE[k](e);
  m.style.transform=`translate3d(${mix(2.5,-2.5,t)*(k%2?1:-1)}%,0,0) scale(${mix(1.2,1.06,t)}) rotate(${k===6?(1-e)*-50:0}deg)`});
 C.forEach((c,k)=>{const n=k===LONG?seg(v,k+.47,k+.55):k?seg(v,k-.16,k+.12):1,x=k<N-1?k===LONG?seg(v,k+.84,k+.95):seg(v,k+.5,k+.74):0,s=n>0&&x<1;c.style.visibility=s?'visible':'hidden';if(!s)return;
  const b=c.children;c.style.opacity=Math.min(1,n*1.6)*(1-x);if(calm)return;
  b[0].style.transform=`translate3d(0,${(1-out(n))*vh*.3-x*x*vh*.34}px,0)`;b[1].style.transform=`translate3d(0,${(1-out(n))*vh*.14-x*x*vh*.16}px,0)`});
 if(a!==clip){clip=a;window.site.clip(L[a].querySelector('video'))}
 // the numbers roll between scenes. Behind the bookshelf, they sweep through her childhood and adulthood
 const k=Math.min(N-2,Math.floor(v)),f=io(seg(v-k,.64,1));let age=mix(AGE[k],AGE[k+1],f);if(a===7)age=10+25*(.5-.5*Math.cos(seg(v,6.84,7.64)*Math.PI*4));
 let yr=mix(BEATS[k].y,BEATS[k+1].y,f);if(v>=3&&v<4.6){const g=seg(v,4.02,4.44);age=mix(12,35,g);yr=mix(2,25,g)}$('#age').textContent=Math.round(age);$('#yrs').textContent=Math.round(yr);$('#span').style.transform=`scaleX(${yr/89})`;$('#note').textContent=a===7?'every age at once':a>1?'roughly':'when he leaves'});

/* labs tip up into view while their text trails */
$$('.lab').forEach(l=>{if(calm)return;const[a,r]=l.children;on(l,(i,y)=>{const t=out(seg((y+vh-i.t)/vh,.05,.75)),q=(y+vh/2-i.t-i.h/2)/vh;
 r.style.transform=t===1?'none':`perspective(1400px) translateY(${(1-t)*130}px) rotateX(${(1-t)*26}deg) scale(${mix(.86,1,t)})`;
 a.style.transform=vw>820?`translateY(${cl(q,-1,1)*-70}px)`:'none'})});

/* gates: short flights through the particle world between sections, with words passing the camera */
const gates=$$('.gate'),gc=document.createElement('canvas'),gf=new Flight(gc,null,vw<760?12000:26000),inView=new Set();gf.show(false);gf.pause(window.site.isPaused());window.site.pause=v=>gf.pause(v);
const gio=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?inView.add(e.target):inView.delete(e.target));gf.show(inView.size>0)});gates.forEach(g=>gio.observe(g));
const PATH={worm:[1,p=>({d:mix(6.5,-2.6,p),pitch:mix(.7,1.5708,io(seg(p,0,.35))),yaw:p*2.6})],lives:[4,p=>({d:mix(7,-2.2,p),pitch:mix(.3,.02,p),yaw:mix(.2,1.5,io(seg(p,0,.55)))})],hole:[3,p=>({d:mix(8,.3,io(p)),pitch:mix(.35,1.45,p),yaw:p*3.4})]};
gates.forEach(g=>{const[n,path]=PATH[g.dataset.gate],b=[...g.querySelectorAll('b')],s=g.firstElementChild;
 on(g,(i,y)=>{const q=(y+vh-i.t)/(i.h+vh);if(q<=0||q>=1)return;if(gc.parentNode!==s)s.prepend(gc);const p=seg(y,i.t-vh*.6,i.t+i.h-vh*.35);gf.cam=path(calm?.3:p);gf.cur=n;gf.to(n);
  b.forEach((e,k)=>{const t=seg(p,.12+k*.22,.5+k*.22),z=mix(-2600,760,t);e.style.opacity=seg(t,0,.35)*(1-seg(t,.86,1));e.style.transform=calm?`translateY(${(k-1)*1.2}em)`:`translate3d(0,${(k-1)*26}px,${z}px) rotateX(${(1-t)*24}deg)`})})});

/* characters: a ring of portraits that turns in 3D */
const cs=$('#cast'),cy=$('#cyl'),who=[...$('#who').children],face=[...cy.children],dots=[...$('#dots').children];let star=-1;
const meet=i=>scrollTo({top:tops(cs)+(i+.5)/who.length*(cs.offsetHeight-vh),behavior:calm?'auto':'smooth'});dots.forEach((d,i)=>d.onclick=()=>meet(i));
on(cs,(i,y)=>{const n=who.length,p=pin(i,y)*n,k=Math.min(n-1,Math.floor(p)),f=p-k,c=cl(k-.5+(f<.3?mix(0,.5,io(f/.3)):f>.7?mix(.5,1,io((f-.7)/.3)):.5),0,n-1),into=out(seg((y+vh-i.t)/vh,.1,1));
 cy.style.transform=`translateZ(calc(var(--r) * ${calm?-1:mix(-2.2,-1,into)})) rotateX(${calm?0:(1-into)*-26-3}deg) rotateY(${-c*360/n}deg)`;
 face.forEach((e,j)=>{let d=Math.abs(j-c);d=Math.min(d,n-d);e.style.opacity=mix(1,.28,cl(d/1.4))});
 who.forEach((e,j)=>{const d=p-j-.5,a=1-seg(Math.abs(d),.34,.5);const s=j===0&&d<0||j===n-1&&d>0?1:a;e.style.visibility=s>0?'visible':'hidden';e.style.opacity=s;if(!calm)[...e.children].forEach((b,q)=>{b.style.transform=s===1?'none':`translateY(${-Math.sign(d)*(1-s)*(90-q*18)}px)`})});
 if(k!==star){star=k;dots.forEach((d,j)=>j===k?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current'))}});

/* deep scenes: captions hand over to each other, with the heading and text at different depths */
const words=(el,at)=>{const c=[...el.querySelectorAll('.deep-c')];return p=>c.forEach((e,k)=>{const n=k?seg(p,at[k],at[k]+.035):1,x=k<c.length-1?seg(p,at[k+1]-.03,at[k+1]):0,s=n>0&&x<1;e.style.visibility=s?'visible':'hidden';if(!s)return;
 e.style.opacity=n*(1-x);if(calm)return;[...e.children].forEach((b,j)=>{b.style.transform=`translate3d(0,${((1-out(n))*.2-x*x*.24)*vh*(j?.5:1)}px,0)`})})};
const hp=$('#hole3d'),tp=$('#tess3d'),H=window.site.hole,Te=window.site.tess,hw=words(hp,[0,.2,.4,.6,.84]),tw=words(tp,[0,.09,.18,.28,.39,.56,.72]);let hv=0,tv=0;
// black hole: a long arc over the disk, then straight down to the edge
const hole=()=>{const p=hv,o=H.b.o,r=p<.6?mix(34,11,io(p/.6)):mix(11,1.03,1-(1-seg(p,.6,.97))**1.5),wide=vw>820;
 o.dist=r;o.tilt=cl(p<.4?mix(.05,.5,io(seg(p,0,.4))):mix(.5,.17,io(seg(p,.4,.75))),.03,1.4)+H.look[1];o.tilt=cl(o.tilt,.04,1.45);o.yaw=p*2.4-H.look[0];
 // close in, the view widens so the dark never simply fills the screen
 const sh=2.598*Math.sqrt(Math.max(0,1-1/r))/r,ang=r>1.5?Math.asin(Math.min(1,sh)):Math.PI-Math.asin(Math.min(1,sh));
 o.zoom=Math.min(mix(1.25,1,seg(p,0,.3)),mix(.3,.42,seg(p,.6,.9))/(1.55*Math.tan(Math.min(1.42,ang))));o.x=wide?mix(.34,0,io(seg(p,.55,.85))):0;o.y=wide?mix(.06,0,p):mix(.24,.05,seg(p,.5,.9));
 $('.void').style.opacity=seg(p,.9,.97);$('#hd').textContent=r.toFixed(r<10?2:0);const mi=60/Math.sqrt(1-1/r);$('#ht').textContent=`${Math.floor(mi/60)} h ${String(Math.floor(mi%60)).padStart(2,'0')} min`;window.site.redraw()};
// tesseract: one direction at a time, then travel along the fourth
const tes=()=>{const p=tv,o=Te.b.o,g=(a,b)=>io(seg(p,a,b)),go=seg(p,.68,1),wide=vw>820,e=[g(.06,.13),g(.16,.23),g(.25,.33),g(.37,.48)];
 o.ext=e.map(v=>Math.max(.0001,v));o.turn=Math.sin(seg(p,.45,.6)*Math.PI)*1.15;o.many=g(.56,.66);o.travel=go*go*(3-go)*.5*17;o.dist=mix(mix(4.6,5.2,g(.3,.48)),2.15,g(.6,.8));
 o.yaw=mix(.15,.62,g(.14,.34))-g(.6,.76)*.5+go*.9+Te.look[0];o.pitch=mix(0,.42,g(.16,.34))-g(.6,.78)*.34+Te.look[1];
 o.x=wide?mix(.3,.0,g(.62,.8)):0;o.y=wide?0:mix(.26,.1,g(.62,.8));
 $('#dim').textContent=e.reduce((a,b)=>a+Math.round(b),0)+'D';window.site.redraw()};
on(hp,(i,y)=>{hv=pin(i,y);hole();hw(hv)});on(tp,(i,y)=>{tv=pin(i,y);tes();tw(tv)});window.site.look=()=>{hole();tes()};

/* the loop: scrolling turns the wheel */
const lp=$('.loop-pin'),ring=$('#ring'),rt=[...ring.querySelectorAll('text')];let step=0;
const turn=s=>scrollTo({top:tops(lp)+(s+.5)/6*(lp.offsetHeight-vh),behavior:calm?'auto':'smooth'});
const tops=e=>items.find(i=>i.el===e).t;
on(lp,(i,y)=>{const p=pin(i,y)*6,s=Math.min(5,Math.floor(p)),f=p-s,a=(s+(s<5?io(seg(f,.7,1)):0))*60;
 const n=Math.min(5,Math.round(a/60));if(n!==step){step=n;window.site.loop(n)}
 if(calm)return;ring.style.transform=`rotate(${-a}deg)`;rt.forEach(t=>t.setAttribute('transform',`rotate(${a} ${t.getAttribute('x')} ${t.getAttribute('y')})`));
 const d=Math.abs(f-.5)*2,o=s<5&&f>.5||s>0&&f<.5?1-seg(d,.5,1):1;$('.loop-say').style.opacity=Math.max(.0,o);$('.loop-say').style.transform=`translateY(${(f<.5?1:-1)*(1-o)*46}px)`});
$$('#ring g').forEach((g,i)=>{g.onclick=()=>turn(i);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();turn(i)}}});
$('#ln').onclick=()=>turn((step+1)%6);$('#lb').onclick=()=>turn((step+5)%6);

/* Dr. Mann: cards stack, and what's underneath is uncovered */
const cards=$$('.says');cards.forEach((c,k)=>{c.style.setProperty('--k',k);const u=c.querySelector('.under'),t=c.querySelector('.tag');if(calm)return;
 on(c.parentNode,(i,y)=>{const top=y+vh-(i.t+k*(i.h/cards.length)),v=top/vh,w=io(seg(v,.42,.86)),n=k<5?seg(v,1.05,1.9):0;u.style.clipPath=w===1?'none':`inset(0 ${(1-w)*100}% 0 0)`;
  const z=out(seg(v,.84,.98));t.style.transform=`rotate(-5deg) scale(${mix(2.2,1,z)})`;t.style.opacity=z;c.firstElementChild.style.transform=n?`scale(${1-n*.06})`:'none'})});

/* the poem's shape: 19 lines draw themselves */
const pl=$$('.vil i');if(!calm)on($('.vil'),(i,y)=>{i.el.style.transform=`perspective(1100px) rotateX(${(1-out(seg((y+vh-i.t)/vh,.1,1)))*52}deg)`;const t=seg(y+vh*.9-i.t,0,i.h*.6+vh*.35)*25;pl.forEach((e,k)=>{e.style.transform=`scaleX(${out(cl((t-k)/6))})`})});
$$('.three>div').forEach((e,k)=>{if(!calm)on(e.parentNode,(i,y)=>{const t=out(seg((y+vh-i.t)/vh,.05+k*.1,.6+k*.1));e.style.transform=vw>820?`translateY(${(1-t)*(90+k*70)}px)`:'none'})});

/* plot holes slide together from either side */
$$('.hole').forEach(h=>{if(!calm)on(h,(i,y)=>{const t=1-out(seg((y+vh-i.t)/vh,0,.38)),[a,b]=h.children;a.style.transform=t?`translateX(${-t*(vw>820?60:14)}px)`:'none';b.style.transform=t?`translateX(${t*(vw>820?60:14)}px)`:'none'})});

/* fun facts travel sideways */
const fr=$('.rail-pin'),tr=$('#factList');let far=0;
function rail(){if(calm||!fr)return;far=Math.max(0,tr.scrollWidth-vw);fr.style.height=far+vh+'px'}
if(!calm){on(fr,(i,y)=>{const x=pin(i,y)*far;tr.style.transform=`translate3d(${-x}px,0,0)`;[...tr.children].forEach((c,k)=>{const q=(c.offsetLeft-x)/vw-.4;if(Math.abs(q)<1.3)c.style.transform=`perspective(900px) rotateY(${cl(q,-1,1)*-42}deg) translateY(${Math.sin(k*2.1)*vh*.07+q*(k%2?46:-46)}px) rotate(${q*(k%2?4:-4)}deg)`})});
 // keyboard and screen-reader users: bring a focused card into view
 [...tr.children].forEach(c=>c.onfocus=()=>{tr.parentNode.scrollLeft=0;scrollTo({top:tops(fr)+cl((c.offsetLeft-vw*.1)/far)*(fr.offsetHeight-vh)})})}

/* the close: everyone's clock. Scrolling and the slider move the same year, then the words arrive */
const c1=$('.c1'),c2=$('.c2'),cr=$('#cr'),ln=$$('.ln'),clo=$('#close'),C0=.03,C1=.52;
const EV=[[0,'Cooper leaves'],[2,'Through the wormhole, to the water planet'],[25,'The messages. Romilly dies soon after'],[26,'Around the black hole'],[77,'Inside the black hole'],[86,'Missing years, never explained'],[89,'Cooper and Murph meet again']];
const LIVED={murph:y=>[y,`aged ${Math.round(10+y)}`],tom:y=>y<26?[y,`aged ${Math.round(15+y)}`]:[26,'we never hear of him again'],rom:y=>y<2?[0,'asleep']:y<25.5?[y-2,`${Math.round(y-2)} years waiting`]:[23,'23 years waiting, then gone'],
 coop:y=>[y<2?0:y<25?.2:1,`aged ${y<25.5?35:36}, or so`],amel:y=>[y<2?0:y<25?.2:1,y<25.5?'hardly a day older':'about a year older']};
const years=y=>{$('#cy').textContent=Math.round(y);$('#ce').textContent=EV.filter(e=>y>=e[0]-.4).pop()[1];ln.forEach(l=>{const[v,t]=LIVED[l.dataset.n](y);l.querySelector('b').textContent=t;l.lastElementChild.style.transform=`scaleX(${Math.max(.006,v/89)})`})};
cr.oninput=()=>{const y=+cr.value;if(calm)years(y);else scrollTo({top:tops(clo)+(C0+(C1-C0)*y/89)*(clo.offsetHeight-vh),behavior:'instant'})};
if(calm){cr.value=89;years(89)}else on(clo,(i,y)=>{const p=pin(i,y),g=seg(p,C0,C1)*89;years(g);if(document.activeElement!==cr||Math.abs(cr.value-g)>1.5)cr.value=g;c1.style.opacity=seg(p,.55,.64);c2.style.opacity=seg(p,.7,.8)});

/* page progress */
on(document.body,(i,y)=>{$('#prog').style.transform=`scaleX(${cl(y/(i.h-vh))})`});

let last=0;const tick=ms=>{const d=Math.min(.05,(ms-last)/1000);last=ms;const g=scrollY,o=y;
 // long jumps (menu links) land straight away
 y=calm||Math.abs(g-y)>vh*3?g:y+(g-y)*(1-Math.exp(-d*9));if(Math.abs(g-y)<.3)y=g;
 if(force||y!==o){for(const i of items){if(force||(i.t<Math.max(y,o)+vh*1.3&&i.t+i.h>Math.min(y,o)-vh*.4))i.fn(i,y)}force=false}requestAnimationFrame(tick)};
addEventListener('resize',measure);new ResizeObserver(measure).observe($('main'));document.fonts?.ready.then(measure);measure();y=scrollY;requestAnimationFrame(tick);
}
