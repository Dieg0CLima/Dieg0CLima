// Curved WebGL carousel for the home hero. Shaders, spring and flick are ported from "3D Curved Carousel"
// (https://21st.dev/@kedhareswer/components/3d-curved-carousel) to plain TypeScript: no React, landscape cards
// with square corners, transparent stage (follows the theme), textures loaded only near the centre, and
// clicking a card opens it. It draws nothing while settled or off screen.

const VERT = `attribute vec2 aPos;
uniform vec2 uRes;uniform vec2 uSize;uniform float uX;uniform float uBend;uniform float uVel;uniform float uIntro;
varying vec2 vUv;varying float vX;
void main(){
  vec2 p=vec2(uX+(aPos.x-.5)*uSize.x,(aPos.y-.5)*uSize.y);
  p.y-=(1.-uIntro)*uSize.y*.6;
  vec2 n=p/(uRes*.5);
  float x=clamp(n.x,-1.4,1.4);
  n.y*=1.+uBend*x*x;
  n.y+=uVel*.05*sin(aPos.x*3.14159)*(aPos.y-.5);
  n.x*=1.-.06*uBend*x*x;
  vUv=aPos;vX=x;
  gl_Position=vec4(n,0.,1.);
}`;

const FRAG = `precision highp float;
uniform sampler2D uTex;uniform vec2 uSize;uniform float uVel;uniform float uIntro;uniform float uReady;
varying vec2 vUv;varying float vX;
void main(){
  float ca=(.0002+.003*vX*vX)*(1.+abs(uVel)*1.2);
  vec3 c=vec3(texture2D(uTex,vUv+vec2(ca,0.)).r,texture2D(uTex,vUv).g,texture2D(uTex,vUv-vec2(ca,0.)).b);
  c=mix(vec3(.15),c,uReady);
  c*=1.-.35*min(1.,vX*vX);
  vec2 e=min(vUv,1.-vUv)*uSize;
  float edge=min(e.x,e.y);
  c=mix(vec3(.32),c,smoothstep(.5,1.5,edge));
  float al=smoothstep(0.,1.,edge)*uIntro;
  gl_FragColor=vec4(c*al,al);
}`;

const wrap = (i: number, n: number) => ((i % n) + n) % n;
/** signed distance from the scroll position to slide i, the short way round the loop */
const offsetOf = (i: number, pos: number, n: number) => wrap(i - pos + n / 2, n) - n / 2;

function grid(sx: number, sy: number) {
  const out: number[] = [];
  for (let y = 0; y < sy; y++)
    for (let x = 0; x < sx; x++) {
      const [x0, x1, y0, y1] = [x / sx, (x + 1) / sx, y / sy, (y + 1) / sy];
      out.push(x0, y0, x1, y0, x0, y1, x0, y1, x1, y0, x1, y1);
    }
  return new Float32Array(out);
}

export interface Lens { go(delta: number): void }
interface Options {
  images: string[];
  onChange(index: number): void;
  onOpen(index: number): void;
}

