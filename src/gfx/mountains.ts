import { Mesh, RawShaderMaterial, GLSL3, SphereGeometry, BackSide, HalfFloatType, LinearFilter, RedFormat, Vector2, WebGLRenderTarget, type Texture, type Scene, type WebGLRenderer } from 'three';
import { GLSL, U } from './common';
import { Pass } from './pipeline';
import { Terrain, type Field } from './terrain';

/** Snow and rock under a low sun. FAR leaves out what only shows close by. */
const FRAG = /* glsl */ `
uniform sampler2D tRock, tRock2, tSnow, tSnow2; uniform float uFar;
vec3 det(sampler2D t, vec2 uv){ vec3 c = texture(t, uv).rgb; return vec3(c.r, c.gb * 2. - 1.); }
void main(){
  vec3 m = texture(tM, vUv).rgb; vec4 nr = texture(tNrm, vUv); vec2 e = nr.rg * 2. - 1.; vec3 N = vec3(e.x, sqrt(max(.02, 1. - dot(e, e))), e.y), V = uCam - vP; float D = length(V); V /= D; vec3 G = N;
  if (uFar > .5 && all(lessThan(abs(vP.xz - vec2(0., -1500.)), vec2(2040.)))) discard;
  float S = uFar > .5 ? 9. : 1.;
  // Rock, seen from the side it faces
  vec3 w = pow(abs(N), vec3(4.)); w /= w.x + w.y + w.z; float r1 = 34. * S, r2 = 7.3 * S;
  vec3 a = det(tRock, vP.zy / r1) * w.x + det(tRock, vP.xy / r1) * w.z + det(tRock2, vP.xz / r1) * w.y, b = det(tRock2, vP.zy / r2 + a.r * .1) * w.x + det(tRock, vP.xy / r2) * w.z + det(tRock2, vP.xz / r2) * w.y;
  float near = 1. - smoothstep(260. * S, 900. * S, D), cr = a.r * .65 + b.r * .35 * near + .175 * (1. - near);
  vec3 tu = normalize(cross(vec3(0., 1., 0.01), N)), tv = cross(N, tu); vec2 rn = a.yz * .9 + b.yz * .7 * near;
  // Snow lies where it can, thin over the rock's own shape
  float have = m.b + (cr - .5) * mix(.20, .34, smoothstep(150., 700., D)) + (N.y - .62) * .5 + (nr.b - .5) * .7; float sn = smoothstep(.10 - .05 * near, .24 + .07 * near, have);
  vec3 s1 = det(tSnow2, vP.xz / (41. * S) + .3), s2 = det(tSnow, vP.xz / (5.2 * S)); float close = 1. - smoothstep(40., 260., D); vec3 s3 = det(tSnow2, vP.zx / (11.3 * S)), s4 = det(tSnow, vP.xz / 1.9); float mid = 1. - smoothstep(160. * S, 700. * S, D), touch = (1. - uFar) * (1. - smoothstep(12., 70., D)); vec2 snn = s1.yz * .50 + s3.yz * .46 * mid + s2.yz * .42 * close * (1. - uFar) + s4.yz * .30 * touch;
  vec2 dn = mix(rn, snn, sn); N = normalize(N + (tu * dn.x + tv * dn.y) * (1. - uFar * .35));
  vec3 rock = mix(vec3(.036, .036, .040), vec3(.185, .170, .160), smoothstep(.15, .95, cr)) * (.7 + .5 * smoothstep(.3, .7, nr.a)); rock = mix(rock, rock * vec3(.78, .88, 1.08), smoothstep(.4, .8, h21(floor(vP.xz / 90.)) * .0 + a.r));
  vec3 snow = vec3(.86, .885, .92) * (.94 + .1 * s1.r); vec3 alb = mix(rock, snow, sn);
  float hor = min(m.r, uSunE > .4 ? .9 : 1.) * .34 * (uSunE > .4 ? 1.55 : 1.), soft = uFar > .5 ? .010 : .014, sh = smoothstep(hor - soft, hor + soft, uSunE) * term(vP.y);
  float nl = dot(N, uSun), gl = dot(G, uSun), lit = mix(max(0., nl), max(0., nl * .8 + .2) * smoothstep(-.12, .1, gl), sn * .55) * smoothstep(-.06, .05, gl + .04);
  float ao = m.g * mix(.55 + .9 * nr.b * .5 + .25, 1., .4); ao = clamp(ao * (1. - .8 * max(0., nr.b - .52) * 2.), .12, 1.);
  vec3 c = alb * (uSunC * sh * lit * .9 + amb(N) * ao * mix(.85, 1.08, sn));
  // Light that has wandered through the snow shows at the edge of shade
  c += snow * sn * uSunC * sh * vec3(.16, .07, .05) * exp(-sq(nl * 6.)) * .6;
  vec3 H = normalize(uSun + V); c += uSunC * sh * mix(.035, .05, sn) * pow(max(0., dot(N, H)), mix(24., 9., sn)) * step(0., gl);
  if (uFar < .5) {
    float f; c += alb * lampAt(vP, N, mix(0., .3, sn), f);
    if (D < 60.) { vec2 g = vP.xz * 9.; vec3 r = vec3(h21(floor(g)), h21(floor(g) + 7.), h21(floor(g) + 13.)); float k = pow(max(0., dot(normalize(N + (r - .5) * 1.1), normalize(normalize(uLamp - vP) + V))), 220.); c += sn * step(length(fract(g) - .5), .28) * (1. - smoothstep(20., 60., D)) * k * (uLampC * f * 7. + uSunC * sh * .8); }
  }
  o = vec4(c, 1.);
}`;

