// Near mountains of the opening: a ridge with a saddle, and the snow gully that drops from it.
// land near <out dir>              2048 x 2048 at 2 m
// land far <out dir> <dem.f32>    2048 x 2048 at 20 m, from real heights (1792 x 1792 at 33.6 m), roughened
// Each writes <name>_h.f32 (metres) and <name>_m.rgb (sun horizon, open sky, snow). y is up, the flight goes towards -z.
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#define N 2048
typedef float f;
static f C = 2, X0 = -2048, Z0 = -3548;
static f H[N * N], B[N * N], S[N * N], T[N * N];
static f cl(f x, f a, f b) { return x < a ? a : x > b ? b : x; }
static f ss(f a, f b, f x) { x = cl((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
static unsigned hs(int x, int y) { unsigned h = x * 374761393u + y * 668265263u; h = (h ^ (h >> 13)) * 1274126177u; return h ^ (h >> 16); }
static f gr(int x, int y, f a, f b) { f t = (hs(x, y) & 65535) / 65536.f * 6.2831853f; return cosf(t) * a + sinf(t) * b; }
static f ns(f x, f y) { int i = floorf(x), j = floorf(y); f a = x - i, b = y - j, u = a * a * a * (a * (a * 6 - 15) + 10), v = b * b * b * (b * (b * 6 - 15) + 10);
  f p = gr(i, j, a, b), q = gr(i + 1, j, a - 1, b), r = gr(i, j + 1, a, b - 1), s = gr(i + 1, j + 1, a - 1, b - 1); return 1.5f * ((p + (q - p) * u) * (1 - v) + (r + (s - r) * u) * v); }
static f fbm(f x, f y, int o) { f s = 0, a = .5f; while (o--) { s += a * ns(x, y); f t = x * 1.6f + y * 1.2f; y = -x * 1.2f + y * 1.6f; x = t; a *= .5f; } return s; }
static f ridge(f x, f y, int o) { f s = 0, a = .5f, w = 1; while (o--) { f n = 1 - fabsf(ns(x, y)) * 1.25f; n *= n; s += a * n * w; w = cl(n * 1.6f, 0, 1); f t = x * 1.6f + y * 1.2f; y = -x * 1.2f + y * 1.6f; x = t; a *= .5f; } return s; }
f gx(f z) { f t = (-1400 - z); return t < 0 ? 0 : 105 * sinf(t / 265.f) * ss(0, 420, t) + 30 * sinf(t / 118.f + 1) * ss(200, 700, t); }
f gy(f z) { f t = cl((-1400 - z) / 1650.f, 0, 1); return 934 - 610 * (t + .06f * sinf(t * 9.4f)) ; }
f gw(f z) { f t = cl((-1400 - z) / 1650.f, 0, 1); return 92 - 55 * ss(.05f, .45f, t) + 14 * sinf(t * 17) * ss(.1f, .3f, t) + 60 * ss(.85f, 1, t); }
static f base(f x, f z) {
  f wx = x + 60 * fbm(x / 420, z / 420, 3), wz = z + 60 * fbm(x / 420 + 9, z / 420 + 3, 3);
  f zc = -1400 + 70 * sinf(x / 310.f) * ss(40, 300, fabsf(x)), side = fabsf(x);
  f top = 950 + 215 * ss(60, 560, side) + 170 * ss(500, 1500, side) * (ridge(wx / 620, 3.3f, 4)) + 130 * (ridge(wx / 210, wz / 700, 4) - .45f) * ss(70, 300, side);
  f d = wz - zc; // > 0 on the side we come from
  f south = top - d * (.52f + .25f * ss(0, 500, d)) + 120 * (ridge(wx / 330, wz / 520, 5) - .5f) * ss(30, 260, d);
  f north = top + d * .30f + 160 * (ridge(wx / 360 + 5, wz / 420, 5) - .4f) * ss(-30, -300, d);
  f h = d > 0 ? south : north;
  // spurs that reach towards the start, so that there is something to fly beside
  f sp = 975 - fabsf(wx + 520 + .18f * (wz + 700)) * .95f - fabsf(wz + 780) * .16f + 150 * (ridge(wx / 240, wz / 240, 5) - .45f); h = fmaxf(h, sp + 10 * 0);
  f sq = 905 - fabsf(wx - 690 - .1f * (wz + 600)) * .9f - fabsf(wz + 520) * .3f + 140 * (ridge(wx / 260 + 4, wz / 240, 5) - .45f); h = fmaxf(h, sq);
  // the gully
  if (z < -1250) { f c = gx(z), y = gy(z), w = gw(z) * (1 + .25f * ns(z / 90, x > c ? 3 : 8)), q = fabsf(x - c) / w, up = ss(-1330, -1560, z);
    f wall = y + 9 * q * q + (q > 1 ? (powf(q - 1, .8f) * w * 1.9f + 26 * (ridge(x / 70, z / 70, 4) - .4f) * ss(1, 1.5f, q)) : 0) + 2.2f * fbm(x / 26, z / 60, 4);
    f lim = y + 240 + 120 * ridge(wx / 200, wz / 200, 5); wall = fminf(wall, lim); f outer = fmaxf(wall, fminf(h, lim + 60)); f k = ss(w * 2.5f, w * 5, fabsf(x - c));
    f g = q < 1 ? wall : wall * (1 - k) + outer * k; h = h * (1 - up) + g * up; if (q < 1.2f && z > -1560) h = fminf(h, h * (1 - ss(1.2f, .7f, q)) + (y + 9 * q * q) * ss(1.2f, .7f, q)); }
  f ed = fminf(fminf(x - X0, -X0 - x), z - Z0); f far = ss(0, 520, ed) * ss(548, 60, z); h = 330 + (h - 330) * (far * .92f + .08f) - 200 * (1 - far);
  return h; }
// Rain that never fell: droplets that cut the ridges and leave fans
static void erode(f *G, int M, int n, f cap, f er, f dep, int life) { for (int k = 0; k < n; k++) { f x = (hs(k, 11 + M) % 1000000) / 1e6f * (M - 4) + 2, y = (hs(k, 77 + M) % 1000000) / 1e6f * (M - 4) + 2, dx = 0, dy = 0, v = 1, w = 1, s = 0;
    for (int t = 0; t < life; t++) { int i = x, j = y; f a = x - i, b = y - j; f *p = G + j * M + i; f g = (p[1] - p[0]) * (1 - b) + (p[M + 1] - p[M]) * b, q = (p[M] - p[0]) * (1 - a) + (p[M + 1] - p[1]) * a, h = (p[0] * (1 - a) + p[1] * a) * (1 - b) + (p[M] * (1 - a) + p[M + 1] * a) * b;
      f sl = 1.f / sqrtf(g * g + q * q + 1e-9f); dx = dx * .35f - g * sl * .65f; dy = dy * .35f - q * sl * .65f; f l = sqrtf(dx * dx + dy * dy); if (l < 1e-5f) break; dx /= l; dy /= l; f nx = x + dx, ny = y + dy; if (nx < 2 || ny < 2 || nx > M - 4 || ny > M - 4) break;
      int I = nx, J = ny; f A = nx - I, D = ny - J; f *P = G + J * M + I; f nh = (P[0] * (1 - A) + P[1] * A) * (1 - D) + (P[M] * (1 - A) + P[M + 1] * A) * D, dh = nh - h; f c = fmaxf(-dh, .02f) * v * w * cap;
      if (s > c || dh > 0) { f m = dh > 0 ? fminf(dh, s) : (s - c) * dep; s -= m; p[0] += m * (1 - a) * (1 - b); p[1] += m * a * (1 - b); p[M] += m * (1 - a) * b; p[M + 1] += m * a * b; }
      else { f m = fminf((c - s) * er, -dh); s += m; for (int yy = -1; yy < 3; yy++) for (int xx = -1; xx < 3; xx++) { f r = hypotf(xx - a, yy - b), z = fmaxf(0, 1 - r / 2) * .24f; G[(j + yy) * M + i + xx] -= m * z; } }
      v = sqrtf(fmaxf(.01f, v * v - dh * .9f)); v = fminf(v, 6); w *= .985f; x = nx; y = ny; } } }
// Great ribs first, on a coarse grid, then smaller ones between them
static void carve(int q, int n, f cap, f er, f dep, f keep) { int M = N / q; f *a = malloc(4L * M * M), *b = malloc(4L * M * M);
  for (int j = 0; j < M; j++) for (int i = 0; i < M; i++) { f s = 0; for (int y = 0; y < q; y++) for (int x = 0; x < q; x++) s += H[(j * q + y) * N + i * q + x]; a[j * M + i] = b[j * M + i] = s / (q * q); }
  erode(b, M, n, cap, er, dep, 60); for (int k = 0; k < M * M; k++) b[k] -= a[k];
#pragma omp parallel for
  for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) { f x = cl((i + .5f) / q - .5f, 0, M - 1.001f), y = cl((j + .5f) / q - .5f, 0, M - 1.001f); int I = x, J = y; f u = x - I, v = y - J, *p = b + J * M + I; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); H[j * N + i] += keep * ((p[0] * (1 - u) + p[1] * u) * (1 - v) + (p[M] * (1 - u) + p[M + 1] * u) * v); }
  free(a); free(b); }
// Beds of rock, tilted, some hard and some soft: ledges that hold snow across the gullies
static void beds(f per, f amp, f lo, f hi) { memcpy(T, H, sizeof H);
#pragma omp parallel for
  for (int j = 1; j < N - 1; j++) for (int i = 1; i < N - 1; i++) { int k = j * N + i; f x = X0 + i * C, z = Z0 + j * C, sl = hypotf(T[k + 1] - T[k - 1], T[k + N] - T[k - N]) / (2 * C), L = per * 9;
    f u = (T[k] + .33f * x - .12f * z + per * 2.2f * fbm(x / L, z / L, 4)) / per; f a = 0, w = 1, q = u; for (int o = 0; o < 3; o++) { f hard = .35f + .65f * (hs((int)floorf(q), o + 5) & 255) / 255.f, t = q - floorf(q); a += w * hard * (ss(.0f, .32f, t) - t) ; q = q * 2.7f + 3.1f; w *= .42f; }
    H[k] = T[k] + a * amp * ss(lo, hi, sl) * (.45f + 1.1f * ss(-.25f, .3f, fbm(x / L / 1.7f + 5, z / L / 1.7f, 3))); } }
// What is too steep to stand comes down; in the gully the walls are laid back further
static void slide(int rounds, f lim, f k, int only) { for (int it = 0; it < rounds; it++) { memcpy(T, H, sizeof H);
#pragma omp parallel for
  for (int j = 1; j < N - 1; j++) for (int i = 1; i < N - 1; i++) { int q = j * N + i; if (only) { f z = Z0 + j * C, r = fabsf(X0 + i * C - gx(z)) / gw(z); if (z > -1420 || r > 3.2f || r < .7f) continue; } const int o[4] = {1, -1, N, -N}; f d = 0; for (int e = 0; e < 4; e++) { f g = T[q + o[e]] - T[q]; if (g > lim * C) d += g - lim * C; else if (g < -lim * C) d += g + lim * C; } H[q] = T[q] + d * k; } } }
// The foot of the gully's walls, banked up with drifted snow
static void soften(int rounds) { for (int it = 0; it < rounds; it++) { memcpy(T, H, sizeof H);
#pragma omp parallel for
  for (int j = 2; j < N - 2; j++) { f z = Z0 + j * C; if (z > -1430) continue; for (int i = 2; i < N - 2; i++) { f d = fabsf(X0 + i * C - gx(z)) - gw(z), k = ss(-30, -18, d) * ss(36, 20, d); if (k <= 0) continue; int q = j * N + i; f a = (T[q + 1] + T[q - 1] + T[q + N] + T[q - N]) * .15f + (T[q + 1 + N] + T[q - 1 + N] + T[q + 1 - N] + T[q - 1 - N]) * .1f; H[q] = T[q] + (a - T[q]) * k; } } } }

static f at(f x, f z) { x = (x - X0) / C; z = (z - Z0) / C; if (x < 0 || z < 0 || x >= N - 1 || z >= N - 1) return -1e9f; int i = x, j = z; f a = x - i, b = z - j, *p = T + j * N + i; return (p[0] * (1 - a) + p[1] * a) * (1 - b) + (p[N] * (1 - a) + p[N + 1] * a) * b; }
static void snow(f lo, f hi, f deep, int rounds) { // falls everywhere, slides from what is steep, fills hollows
  memcpy(T, H, sizeof H);
  for (int it = 0; it < rounds; it++) {
#pragma omp parallel for
    for (int j = 1; j < N - 1; j++) for (int i = 1; i < N - 1; i++) { int k = j * N + i; S[k] = (T[k - 1] + T[k + 1] + T[k - N] + T[k + N]) * .25f; }
#pragma omp parallel for
    for (int j = 1; j < N - 1; j++) for (int i = 1; i < N - 1; i++) { int k = j * N + i; f sl = hypotf(H[k + 1] - H[k - 1], H[k + N] - H[k - N]) / (2 * C), mx = deep * ss(hi, lo, sl); T[k] = H[k] + fminf(cl(S[k] - H[k], 0, mx) + .25f * mx, mx + .4f * deep * ss(hi, lo, sl)); } } 
  for (int k = 0; k < N * N; k++) S[k] = fmaxf(0, T[k] - H[k]); }
static void out(const char *dir, const char *nm, f full, f reach) { char p[512]; unsigned char *m = malloc(3L * N * N); const f SX = -.956f, SZ = -.292f; // towards the sun
#pragma omp parallel for schedule(dynamic, 16)
  for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) { int k = j * N + i; f x = X0 + i * C, z = Z0 + j * C, h = T[k], best = -.05f; 
    for (f t = C * 1.5f; t < reach; t = t * 1.035f + C * .3f) { f g = at(x + SX * t, z + SZ * t); if (g < -1e8f) break; best = fmaxf(best, (g - h - .02f * C) / t); if (h + .5f * t > 4000 && best < 0) break; }
    f o = 0; for (int d = 0; d < 16; d++) { f a = d * .3926991f + (i * 7 + j * 3) % 5 * .02f, m2 = 0; for (f t = C; t < 90 * C; t *= 1.55f) { f g = at(x + cosf(a) * t, z + sinf(a) * t); m2 = fmaxf(m2, (g - h) / t); } f s = m2 / sqrtf(1 + m2 * m2); o += 1 - s * s * .6f - s * .4f; }
    m[k * 3] = 255 * cl(atanf(best) / .34f, 0, 1) + .5f; m[k * 3 + 1] = 255 * cl(o / 16, 0, 1) + .5f; m[k * 3 + 2] = 255 * cl(S[k] / full, 0, 1) + .5f; }
  snprintf(p, 512, "%s/%s_h.f32", dir, nm); FILE *o = fopen(p, "wb"); fwrite(T, 4, N * N, o); fclose(o); snprintf(p, 512, "%s/%s_m.rgb", dir, nm); o = fopen(p, "wb"); fwrite(m, 3, N * N, o); fclose(o); }
