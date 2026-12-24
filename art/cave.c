// The hollow mountain: one great cavern with the palace rock in it, a moat, five ways out, and a rift behind.
// cave <out.bin> [cell metres]
// Surface nets over a field of distances (> 0 is air). Every vertex carries open sky (AO), the light that falls through the
// crater's throat, and the light the palace's windows would throw on it. Written so that quads can be rebuilt from the cells.
#include <math.h>
#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
typedef float f; typedef struct { f x, y, z; } v3;
static f CELL = 4; static const f LO[3] = {-1060, -760, -1080}, HI[3] = {840, 660, 860}; static int N[3];
static inline f cl(f x, f a, f b) { return x < a ? a : x > b ? b : x; }
static inline f ss(f a, f b, f x) { x = cl((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
static inline f mx(f a, f b, f t) { return a + (b - a) * t; }
static inline f smin(f a, f b, f k) { f h = cl(.5f + .5f * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h); }
static inline f smax(f a, f b, f k) { return -smin(-a, -b, k); }
static inline unsigned hs(int x, int y, int z) { unsigned h = x * 374761393u + y * 668265263u + z * 2246822519u; h = (h ^ (h >> 13)) * 1274126177u; h ^= h >> 15; h *= 2654435761u; return h ^ (h >> 16); }
static inline f rnd(int x, int y, int z) { return (hs(x, y, z) & 0xffffff) / 16777216.f; }
static const signed char G3[12][3] = {{1,1,0},{-1,1,0},{1,-1,0},{-1,-1,0},{1,0,1},{-1,0,1},{1,0,-1},{-1,0,-1},{0,1,1},{0,-1,1},{0,1,-1},{0,-1,-1}};
static inline f gr(int i, int j, int k, f a, f b, f c) { const signed char *g = G3[(hs(i, j, k) >> 4) % 12]; return g[0] * a + g[1] * b + g[2] * c; }
static f ns(f x, f y, f z) { int i = floorf(x), j = floorf(y), k = floorf(z); f a = x - i, b = y - j, c = z - k, u = a * a * a * (a * (a * 6 - 15) + 10), v = b * b * b * (b * (b * 6 - 15) + 10), w = c * c * c * (c * (c * 6 - 15) + 10);
#define E(p, q, r) gr(i + p, j + q, k + r, a - p, b - q, c - r)
  return mx(mx(mx(E(0,0,0), E(1,0,0), u), mx(E(0,1,0), E(1,1,0), u), v), mx(mx(E(0,0,1), E(1,0,1), u), mx(E(0,1,1), E(1,1,1), u), v), w);
#undef E
}
static f fbm(f x, f y, f z, int o) { f s = 0, a = .5f; while (o--) { s += a * ns(x, y, z); x = x * 2.03f + 17; y = y * 2.03f + 5; z = z * 2.03f + 31; a *= .5f; } return s; }
static f ridge(f x, f y, f z, int o) { f s = 0, a = .5f; while (o--) { f n = 1 - fabsf(ns(x, y, z)) * 1.6f; s += a * n * n; x = x * 2.03f + 17; y = y * 2.03f + 5; z = z * 2.03f + 31; a *= .5f; } return s; }
static f seg(f x, f y, f z, const f *a, const f *b) { f d0 = b[0] - a[0], d1 = b[1] - a[1], d2 = b[2] - a[2], t = cl(((x - a[0]) * d0 + (y - a[1]) * d1 + (z - a[2]) * d2) / (d0 * d0 + d1 * d1 + d2 * d2), 0, 1); f p = x - a[0] - d0 * t, q = y - a[1] - d1 * t, r = z - a[2] - d2 * t; return mx(a[3], b[3], t) - sqrtf(p * p + q * q * .85f + r * r); }
static f box(f x, f y, f z, const f *b, f r) { f dx = fabsf(x - b[0]) - b[3] + r, dy = fabsf(y - b[1]) - b[4] + r, dz = fabsf(z - b[2]) - b[5] + r, m = fmaxf(dx, fmaxf(dy, dz)); f ex = fmaxf(dx, 0), ey = fmaxf(dy, 0), ez = fmaxf(dz, 0); return sqrtf(ex * ex + ey * ey + ez * ez) + fminf(m, 0) - r; }
// The palace rock: middle x y z, half sizes. (The stone terraces of the palace stand on these.)
static const f HILL[][6] = {{0,-20,-99,112,104,68},{-117,-26,-100,38,92,48},{117,-26,-100,38,92,48},{-183,-36,-129,33,78,41},{183,-36,-129,33,78,41},{0,-34,-21,124,74,52},{-126,-40,-18,34,68,36},{126,-40,-18,34,68,36},{0,-50,60,100,51,40},{-99,-50,57,38,52,26},{99,-50,57,38,52,26},{0,-70,140,30,44,62}};
#define NH ((int)(sizeof HILL / sizeof *HILL))
// Ways out of the great cavern, as chains of balls: x y z radius
static const f WEST[][4] = {{-430,-6,70,46},{-540,4,96,30},{-640,18,90,27},{-720,14,120,40}}, EAST[][4] = {{430,-14,-40,44},{500,-4,-46,26},{548,1,-44,15},{585,3,-44,11.5f}}, SW[][4] = {{-300,-18,340,40},{-372,-16,440,24},{-420,-10,520,24},{-470,-6,580,38}}, SE[][4] = {{300,-22,340,38},{372,-34,440,20},{452,-52,520,18},{520,-58,590,32}}, SO[][4] = {{0,2,470,62},{0,4,560,56},{0,2,640,54},{0,-4,726,46}};
static f chain(f x, f y, f z, const f (*c)[4], int n, f k) { f d = -1e9f; for (int i = 0; i + 1 < n; i++) d = smax(d, seg(x, y, z, c[i], c[i + 1]), k); return d; }
static f rx(f z) { return 34 * sinf((z + 300) / 150.f) * ss(-300, -460, z) * ss(-1010, -900, z); }
static f moat(f x, f z) { f a = x / 282, b = (z - 46) / 318; return sqrtf(a * a + b * b); }
f sdf(f x, f y, f z) {
  f X = x, Y = y, Z = z, road = (1 - ss(17, 34, fabsf(x))) * ss(205, 260, z) * (1 - ss(720, 760, z)); // the straight way from the south stays straight
  f lo = ns(x / 130, y / 130, z / 130), l2 = ns(x / 130 + 40, y / 130, z / 130), l3 = ns(x / 130, y / 130 + 40, z / 130); f q = 1 - road; x += 26 * lo * q; y += 14 * l2 * q; z += 26 * l3 * q;
  f rough = ridge(X / 74, Y / 60, Z / 74, 4), strata = fabsf(ns(X / 160, Y / 19 + 1.3f * l2, Z / 160)), crag = ridge(X / 25, Y / 31, Z / 25, 2) - .36f; rough += .10f * crag; strata += .16f * crag;
  // The great cavern
  f r = sqrtf(x * x + (z - 30) * (z - 30)), R = 512 + 40 * ns(x / 260, 3, z / 260), yy = (y - 10) / (y > 10 ? 405 : 330), e = (1 - sqrtf((r / R) * (r / R) + yy * yy)) * 400; e = fminf(e, (R - r) * 1.1f + 40 * (1 - ss(0, 140, fabsf(y))));
  f wallk = ss(330, 480, r); e -= 26 * (rough - .42f) * (.35f + .65f * wallk) + 9 * (strata - .2f) * wallk;
  f mo = moat(x, z), fl = -58 + 15 * fbm(X / 90, 0, Z / 90, 3) + 7 * (ridge(X / 34, 0, Z / 34, 3) - .45f) + 74 * ss(1.28f, 1.75f, mo) * ss(330, 520, r); fl -= 44 * ss(.80f, .92f, mo) * (1 - ss(1.10f, 1.26f, mo)); fl = mx(fl, -49.5f, road * ss(1.18f, 1.24f, mo)); fl = mx(fl, -49.5f, road * (1 - ss(.80f, .86f, mo)));
  f air = smin(e, (Y - fl) * .82f, 9);
  // Hanging stones, and pillars that reach the ground
  { f c = 62; int i0 = floorf(X / c), k0 = floorf(Z / c); for (int i = i0 - 1; i <= i0 + 1; i++) for (int k = k0 - 1; k <= k0 + 1; k++) { f h = rnd(i, 7, k); if (h > .62f) continue; f cx = (i + .2f + .6f * rnd(i, 1, k)) * c, cz = (k + .2f + .6f * rnd(i, 2, k)) * c, cr = sqrtf(cx * cx + (cz - 30) * (cz - 30)); if (cr > 520 || (cr < 330 && h > .28f) || (cx + 56) * (cx + 56) + (cz + 70) * (cz + 70) < 9000) continue; f s = 1 - (cr / 512) * (cr / 512); if (s < .02f) s = .02f; f top = 10 + 405 * sqrtf(s) + 12, len = (30 + 150 * powf(rnd(i, 3, k), 2.4f)), w = 9 + .085f * len; f t = (top - Y) / len; if (t < -.4f || t > 1.25f) continue; f dx = X - cx + 5 * l2 * 2, dz = Z - cz + 5 * l3 * 2; f rr = w * powf(cl(1 - t, 0, 1.2f), .8f) + 2.2f * (rough - .5f); f d = sqrtf(dx * dx + dz * dz) - rr; air = smin(air, d * .8f, 7); } }
  { static const f PIL[][4] = {{-372,250,24,0},{352,204,20,1},{-408,-178,27,2},{388,-236,23,3},{214,424,17,4},{-196,-398,21,5}}; for (int i = 0; i < 6; i++) { f dx = X - PIL[i][0] + 14 * l2, dz = Z - PIL[i][1] + 14 * l3, w = PIL[i][2] * (1 + 1.3f * ss(120, 330, Y) + 1.0f * ss(30, -70, Y)) + 9 * (rough - .45f) + 3.5f * (strata - .2f); air = smin(air, (sqrtf(dx * dx + dz * dz) - w) * .8f, 14); } }
  // The crater's throat
  { f dx = X + 56 + 10 * lo, dz = Z + 70 + 10 * l2; f d = 47 + 7 * (rough - .4f) + 26 * ss(420, 330, Y) - sqrtf(dx * dx + dz * dz); air = smax(air, fminf(d, Y - 300), 16); }
  // The rift behind the palace, and the wall at its end that holds the gate
  if (Z < -190) { f cx = rx(Z), dy = Y, w = mx(56, 42, ss(-120, -330, dy)); w = mx(w, 128 + 30 * ss(-600, -900, Z), ss(-470, -650, dy)); f open = ss(-268, -322, Z + 22 * lo); w *= .25f + .75f * open; f d = w - fabsf(X + 20 * lo - cx) - 20 * (rough - .42f) - 9 * (strata - .2f) * 1.5f; f bed = -706 + 26 * (ridge(X / 60, 2, Z / 60, 3) - .3f) + 9 * fbm(X / 18, 0, Z / 18, 2); f plat = 1 - ss(46, 70, hypotf(X - rx(-700), Z + 700)); bed = mx(bed, -694, plat); f gk = (1 - ss(70, 110, fabsf(X))) * ss(-905, -940, Z); bed = mx(bed, -705, gk);
    f roof = mx(30, -148, ss(-430, -560, Z)); f back = Z + 1012 + 8 * (rough - .5f) * (1 - (1 - ss(60, 74, fabsf(X))) * (1 - ss(-600, -588, Y))); f a = smin(smin(d, (Y - bed) * .85f, 10), smin(back, smin(roof - Y + 24 * (rough - .4f), -286 - Z - 30 * lo + 40, 12), 8), 8); air = smax(air, a, 10); }
  // A sill of rock keeps the water of the moat from running into the rift
  if (Z > -300 && Z < -200 && fabsf(X) < 200) { f w = 12 + .3f * cl(-60 - Y, 0, 40) - .25f * fmaxf(0, -110 - Y), top = -57 + 9 * fbm(X / 30, 6, Z / 30, 2) - 6 * (rough - .42f); f d = fmaxf(fmaxf(fabsf(Z + 250 + 9 * lo) - w + 8 * (rough - .42f) + 3 * (strata - .2f), Y - top), fabsf(X) - 178); air = smin(air, d * .85f, 9); }
  // The side caves
  { f a = chain(x, y, z, WEST, 4, 14) - 9 * (rough - .4f); f ex = (x + 846) / 178, ey = (y - 18) / 104, ez = (z - 150) / 158; f c = (1 - sqrtf(ex * ex + ey * ey + ez * ez)) * 110 - 24 * (rough - .42f), bed = -56 + 13 * fbm(X / 46, 0, Z / 46, 3) + 10 * (ridge(X / 40, 4, Z / 40, 3) - .4f); c = smin(c, (Y - bed) * .85f, 8); air = smax(air, smax(a, c, 14), 10); }
  { f a = chain(x, y, z, EAST, 4, 12); a = smin(a, 594 - X, 2) - 6 * (rough - .4f) * (1 - ss(520, 570, X)); air = smax(air, a, 10); }
  { f a = chain(x, y, z, SW, 4, 12) - 7 * (rough - .4f); f dx = X + 548, dz = Z - 676; f h = sqrtf(dx * dx + dz * dz), w = 104 - 50 * ss(60, 150, Y); f c = smin(w - h - 15 * (rough - .42f) - 7 * strata, smin(148 - Y - 20 * (rough - .4f), Y + 44, 6), 10); air = smax(air, smax(a, c, 10), 8); }
  { f a = chain(x, y, z, SE, 4, 10) - 6 * (rough - .4f); f ex = (x - 588) / 92, ey = (y + 58) / 60, ez = (z - 668) / 84; f c = (1 - sqrtf(ex * ex + ey * ey + ez * ez)) * 62 - 14 * (rough - .42f); c = smin(c, Y + 88, 5); air = smax(air, smax(a, c, 10), 8); }
  { f a = chain(X, Y, Z, SO, 4, 16) - 13 * (rough - .4f); a = smin(a, Y + 49.5f, 3); air = smax(air, a, 12); }
  // The palace rock
  { f d = 1e9f; for (int i = 0; i < NH; i++) d = smin(d, box(X, Y, Z, HILL[i], 5), 6); if (d < 60) { f top = 1e9f; (void)top; f k = 1; for (int i = 0; i < NH; i++) if (fabsf(X - HILL[i][0]) < HILL[i][3] - 1 && fabsf(Z - HILL[i][2]) < HILL[i][5] - 1 && Y > HILL[i][1] + HILL[i][4] - 6) k = 0; f skirt = ss(0, -60, Y); d -= (15 * (ridge(X / 40, Y / 90, Z / 40, 4) - .36f) + 10 * skirt + 5 * (strata - .15f)) * k; } air = smin(air, d, 7); }
  return air;
}
// ---- the field on a grid, worked out only near the rock
#define B 8
static f *grid; static int M[3]; static f G; // coarse grid for light
static f *cg; static inline f cs(f x, f y, f z) { f a = cl((x - LO[0]) / G, 0, M[0] - 1.001f), b = cl((y - LO[1]) / G, 0, M[1] - 1.001f), c = cl((z - LO[2]) / G, 0, M[2] - 1.001f); int i = a, j = b, k = c; a -= i; b -= j; c -= k; f *p = cg + (k * (long)M[1] + j) * M[0] + i; long s = M[0], t = (long)M[0] * M[1]; return mx(mx(mx(p[0], p[1], a), mx(p[s], p[s + 1], a), b), mx(mx(p[t], p[t + 1], a), mx(p[t + s], p[t + s + 1], a), b), c); }
static void par(void *(*fn)(void *)) { pthread_t t[8]; for (long i = 0; i < 8; i++) pthread_create(t + i, 0, fn, (void *)i); for (int i = 0; i < 8; i++) pthread_join(t[i], 0); }
static void *coarse(void *a) { for (int k = (long)a; k < M[2]; k += 8) for (int j = 0; j < M[1]; j++) for (int i = 0; i < M[0]; i++) cg[(k * (long)M[1] + j) * M[0] + i] = sdf(LO[0] + i * G, LO[1] + j * G, LO[2] + k * G); return 0; }
static void *fine(void *a) { for (int k = (long)a; k <= N[2]; k += 8) for (int j = 0; j <= N[1]; j++) for (int i = 0; i <= N[0]; i++) { f x = LO[0] + i * CELL, y = LO[1] + j * CELL, z = LO[2] + k * CELL, c = cs(x, y, z); grid[(k * (long)(N[1] + 1) + j) * (N[0] + 1) + i] = fabsf(c) < G * 1.5f + 6 ? sdf(x, y, z) : c; } return 0; }
// Halls stand in the light's way too: middle, half sizes
static const f HALLS[][6] = {{0,136,-93,50,46,23},{-117,104,-99,18,34,14},{117,104,-99,18,34,14},{-183,100,-126,13,48,13},{183,100,-126,13,48,13},{0,76,-9,38,24,15},{-126,60,-12,14,26,12},{126,60,-12,14,26,12},{0,36,72,44,24,14}};
static f solid(v3 p) { f d = cs(p.x, p.y, p.z); if (fabsf(p.x) < 230 && p.z > -200 && p.z < 130 && p.y > 0) for (int i = 0; i < 9; i++) d = fminf(d, box(p.x, p.y, p.z, HALLS[i], 2)); return d; }
static f see(v3 o, v3 d, f far) { f t = 4, s = 1; for (int i = 0; i < 90 && t < far; i++) { f h = solid((v3){o.x + d.x * t, o.y + d.y * t, o.z + d.z * t}); s = fminf(s, .55f + 11 * (h + (t < 30 ? 1.2f : 0)) / t); if (s <= 0) return 0; t += cl(h * .8f, 2.5f, 60); } return cl(s, 0, 1); }
static int nv; static int *cell; static f *P, *NR; static unsigned char *FL; static f *LT; // light: ao, sky, warm
static f *D0; // light already on the surface, for the bounce: 2 channels on the coarse grid
static const f SKY[3] = {-56, 520, -70};
static v3 nrm(int i) { v3 n = {NR[i * 3], NR[i * 3 + 1], NR[i * 3 + 2]}; return n; }
static void *light(void *a) { for (int i = (long)a; i < nv; i += 8) { v3 n = nrm(i), p = {P[i * 3] + n.x * 2.5f, P[i * 3 + 1] + n.y * 2.5f, P[i * 3 + 2] + n.z * 2.5f}; f ao = 0;
    for (int k = 0; k < 28; k++) { f z = 1 - 2 * (k + .5f) / 28, t = k * 2.39996f + rnd(i, 1, 2) * 6.28f, q = sqrtf(1 - z * z); v3 d = {q * cosf(t) + n.x * 1.02f, q * sinf(t) + n.y * 1.02f, z + n.z * 1.02f}; f l = sqrtf(d.x * d.x + d.y * d.y + d.z * d.z) + 1e-6f; d.x /= l; d.y /= l; d.z /= l; f u = 3, m = 1; for (int s = 0; s < 14 && u < 90; s++) { f h = cs(p.x + d.x * u, p.y + d.y * u, p.z + d.z * u); if (h < .4f) { m = u / 90; break; } u += cl(h * .9f, 2, 30); } ao += m; }
    LT[i * 4] = ao / 28; f sk = 0; for (int k = 0; k < 6; k++) { f t = k * 1.0472f + .4f, q = k == 5 ? 0 : 38; v3 d = {SKY[0] + q * cosf(t) - p.x, SKY[1] - p.y, SKY[2] + q * sinf(t) - p.z}; f l = sqrtf(d.x * d.x + d.y * d.y + d.z * d.z); d.x /= l; d.y /= l; d.z /= l; f c = n.x * d.x + n.y * d.y + n.z * d.z; if (c > 0 && d.y > 0) sk += see(p, d, l) * c * (.10f * d.y + .90f * d.y * d.y * d.y * d.y * d.y * d.y) * 26e4f / (l * l); } LT[i * 4 + 1] = sk / 6;
    f w = 0; for (int h = 0; h < 9; h++) for (int s = 0; s < 4; s++) { const f *b = HALLS[h]; f sx = s == 0 ? -1 : s == 1 ? 1 : 0, sz = s == 2 ? -1 : s == 3 ? 1 : 0; v3 d = {b[0] + sx * (b[3] + 6) - p.x, b[1] - b[4] * .55f - p.y, b[2] + sz * (b[5] + 6) - p.z}; f l2 = d.x * d.x + d.y * d.y + d.z * d.z, l = sqrtf(l2); d.x /= l; d.y /= l; d.z /= l; f c = n.x * d.x + n.y * d.y + n.z * d.z, face = cl(-(d.x * sx + d.z * sz) * .8f + .25f, 0, 1); if (c <= 0 || face <= 0 || l > 700) continue; w += see(p, d, l - 4) * c * face * b[3] * b[4] / (l2 + 300); } LT[i * 4 + 2] = w; } return 0; }
static f *BN; static void *bounce(void *a) { for (int i = (long)a; i < nv; i += 8) { v3 n = nrm(i), p = {P[i * 3] + n.x * 2.5f, P[i * 3 + 1] + n.y * 2.5f, P[i * 3 + 2] + n.z * 2.5f}; f s0 = 0, s1 = 0;
    for (int k = 0; k < 40; k++) { f z = 1 - 2 * (k + .5f) / 40, t = k * 2.39996f + rnd(i, 5, 2) * 6.28f, q = sqrtf(1 - z * z); v3 d = {q * cosf(t) + n.x * 1.02f, q * sinf(t) + n.y * 1.02f, z + n.z * 1.02f}; f l = sqrtf(d.x * d.x + d.y * d.y + d.z * d.z) + 1e-6f; d.x /= l; d.y /= l; d.z /= l; f u = 4; for (int s = 0; s < 40 && u < 900; s++) { v3 e = {p.x + d.x * u, p.y + d.y * u, p.z + d.z * u}; f h = cs(e.x, e.y, e.z); if (h < .6f) { int I = cl((e.x - LO[0]) / G + .5f, 0, M[0] - 1), J = cl((e.y - LO[1]) / G + .5f, 0, M[1] - 1), K = cl((e.z - LO[2]) / G + .5f, 0, M[2] - 1); f *o = D0 + ((K * (long)M[1] + J) * M[0] + I) * 3; if (o[2] > 0) { s0 += o[0] / o[2]; s1 += o[1] / o[2]; } break; } u += cl(h * .9f, 3, 80); } }
    BN[i * 2] = s0 / 40; BN[i * 2 + 1] = s1 / 40; } return 0; }
int main(int c, char **v) {
  if (c > 2) CELL = atof(v[2]); for (int i = 0; i < 3; i++) N[i] = ceilf((HI[i] - LO[i]) / CELL); G = 8; for (int i = 0; i < 3; i++) M[i] = ceilf((HI[i] - LO[i]) / G) + 1;
  cg = malloc(4L * M[0] * M[1] * M[2]); par(coarse); long ng = (long)(N[0] + 1) * (N[1] + 1) * (N[2] + 1); grid = malloc(4 * ng); par(fine);
  // only what can be reached from beside the palace
  { unsigned char *ok = calloc(ng, 1); long *st = malloc(8 * ng / 2), n = 0; long sx = 1, sy = N[0] + 1, sz = sy * (N[1] + 1); long s = lrintf((250 - LO[2]) / CELL) * sz + lrintf((0 - LO[1]) / CELL) * sy + lrintf((0 - LO[0]) / CELL); ok[s] = 1; st[n++] = s; long d[6] = {sx, -sx, sy, -sy, sz, -sz}; while (n) { long p = st[--n]; for (int q = 0; q < 6; q++) { long r = p + d[q]; if (r < 0 || r >= ng || ok[r] || grid[r] <= 0) continue; ok[r] = 1; st[n++] = r; } } long k = 0; for (long i = 0; i < ng; i++) if (grid[i] > 0 && !ok[i]) grid[i] = -.5f, k++; fprintf(stderr, "closed %ld lost points\n", k); free(ok); free(st); }
  int cap = 6000000; cell = malloc(4L * cap * 1); P = malloc(12L * cap); FL = malloc(cap); long quads = 0; int *id = malloc(4 * ng); memset(id, -1, 4 * ng);
  long sy = N[0] + 1, sz = sy * (N[1] + 1); for (int k = 0; k < N[2]; k++) for (int j = 0; j < N[1]; j++) for (int i = 0; i < N[0]; i++) { long o = k * sz + j * sy + i; f g[8]; int m = 0; for (int q = 0; q < 8; q++) { g[q] = grid[o + (q & 1) + (q >> 1 & 1) * sy + (q >> 2) * sz]; if (g[q] > 0) m |= 1 << q; } if (m == 0 || m == 255) continue; f x = 0, y = 0, z = 0; int n = 0; static const char ED[12][2] = {{0,1},{2,3},{4,5},{6,7},{0,2},{1,3},{4,6},{5,7},{0,4},{1,5},{2,6},{3,7}}; for (int e = 0; e < 12; e++) { int a = ED[e][0], b = ED[e][1]; if ((g[a] > 0) == (g[b] > 0)) continue; f t = g[a] / (g[a] - g[b]); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; n++; }
        x /= n; y /= n; z /= n; id[o] = nv; cell[nv] = o; P[nv * 3] = LO[0] + (i + x) * CELL; P[nv * 3 + 1] = LO[1] + (j + y) * CELL; P[nv * 3 + 2] = LO[2] + (k + z) * CELL; int fl = 0; int a0 = g[0] > 0; if (j && k && (g[1] > 0) != a0) fl |= 1 | (a0 << 3); if (i && k && (g[2] > 0) != a0) fl |= 2 | (a0 << 4); if (i && j && (g[4] > 0) != a0) fl |= 4 | (a0 << 5); FL[nv++] = fl; quads += (fl & 1) + (fl >> 1 & 1) + (fl >> 2 & 1); if (nv >= cap) { fprintf(stderr, "too many\n"); return 1; } }
  NR = malloc(12L * nv); LT = calloc(16L * nv, 1); BN = calloc(8L * nv, 1); for (int i = 0; i < nv; i++) { f *p = P + i * 3, e = CELL * .8f; f x = cs(p[0] + e, p[1], p[2]) - cs(p[0] - e, p[1], p[2]), y = cs(p[0], p[1] + e, p[2]) - cs(p[0], p[1] - e, p[2]), z = cs(p[0], p[1], p[2] + e) - cs(p[0], p[1], p[2] - e), l = sqrtf(x * x + y * y + z * z) + 1e-6f; NR[i * 3] = x / l; NR[i * 3 + 1] = y / l; NR[i * 3 + 2] = z / l; }
  fprintf(stderr, "%d vertices, %ld quads\n", nv, quads); par(light);
  // Even out: light on a point is what its neighbours get, too
  { f *q = malloc(16L * nv); f *w = malloc(4L * nv); for (int it = 0; it < 7; it++) { memset(q, 0, 16L * nv); memset(w, 0, 4L * nv); for (int i = 0; i < nv; i++) { long nb[3] = {1, sy, sz}; for (int a = 0; a < 3; a++) { long o = cell[i] - nb[a]; if (o < 0 || id[o] < 0) continue; int j = id[o]; for (int e = 0; e < 3; e++) { q[i * 4 + e] += LT[j * 4 + e]; q[j * 4 + e] += LT[i * 4 + e]; } w[i]++; w[j]++; } } for (int i = 0; i < nv; i++) if (w[i] > 0) for (int e = it < 2 ? 0 : 1; e < 3; e++) LT[i * 4 + e] = LT[i * 4 + e] * .34f + q[i * 4 + e] / w[i] * .66f; } free(q); free(w); }
  long mg = (long)M[0] * M[1] * M[2]; D0 = calloc(12 * mg, 1); for (int i = 0; i < nv; i++) { int I = (P[i * 3] - LO[0]) / G + .5f, J = (P[i * 3 + 1] - LO[1]) / G + .5f, K = (P[i * 3 + 2] - LO[2]) / G + .5f; f *o = D0 + ((K * (long)M[1] + J) * M[0] + I) * 3; o[0] += LT[i * 4 + 1]; o[1] += LT[i * 4 + 2]; o[2] += 1; }
  f *d1 = malloc(12 * mg); memcpy(d1, D0, 12 * mg); long sm[3] = {1, M[0], (long)M[0] * M[1]}; for (long o = sm[2]; o < mg - sm[2]; o++) for (int q = 0; q < 3; q++) for (int s = -1; s < 2; s += 2) for (int e = 0; e < 3; e++) d1[o * 3 + e] += D0[(o + s * sm[q]) * 3 + e] * .5f; memcpy(D0, d1, 12 * mg); par(bounce);
  // The bounce is counted from few rays: even it out, or single cells shine like scraps of paper
  { f *q = malloc(8L * nv); f *w = malloc(4L * nv); for (int it = 0; it < 8; it++) { memset(q, 0, 8L * nv); memset(w, 0, 4L * nv); for (int i = 0; i < nv; i++) { long nb[3] = {1, sy, sz}; for (int a = 0; a < 3; a++) { long o = cell[i] - nb[a]; if (o < 0 || id[o] < 0) continue; int j = id[o]; for (int e = 0; e < 2; e++) { q[i * 2 + e] += BN[j * 2 + e]; q[j * 2 + e] += BN[i * 2 + e]; } w[i]++; w[j]++; } } for (int i = 0; i < nv; i++) if (w[i] > 0) for (int e = 0; e < 2; e++) BN[i * 2 + e] = BN[i * 2 + e] * .3f + q[i * 2 + e] / w[i] * .7f; } free(q); free(w); }
  FILE *o = fopen(v[1], "wb"); f head[4] = {CELL, LO[0], LO[1], LO[2]}; int hi[4] = {nv, N[0] + 1, N[1] + 1, N[2] + 1}; fwrite(head, 4, 4, o); fwrite(hi, 4, 4, o); unsigned char *b = malloc(nv); int last = 0;
  // the way from cell to cell in one byte; 255 says that four bytes with the whole number follow at the end
  int *far = malloc(4L * nv), nf = 0; for (int i = 0; i < nv; i++) { int d = cell[i] - last; last = cell[i]; if (d > 254) { b[i] = 255; far[nf++] = d; } else b[i] = d; } fwrite(b, 1, nv, o); fwrite(FL, 1, nv, o);
  for (int a = 0; a < 3; a++) { for (int i = 0; i < nv; i++) { long s = cell[i]; int g = a == 0 ? s % sy : a == 1 ? s / sy % (N[1] + 1) : s / sz; b[i] = cl((P[i * 3 + a] - LO[a]) / CELL - g, 0, 1) * 63 + .5f; } fwrite(b, 1, nv, o); }
  double av[4] = {0}; for (int a = 0; a < 3; a++) { unsigned char w = 0; for (int i = 0; i < nv; i++) { f l = a == 0 ? LT[i * 4] * LT[i * 4] * 1.0f : a == 1 ? (LT[i * 4 + 1] + BN[i * 2] * .9f) * .5f : (LT[i * 4 + 2] + BN[i * 2 + 1] * .9f) * .35f; av[a] += l; unsigned char q = sqrtf(cl(l, 0, 1)) * 255 + .5f; b[i] = q - w; w = q; } fwrite(b, 1, nv, o); }
  while (ftell(o) & 3) fputc(0, o); fwrite(&nf, 4, 1, o); fwrite(far, 4, nf, o); fclose(o); fprintf(stderr, "light %.3f %.3f %.3f\n", av[0] / nv, av[1] / nv, av[2] / nv); return 0; }
