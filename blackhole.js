// Original simulation: traces light around a non-spinning black hole (radius 1) and its gas disk.
function blackHole(canvas,opt){
  const o=Object.assign({tilt:.16,doppler:1,y:0,zoom:1,dist:24,yaw:0,x:0},opt);
  const gl=canvas.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});
  if(!gl){canvas.style.background='radial-gradient(circle at 50% 45%,#000 14%,#f3c9a0 15%,#7a3b2a 24%,#05070a 50%)';return{o,draw(){}}}
  const fs=`precision highp float;uniform vec2 R;uniform float T,I,D,Y,Z,Q,G,K;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float gas(float r,float a){return n(vec2(r*5.,a*3.))*.6+n(vec2(r*13.,a*7.))*.4;}
  void main(){
    vec2 u=(gl_FragCoord.xy-.5*R)/min(R.x*.62,R.y)/Z;u-=vec2(K,Y);
    vec3 p=vec3(0.,sin(I),-cos(I))*Q,f=normalize(-p),s=vec3(1,0,0),up=cross(f,s);
    vec3 v=normalize(f*1.55+s*u.x+up*u.y),c=vec3(0);vec3 L=cross(p,v);float h2=dot(L,L),A=1.;bool dead=false;
    for(int i=0;i<170;i++){
      float r=length(p);if(r<1.02){dead=true;break;}if(r>max(Q+3.,14.))break;
      float dt=clamp(.13*r,.04,1.6);if(abs(p.y)<.6&&r<11.)dt=min(dt,.28);
      vec3 q=p;v+=-1.5*h2*p/pow(r,5.)*dt;p+=v*dt;
      if(q.y*p.y<0.){vec3 x=mix(q,p,q.y/(q.y-p.y));float d=length(x);
        if(d>2.7&&d<9.5){
          float w=2.2*pow(d,-1.5),a=atan(x.z,x.x)+G;
          // two crossfading phases keep the gas from winding up forever
          float t1=mod(T,24.),t2=mod(T+12.,24.),k=abs(t1/12.-1.);
          vec2 e1=vec2(cos(a-w*t1),sin(a-w*t1)),e2=vec2(cos(a-w*t2),sin(a-w*t2));
          float g=mix(n(vec2(d*6.,0.)+e1*2.5)*.6+n(vec2(d*15.,9.)+e1*4.)*.4,n(vec2(d*6.,0.)+e2*2.5)*.6+n(vec2(d*15.,9.)+e2*4.)*.4,k);
          float b=smoothstep(2.7,3.3,d)*smoothstep(9.5,5.,d)*(.25+1.3*g*g*1.6)*9./(d*d)*1.5;
          vec3 o=normalize(vec3(-x.z,0.,x.x));float be=sqrt(.5/max(d-1.,.6)),mu=dot(o,-normalize(v));
          float dp=mix(1.,sqrt(1.-be*be)/(1.-be*mu),D);
          vec3 col=mix(vec3(.95,.2,.16),vec3(.86,.93,1.),clamp((6.5-d)/4.,0.,1.));
          col=mix(col*vec3(1.05,.62,.5),col*vec3(.86,1.,1.22),clamp(dp-.45,0.,1.)*D+.55*(1.-D));
          float al=clamp(b*1.1,0.,.85);c+=A*col*b*pow(dp,3.);A*=1.-al;}
      }
    }
    if(!dead){vec3 d=normalize(v);d.xz=mat2(cos(G),sin(G),-sin(G),cos(G))*d.xz;vec2 m=vec2(atan(d.x,d.z)*40.,asin(d.y)*40.);vec2 g=floor(m);float q=h(g);
      float l=length(fract(m)-.5-.3*(vec2(h(g+3.),h(g+7.))-.5));
      c+=A*step(.93,q)*smoothstep(.13,0.,l)*(q-.92)*14.*vec3(.85,.92,1.);}
    c=1.-exp(-c*1.25);gl_FragColor=vec4(pow(c,vec3(.8))+vec3(.012,.017,.024),1);}`;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x};
  const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(P);gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(P,'a'),2,gl.FLOAT,false,0,0);
  const U={};for(const k of ['R','T','I','D','Y','Z','Q','G','K'])U[k]=gl.getUniformLocation(P,k);
  let q=1,slow=0,last=0;
  return{o,draw(t,live){
    const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
    // cap the pixel count, and drop it further on slow devices
    if(live&&last){const d=t-last;slow=d>.03&&d<.5?slow+1:Math.max(0,slow-1);if(slow>12&&q>.2){q*=.75;slow=0}}last=live?t:0;
    const s=Math.min(devicePixelRatio||1,Math.sqrt(1700000*q/(w*h))),W=Math.round(w*s),H=Math.round(h*s);
    if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
    gl.viewport(0,0,W,H);gl.uniform2f(U.R,W,H);gl.uniform1f(U.T,t);gl.uniform1f(U.I,o.tilt);gl.uniform1f(U.D,o.doppler);gl.uniform1f(U.Y,o.y);gl.uniform1f(U.Z,o.zoom);gl.uniform1f(U.Q,o.dist);gl.uniform1f(U.G,o.yaw);gl.uniform1f(U.K,o.x);
    gl.drawArrays(gl.TRIANGLES,0,3)}};
}
