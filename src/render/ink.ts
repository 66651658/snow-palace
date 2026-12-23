import { DoubleSide, FrontSide, ShaderMaterial, type IUniform } from 'three';
import { GLSL_COMMON, U } from './shared';

export interface InkOpts {
  uniforms?: Record<string, IUniform>;
  /** Moves `pos` and `nrm` (object space). `aJ`, `aC`, `iA` and `uTime` may be read. */
  vert?: string;
  /** Changes alb (colour), glow (vec3 emitted), gloss, n (world normal). `p` world, `op` object, `vC`, `vJ`, `vI`. */
  frag?: string;
  /** Extra declarations for both. */
  decl?: string;
  instanced?: boolean;
  double?: boolean;
  /** Share of the moon and the sky it stands in; 1 outside. */
  sky?: number;
  wrap?: number;
  gloss?: number;
  /** Snow gathers on what faces up. */
  snow?: boolean;
  /** Gold lines of the whistle. */
  lines?: number;
  /** Share of the falcon's own lamp. */
  lamp?: number;
}

/** The one material of everything that was made or is alive. */
export function ink(o: InkOpts = {}) {
  return new ShaderMaterial({
    side: o.double ? DoubleSide : FrontSide,
    uniforms: { ...U, uSkyHere: { value: o.sky ?? 1 }, ...o.uniforms },
    defines: { ...(o.instanced ? { INST: 1 } : {}), ...(o.snow ? { SNOW: 1 } : {}) },
    vertexShader: /* glsl */ `
      uniform float uTime, uBreath, uGhost; uniform vec3 uCam;
      attribute vec4 aC; attribute vec4 aJ;
      #ifdef INST
      attribute vec4 iA; varying vec4 vI;
      #endif
      varying vec3 vP, vN, vO; varying vec4 vC, vJ;
      ${o.decl ?? ''}
      void main(){
        vec3 pos = position, nrm = normal; vC = aC; vJ = aJ; vO = position;
        #ifdef INST
        vI = iA;
        #endif
        ${o.vert ?? ''}
        #ifdef INST
        mat4 M = modelMatrix * instanceMatrix;
        #else
        mat4 M = modelMatrix;
        #endif
        vec4 w = M * vec4(pos, 1.);
        // Uneven scales are rare here and small
        vN = mat3(M) * nrm; vP = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: GLSL_COMMON + /* glsl */ `
      uniform float uSkyHere;
      #ifdef INST
      varying vec4 vI;
      #endif
      varying vec3 vP, vN, vO; varying vec4 vC, vJ;
      ${o.decl ?? ''}
      void main(){
        vec3 p = vP, op = vO, n = normalize(vN), v = normalize(uCam - p);
        ${o.double ? 'if (!gl_FrontFacing) n = -n;' : ''}
        vec3 alb = vC.rgb, glow = vC.rgb * vC.a; float gloss = ${(o.gloss ?? 0.12).toFixed(3)}, ao = 1., sky = uSkyHere, wrap = ${(o.wrap ?? 0.2).toFixed(3)};
        ${o.frag ?? ''}
        #ifdef SNOW
        { vec3 k = texture(uN3, p * .13).rgb; float s = smoothstep(.45, .72, n.y + (k.r - .5) * .55) * uSnow * step(.5, sky); alb = mix(alb, vec3(.78, .85, .95), s); gloss = mix(gloss, .06, s); glow *= 1. - s; }
        #endif
        ${o.lamp !== undefined ? `gLamp = ${o.lamp.toFixed(3)};` : ''}
        vec3 c = inkLight(p, n, v, alb, ao, sky, sky, wrap, gloss) + glow;
        vec2 g = pingAt(p);
        c += vec3(1., .66, .3) * (g.x * .5 + g.y * pow(1. - max(dot(n, v), 0.), 2.) * .8) * ${(o.lines ?? 1).toFixed(2)};
        gl_FragColor = vec4(c, 1.);
      }`,
  });
}

export function rockMaterial() {
  return new ShaderMaterial({
    uniforms: U,
    vertexShader: /* glsl */ `
      attribute vec4 aN, aBake; varying vec3 vP, vN; varying vec4 vB;
      void main(){ vP = (modelMatrix * vec4(position, 1.)).xyz; vN = aN.xyz; vB = aBake; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,
    fragmentShader: GLSL_COMMON + /* glsl */ `
      varying vec3 vP, vN; varying vec4 vB;
      void main(){
        vec3 p = vP, n = normalize(vN), v = uCam - p; float dist = length(v); v /= dist;
        float ao = vB.x, sh = vB.y, m = vB.z * 6.375, sky = vB.w;
        vec4 k0 = texture(uN3, p * .017), k1 = texture(uN3, p * vec3(.09, .05, .09)), k2 = texture(uN3, p * .37);
        vec4 k3 = texture(uN3, p * 1.7);
        float near = smoothstep(120., 20., dist);
        vec3 bump = (k1.rga - .5) * .9 + (k2.gra - .5) * .55 + (k3.gra - .5) * .35 * near;
        float w0 = sat(1. - m), wi = sat(1. - abs(m - 1.)), wc = sat(1. - abs(m - 2.)), wr = sat(1. - abs(m - 3.)), wd = sat(m - 3.);
        // Basalt: columns that split along straight lines
        float up = n.y + (k1.r - .5) * .5 + (k2.r - .5) * .28 + (k0.g - .5) * .2;
        float cover = smoothstep(.47, .63, up) * smoothstep(.3, .7, sky);
        vec3 nr = normalize(n + bump * 1.15 * (1. - cover));
        float flute = texture(uN3, vec3(p.x * .115, p.y * .006, p.z * .115)).g, crack = smoothstep(.12, .02, abs(flute - .5));
        vec3 rock = mix(vec3(.030, .034, .042), vec3(.085, .088, .098), k1.r) * (1. - .55 * crack);
        rock = mix(rock, vec3(.11, .085, .07), smoothstep(.55, .8, k0.b) * .5);
        // Snow: soft, with the marks of the wind
        vec3 r2 = texture(uN3, vec3(p.x * .05 + p.z * .02, p.y * .05, p.z * .17 - p.x * .03)).rgb - .5;
        vec3 ns = normalize(n + vec3(r2.x, 0., r2.y) * .42 + (k3.rga - .5) * .12 * near);
        vec3 alb = rock; vec3 N = nr; float gloss = .22, wrap = .05; vec3 glow = vec3(0.);
        alb = mix(alb, vec3(.70, .78, .90), cover); N = normalize(mix(nr, ns, cover)); gloss = mix(gloss, .05, cover); wrap = mix(wrap, .28, cover);
        // The rock is frosted in its cracks
        alb += vec3(.12, .15, .19) * (1. - cover) * smoothstep(.45, .8, k2.r) * w0 * .7;
        if (wi > .01) {
          float ve = smoothstep(.06, .0, abs(k0.r - .5)) + smoothstep(.05, .0, abs(k1.g - .5)) * .5;
          vec3 ia = mix(vec3(.10, .27, .36), vec3(.42, .66, .76), sat(k1.r * .8 + ve * .35));
          vec3 L = uLampPos - p; float d2 = dot(L, L);
          vec3 ig = uLampCol * vec3(.32, .5, .5) * lampFall(d2, 60.) * (.35 + ve) * .55 + vec3(.012, .07, .10) * (.35 + ve * .8) * (.5 + uBreath * 1.6) * smoothstep(.2, .9, k0.b + .2);
          alb = mix(alb, ia, wi); N = normalize(mix(N, normalize(n + bump * .4), wi)); gloss = mix(gloss, .85, wi); glow += ig * wi;
        }
        if (wc > .01) {
          float vx = abs(k0.g - .5 + (k1.r - .5) * .16 + (k2.g - .5) * .035 + (k3.r - .5) * .014 * near), ve = smoothstep(.016, .0, vx) * smoothstep(.36, .56, k2.r) + smoothstep(.05, .0, vx) * .14;
          vec3 ca = mix(vec3(.030, .026, .026), vec3(.10, .078, .062), k1.r);
          ca = mix(ca, vec3(.42, .25, .08), ve * .6);
          alb = mix(alb, ca, wc); N = normalize(mix(N, normalize(n + bump * .9), wc)); gloss = mix(gloss, .4 + ve * .4, wc);
        }
        if (wr > .01) {
          float vx = abs(k0.r - .5 + (k1.g - .5) * .2 + (k2.g - .5) * .04), ve = smoothstep(.02, .0, vx) * smoothstep(.34, .56, k2.r) + smoothstep(.06, .0, vx) * .18;
          vec3 ra = mix(vec3(.016, .022, .022), vec3(.05, .066, .06), k1.r); ra = mix(ra, vec3(.06, .22, .17), ve * .7);
          alb = mix(alb, ra, wr); N = normalize(mix(N, normalize(n + bump * 1.1), wr)); gloss = mix(gloss, .45, wr);
        }
        if (wd > .01) {
          float a = atan(p.z, p.x) / 6.2832 * 48., y = p.y / 3.2; float row = floor(y); float b = a + .5 * mod(row, 2.);
          float jx = min(fract(b), 1. - fract(b)), jy = min(fract(y), 1. - fract(y)) * 1.3; float j = smoothstep(.02, .07, min(jx, jy));
          vec3 da = mix(vec3(.05, .045, .042), vec3(.13, .115, .10), hash1(vec2(floor(b), row))) * (.35 + .65 * j);
          float gl = step(.62, hash1(vec2(floor(b), row) + 7.)) * smoothstep(.1, .0, abs(length(vec2(fract(b) - .5, (fract(y) - .5))) - .26)) ;
          da = mix(da, vec3(.5, .34, .14), gl * .6);
          alb = mix(alb, da, wd); N = normalize(mix(N, normalize(n + (k3.rga - .5) * .3), wd)); gloss = mix(gloss, .35, wd);
          glow += vec3(1., .5, .16) * gl * wd * pingAt(p).y * 2.;
        }
        ao *= mix(1., .55 + .9 * k1.r, .5);
        vec3 c = inkLight(p, N, v, alb, ao, sh, sky, wrap, gloss) + glow;
        // Light goes a little way into snow
        c += uLampCol * vec3(.5, .34, .3) * cover * lampFall(dot(uLampPos - p, uLampPos - p), 40.) * .07;
        // Sparks in the snow
        if (cover > .3 && dist < 60.) {
          vec3 id = floor(p * 21.); float h = hash13(id);
          float s = smoothstep(.9955, 1., h) * pow(sat(sin(h * 9000. + dot(v, vec3(31., 17., 23.)) * 3.)), 6.);
          c += (uMoonCol * sh * 2.2 + uLampCol * lampFall(dot(uLampPos - p, uLampPos - p), 40.) * 1.6) * s * cover * smoothstep(60., 15., dist);
        }
        vec2 g = pingAt(p);
        if (g.x + g.y > .002) {
          float s = p.y / 4.5 + (k0.r - .5) * 3., f = abs(fract(s) - .5), wd2 = fwidth(s) * 1.3;
          float line = smoothstep(wd2 + .02, .0, f) * .9 + smoothstep(.06, 0., abs(k1.r - .5)) * .25;
          c += vec3(1., .62, .26) * (g.x * .55 + g.y * line * .75);
        }
        gl_FragColor = vec4(c, 1.);
      }`,
  });
}
