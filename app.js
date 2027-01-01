{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const press=(list,on)=>list.forEach(b=>b.setAttribute('aria-pressed',b===on));
let paused=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* explanation depth */
const lv=$$('[data-l]');
const setLevel=n=>{document.body.dataset.level=n;press(lv,lv[n-1]);try{localStorage.level=n}catch{}};
lv.forEach(b=>b.onclick=()=>setLevel(+b.dataset.l));
try{if(/^[123]$/.test(localStorage.level))setLevel(+localStorage.level)}catch{}

/* story */
$('#beats').innerHTML=BEATS.map(b=>`<div class="scene">${b.clip
 ?`<video muted loop playsinline preload="none" poster="assets/clip/${b.clip}.webp" src="assets/clip/${b.clip}${(w=>w<900?'-small':w>2100?'-large':'')(innerWidth*Math.min(devicePixelRatio,2))}.mp4" aria-label="Silent clip from the film: ${b.t}"></video>`
 :`<img loading="lazy" decoding="async" src="assets/img/${b.img}-2560.webp" srcset="${[1280,2560,3840].map(w=>`assets/img/${b.img}-${w}.webp ${w}w`).join()}" sizes="max(100vw,178vh)" alt="Still from the film: ${b.t}">`}</div>`).join('')+BEATS.map(b=>`<article class="beat-c" style="--bg:${b.bg};--fg:${b.fg}"><h3>${b.t}</h3><p>${b.x}</p></article>`).join('');

/* black hole lab, drawn only while visible */
const holes=[{c:$('#bh2'),b:blackHole($('#bh2'),{tilt:.1}),on:false},{c:$('#tess'),b:tesseract($('#tess')),on:false}];
let time=8,prev=0;
const still=()=>holes.forEach(h=>h.on&&h.b.draw(time,false));
const frame=ms=>{const d=Math.min(.1,(ms-prev)/1000);prev=ms;if(!paused&&!document.hidden){time+=d;holes.forEach(h=>h.on&&h.b.draw(time,true))}requestAnimationFrame(frame)};
const seen=new IntersectionObserver(es=>es.forEach(e=>{const h=holes.find(h=>h.c===e.target);h.on=e.isIntersecting;if(h.on&&paused)h.b.draw(time,false)}));
holes.forEach(h=>seen.observe(h.c));addEventListener('resize',still);requestAnimationFrame(frame);
const dp=$$('[data-d]');dp.forEach(b=>b.onclick=()=>{press(dp,b);holes[0].b.o.doppler=+b.dataset.d;if(paused)still()});

/* opening flight: scroll position drives the scene */
const fl=$('.flight'),caps=$$('.cap'),jump=$$('.chap button'),fly=new Flight($('#fly'),$('#marks'),innerWidth<760?18000:36000);
const span=()=>fl.offsetHeight-$('.stage').offsetHeight;let chap=-1;
const ride=()=>{const v=Math.max(0,Math.min(5.3,(scrollY-fl.offsetTop)/span()*5.3)),t=Math.min(5,v),k=Math.min(4,Math.floor(t)),f=t-k;
 // hold each shape for a moment before it breaks apart
 const s=Math.max(0,Math.min(1,(f-.2)/.6));fly.to(k+s);const c=Math.round(t);
 if(c!==chap){chap=c;caps.forEach((e,i)=>e.classList.toggle('on',i===c));jump.forEach((b,i)=>{if(i===c){b.setAttribute('aria-current','true');const p=b.parentNode;p.scrollLeft=b.offsetLeft-p.offsetLeft-60}else b.removeAttribute('aria-current')})}};
jump.forEach((b,i)=>b.onclick=()=>scrollTo({top:fl.offsetTop+i/5.3*span()+(i===5?8:0)}));
addEventListener('scroll',ride,{passive:true});addEventListener('resize',ride);ride();
const fo=new IntersectionObserver(es=>es.forEach(e=>fly.show(e.isIntersecting)));fo.observe($('.stage'));

/* drag to look around: sideways turns, up and down tilts (vertical swipes still scroll on touch) */
holes.forEach(h=>{let d=null;h.look=[0,0];h.c.onpointerdown=e=>{d=[e.clientX,e.clientY,...h.look];h.c.setPointerCapture(e.pointerId)};
 h.c.onpointermove=e=>{if(d){h.look=[d[2]+(e.clientX-d[0])*.005,Math.max(-.9,Math.min(.9,d[3]+(e.clientY-d[1])*.004))];window.site.look()}};h.c.onpointerup=h.c.onpointercancel=()=>d=null});

/* clips play only in view */
const vids=$$('video'),vis=new Set();
const sync=()=>vids.forEach(v=>!paused&&vis.has(v)?v.play().catch(()=>{}):v.pause());
// motion.js reports which scene is showing
window.site={pause(){},isPaused:()=>paused,hole:holes[0],tess:holes[1],look(){},redraw:()=>{if(paused)still()},clip:v=>{vis.clear();if(v)vis.add(v);sync()}};
const mo=()=>{$('#motion').textContent=paused?'Play motion':'Pause motion';fly.pause(paused);window.site.pause(paused);sync()};
$('#motion').onclick=()=>{paused=!paused;mo()};mo();

/* time dilation: 7 Earth years per hour */
const dil=()=>{const m=+$('#hrs').value,y=m/60*7,h=Math.floor(m/60),r=m%60;
 $('#hOut').textContent=(h?h+' h ':'')+(r||!h?r+' min':'');
 $('#yOut').textContent=y<1?Math.round(y*12)+' months':y.toFixed(1)+' years';
 $('#b2').style.width=y/35*100+'%';$('#b1').style.width='2px';
 $('#yMsg').textContent=m===0?'Nothing lost yet.':m<30?'Even a quick look costs you birthdays.':m<120?'A child you left in primary school is a teenager.':m<190?'The child you left has grown up.':m<=210?"About what the crew lost: 23 years. Murph went from roughly 12 to 35.":'Your child may now be older than you were when you left.'};
$('#hrs').oninput=dil;dil();

/* wormhole: a strip of fixed length curling up */
const fold=()=>{const f=$('#bend').value/100,L=500,a=Math.max(.001,f*1.86*Math.PI),R=L/a,N=60,pt=[];
 for(let i=0;i<=N;i++){const t=(i/N-.5)*a;pt.push([R*Math.sin(t),R*Math.cos(t)-R])}
 const lo=Math.min(...pt.map(p=>p[1])),mid=-lo/2,P=pt.map(p=>[300+p[0],165-p[1]-mid]),A=P[0],B=P[N],gap=Math.hypot(A[0]-B[0],A[1]-B[1]);
 const near=gap<120,S=p=>p.map(n=>n.toFixed(1)).join(' ');
 $('#fold').innerHTML=`<path d="M${P.map(S).join('L')}" fill="none" stroke="#8fc1c4" stroke-width="9" stroke-linecap="round"/>
 <path d="M${S(A)}L${S(B)}" stroke="#d8432b" stroke-width="${near?12:3}" stroke-dasharray="${near?'none':'2 10'}" stroke-linecap="round"/>
 <circle cx="${A[0]}" cy="${A[1]}" r="13" fill="#e9e2d3"/><circle cx="${B[0]}" cy="${B[1]}" r="13" fill="#e9e2d3"/>
 <text x="${A[0]-20}" y="${A[1]-26}" text-anchor="${f<.3?'start':'end'}">Saturn</text><text x="${B[0]+20}" y="${B[1]-26}" text-anchor="${f<.3?'end':'start'}">Far galaxy</text>`;
 const pc=Math.max(1,Math.round(gap/5));
 $('#foldMsg').textContent=f<.02?'Flat space. The only way is the long way.':`The shortcut (red) is now ${pc}% of the long way round (blue).`+(near?' Close enough for a tunnel.':'')};
$('#bend').oninput=fold;fold();

/* plan A and plan B */
{const pb=$$('[data-p]'),sv=$('#plan'),R=(i,n)=>{const t=Math.sin(i*n*127.1)*43758.5;return t-Math.floor(t)};let plan='a',data=false;
 const people=Array.from({length:44},(_,i)=>{const a=R(i+1,1)*6.283,r=Math.sqrt(R(i+1,2))*46;return[95+Math.cos(a)*r,150+Math.sin(a)*r,505+Math.cos(a)*r,150+Math.sin(a)*r]});
 sv.innerHTML=`<circle cx="95" cy="150" r="64" fill="#3b2f22"/><circle cx="505" cy="150" r="64" fill="#21404a"/><text x="95" y="246">Earth</text><text x="505" y="246">A new home</text><path id="pl1" d="M170 130Q300 40 430 130"/><path id="pl2" d="M170 130Q300 40 430 130"/><g id="plGap"><circle cx="300" cy="85" r="25"/><text x="300" y="86">?</text></g><path id="pl3" d="M300 205Q400 226 432 184"/><text id="plS" x="300" y="246">The ship</text>`+people.map((p,i)=>`<circle class="pp" cx="${p[0]}" cy="${p[1]}" r="4" style="--dx:${(p[2]-p[0]).toFixed(1)}px;--dy:${(p[3]-p[1]).toFixed(1)}px;--w:${(i*.03).toFixed(2)}s"/>`).join('')+Array.from({length:14},(_,i)=>`<circle class="em" cx="${272+i%7*9}" cy="${200+(i/7|0)*9}" r="3" style="--dx:${(205+(R(i+1,3)-.5)*60).toFixed(1)}px;--dy:${(-50+(R(i+1,4)-.5)*60).toFixed(1)}px;--w:${(i*.05).toFixed(2)}s"/>`).join('');
 const set=()=>{press(pb,pb.find(b=>b.dataset.p===plan));sv.setAttribute('class',plan==='b'?'pb':data?'pa on':'pa');$('#planGo').hidden=plan==='b';$('#planGo').textContent=data?'Take the data away':'Drop in the black hole data';
  $('#planMsg').textContent=plan==='b'?'It works with what they have. But it saves a species, not a single person alive today. Everyone on Earth is left to die.':data?'With the other half of the equation, Murph can finish it. People leave Earth in great stations. This is what the watch was for.':'The path is broken. Half the equation is missing, so nobody can leave. The professor knew, and hid it from the crew.'};
 pb.forEach(b=>b.onclick=()=>{plan=b.dataset.p;set()});$('#planGo').onclick=()=>{data=!data;set()};set()}

/* the tick: original click and ship hum, made here; 1.25 s here is about 21 hours on Earth */
{const T=1.25,DAY=T/3600*7*365.25,rig=$('#listen');let A=null,hum=null,out=null,on=false,outside=false,n=0,next=0,id=0;
 $('#tkm').innerHTML=Array.from({length:24},(_,i)=>`<path d="M110 12V${i%6?20:28}" stroke="#8fc1c4" stroke-width="${i%6?2:4}" transform="rotate(${i*15} 110 110)"/>`).join('')+'<path id="tkh" d="M110 110V34" stroke="#ff8a70" stroke-width="4" stroke-linecap="round"/>';
 const init=()=>{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;A=new C();out=A.createGain();out.gain.value=.55;out.connect(A.destination);const b=A.createBuffer(1,A.sampleRate*3,A.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++)d[i]=l=l*.985+(Math.random()*2-1)*.06;const s=A.createBufferSource();s.buffer=b;s.loop=true;hum=A.createGain();hum.gain.value=0;s.connect(hum).connect(out);s.start()};
 const click=()=>{if(!A||outside)return;const t=A.currentTime,o=A.createOscillator(),g=A.createGain();o.type='triangle';o.frequency.setValueAtTime(1500,t);o.frequency.exponentialRampToValueAtTime(420,t+.03);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);o.connect(g).connect(out);o.start(t);o.stop(t+.08)};
 const level=()=>{if(A)hum.gain.setTargetAtTime(on&&!outside?.16:0,A.currentTime,outside?.01:.25)};
 const face=()=>{const e=n*DAY,s=Math.round(n*T);$('#tkY').textContent=s<60?s+' s':Math.floor(s/60)+' min '+s%60+' s';$('#tkE').textContent=!n?'nothing yet':e<1.5?'about a day':e<60?Math.round(e)+' days':(e/30.44).toFixed(1)+' months';$('#tkh').style.transform=`rotate(${e*360}deg)`};
 const beat=()=>{if(!on)return;n++;click();face();if(!paused)$('#tkp').animate([{transform:'scale(1.25)',opacity:1},{transform:'scale(1)',opacity:.7}],{duration:600,easing:'cubic-bezier(.2,.8,.2,1)'});next+=T*1000;id=setTimeout(beat,Math.max(0,next-performance.now()))};
 const stop=()=>{if(!on)return;on=outside=false;clearTimeout(id);level();ui()};
 const ui=()=>{$('#tkGo').textContent=on?'Stop the clock':'Start the clock, with sound';$('#tkOut').hidden=!on;$('#tkOut').textContent=outside?'Go back inside':'Step outside the ship';$('#tkMsg').textContent=!on?(n?'Stopped. The days you lost stay lost.':'A plain click we made ourselves, not music from the film.'):outside?'Silence. There is no air out here to carry sound. The clock hasn\'t stopped.':'Each click is about 21 hours on Earth.'};
 $('#tkGo').onclick=()=>{if(on)return stop();if(!A)init();A?.resume();on=true;n=0;face();level();ui();next=performance.now()+300;id=setTimeout(beat,300)};
 $('#tkOut').onclick=()=>{outside=!outside;level();ui()};
 new IntersectionObserver(e=>{if(!e[0].isIntersecting)stop()}).observe(rig);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})}

