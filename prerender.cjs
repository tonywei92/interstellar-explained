// Writes the text from data.js into index.html, so search engines and readers without JavaScript get it.
// Run `node prerender.cjs` after editing data.js. app.js replaces this text with the interactive version.
const fs=require('fs'),vm=require('vm'),path=require('path');
const at=f=>path.join(__dirname,f);
const D=vm.runInNewContext(fs.readFileSync(at('data.js'),'utf8')+';({BEATS,LOOP,QA,HOLES,THEORIES,FACTS,MANN,POEM,WHYS,CAST,ECHOES})',{});
let h=fs.readFileSync(at('index.html'),'utf8');
const put=(id,html)=>{
  const re=new RegExp(`(<(div|ol|p|h3)[^>]*\\bid="${id}"[^>]*>)(?:<!--pre-->[\\s\\S]*?<!--/pre-->)?(</\\2>)`),m=h.match(re);
  if(!m)throw Error('No empty or prerendered #'+id);
  h=h.replace(re,(_,a,t,z)=>`${a}<!--pre-->${html}<!--/pre-->${z}`);
};
const item=(t,...p)=>`<article><h3>${t}</h3>${p.map(x=>`<p>${x}</p>`).join('')}</article>`;
const each=(l,f)=>l.map(f).join('\n');
put('who',each(D.CAST,c=>item(c[1],c[2],'<b>Wants</b> '+c[3],'<b>Remember</b> '+c[4])));
put('beats',each(D.BEATS,b=>item(b.t,b.x)));
put('lt',D.LOOP[0][0]);put('lp',D.LOOP[0][1]);
put('loopList',each(D.LOOP,l=>`<li><b>${l[0]}.</b> ${l[1]}</li>`));
put('qa',each(D.QA,q=>`<div><h3>${q[0]}</h3><p>${q[1]}</p></div>`));
put('mannList',each(D.MANN,m=>item(m[0],m[1],m[2],m[3])));
put('poemList',each(D.POEM,p=>item(...p)));
put('whyList',each(D.WHYS,w=>`<details data-k="${w[0]}"><summary>${w[1]}</summary><p>${w[2]}</p></details>`));
put('eList',each(D.ECHOES,e=>item(e[1],e[2],e[3],e[4])));
put('holeList',each(D.HOLES,x=>item(x.q,x.l,x.a)));
put('theoryList',each(D.THEORIES,x=>item(x.q,x.l,x.a)));
put('factList',each(D.FACTS,f=>`<div><b>${f[0]}</b><p>${f[1]}</p></div>`));
fs.writeFileSync(at('index.html'),h);
