import { BackSide, DoubleSide, FrontSide, GLSL3, Group, Mesh, RawShaderMaterial, Vector3 } from 'three';
import { GLSL } from '../gfx/common';
import { THROAT } from './air';
import { kit, placed, type Part, type Put } from './kit';
import { WATER } from './plan';
import { ALL, DARK, UU } from './under';

export const GROUPS = 9;
/** How far each group of windows is lit. */
export const LIT = { uLit: { value: new Float32Array(GROUPS) } };
export const BUILT = /* glsl */ `
float shaftAt(vec3 p){ float r2 = dot(p.xz - vec2(${THROAT.x}., ${THROAT.z}.), p.xz - vec2(${THROAT.x}., ${THROAT.z}.)); return (exp(-r2 / 7000.) + .16 * exp(-r2 / 80000.)) * smoothstep(-160., 60., p.y); }
`;
/** inst: many at once; mirror: as the water shows it; flap: it beats its wings. */
const VERT = (inst: boolean, mirror: boolean, flap: boolean) => `${GLSL}\nin vec3 position, normal; in vec2 aT; in vec4 aL; ${inst ? 'in mat4 instanceMatrix;\n#define modelMatrix instanceMatrix\n' : 'uniform mat4 modelMatrix;'} uniform float uSize; out vec3 vP, vN, vO, vL; out vec2 vT; flat out int vC; void main(){ vO = position * uSize; ${flap ? 'float fl = abs(vO.x), ph = uTime * (7.5 + fract(float(gl_InstanceID) * .618) * 3.) + float(gl_InstanceID) * 2.1; vO.y += fl * .55 * sin(ph) + fl * fl * .30 * sin(ph - 1.1);' : ''} vP = (modelMatrix * vec4(vO, 1.)).xyz; vN = mat3(modelMatrix) * normal; vL = aL.xyz; vT = aT / 64.; vC = int(aL.w * 255. + .5); vec3 q = vP; ${mirror ? `q.y = ${2 * WATER}. - q.y;` : ''} gl_Position = uVP * vec4(q, 1.); }`;
const FRAG = /* glsl */ `${GLSL}${DARK}${BUILT}
in vec3 vP, vN, vO, vL; in vec2 vT; flat in int vC; out vec4 o; uniform float uLit[${GROUPS}]; uniform int uGroup; uniform float uFar, uGrain, uDust;
void main(){ vec3 G = normalize(vN), V = uCam - vP; float D = length(V); V /= D; if (dot(G, V) < 0. && vC != 10) G = -G; vec3 N = G, L = vL * vL; float ao = L.x, close = 1. - smoothstep(25., 110., D); int C = vC; float lit = uLit[uGroup], gloss = 24., spec = .05, rough = 1.; vec3 alb = vec3(.1), em = vec3(0.), b = vec3(0.), b2; float t, t2;
  if (C == 0) { // glazed tiles: rows of round covers, each course lying over the next
    float u = fract(vT.x) - .5, v = vT.y; vec3 T = normalize(dFdx(vO) * dFdy(vT.x) - dFdy(vO) * dFdx(vT.x) + 1e-7), S = normalize(cross(N, T)); float w = fwidth(vT.x), keep = 1. - smoothstep(.25, .7, w), row = floor(vT.x), c = v + .5 * step(.27, abs(u)) + .06 * h11(row), fc = fract(c), id = h21(vec2(row + step(.27, abs(u)) * 57., floor(c)));
    if (uFar > .5) { vec3 Su = normalize(dFdx(vO) * dFdy(v) - dFdy(vO) * dFdx(v) + 1e-7); if (dot(Su, vec3(dFdx(vT.x), 0., 0.)) < 0.) Su = Su; N = normalize(N + Su * sin(u * 6.283) * .8 * keep * sign(dot(cross(T, Su), N))); }
    float lip = smoothstep(.0, .10, fc) * smoothstep(1., .90, fc); t = tri(3, vP / 3.1, G, b).x; t2 = tri(4, vP / 1.7, G, b2).x; float worn = smoothstep(.35, .75, t + (id - .5) * .5); alb = mix(vec3(.030, .055, .046), vec3(.115, .105, .080), worn * .75) * (.65 + .5 * id) * mix(1., .35 + .65 * lip, keep * close); spec = mix(.42, .06, worn); gloss = mix(120., 18., worn); N = normalize(N + (b * .25 + b2 * .16) * close + S * (1. - lip) * .5 * keep * close * (fc < .5 ? 1. : -1.)); }
  else if (C == 2 || C == 6) { t = tri(1, vO / 2.3, G, b).x; alb = C == 2 ? mix(vec3(.022, .016, .012), vec3(.10, .068, .045), t) : mix(vec3(.020, .046, .044), vec3(.10, .13, .10), smoothstep(.2, .9, t)) * (.6 + .4 * step(.5, h21(floor(vO.xz * 1.3)))); N = normalize(N + b * .5 * close); }
  else if (C == 3) { t = tri(0, vO / 3.4, G, b).x; t2 = tri(1, vO / 2.1, G, b2).x; float gone = smoothstep(.58, .80, t * .75 + t2 * .35); alb = mix(vec3(.185, .026, .016) * (.45 + .9 * t2), vec3(.085, .070, .056) * (.4 + 1.1 * t2), gone); spec = mix(.22, .03, gone); gloss = mix(50., 12., gone); N = normalize(N + mix(b * .5, b2 * .7, gone) * close); }
  else if (C == 4) { t = tri(4, vO / 4.2, G, b).x; alb = mix(vec3(.050, .014, .011), vec3(.145, .050, .034), t); N = normalize(N + b * .5 * close); }
  else if (C == 5) { // painted beams: blue and green lozenges with gold lines, most of it flaked away
    vec2 q = abs(G.x) > .6 ? vO.zy : vO.xy; float k = q.x / 4.6, f = abs(fract(k) - .5) * 2., d = f + abs(fract(vO.y / .85 + .1) - .5) * .5, ln = smoothstep(.06, .02, abs(fract(d * 3.) - .5) * .5); t = tri(0, vO / 2.6, G, b).x; alb = mix(vec3(.016, .055, .085), vec3(.020, .075, .048), step(.5, fract(d * 1.5))); alb = mix(alb, vec3(.30, .20, .07), ln * .75); alb = mix(alb, vec3(.085, .066, .05), smoothstep(.45, .70, t)); N = normalize(N + b * .5 * close); spec = .1; }
  else if (C == 10) { vec2 q = abs(vN.x) > .5 ? vO.zy : vO.xy; float id = h21(floor(q / vec2(5.5, 40.)) + float(uGroup) * 7.), fl = .86 + .14 * sin(uTime * (1.7 + id * 2.) + id * 40.) * sin(uTime * 3.1 + id * 90.); t = tri(4, vO / 5.1, G, b).x; float on = smoothstep(id * .55, id * .55 + .45, lit); alb = vec3(.13, .105, .075) * (.5 + .8 * t); em = vec3(1., .43, .115) * on * fl * (2.1 + 2.4 * smoothstep(.55, .0, fract(vO.y / 14.))) * (.55 + .7 * t); }
  else if (C == 12) { alb = vec3(.012, .010, .010); spec = .2; }
  else if (C == 13) { t = tri(3, vO * uGrain / 2.2, G, b).x; alb = mix(vec3(.12, .07, .02), vec3(.50, .31, .09), t); spec = 1.9; gloss = 40.; N = normalize(N + b * .4 * close); }
  else if (C == 8) { // bronze: green where water stood, brown where hands and air have been
    t = tri(3, vO * uGrain / 3.3, G, b).x; t2 = tri(4, vO * uGrain / 1.4, G, b2).x; float green = smoothstep(.30, .75, t * .8 + (1. - ao) * .55 - .08); alb = mix(vec3(.150, .092, .042) * (.4 + t2), vec3(.058, .098, .080) * (.40 + .9 * t2), green); spec = mix(1.1, .12, green); gloss = mix(38., 12., green); N = normalize(N + (b * .5 + b2 * .3) * (.3 + .7 * close)); }
  else if (C == 14) { t = tri(3, vO / 9., G, b).x; t2 = tri(4, vO / 4., G, b2).x; alb = mix(vec3(.24, .26, .245), vec3(.46, .47, .44), t * .6 + t2 * .4); spec = .35; gloss = 60.; N = normalize(N + b * .25 * close); }
  else if (C == 15) { t = tri(4, vO * 3.1, G, b).x; alb = mix(vec3(.13, .10, .075), vec3(.42, .37, .31), ao * .75 + t * .35); spec = .25; gloss = 30.; N = normalize(N + b * .18); }
  else if (C == 16 || C == 17) { vec2 k = C == 17 ? vT : vec2(atan(vO.x, vO.z) * 9., vO.y * 5.5); float r = floor(k.y), f = fract(k.x + .5 * mod(r, 2.)) - .5, tip = fract(k.y); t = smoothstep(.5, .1, abs(f)) * smoothstep(0., .5, tip); alb = mix(vec3(.012, .012, .014), vec3(.075, .070, .068), t * (.4 + .6 * h21(vec2(floor(k.x + .5 * mod(r, 2.)), r)))); spec = .12; gloss = 20.; }
  else { // stone: laid blocks on the walls, slabs on the ground, worn figures
    int k = C == 11 ? 2 : G.y > .8 ? 5 : 2; float big = C == 11 ? 7.5 : 6.2; t = tri(k, vP / big, G, b).x; t2 = tri(4, vP / 2.3, G, b2).x; if (uGrain != 1.) { t = tri(3, vP / 5.2, G, b).x; } alb = C == 11 ? mix(vec3(.028, .027, .028), vec3(.120, .112, .104), t) : mix(vec3(.045, .046, .047), vec3(.235, .225, .210), t * .7 + t2 * .3); if (C == 1) alb = mix(vec3(.028, .042, .036), vec3(.12, .115, .095), t2); alb *= .75 + .4 * tri(3, vP / 23., G, b2).x; N = normalize(N + b * (C == 1 ? .3 : .75) * mix(.35, 1., close)); spec = .07; }
  // Dust and snow lie on what faces upwards
  float sh = shaftAt(vP), up = L.y, lie = smoothstep(.35, .85, N.y * .6 + G.y * .4) * (C == 10 ? 0. : 1.), sn = lie * smoothstep(.10, .55, up * (.25 + 1.3 * sh) - (1. - ao) * .1 + (texture(tStuff, vec3(vP.xz / 9., 4.)).r - .5) * .35) * smoothstep(-20., 40., vP.y); vec3 dust = vec3(.105, .100, .095); alb = mix(alb, dust, lie * .30 * uDust * (1. - sn)); alb = mix(alb, vec3(.60, .66, .74), sn); spec *= 1. - sn; N = normalize(mix(N, G, sn * .5));
  float nu = clamp(N.y * .8 + .3, 0., 1.);
  vec3 c = alb * (uSkyC * (up * sh * nu * 2.9 + ao * (.030 + .10 * sh) * (1.15 + .85 * N.y)) + vec3(1., .50, .19) * (L.z * 5.5 * lit) + uWarmC * ao * .07) + em;
  c += uSkyC * spec * up * (sh * 1.6 + .10) * pow(max(0., dot(reflect(-V, N), normalize(vec3(${THROAT.x}., 420., ${THROAT.z}.) - vP))), 10.) + uSkyC * spec * ao * .05 * pow(1. - max(0., dot(N, V)), 4.);
  float f; vec3 lp = lampOn(vP, N, V, C == 10 ? .5 : .05, gloss, spec, f); c += alb * lp * mix(ao, 1., .55) + lampGlint(vP, N, V, gloss, f) * spec * .6; c += alb * near8(vP, N, V, .1, gloss, spec) * mix(ao, 1., .5);
  o = vec4(c, 1.); }`;