/* morse watch */
const M={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..',0:'-----',1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.'};
$('#watch').innerHTML='<circle cx="100" cy="100" r="94" fill="#8c98a0"/><circle cx="100" cy="100" r="84" fill="#e9e2d3"/>'+Array.from({length:60},(_,i)=>`<path d="M100 22V${i%5?27:36}" stroke="#1d1710" stroke-width="${i%5?1:4}" transform="rotate(${i*6} 100 100)"/>`).join('')+'<path d="M100 104V58" stroke="#1d1710" stroke-width="7" transform="rotate(305 100 100)"/><path d="M100 106V36" stroke="#1d1710" stroke-width="5" transform="rotate(48 100 100)"/><path id="hand" d="M100 118V26" stroke="#d8432b" stroke-width="3"/><circle cx="100" cy="100" r="6" fill="#d8432b"/>';
const hand=a=>$('#hand').setAttribute('transform',`rotate(${a} 100 100)`);hand(180);
const wait=ms=>new Promise(r=>setTimeout(r,ms));let run=0;
const show=(w,i)=>{$('#code').replaceChildren(...w.map((c,k)=>{const e=document.createElement(k===i?'b':'span');e.textContent=M[c].replace(/\./g,'•').replace(/-/g,'–')+'   ';return e}))};
const word=()=>[...$('#msg').value.toUpperCase()].filter(c=>M[c]);
const send=async()=>{const id=++run,w=word();if(!w.length){$('#code').textContent='Type a letter or number first.';return}
 for(let i=0;i<w.length;i++){show(w,i);for(const s of M[w[i]]){hand(s==='.'?186:198);await wait(s==='.'?140:420);if(id!==run)return;hand(180);await wait(170);if(id!==run)return}await wait(300);if(id!==run)return}show(w,-1)};
