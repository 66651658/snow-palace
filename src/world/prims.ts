/** Smoothly joined round cones and ellipsoids: what the giants, the great tree and every animal are modelled from. */
export type V3 = readonly [number, number, number];
export interface Paint {
  /** Colour, linear. */
  c?: V3;
  /** How much it glows. */
  e?: number;
  /** Width of the join with what is already there. */
  k?: number;
  /** Four numbers for the animation: they blend across joins like the colour does. */
  j?: readonly [number, number, number, number];
  /** Take away instead of adding. */
  cut?: boolean;
}
interface Prim {
  cone: boolean; cut: boolean; k: number;
  ax: number; ay: number; az: number;
  bx: number; by: number; bz: number;
  r1: number; r2: number; ll: number; rr: number; a2: number; il2: number;
  m: number[] | null;
  /** Bounding sphere. */
  sx: number; sy: number; sz: number; sr: number;
  c: V3; e: number; j: readonly [number, number, number, number];
}

const NOJ = [0, 0, 0, 0] as const;

export class Prims {
  list: Prim[] = [];
  c: V3 = [0.5, 0.5, 0.5];
  k = 0;

  cone(a: V3, b: V3, r1: number, r2: number, p: Paint = {}) {
    if (Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) < 1e-5) b = [a[0], a[1] + 1e-3, a[2]];
    const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2];
    const l2 = bx * bx + by * by + bz * bz, rr = r1 - r2;
    this.list.push({
      cone: true, cut: !!p.cut, k: p.k ?? this.k,
      ax: a[0], ay: a[1], az: a[2], bx, by, bz, r1, r2, ll: l2, rr, a2: l2 - rr * rr, il2: 1 / l2, m: null,
      sx: a[0] + bx / 2, sy: a[1] + by / 2, sz: a[2] + bz / 2, sr: Math.sqrt(l2) / 2 + Math.max(r1, r2),
      c: p.c ?? this.c, e: p.e ?? 0, j: p.j ?? NOJ,
    });
    return this;
  }
  /** A chain of cones through points that carry their own radius. */
  chain(pts: readonly (readonly [number, number, number, number])[], p: Paint = {}, j?: (t: number) => readonly [number, number, number, number]) {
    for (let i = 0; i + 1 < pts.length; i++) {
      const a = pts[i], b = pts[i + 1];
      this.cone([a[0], a[1], a[2]], [b[0], b[1], b[2]], a[3], b[3], j ? { ...p, j: j((i + 0.5) / (pts.length - 1)) } : p);
    }
    return this;
  }
  ball(a: V3, r: number, p: Paint = {}) { return this.egg(a, [r, r, r], p); }
  /** An ellipsoid; `rot` is yaw (y), pitch (z), roll (x) in radians. */
  egg(a: V3, r: V3, p: Paint = {}, rot?: V3) {
    let m: number[] | null = null;
    if (rot) {
      const [ya, pi, ro] = rot;
      const cy = Math.cos(ya), sy = Math.sin(ya), cz = Math.cos(pi), sz = Math.sin(pi), cx = Math.cos(ro), sx = Math.sin(ro);
      // R = Ry * Rz * Rx, stored transposed: world to local
      const r00 = cy * cz, r01 = -cy * sz * cx + sy * sx, r02 = cy * sz * sx + sy * cx;
      const r10 = sz, r11 = cz * cx, r12 = -cz * sx;
      const r20 = -sy * cz, r21 = sy * sz * cx + cy * sx, r22 = -sy * sz * sx + cy * cx;
      m = [r00, r10, r20, r01, r11, r21, r02, r12, r22];
    }
    this.list.push({
      cone: false, cut: !!p.cut, k: p.k ?? this.k,
      ax: a[0], ay: a[1], az: a[2], bx: r[0], by: r[1], bz: r[2], r1: Math.min(r[0], r[1], r[2]), r2: 0, ll: 0, rr: 0, a2: 0, il2: 0, m,
      sx: a[0], sy: a[1], sz: a[2], sr: Math.max(r[0], r[1], r[2]),
      c: p.c ?? this.c, e: p.e ?? 0, j: p.j ?? NOJ,
    });
    return this;
  }

  one(q: Prim, x: number, y: number, z: number): number {
    let px = x - q.ax, py = y - q.ay, pz = z - q.az;
    if (q.cone) {
      // Round cone, after Inigo Quilez
      const yy = px * q.bx + py * q.by + pz * q.bz, zz = yy - q.ll;
      const cx = px * q.ll - q.bx * yy, cy = py * q.ll - q.by * yy, cz = pz * q.ll - q.bz * yy;
      const x2 = cx * cx + cy * cy + cz * cz;
      const y2 = yy * yy * q.ll, z2 = zz * zz * q.ll;
      const kk = Math.sign(q.rr) * q.rr * q.rr * x2;
      if (Math.sign(zz) * q.a2 * z2 > kk) return Math.sqrt(x2 + z2) * q.il2 - q.r2;
      if (Math.sign(yy) * q.a2 * y2 < kk) return Math.sqrt(x2 + y2) * q.il2 - q.r1;
      return (Math.sqrt(x2 * q.a2 * q.il2) + yy * q.rr) * q.il2 - q.r1;
    }
    if (q.m) {
      const m = q.m, a = m[0] * px + m[1] * py + m[2] * pz, b = m[3] * px + m[4] * py + m[5] * pz, c = m[6] * px + m[7] * py + m[8] * pz;
      px = a; py = b; pz = c;
    }
    const ux = px / q.bx, uy = py / q.by, uz = pz / q.bz;
    const k0 = Math.sqrt(ux * ux + uy * uy + uz * uz);
    if (k0 < 1e-6) return -q.r1;
    const vx = ux / q.bx, vy = uy / q.by, vz = uz / q.bz;
    return (k0 * (k0 - 1)) / Math.sqrt(vx * vx + vy * vy + vz * vz);
  }

  sdf(x: number, y: number, z: number): number {
    let d = 1e9;
    for (const q of this.list) {
      const far = Math.sqrt((x - q.sx) ** 2 + (y - q.sy) ** 2 + (z - q.sz) ** 2) - q.sr;
      if (q.cut) {
        if (-far + q.k < d) continue;
        const e = -this.one(q, x, y, z), k = q.k;
        const h = k > 0 ? Math.max(k - Math.abs(d - e), 0) / k : 0;
        d = Math.max(d, e) + h * h * k * 0.25;
        continue;
      }
      if (far > d + q.k) continue;
      const e = this.one(q, x, y, z), k = q.k;
      const h = k > 0 ? Math.max(k - Math.abs(d - e), 0) / k : 0;
      d = Math.min(d, e) - h * h * k * 0.25;
    }
    return d;
  }

  /** Colour, glow and animation weights at a point of the surface: [r,g,b,e, j0..j3]. */
  paint(x: number, y: number, z: number, blend: number, out: Float32Array, at: number) {
    let w = 0;
    for (let i = 0; i < 8; i++) out[at + i] = 0;
    for (const q of this.list) {
      if (q.cut) continue;
      const d = this.one(q, x, y, z);
      const g = Math.exp(-Math.max(d, 0) / Math.max(1e-4, blend + q.k * 0.12)) + 1e-9;
      w += g;
      out[at] += q.c[0] * g; out[at + 1] += q.c[1] * g; out[at + 2] += q.c[2] * g; out[at + 3] += q.e * g;
      out[at + 4] += q.j[0] * g; out[at + 5] += q.j[1] * g; out[at + 6] += q.j[2] * g; out[at + 7] += q.j[3] * g;
    }
    for (let i = 0; i < 8; i++) out[at + i] /= w;
  }

  /** The same shape, without the parts that cannot matter inside a box. */
  within(lo: readonly number[], hi: readonly number[], pad: number): Prims {
    const o = new Prims();
    o.list = this.list.filter((q) => {
      const dx = Math.max(lo[0] - q.sx, 0, q.sx - hi[0]), dy = Math.max(lo[1] - q.sy, 0, q.sy - hi[1]), dz = Math.max(lo[2] - q.sz, 0, q.sz - hi[2]);
      return Math.hypot(dx, dy, dz) < q.sr + pad;
    });
    return o;
  }

  bounds(pad = 0) {
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (const q of this.list) {
      if (q.cut) continue;
      if (q.cone) {
        const e = [q.ax + q.bx, q.ay + q.by, q.az + q.bz], s = [q.ax, q.ay, q.az];
        for (let i = 0; i < 3; i++) {
          lo[i] = Math.min(lo[i], s[i] - q.r1, e[i] - q.r2);
          hi[i] = Math.max(hi[i], s[i] + q.r1, e[i] + q.r2);
        }
      } else {
        const r = q.m ? [q.sr, q.sr, q.sr] : [q.bx, q.by, q.bz], s = [q.sx, q.sy, q.sz];
        for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], s[i] - r[i]); hi[i] = Math.max(hi[i], s[i] + r[i]); }
      }
    }
    return { lo: lo.map((v) => v - pad) as [number, number, number], hi: hi.map((v) => v + pad) as [number, number, number] };
  }
}