export function mountains(scene: Scene, near: Field, far: Field, t: Record<'nearM' | 'farM' | 'rock' | 'rock2' | 'snow' | 'snow2' | 'sky0' | 'sky1', Texture>) {
  const tex = { tRock: { value: t.rock }, tRock2: { value: t.rock2 }, tSnow: { value: t.snow }, tSnow2: { value: t.snow2 } };
  const n = new Terrain(near, t.nearM, FRAG, { ...tex, uFar: { value: 0 } }, 3), f = new Terrain(far, t.farM, FRAG, { ...tex, uFar: { value: 1 } }, 2.6); n.mesh.renderOrder = 0; f.mesh.renderOrder = 1; scene.add(n.mesh, f.mesh);
  const uSky = { value: 0 }, uDim = { value: 1 }, uStars = { value: 0 };
  const sky = new Mesh(new SphereGeometry(1, 48, 24), new RawShaderMaterial({ glslVersion: GLSL3, side: BackSide, depthWrite: false, uniforms: { ...U, tA: { value: t.sky0 }, tB: { value: t.sky1 }, uSky, uDim, uStars }, vertexShader: `${GLSL}\nin vec3 position; out vec3 vD; void main(){ vD = position; vec4 p = uVP * vec4(uCam + position * 100., 1.); gl_Position = p.xyww; }`, fragmentShader: /* glsl */ `${GLSL}
    in vec3 vD; out vec4 o; uniform sampler2D tA, tB; uniform float uSky, uDim, uStars;
    vec3 de(vec3 c){ c = pow(c, vec3(2.2)); return 6. * c / (1.02 - c); }
    void main(){ vec3 d = normalize(vD); float y = max(d.y, .002), az = atan(d.z, d.x) - atan(uSun.z, uSun.x); vec2 uv = vec2(fract(az / 6.2831853 + .5), (.5 - asin(y) / PI) / .53125);
      vec2 gx = dFdx(vec2(az, uv.y)), gy = dFdy(vec2(az, uv.y)); gx.x = abs(gx.x) > 1. ? 0. : gx.x / 6.283; gy.x = abs(gy.x) > 1. ? 0. : gy.x / 6.283;
      vec3 c = mix(de(textureGrad(tA, uv, gx, gy).rgb), de(textureGrad(tB, uv, gx, gy).rgb), uSky) * uDim; c = mix(c, hazeCol(d), exp(-y * 9.) * .75);
      float s = max(0., dot(d, uSun)); c += uSunC * (smoothstep(.99990, .99996, s) * 40. + pow(s, 900.) * .6) * step(0., uSun.y + .02);
      if (uStars > 0.) { vec3 q = d * 210.; vec3 r = h33(floor(q)); float k = smoothstep(.42, .0, length(fract(q) - .3 - .4 * r)) * step(.965, r.x) * (.3 + r.y * r.y * 3.); c += k * uStars * vec3(.8, .9, 1.1) * smoothstep(.02, .3, d.y); }
      o = vec4(c, 1.); }` })); sky.frustumCulled = false; sky.renderOrder = 5; scene.add(sky);
  // The mountains' shadow over the clouds: walked towards the sun over the heights, whenever the sun has moved
  const shade = new Pass(/* glsl */ `out vec4 o; uniform sampler2D tH; uniform vec4 uG; uniform vec2 uDir; uniform float uTan; void main(){ vec2 p = vUv, d = uDir / (uG.z * 2048.); float h = -9999., s = 60.; for (int i = 0; i < 34; i++) { vec2 q = p + d * s; if (q.x > 0. && q.y > 0. && q.x < 1. && q.y < 1.) h = max(h, textureLod(tH, q, 0.).r - s * uTan); s = s * 1.12 + 40.; } o = vec4(h, 0., 0., 1.); }`, { tH: f.mat.uniforms.tH, uG: f.mat.uniforms.uG, uDir: { value: new Vector2() }, uTan: { value: 0 } });
  const map = new WebGLRenderTarget(512, 512, { type: HalfFloatType, format: RedFormat, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false, generateMipmaps: false }); U.tShade.value = map.texture; let was = -1;
  const cast = (r: WebGLRenderer) => { const s = U.uSun.value, e = U.uSunE.value; if (Math.abs(e - was) < 0.0004) return; was = e; const l = Math.hypot(s.x, s.z); shade.mat.uniforms.uDir.value.set(s.x / l, s.z / l); shade.mat.uniforms.uTan.value = Math.tan(e); shade.draw(r, map); };
  return { near: n, far: f, sky, uSky, uDim, uStars, cast };
}