$('#send').onclick=send;$('#msg').onkeydown=e=>{if(e.key==='Enter')send()};$('#msg').oninput=()=>{run++;hand(180);show(word(),-1)};show(word(),-1);

/* the loop */
let at=0;const xy=i=>{const a=i*Math.PI/3-Math.PI/2;return[200+145*Math.cos(a),200+145*Math.sin(a)]};
$('#ring').innerHTML='<circle cx="200" cy="200" r="145" fill="none" stroke="#a5775a" stroke-width="4"/>'+LOOP.map((l,i)=>{const[x,y]=xy(i),a=i*60+30;return`<path d="M200 47l12 8-12 8z" fill="#a5775a" transform="rotate(${a} 200 200)"/><g role="button" tabindex="0" aria-label="${l[0]}"><circle cx="${x}" cy="${y}" r="34"/><text x="${x}" y="${y}">${i+1}</text></g>`}).join('')+'<text x="200" y="200" fill="#f2e6d6">The loop</text>';
const gs=$$('#ring g');
const go=i=>{at=(i+6)%6;$('#lt').textContent=LOOP[at][0];$('#lp').textContent=LOOP[at][1];gs.forEach((g,k)=>{g.children[0].setAttribute('fill',k===at?'#d8432b':'#e0c7a8');g.children[1].setAttribute('fill',k===at?'#fff':'#3a2116');g.setAttribute('aria-pressed',k===at)});$('#ln').textContent=at===5?'Back to the first event':'Next event'};
go(0);window.site.loop=go;
// the stills are lazy until the reader gets near, then all load together so no scene opens empty
{const near=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){$$('#beats img').forEach(i=>i.loading='eager');near.disconnect()}},{rootMargin:'100%'});near.observe($('#cast'));near.observe($('#story'))}
$('#qa').innerHTML=QA.map(q=>`<div><h3>${q[0]}</h3><p>${q[1]}</p></div>`).join('');