static f *D; static f dem(f x, f y) { int i = cl(x, 1, 1789), j = cl(y, 1, 1789); f a = x - i, b = y - j, r[4]; for (int q = 0; q < 4; q++) { f *p = D + (j + q - 1) * 1792 + i; f c0 = p[0], c1 = .5f * (p[1] - p[-1]), c2 = p[-1] - 2.5f * p[0] + 2 * p[1] - .5f * p[2], c3 = .5f * (p[2] - p[-1]) + 1.5f * (p[0] - p[1]); r[q] = c0 + a * (c1 + a * (c2 + a * c3)); } return r[1] + b * (.5f * (r[2] - r[0]) + b * (r[0] - 2.5f * r[1] + 2 * r[2] - .5f * r[3] + b * (.5f * (r[3] - r[0]) + 1.5f * (r[1] - r[2])))); }
int main(int c, char **v) {
  if (v[1][0] == 'n') {
    for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) H[j * N + i] = B[j * N + i] = base(X0 + i * C, Z0 + j * C);
    carve(8, 9000, 5, .3f, .12f, 1); carve(4, 32000, 5, .28f, .12f, 1); slide(10, 2.6f, .12f, 0); carve(2, 70000, 5, .24f, .12f, .9f); beds(34, 11, .5f, 1.2f); erode(H, N, 110000, 4, .2f, .12f, 60); slide(60, 1.45f, .2f, 1); soften(34);
    for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) { f x = X0 + i * C, z = Z0 + j * C, q = z < -1380 ? fabsf(x - gx(z)) / gw(z) : fabsf(x) / 85 + ss(-1240, -1080, z), k = ss(1.15f, .6f, q); H[j * N + i] += (B[j * N + i] - H[j * N + i]) * k; } // a clean floor to fly along
    snow(1.15f, 2.3f, 4.6f, 70); out(v[2], "near", 2.2f, 3400);
  } else {
    C = 20; X0 = -20480; Z0 = -32000; D = malloc(4 * 1792 * 1792); FILE *o = fopen(v[3], "rb"); if (!fread(D, 4, 1792 * 1792, o)) return 1; fclose(o);
    for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) { f x = X0 + i * C, z = Z0 + j * C, X = (967 * 33.6f + x) / 33.6f, Y = (836 * 33.6f + 11000 + z) / 33.6f, h = dem(X, Y), sl = hypotf(dem(X + 1, Y) - dem(X - 1, Y), dem(X, Y + 1) - dem(X, Y - 1)) / 67.2f;
      f wx = x + 260 * fbm(x / 1500, z / 1500, 3), wz = z + 260 * fbm(x / 1500 + 7, z / 1500, 3); h = (h - 4100) * 1.72f + 760 + ss(.25f, 1.1f, sl) * (330 * (ridge(wx / 1150, wz / 1150, 6) - .45f) + 60 * fbm(x / 160, z / 160, 3)) + 150 * ss(2300, 3500, (h - 760) * .69f + 700) * (ridge(wx / 420, wz / 420, 4) - .3f);
      f r = hypotf(x, z + 1700), k = ss(6800, 4300, r); H[j * N + i] = h * (1 - k) + fminf(h, 160) * k; }
    carve(8, 9000, 5, .3f, .1f, 1); carve(4, 36000, 5, .28f, .1f, 1); slide(14, 2.3f, .12f, 0); carve(2, 90000, 5, .22f, .1f, .8f); beds(230, 78, .55f, 1.3f); erode(H, N, 160000, 4, .18f, .1f, 60); snow(1.5f, 2.9f, 30, 24); out(v[2], "far", 14, 26000);
  } }