/** null when WebGL is not available: the caller keeps its plain image strip */
export function createLens(canvas: HTMLCanvasElement, { images, onChange, onOpen }: Options): Lens | null {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: true, alpha: true });
  const n = images.length;
  if (!gl || !n) return null;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const mesh = grid(36, 12);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(['uRes', 'uSize', 'uX', 'uBend', 'uVel', 'uIntro', 'uReady'].map((k) => [k, gl.getUniformLocation(prog, k)]));
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tex = images.map((src) => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([38, 38, 38, 255]));
    for (const [p, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]])
      gl.texParameteri(gl.TEXTURE_2D, p, v);
    return { t, src, asked: false, ready: false };
  });
  const load = (e: (typeof tex)[number]) => {
    e.asked = true;
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, e.t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      e.ready = true;
      kick();
    };
    img.src = e.src;
  };

  let W = 1, H = 1, cw = 1, ch = 1, step = 1;
  let pos = 0, vel = 0, target = 0, current = 0;
  let intro = reduced.matches ? 1 : 0, introStart = -1;
  let dragging = false, startX = 0, startPos = 0, lastX = 0, lastT = 0, flick = 0;
  let raf = 0, last = 0, visible = true;

  const draw = () => {
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(u.uRes, W, H);
    gl.uniform2f(u.uSize, cw, ch);
    gl.uniform1f(u.uBend, W < 640 ? 0.2 : 0.36);
    gl.uniform1f(u.uVel, reduced.matches ? 0 : Math.max(-1, Math.min(1, vel * 0.12)));
    for (let i = 0; i < n; i++) {
      const d = offsetOf(i, pos, n);
      if (Math.abs(d) * step > W / 2 + step * 1.5) continue;
      if (!tex[i].asked) load(tex[i]);
      const k = Math.max(0, Math.min(1, (intro - Math.abs(d) * 0.12) / 0.6));
      gl.bindTexture(gl.TEXTURE_2D, tex[i].t);
      gl.uniform1f(u.uX, d * step);
      gl.uniform1f(u.uIntro, intro >= 1 ? 1 : 1 - (1 - k) ** 3);
      gl.uniform1f(u.uReady, tex[i].ready ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, mesh.length / 2);
    }
  };

  const frame = (now: number) => {
    raf = 0;
    const dt = last ? Math.min(0.033, (now - last) / 1000) : 1 / 60;
    last = now;
    if (intro < 1) {
      if (introStart < 0) introStart = now;
      // the last card starts 0.12 × 3 late and takes 0.6, so everything has landed by 1
      intro = Math.min(1, (now - introStart) / 1100);
    }
    if (!dragging) {
      if (reduced.matches) { pos = target; vel = 0; }
      else { vel += ((target - pos) * 121 - vel * 22) * dt; pos += vel * dt; }
    }
    const idx = wrap(Math.round(pos), n);
    if (idx !== current) onChange((current = idx));
    const settled = !dragging && intro >= 1 && Math.abs(target - pos) < 0.0005 && Math.abs(vel) < 0.001;
    if (settled) { pos = target; vel = 0; last = 0; }
    draw();
    if (!settled && visible) raf = requestAnimationFrame(frame);
    else last = 0;
  };
  function kick() { if (!raf && visible) raf = requestAnimationFrame(frame); }
  const go = (delta: number) => { target = Math.round(target) + delta; kick(); };

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    dragging = true;
    startX = lastX = e.clientX;
    lastT = e.timeStamp;
    startPos = pos;
    flick = 0;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dt = Math.max(1, e.timeStamp - lastT) / 1000;
    flick = flick * 0.6 + (-(e.clientX - lastX) / step / dt) * 0.4;
    vel = flick;
    lastX = e.clientX;
    lastT = e.timeStamp;
    pos = startPos - (e.clientX - startX) / step;
    kick();
  });
  const release = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    if (e.type === 'pointerup' && Math.abs(e.clientX - startX) < 6) {
      // a click, not a drag: the centre card opens, a side card comes to the centre
      const r = canvas.getBoundingClientRect();
      const delta = Math.round((e.clientX - r.left - r.width / 2) / step);
      vel = 0;
      target = Math.round(startPos);
      if (delta === 0) onOpen(wrap(target, n));
      else target += delta;
    } else target = Math.round(pos + Math.max(-3, Math.min(3, flick * 0.18)));
    kick();
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  reduced.addEventListener('change', kick);

  new ResizeObserver(([entry]) => {
    W = Math.max(1, entry.contentRect.width);
    H = Math.max(1, entry.contentRect.height);
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    // 16:10 cards; the height leaves room for the outer ones, which the lens stretches
    ch = Math.min(H * 0.7, (W * (W < 640 ? 0.78 : 0.34)) / 1.6);
    cw = ch * 1.6;
    step = cw * 1.06;
    gl.viewport(0, 0, canvas.width, canvas.height);
    // setting the size clears the canvas: redraw now, not on the next frame
    draw();
    kick();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; kick(); }).observe(canvas);
  return { go };
}