/* Dr. Mann and the poem */
$('#mannList').innerHTML=MANN.map(m=>`<article class="says"><div class="card"><div class="over"><h3>${m[0]}</h3><b>On the surface</b><p>${m[1]}</p></div><div class="under"><b>Underneath</b><p>${m[2]}</p></div><p class="tag">${m[3]}</p></div></article>`).join('');
$('.vil').innerHTML=Array.from({length:19},(_,i)=>{const n=i+1,k=[1,6,12,18].includes(n)?'ra':[3,9,15,19].includes(n)?'rb':'';return`<i class="${k}" style="width:${k?100:58+(i*37%23)}%${i%3===2&&i<15?';margin-bottom:22px':''}"></i>`}).join('');
$('#poemList').innerHTML=POEM.map(p=>`<div><h3>${p[0]}</h3><p>${p[1]}</p><p>${p[2]}</p></div>`).join('');

/* whys */
$('#whyList').innerHTML=WHYS.map(w=>`<details data-k="${w[0]}"><summary>${w[1]}</summary><p>${w[2]}</p></details>`).join('');
const wd=$$('#whyList details'),wb=$$('[data-w]');let wk='all';
const sift=()=>{const q=$('#wq').value.trim().toLowerCase();let n=0;wd.forEach(d=>{const ok=(wk==='all'||d.dataset.k===wk)&&(!q||d.textContent.toLowerCase().includes(q));d.hidden=!ok;n+=ok});$('#wn').textContent=n?`${n} ${n===1?'question':'questions'}`:'No match. Try another word.'};
wb.forEach(b=>b.onclick=()=>{press(wb,b);wk=b.dataset.w;sift()});$('#wq').oninput=sift;sift();

