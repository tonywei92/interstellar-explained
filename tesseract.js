// Original 4D scene. A row of cubes is strung along a fourth axis, w. Each point has 4 coordinates,
// which the shader turns in 4D, then flattens to 3D and to the screen.
function tesseract(canvas){
  const gl=canvas.getContext('webgl',{antialias:true,alpha:false,powerPreference:'low-power'});
  const o={ext:[1,1,1,1],turn:0,travel:0,many:0,dist:5,yaw:0,pitch:0,x:0,y:0};if(!gl)return{o,draw(){}};
  const vs=`attribute vec4 A;attribute vec2 B;uniform vec4 E;uniform float T,Q,G,M,D,Y,X,W,F;uniform vec2 O,P;varying vec4 C;
  void main(){vec4 p=A;float cell=B.x;p.w*=.5;p.w=p.w*E.w;p.xyz*=E.xyz;
    float c=cos(Q),s=sin(Q),w=p.w-.5*E.w;p=vec4(c*p.x-s*w,p.y,p.z,s*p.x+c*w+.5*E.w);
    w=p.w-.5*E.w;c=cos(Q*.5);s=sin(Q*.5);p=vec4(p.x,c*p.y-s*w,p.z,s*p.y+c*w+.5*E.w);
    w=p.w-G;float k=1./max(.02,1.+w*.85);vec3 q=p.xyz*k*1.15;
    q+=F*.006*vec3(sin(T+B.y*60.),cos(T*.8+B.y*40.),sin(T*.7+B.y*90.))*k;
    c=cos(Y);s=sin(Y);q=vec3(c*q.x+s*q.z,q.y,c*q.z-s*q.x);c=cos(X);s=sin(X);q=vec3(q.x,c*q.y-s*q.z,s*q.y+c*q.z);
    float z=D-q.z;gl_Position=vec4(vec2(q.x/P.x,q.y)*P.y+O*z,z*.5,z);
    if(z<.06||w<-1.1)gl_Position=vec4(9.,9.,9.,1.);
    gl_PointSize=clamp(W*(.5+B.y)*(.4+.6*min(k,2.))/z,1.,W*.9);
    float on=max(step(cell,1.5),M)*smoothstep(-1.1,-.75,w)*clamp(1.25-w*.085,.0,1.);
    vec3 h=mix(vec3(.38,.78,.82),vec3(1.,.44,.3),fract(cell)>.1?1.:0.);
    float m=mod(floor(cell),4.);if(fract(cell)<.1)h=mix(h,vec3(.97,.86,.62),step(2.5,m)*M);
    C=vec4(h,on*clamp(1.5-z*.1,.25,1.)*mix(.8,1.1*smoothstep(.0,.35,z),F));}`;
  const fs=`precision mediump float;varying vec4 C;uniform float F2;void main(){float a=C.a;if(F2>.5)a*=smoothstep(1.,.05,length(gl_PointCoord-.5)*2.);gl_FragColor=vec4(C.rgb*a,a);}`;
  const pr=gl.createProgram();[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]].forEach(([t,s])=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));gl.attachShader(pr,x)});gl.linkProgram(pr);gl.useProgram(pr);
  const N=22,pts=[],lin=[],R=Math.random,sg=()=>R()<.5?-1:1,small=innerWidth<760,den=small?.45:1;
  const add=(a,x,y,z,w,c)=>a.push(x,y,z,w,c,R());
  for(let k=0;k<N;k++){
    for(let i=0;i<1500*den;i++){const p=[sg(),sg(),sg()];p[i%3]=R()*2-1;add(pts,...p,k*2,k)}
    for(let i=0;i<1100*den;i++){const p=[R()*2-1,R()*2-1,R()*2-1],a=i%3,b=(a+1)%3;p[a]=sg();if(R()<.75)p[b]=Math.round(p[b]*4)/4;add(pts,...p,k*2,k)}
    if(k<N-1)for(let i=0;i<520*den;i++)add(pts,sg(),sg(),sg(),(k+R())*2,k+.5);
    for(let a=0;a<3;a++)for(let s=0;s<4;s++){const u=s&1?1:-1,v=s&2?1:-1,at=t=>{const p=[u,v];p.splice(a,0,t);return p};for(let j=0;j<8;j++){add(lin,...at(j/4-1),k*2,k);add(lin,...at((j+1)/4-1),k*2,k)}}
    if(k<N-1)for(let s=0;s<8;s++)for(let j=0;j<10;j++)for(const d of[j,j+1])add(lin,s&1?1:-1,s&2?1:-1,s&4?1:-1,(k+d/10)*2,k+.5);
  }
  const mk=a=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);return{b,n:a.length/6}},PT=mk(pts),LN=mk(lin);
  const U={};for(const k of 'E T Q G M D Y X W F F2 O P'.split(' '))U[k]=gl.getUniformLocation(pr,k);const la=gl.getAttribLocation(pr,'A'),lb=gl.getAttribLocation(pr,'B');gl.enableVertexAttribArray(la);gl.enableVertexAttribArray(lb);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
  return{o,draw(t){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;const r=Math.min(devicePixelRatio||1,2),W=Math.round(w*r),H=Math.round(h*r);if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
    gl.viewport(0,0,W,H);gl.clearColor(.008,.014,.022,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform4fv(U.E,o.ext);
    gl.uniform1f(U.T,t);gl.uniform1f(U.Q,o.turn);gl.uniform1f(U.G,o.travel);gl.uniform1f(U.M,o.many);gl.uniform1f(U.D,o.dist);gl.uniform1f(U.Y,o.yaw+Math.sin(t*.13)*.22);gl.uniform1f(U.X,o.pitch+Math.sin(t*.1+1)*.08);gl.uniform1f(U.W,H*.019);gl.uniform2f(U.O,o.x,o.y);gl.uniform2f(U.P,w/h,w<h?1.25:1.9);
    for(const[b,f,m]of[[LN,0,gl.LINES],[PT,1,gl.POINTS]]){gl.uniform1f(U.F,f);gl.uniform1f(U.F2,f);gl.bindBuffer(gl.ARRAY_BUFFER,b.b);gl.vertexAttribPointer(la,4,gl.FLOAT,false,24,0);gl.vertexAttribPointer(lb,2,gl.FLOAT,false,24,16);gl.drawArrays(m,0,b.n)}}};
}
