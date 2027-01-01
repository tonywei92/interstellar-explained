// 3D particle flight for the opening. Each entry in shapes() is one chapter.
class Flight {
  constructor(canvas, labels, count) {
    this.cv = { current: canvas }; this.labels = { current: labels }; this.count = count;
    this.target = 0; this.cur = 0; this.yaw = 0; this.pitch = 0; this.time = 0; this.paused = false; this.visible = true;
    this.start();
  }
  // position in the flight, 0 to 5
  to(v) { this.target = v; this.kick(); }
  pause(v) { this.paused = v; this.kick(); }
  show(v) { this.visible = v; if (v) this.kick(); }
  // Each formation returns [x, y, z, colour mix] for one particle
  shapes() {
    const R = Math.random, T = Math.PI * 2, q = (v, n) => Math.round(v * n) / n;
    const ball = (r) => { const y = R() * 2 - 1, a = R() * T, s = Math.sqrt(1 - y * y); return [r * s * Math.cos(a), r * y, r * s * Math.sin(a)]; };
    const land = (p) => Math.sin(p[0] * 3.1 + 1) * Math.cos(p[1] * 4.3) + Math.sin(p[2] * 3.7 + p[0] * 2) * .8;
    const wob = () => (R() - .5) * .02;
    return [
      () => { const p = ball(1.3), l = land(p); if (R() < .36) { const t = Math.pow(R(), 1.7) * 3; return [p[0] * (1 - t * .12) + t, p[1] * (1 + t * .12) + Math.sin(t * 2.6 + p[2] * 2) * .22 * t + .22 * t, p[2] * (1 + t * .15) + (R() - .5) * t * .4, .35 + R() * .5]; } return [...p, l > 0 ? .8 + R() * .2 : R() * .25]; },
      () => { let l = (R() * 2 - 1) * 2.5, a = R() * T; if (R() < .5) l = q(l, 7); else a = q(a / T, 44) * T; const r = Math.sqrt(.17 + l * l); return [r * Math.cos(a) + wob(), .8 * Math.asinh(l / .41) * .75 + wob(), r * Math.sin(a) + wob(), l > 0 ? .9 : .1]; },
      () => { const k = R(); if (k < .1) { const p = ball(.34); return [p[0], p[1] - 1.25, p[2], 1]; } if (k < .15) { const p = ball(.13); return [p[0] + .95, p[1] - .42, p[2], .8]; } let x = (R() * 2 - 1) * 2.9, z = (R() * 2 - 1) * 2.9; if (R() < .5) x = q(x, 5); else z = q(z, 5); const r = Math.hypot(x, z); return [x, .25 - 1.05 / (r + .5) + wob(), z, Math.max(0, .9 - r * .42)]; },
      () => { if (R() < .1) { const t = Math.pow(R(), 1.4) * 2.6, a = R() * T, w = .04 + t * .1; return [w * Math.cos(a), (R() < .5 ? -1 : 1) * (.8 + t), w * Math.sin(a), 0]; } const r = .95 + Math.pow(R(), 1.8) * 2.1, a = q(R(), 3) * T + Math.log(r) * 5 + (R() + R() - 1) * 1.5; return [r * Math.cos(a), (R() - .5) * .05 * r, r * Math.sin(a), Math.max(0, 1 - (r - .95) / 1.3)]; },
      () => { const s = R() < .5, x = R() * 2 - 1, e = Math.max(0, 1 - x * x), g = s ? 1.05 * e : -.55 * e, a = x * 7; if (R() < .1) { const b = q(x, 7), f = Math.max(0, 1 - b * b), m = R(); return [b * 2.7, (1.05 * m - .55 * (1 - m)) * f, Math.sin(b * 7) * .35 * f * (2 * m - 1), .5]; } const u = R() * T, w = .05 + .07 * Math.abs(Math.sin(x * (s ? 44 : 14))); return [x * 2.7, g + w * Math.cos(u), Math.sin(a) * .35 * e * (s ? 1 : -1) + w * Math.sin(u), s ? 1 : 0]; },
      () => { const k = R(); if (k < .14) { const r = 1.95 + R() * .4, a = R() * T; return [r * Math.cos(a), r * Math.sin(a) * .28, r * Math.sin(a), .95]; } let p = ball(1.3); for (let i = 0; i < 1 && land(p) < .1; i++) p = ball(1.3); const l = land(p), h = 1 + Math.max(0, l) * .05; return [p[0] * h, p[1] * h, p[2] * h, l > .1 ? .05 + R() * .2 : .9]; }
    ];
  }
  start() {
    const c = this.cv.current; if (!c) return;
    this.cam = null; // set {d, pitch, yaw} to take over the camera
    const gl = this.gl = c.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
    if (!gl) return;
    const vs = `attribute vec4 A,B;attribute vec2 S;uniform float M,T,W,X,Y,D,U,V;uniform vec2 O,P;uniform vec3 a1,a2,b1,b2;varying vec4 C;
    vec3 sp(vec3 p,float k){float r=length(p.xz)+.001,a=T*k*1.3/pow(r,1.5),c=cos(a),s=sin(a);return vec3(c*p.x-s*p.z,p.y,s*p.x+c*p.z);}
    void main(){float e=smoothstep(0.,1.,clamp(M*1.5-S.x*.5,0.,1.)),b=e*(1.-e)*4.;
      vec3 p=mix(sp(A.xyz,U),sp(B.xyz,V),e);
      p+=b*.9*vec3(sin(S.y*40.+p.y*2.),cos(S.y*31.+p.x*2.),sin(S.y*57.+p.z*2.))*(.3+S.x);
      p+=.014*vec3(sin(T+S.y*60.),cos(T*.8+S.x*60.),sin(T*.7+S.y*90.));
      float st=step(.95,S.x);vec3 q=vec3(sin(S.y*399.),sin(S.y*911.)*.8,cos(S.y*399.))*(7.+6.*fract(S.y*77.));p=mix(p,q,st);
      float c=cos(Y),s=sin(Y);p=vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x);c=cos(X);s=sin(X);p=vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);
      float z=D-p.z;gl_Position=vec4(vec2(p.x/P.x,p.y)*P.y+O*z,z*.9,z);if(z<.15)gl_Position=vec4(9.,9.,9.,1.);
      float sz=W*(.55+S.y*.9)/z;gl_PointSize=clamp(sz*(1.+st*1.2),1.6,W*1.6);
      vec3 k=mix(mix(a1,a2,A.w),mix(b1,b2,B.w),e);
      C=vec4(mix(k,vec3(.8,.88,1.),st),clamp(1.75-z*.13,.3,1.25)*mix(.95,.9,st)*clamp(5./sz,.1,1.));}`;
    const fs = `precision mediump float;varying vec4 C;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d)*C.a;gl_FragColor=vec4(C.rgb*a,a);}`;
    const pr = this.pr = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([t, s]) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); gl.attachShader(pr, x); });
    gl.linkProgram(pr); gl.useProgram(pr);
    this.u = {}; 'M T W X Y D U V O P a1 a2 b1 b2'.split(' ').forEach((k) => { this.u[k] = gl.getUniformLocation(pr, k); });
    this.at = ['A', 'B', 'S'].map((k) => { const l = gl.getAttribLocation(pr, k); gl.enableVertexAttribArray(l); return l; });
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    this.build();
    let d = null;
    c.onpointerdown = (e) => { d = [e.clientX, e.clientY, this.yaw, this.pitch]; try { c.setPointerCapture(e.pointerId); } catch (x) {} };
    c.onpointermove = (e) => { if (!d) return; this.yaw = d[2] + (e.clientX - d[0]) * .006; this.pitch = Math.max(-1, Math.min(1, d[3] + (e.clientY - d[1]) * .005)); this.kick(); };
    c.onpointerup = c.onpointercancel = () => { d = null; };
    this.ro = new ResizeObserver(() => this.kick()); this.ro.observe(c);
    this.kick();
  }
  build() {
    const gl = this.gl, n = this.n = this.count;
    (this.bufs || []).forEach((b) => gl.deleteBuffer(b));
    const buf = (d) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; };
    this.bufs = this.shapes().map((f) => { const d = new Float32Array(n * 4); for (let i = 0; i < n; i++) d.set(f(), i * 4); return buf(d); });
    this.bufs.push(buf(new Float32Array(n * 2).map(Math.random)));
  }
  kick() { if (!this.raf && this.gl) { this.last = 0; this.raf = requestAnimationFrame((t) => this.tick(t)); } }
  tick(ms) {
    this.raf = 0; const still = this.paused, dt = this.last ? Math.min(.05, (ms - this.last) / 1000) : .016; this.last = ms;
    if (still) this.cur = this.target; else { this.time += dt; this.cur += (this.target - this.cur) * (1 - Math.exp(-dt * 2.6)); if (Math.abs(this.target - this.cur) < .002) this.cur = this.target; }
    this.draw();
    if (!still && this.visible) this.raf = requestAnimationFrame((t) => this.tick(t));
  }
  draw() {
    const gl = this.gl, c = this.cv.current, u = this.u, w = c.clientWidth, h = c.clientHeight; if (!w || !h) return;
    const r = Math.min(window.devicePixelRatio || 1, 2), W = Math.round(w * r), H = Math.round(h * r); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    // per chapter: camera pitch, distance, spin, colours
    const K = [[.25, 6.2, 0, [.16, .36, .46], [.92, .66, .34]], [.5, 6.6, 0, [.2, .62, .7], [.95, .5, .3]], [.5, 7.2, 0, [.16, .42, .55], [1, .72, .42]], [.62, 6, 1, [.62, .16, .1], [1, .78, .52]], [.18, 6.6, 0, [.3, .72, .78], [1, .5, .3]], [.3, 5.6, 0, [.42, .78, .3], [.16, .46, .72]]];
    const i = Math.min(4, Math.floor(this.cur)), f = this.cur - i, a = K[i], b = K[i + 1], e = f * f * (3 - 2 * f), mix = (k) => a[k] + (b[k] - a[k]) * e;
    const narrow = w < 760, asp = w / h, cam = this.cam, X = cam ? cam.pitch : mix(0) + this.pitch, Y = cam ? cam.yaw : this.yaw + Math.sin(this.time * .12) * .45 + this.cur * .5, D = cam ? cam.d : mix(1) * (narrow ? 1.5 : 1) - Math.sin(f * Math.PI) * 2.2, F = narrow ? 2.1 * Math.max(.75, asp / .46) : 2.35, ox = narrow || cam ? 0 : .3, oy = cam ? 0 : narrow ? .36 : .16;
    gl.viewport(0, 0, W, H); gl.clearColor(.02, .031, .047, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    const at = (l, bf, s) => { gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.vertexAttribPointer(l, s, gl.FLOAT, false, 0, 0); };
    at(this.at[0], this.bufs[i], 4); at(this.at[1], this.bufs[i + 1], 4); at(this.at[2], this.bufs[6], 2);
    gl.uniform1f(u.M, f); gl.uniform1f(u.T, this.time); gl.uniform1f(u.W, H * (narrow ? .017 : .02)); gl.uniform1f(u.X, X); gl.uniform1f(u.Y, Y); gl.uniform1f(u.D, D); gl.uniform1f(u.U, a[2]); gl.uniform1f(u.V, b[2]);
    gl.uniform2f(u.O, ox, oy); gl.uniform2f(u.P, asp, F); gl.uniform3fv(u.a1, a[3]); gl.uniform3fv(u.a2, a[4]); gl.uniform3fv(u.b1, b[3]); gl.uniform3fv(u.b2, b[4]);
    gl.drawArrays(gl.POINTS, 0, this.n);
    // labels follow points in the scene
    const L = [[1.9, 1.25, 0], [.75, -.3, 1], [0, -1.35, 0], [0, 1.35, 0], [0, -1.25, 0], [2.4, .1, 0], [0, 0, 0], [0, -.35, 1.75], [0, 1.15, 0], [0, -.7, 0], [0, 1.4, 0], [.5, -.5, 1.1]];
    const el = this.labels.current; if (!el) return;
    for (let j = 0; j < 12; j++) {
      const s = el.children[j], o = Math.max(0, 1 - Math.abs(this.cur - Math.floor(j / 2)) * 5); if (!s) continue; s.style.opacity = o; if (!o) continue;
      let [x, y, z] = L[j], C = Math.cos(Y), N = Math.sin(Y), t = C * x + N * z; z = C * z - N * x; x = t; C = Math.cos(X); N = Math.sin(X); t = C * y - N * z; z = N * y + C * z; y = t; const d = D - z;
      const px = (x / asp * F / d + ox + 1) / 2 * w, py = (1 - y * F / d - oy) / 2 * h, m = s.offsetWidth;
      s.style.transform = `translate(${Math.max(12, Math.min(w - m - 12, px - m / 2))}px, ${Math.max(76, py - 14)}px)`;
    }
  }
}