/* plot holes */
let done=0,agree=0;const tally=()=>$('#score').textContent=done?`${done} of ${HOLES.length} judged. You agreed with us on ${agree}.`:`${HOLES.length} to judge.`;tally();
const ballot=(list,to,labels,count)=>{$(to).textContent='';list.forEach(h=>{const d=document.createElement('article');d.className='hole';
 d.innerHTML=`<h3>${h.q}</h3><div><div class="row">${labels.map(l=>`<button class="ghost" data-g="${l[0]}">${l[1]}</button>`).join('')}</div><div hidden><p>${h.l}</p><p>${h.a}</p></div></div>`;
 const box=d.lastElementChild;
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>{const same=b.dataset.g===h.v;if(count){done++;agree+=same;tally()}box.innerHTML=`<p class="v ${h.v}" tabindex="-1">${h.l}</p><p>${h.a}</p><p class="note">You said: ${b.textContent.toLowerCase()}. ${same?'We agree.':'We see it differently.'}</p>`;box.firstChild.focus({preventScroll:true})});
 $(to).append(d)})};
ballot(HOLES,'#holeList',[['bad','Real hole'],['mid','A stretch'],['ok','It has an answer']],true);
ballot(THEORIES,'#theoryList',[['ok','I buy it'],['mid','Maybe'],['bad','No way']],false);

$('#factList').innerHTML=FACTS.map(f=>`<div tabindex="0"><b>${f[0]}</b><p>${f[1]}</p></div>`).join('');

