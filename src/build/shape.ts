import { BufferAttribute, BufferGeometry, Matrix4, Vector3 } from 'three';
import { carve } from './carve';
import { toGeo } from './forge';
import type { Prims } from '../world/prims';

export type C3 = readonly [number, number, number];
type J4 = readonly [number, number, number, number];
const Z4: J4 = [0, 0, 0, 0];
const v = new Vector3(), nn = new Vector3();

/** Collects faces. Every vertex has a colour with a glow (aC) and four free numbers (aJ). */
export class Shape {
  p: number[] = []; n: number[] = []; c: number[] = []; j: number[] = []; i: number[] = [];
  m = new Matrix4();
  private stack: Matrix4[] = [];
  push(f?: (m: Matrix4) => void) { this.stack.push(this.m.clone()); if (f) { const t = new Matrix4(); f(t); this.m.multiply(t); } return this; }
  pop() { this.m = this.stack.pop()!; return this; }
  move(x: number, y: number, z: number) { return this.push((m) => m.makeTranslation(x, y, z)); }
  turn(a: number) { return this.push((m) => m.makeRotationY(a)); }

  vert(x: number, y: number, z: number, nx: number, ny: number, nz: number, c: C3, e = 0, j: J4 = Z4) {
    v.set(x, y, z).applyMatrix4(this.m); nn.set(nx, ny, nz).transformDirection(this.m);
    this.p.push(v.x, v.y, v.z); this.n.push(nn.x, nn.y, nn.z); this.c.push(c[0], c[1], c[2], e); this.j.push(j[0], j[1], j[2], j[3]);
    return this.p.length / 3 - 1;
  }
  /** Four corners, counter-clockwise from outside. uv goes into j.y, j.z. */
  quad(a: C3, b: C3, c: C3, d: C3, col: C3, e = 0, kind = 0, uv?: readonly [number, number, number, number], w = 0) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const U = uv ?? [0, 0, Math.hypot(ux, uy, uz), Math.hypot(vx, vy, vz)];
    const q = [this.vert(...a, nx, ny, nz, col, e, [kind, U[0], U[1], w]), this.vert(...b, nx, ny, nz, col, e, [kind, U[2], U[1], w]), this.vert(...c, nx, ny, nz, col, e, [kind, U[2], U[3], w]), this.vert(...d, nx, ny, nz, col, e, [kind, U[0], U[3], w])];
    this.i.push(q[0], q[1], q[2], q[0], q[2], q[3]);
    return this;
  }
  /** Box from its centre and size. */
  box(x: number, y: number, z: number, w: number, h: number, d: number, col: C3, kind = 0, e = 0) {
    const a = x - w / 2, b = x + w / 2, c = y - h / 2, f = y + h / 2, g = z - d / 2, k = z + d / 2;
    this.quad([a, c, k], [b, c, k], [b, f, k], [a, f, k], col, e, kind);
    this.quad([b, c, g], [a, c, g], [a, f, g], [b, f, g], col, e, kind);
    this.quad([b, c, k], [b, c, g], [b, f, g], [b, f, k], col, e, kind);
    this.quad([a, c, g], [a, c, k], [a, f, k], [a, f, g], col, e, kind);
    this.quad([a, f, k], [b, f, k], [b, f, g], [a, f, g], col, e, kind);
    this.quad([a, c, g], [b, c, g], [b, c, k], [a, c, k], col, e, kind);
    return this;
  }
  /** Round thing turned about a vertical axis: [radius, height] from bottom to top. */
  lathe(x: number, y: number, z: number, prof: readonly (readonly [number, number])[], seg: number, col: C3, kind = 0, e = 0) {
    for (let k = 0; k + 1 < prof.length; k++) {
      const [r0, y0] = prof[k], [r1, y1] = prof[k + 1];
      const dy = y1 - y0, dr = r1 - r0, l = Math.hypot(dy, dr) || 1, ny = -dr / l, nr = dy / l;
      const base = this.p.length / 3;
      for (let s = 0; s <= seg; s++) {
        const a = (s / seg) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a);
        this.vert(x + c * r0, y + y0, z + sn * r0, c * nr, ny, sn * nr, col, e, [kind, (s / seg) * Math.PI * 2 * Math.max(r0, r1), y0, 0]);
        this.vert(x + c * r1, y + y1, z + sn * r1, c * nr, ny, sn * nr, col, e, [kind, (s / seg) * Math.PI * 2 * Math.max(r0, r1), y1, 0]);
      }
      for (let s = 0; s < seg; s++) { const q = base + s * 2; this.i.push(q, q + 1, q + 2, q + 2, q + 1, q + 3); }
    }
    return this;
  }
  cyl(x: number, y: number, z: number, r0: number, r1: number, h: number, seg: number, col: C3, kind = 0, e = 0, cap = false) {
    return this.lathe(x, y, z, cap ? [[0, 0], [r0, 0], [r1, h], [0, h]] : [[r0, 0], [r1, h]], seg, col, kind, e);
  }
  /** Surface given by a function of (s, t) in 0..1. Normals from differences; `flip` turns it over. */
  sheet(f: (s: number, t: number) => C3, ns: number, nt: number, col: C3 | ((s: number, t: number) => C3), o: { kind?: number; e?: number; uv?: (s: number, t: number) => readonly [number, number]; w?: number; flip?: boolean; j?: (s: number, t: number) => J4; both?: boolean } = {}) {
    const base = this.p.length / 3, h = 1e-3;
    for (let b = 0; b <= nt; b++) for (let a = 0; a <= ns; a++) {
      const s = a / ns, t = b / nt, p = f(s, t);
      const s0 = Math.max(0, s - h), s1 = Math.min(1, s + h), t0 = Math.max(0, t - h), t1 = Math.min(1, t + h);
      const A = f(s0, t), B = f(s1, t), C = f(s, t0), D = f(s, t1);
      const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = D[0] - C[0], vy = D[1] - C[1], vz = D[2] - C[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const l = (Math.hypot(nx, ny, nz) || 1) * (o.flip ? -1 : 1);
      const q = o.uv ? o.uv(s, t) : [s, t];
      this.vert(p[0], p[1], p[2], nx / l, ny / l, nz / l, typeof col === 'function' ? col(s, t) : col, o.e ?? 0, o.j ? o.j(s, t) : [o.kind ?? 0, q[0], q[1], o.w ?? 0]);
    }
    for (let b = 0; b < nt; b++) for (let a = 0; a < ns; a++) {
      const q = base + a + b * (ns + 1), r = q + ns + 1;
      if (o.flip) this.i.push(q, r, q + 1, q + 1, r, r + 1); else this.i.push(q, q + 1, r, q + 1, r + 1, r);
    }
    return this;
  }
  /** A tube through points with their own radius. */
  tube(pts: readonly (readonly [number, number, number, number])[], seg: number, col: C3, o: { kind?: number; e?: number; j?: (t: number) => J4; cap?: boolean } = {}) {
    const N = pts.length, base = this.p.length / 3;
    const t = new Vector3(), up = new Vector3(), a = new Vector3(), b = new Vector3();
    for (let k = 0; k < N; k++) {
      const p = pts[k], q0 = pts[Math.max(0, k - 1)], q1 = pts[Math.min(N - 1, k + 1)];
      t.set(q1[0] - q0[0], q1[1] - q0[1], q1[2] - q0[2]).normalize();
      if (k === 0) up.set(Math.abs(t.y) > 0.9 ? 1 : 0, Math.abs(t.y) > 0.9 ? 0 : 1, 0);
      a.crossVectors(up, t).normalize(); b.crossVectors(t, a).normalize(); up.copy(b);
      const J = o.j ? o.j(k / (N - 1)) : ([o.kind ?? 0, 0, k / (N - 1), 0] as const);
      for (let s = 0; s <= seg; s++) {
        const an = (s / seg) * Math.PI * 2, c = Math.cos(an), n = Math.sin(an);
        const nx = a.x * c + b.x * n, ny = a.y * c + b.y * n, nz = a.z * c + b.z * n;
        this.vert(p[0] + nx * p[3], p[1] + ny * p[3], p[2] + nz * p[3], nx, ny, nz, col, o.e ?? 0, J);
      }
    }
    for (let k = 0; k + 1 < N; k++) for (let s = 0; s < seg; s++) { const q = base + s + k * (seg + 1), r = q + seg + 1; this.i.push(q, q + 1, r, q + 1, r + 1, r); }
    // Closed ends, where they are thick enough to be seen
    for (const [k, d] of [[0, -1], [N - 1, 1]] as const) { const p = pts[k]; if (p[3] < 0.045) continue; const q = pts[k ? N - 2 : 1]; t.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]).normalize(); const J = o.j ? o.j(k / (N - 1)) : ([o.kind ?? 0, 0, k / (N - 1), 0] as const), c0 = this.vert(p[0], p[1], p[2], t.x, t.y, t.z, col, o.e ?? 0, J), r0 = this.p.length / 3; for (let s = 0; s <= seg; s++) { const w = (base + s + k * (seg + 1)) * 3; this.p.push(this.p[w], this.p[w + 1], this.p[w + 2]); this.n.push(this.n[(c0) * 3], this.n[c0 * 3 + 1], this.n[c0 * 3 + 2]); this.c.push(col[0], col[1], col[2], o.e ?? 0); this.j.push(J[0], J[1], J[2], J[3]); } for (let s = 0; s < seg; s++) d > 0 ? this.i.push(c0, r0 + s, r0 + s + 1) : this.i.push(c0, r0 + s + 1, r0 + s); }
    return this;
  }
  add(o: Shape | BufferGeometry) {
    const g = o instanceof Shape ? o.geo() : o, base = this.p.length / 3;
    const P = g.getAttribute('position'), N = g.getAttribute('normal'), C = g.getAttribute('aC'), J = g.getAttribute('aJ'), I = g.index!;
    for (let k = 0; k < P.count; k++) this.vert(P.getX(k), P.getY(k), P.getZ(k), N.getX(k), N.getY(k), N.getZ(k), [C.getX(k), C.getY(k), C.getZ(k)], C.getW(k), [J.getX(k), J.getY(k), J.getZ(k), J.getW(k)]);
    for (let k = 0; k < I.count; k++) this.i.push(base + I.getX(k));
    return this;
  }
  geo() {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.p), 3));
    g.setAttribute('normal', new BufferAttribute(new Float32Array(this.n), 3));
    g.setAttribute('aC', new BufferAttribute(new Float32Array(this.c), 4));
    g.setAttribute('aJ', new BufferAttribute(new Float32Array(this.j), 4));
    g.setIndex(new BufferAttribute(this.p.length / 3 > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i), 1));
    g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }
}

/** Turns smoothly joined primitives into a mesh, here and now. Big things go through the forge. */
export function sculpt(p: Prims, cell: number, o: { blend?: number } = {}) { return toGeo(carve(p, cell, o.blend ?? cell * 0.8)); }