const UPSIDE = FRAG.replace('shaded(P, N)', '1.').replace('void main(){', `void main(){ if (vP.y < ${WATER}.) discard;`).replace('V = uCam - vP', `V = vec3(uCam.x, ${2 * WATER}. - uCam.y, uCam.z) - vP`);
/** The same stuffs for whatever else is built. grain: how many times larger the thing stands than it was made (1 leaves laid blocks on stone). */
export const built = (size: number, o: { group?: number; far?: number; inst?: boolean; grain?: number; dust?: number; mirror?: boolean; flap?: boolean } = {}) => new RawShaderMaterial({ glslVersion: GLSL3, side: o.flap ? DoubleSide : o.mirror ? BackSide : FrontSide, vertexShader: VERT(!!o.inst, !!o.mirror, !!o.flap), fragmentShader: o.mirror ? UPSIDE : FRAG, uniforms: { ...ALL, ...LIT, uSize: { value: size }, uGroup: { value: o.group ?? 0 }, uFar: { value: o.far ?? 0 }, uGrain: { value: o.grain ?? 1 }, uDust: { value: o.dust ?? 1 } } });
export class Palace {
  group = new Group(); put: Put[]; parts: Map<string, Part>; all: { near: Mesh; far: Mesh; low: Mesh; at: Vector3; r: number; put: Put }[] = [];
  constructor(buf: ArrayBuffer) {
    const k = kit(buf); this.put = k.put; this.parts = k.parts;
    for (const p of k.put) { const M = placed(p), mk = (part: Part, far: number, mirror = false) => { const m = new Mesh(part.geo, built(part.size, { group: p[6], far, mirror })); if (mirror) m.frustumCulled = false; m.matrixAutoUpdate = false; m.matrix.copy(M); m.renderOrder = 1; this.group.add(m); return m; }; const a = k.parts.get(p[0])!, b = k.parts.get(p[0] + '_far')!, near = mk(a, 0), far = mk(b, 1), low = mk(b, 1, true); this.all.push({ near, far, low, at: new Vector3(p[1], p[2], p[3]), r: a.geo.boundingSphere!.radius * p[5], put: p }); }
    void UU;
  }
  /** wet: whether the water can be seen. */
  update(eye: Vector3, wet = false) { for (const a of this.all) { const d = eye.distanceTo(a.at) - a.r, near = d < 70; a.near.visible = near; a.far.visible = !near; a.low.visible = wet; } }
}