/* trivia deck: the top card flips to show the answer, then flies off */
let ti=0,tr=0,order=TRIVIA.map((_,i)=>i);const pile=$('#pile');
const deal=()=>{$('#tt').hidden=$('#tf').hidden=ti>=TRIVIA.length;$('#tn').hidden=ti<TRIVIA.length;
 if(ti>=TRIVIA.length){pile.innerHTML='';$('#tscore').textContent=`${tr} out of ${TRIVIA.length}. ${tr>7?'You could run the quiz night.':tr>4?'Solid. The rest are yours now.':'Plenty of new stories to tell.'}`;$('#tn').textContent='Shuffle and play again';return}
 $('#tscore').textContent=`Card ${ti+1} of ${TRIVIA.length}`;$('#tn').textContent='Next card';
 pile.innerHTML=order.slice(ti,ti+4).reverse().map((n,k,l)=>{const z=l.length-1-k;return`<div class="tc" style="--z:${z}" ${z?'aria-hidden="true"':''}><div class="front"><p>${TRIVIA[n][0]}</p></div><div class="back"><b></b><p></p></div></div>`}).join('')};
const guess=g=>{const q=TRIVIA[order[ti]],ok=g===q[1],c=pile.lastElementChild;tr+=ok;c.querySelector('b').textContent=q[1]?'True':'False';c.querySelector('.back p').textContent=q[2];c.classList.add('flip');$('#tscore').textContent=`${ok?'Right.':'Not this time.'} ${tr} correct so far.`;$('#tt').hidden=$('#tf').hidden=true;$('#tn').hidden=false;$('#tn').focus({preventScroll:true});ti++;if(ti===TRIVIA.length)$('#tn').textContent='See your score'};
$('#tt').onclick=()=>guess(true);$('#tf').onclick=()=>guess(false);
$('#tn').onclick=()=>{const c=pile.lastElementChild;if(!c){ti=tr=0;order.sort(()=>Math.random()-.5);deal();return}c.classList.add('away');setTimeout(deal,paused?0:420)};deal();

/* characters */
$('#cyl').innerHTML=CAST.map((c,i)=>`<img class="face" decoding="async" src="assets/img/c-${c[0]}-1200.webp" srcset="assets/img/c-${c[0]}-600.webp 600w, assets/img/c-${c[0]}-1200.webp 1200w" sizes="(max-width:820px) 62vw, 34vw" alt="${c[1]} in the film" style="--i:${i}">`).join('');
$('#who').innerHTML=CAST.map(c=>`<article><h3>${c[1]}</h3><p class="role">${c[2]}</p><p><b>Wants</b> ${c[3]}</p><p><b>Remember</b> ${c[4]}</p></article>`).join('');
$('#dots').innerHTML=CAST.map(c=>`<button aria-label="${c[1]}"></button>`).join('');

/* quiz */
let qi=0,pts=0;const quiz=()=>{const B=$('#quizBox');
 if(qi===QUIZ.length){B.innerHTML=`<p class="big">${pts} out of ${QUIZ.length}. ${pts===5?'You could explain this film at a dinner party.':pts>2?'You have the shape of it.':'Cooper needed a few tries too.'}</p><button class="btn">Try again</button>`;B.querySelector('button').onclick=()=>{qi=pts=0;quiz()};return}
 const[q,a,c,w]=QUIZ[qi];B.innerHTML=`<p>Question ${qi+1} of ${QUIZ.length}</p><h3>${q}</h3><div class="opts">${a.map(x=>`<button>${x}</button>`).join('')}</div><div aria-live="polite"></div>`;
 const bs=[...B.querySelectorAll('.opts button')];bs.forEach((b,i)=>b.onclick=()=>{bs.forEach(x=>x.disabled=true);bs[c].className='y';if(i!==c)b.className='n';else pts++;
  B.lastElementChild.innerHTML=`<p>${i===c?'Right.':'Not quite.'} ${w}</p><button class="btn">${qi===QUIZ.length-1?'See your score':'Next question'}</button>`;const n=B.lastElementChild.querySelector('button');n.onclick=()=>{qi++;quiz()};n.focus({preventScroll:true})})};quiz();

/* mark current section */
const ls=$$('.links a'),so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)ls.forEach(a=>{const on=a.hash==='#'+e.target.id;a.classList.toggle('on',on);if(on)a.parentNode.scrollLeft=a.offsetLeft-a.parentNode.offsetLeft-60})}),{rootMargin:'-45% 0px -54% 0px'});
ls.forEach(a=>so.observe($(a.hash)));
}
