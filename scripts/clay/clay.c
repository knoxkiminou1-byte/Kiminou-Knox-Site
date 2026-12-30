// Clay studio: sculpts and photographs the plasticine props used on kiminouknox.com.
//
//   clang -O3 -march=native -ffast-math -o clay scripts/clay/clay.c -lpthread
//   ./clay <prop> <frame> <width> <samples> <out.rgba> [letters.pgm]
//
// Writes raw 8-bit RGBA with soft ground shadows in the alpha channel
// (scripts/clay/render.mjs turns those into WebP). Each prop is a handful of held
// poses, like stop motion: nothing is eased, and the surface shifts slightly from
// one pose to the next as if the clay had been handled in between.
#include <math.h>
#include <pthread.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { float x, y, z; } V;
static inline V v(float x, float y, float z) { return (V){x, y, z}; }
static inline V add(V a, V b) { return v(a.x + b.x, a.y + b.y, a.z + b.z); }
static inline V sub(V a, V b) { return v(a.x - b.x, a.y - b.y, a.z - b.z); }
static inline V mul(V a, float s) { return v(a.x * s, a.y * s, a.z * s); }
static inline V had(V a, V b) { return v(a.x * b.x, a.y * b.y, a.z * b.z); }
static inline float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline float len(V a) { return sqrtf(dot(a, a)); }
static inline V norm(V a) { return mul(a, 1.f / (len(a) + 1e-12f)); }
static inline V cross(V a, V b) { return v(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x); }
static inline float mx(float a, float b) { return a > b ? a : b; }
static inline float mn(float a, float b) { return a < b ? a : b; }
static inline float cl(float a, float lo, float hi) { return mn(mx(a, lo), hi); }
static inline float sst(float a, float b, float x) { x = cl((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }

// ---- noise ---------------------------------------------------------------
static inline float h3(int x, int y, int z) {
  uint32_t h = (uint32_t)x * 374761393u + (uint32_t)y * 668265263u + (uint32_t)z * 2147483647u;
  h = (h ^ (h >> 13)) * 1274126177u; h ^= h >> 16;
  return (h & 0xffffff) * (1.f / 16777216.f);
}
static float noise(V p) {
  float fx = floorf(p.x), fy = floorf(p.y), fz = floorf(p.z);
  int i = (int)fx, j = (int)fy, k = (int)fz;
  float x = p.x - fx, y = p.y - fy, z = p.z - fz;
  x = x * x * (3 - 2 * x); y = y * y * (3 - 2 * y); z = z * z * (3 - 2 * z);
#define L(a, b, t) ((a) + ((b) - (a)) * (t))
  float a = L(L(h3(i, j, k), h3(i + 1, j, k), x), L(h3(i, j + 1, k), h3(i + 1, j + 1, k), x), y);
  float b = L(L(h3(i, j, k + 1), h3(i + 1, j, k + 1), x), L(h3(i, j + 1, k + 1), h3(i + 1, j + 1, k + 1), x), y);
  return L(a, b, z);
}

// ---- sculpting -----------------------------------------------------------
enum { SPH, BOX, CONE, TORUS, CAPS, HEX, TEXT, BBALL, GRILLE };
enum { TOMATO, MARIGOLD, COURT, LILAC, PLUM, SKY, BONE, BALL, PINK, INK, LEAF, BARK, GREY, CREAM,
       SKIN, HAIR, LIP, MOUTH, TEE, JACKET, LAPEL, JERSEY, DENIM, GOLD, IRIS, FOREST, NIGHT, GLOW, GLOWR, NC };
static const uint32_t HEX_[NC] = {0xC23420, 0xF2A81D, 0x2F8A60, 0xB195E6, 0x553060, 0x3E8FC4, 0xF6EDDD, 0xE27428,
                                  0xEE93A6, 0x35203B, 0x7FA83E, 0x8A5532, 0x98A0B2, 0xFBE3AE,
                                  0x5E3420, 0x1B1312, 0x6A372F, 0x4A1218, 0x5E8551, 0x2B1A14, 0x43291D, 0xBE1B35, 0x243A63, 0xE0A020, 0x3A1E12, 0x1E5A41, 0x2A2352, 0xFFC766, 0xFF4A35};
static V COL[NC];

typedef struct {
  int type, col, group; float a, b, c, r, k, lump, groove; V pos; float m[9]; float s; V p2; float bound; V bc;
} Prim;
typedef struct { V t; float m[9]; V sc; } Xf;
#define MAXP 2400
static Prim P[MAXP]; static int NP, GROUP; typedef struct { V c; float r; int a, b; int always; } Grp; static Grp G[700]; static int NG; static Xf ST[16]; static int SP; static V BOIL; static float LUMP = .02f;

static void rotm(float *m, float ax, float ay, float az) {
  float cx = cosf(ax), sx = sinf(ax), cy = cosf(ay), sy = sinf(ay), cz = cosf(az), sz = sinf(az);
  float r[9] = {cy * cz, cz * sx * sy - cx * sz, cx * cz * sy + sx * sz, cy * sz, cx * cz + sx * sy * sz, cx * sy * sz - cz * sx, -sy, cy * sx, cx * cy};
  memcpy(m, r, sizeof r);
}
static V mv(const float *m, V p) { return v(m[0] * p.x + m[1] * p.y + m[2] * p.z, m[3] * p.x + m[4] * p.y + m[5] * p.z, m[6] * p.x + m[7] * p.y + m[8] * p.z); }
static inline V mtv(const float *m, V p) { return v(m[0] * p.x + m[3] * p.y + m[6] * p.z, m[1] * p.x + m[4] * p.y + m[7] * p.z, m[2] * p.x + m[5] * p.y + m[8] * p.z); }
static void mm(float *o, const float *a, const float *b) { float r[9]; for (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++) r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; memcpy(o, r, sizeof r); }
static void push(V t, float ax, float ay, float az) {
  Xf n; float r[9]; rotm(r, ax, ay, az); n.t = add(ST[SP].t, mv(ST[SP].m, t)); mm(n.m, ST[SP].m, r); ST[++SP] = n;
}
static void pop(void) { SP--; }
static Prim *put(int type, int col, V pos, float ax, float ay, float az, float a, float b, float c, float r) {
  Prim *p = &P[NP++]; memset(p, 0, sizeof *p); float q[9]; rotm(q, ax, ay, az);
  p->type = type; p->col = col; p->a = a; p->b = b; p->c = c; p->r = r; p->group = GROUP; p->lump = LUMP; p->k = 0;
  p->pos = add(ST[SP].t, mv(ST[SP].m, pos)); mm(p->m, ST[SP].m, q); p->bc = p->pos;
  if (type == SPH) p->bound = mx(a, mx(b, c));
  if (type == BOX) p->bound = sqrtf(a * a + b * b + c * c);
  if (type == CONE || type == HEX) p->bound = sqrtf(mx(a, b) * mx(a, b) + c * c) + r;
  if (type == TORUS) p->bound = a + b;
  if (type == TEXT) p->bound = 1e9f;
  p->bound += .06f; return p;
}
static Prim *sph(int c, V p, float r) { return put(SPH, c, p, 0, 0, 0, r, r, r, 0); }
static Prim *ell(int c, V p, float a, float b, float d) { return put(SPH, c, p, 0, 0, 0, a, b, d, 0); }
static Prim *box(int c, V p, float w, float d, float h, float r) { return put(BOX, c, p, 0, 0, 0, w / 2, d / 2, h / 2, r); }
static Prim *cone(int c, V p, float r1, float r2, float h, float r, float ax) { return put(CONE, c, p, ax, 0, 0, r1, r2, h / 2, r); }
static Prim *torus(int c, V p, float R, float r, float ax, float ay, float az) { return put(TORUS, c, p, ax, ay, az, R, r, 0, 0); }
static Prim *caps(int c, V a, V b, float r1, float r2, float k) {
  Prim *p = &P[NP++]; memset(p, 0, sizeof *p); p->type = CAPS; p->col = c; p->group = GROUP; p->lump = LUMP; p->k = k;
  p->pos = add(ST[SP].t, mv(ST[SP].m, a)); p->p2 = add(ST[SP].t, mv(ST[SP].m, b)); p->a = r1; p->b = r2; rotm(p->m, 0, 0, 0);
  p->bc = mul(add(p->pos, p->p2), .5f); p->bound = len(sub(p->pos, p->p2)) / 2 + mx(r1, r2) + .06f; return p;
}
static void rope(int c, const V *q, int n, float r, float k) { for (int i = 0; i + 1 < n; i++) caps(c, q[i], q[i + 1], r, r, k); }

// letters: a signed distance field built from a rasterised word
static float *TF; static int TW, TH; static float TS;
static float textd(float x, float y) {
  float u = x / TS + TW * .5f - .5f, w = TH * .5f - y / TS - .5f;
  float cu = cl(u, 0, TW - 1.001f), cw = cl(w, 0, TH - 1.001f); int i = (int)cu, j = (int)cw; float a = cu - i, b = cw - j;
  float *f = TF + j * TW + i; float d = L(L(f[0], f[1], a), L(f[TW], f[TW + 1], a), b) * TS;
  return d + hypotf(u - cu, w - cw) * TS;
}
static __thread int ALT; // set when a shape's own trim (seams, wires) is the nearest clay
static float raw(const Prim *p, V w, V *ql) {
  ALT = -1;
  if (p->type == CAPS) {
    V pa = sub(w, p->pos), ba = sub(p->p2, p->pos); float h = cl(dot(pa, ba) / dot(ba, ba), 0, 1);
    *ql = sub(w, p->bc); return len(sub(pa, mul(ba, h))) - L(p->a, p->b, h);
  }
  V q = mtv(p->m, sub(w, p->pos)); *ql = q;
  switch (p->type) {
    case SPH: { if (p->a == p->b && p->b == p->c) return len(q) - p->a;
      float k0 = len(v(q.x / p->a, q.y / p->b, q.z / p->c)), k1 = len(v(q.x / (p->a * p->a), q.y / (p->b * p->b), q.z / (p->c * p->c))); return k0 * (k0 - 1) / (k1 + 1e-6f); }
    case BOX: { V d = v(fabsf(q.x) - p->a + p->r, fabsf(q.y) - p->b + p->r, fabsf(q.z) - p->c + p->r);
      return len(v(mx(d.x, 0), mx(d.y, 0), mx(d.z, 0))) + mn(mx(d.x, mx(d.y, d.z)), 0) - p->r; }
    case HEX: { float x = fabsf(q.x), y = fabsf(q.y); float hx = mx(x * .8660254f + y * .5f, y) - p->a + p->r, hz = fabsf(q.z) - p->c + p->r;
      return len(v(mx(hx, 0), mx(hz, 0), 0)) + mn(mx(hx, hz), 0) - p->r; }
    case CONE: { float rr = hypotf(q.x, q.y), t = cl((q.z + p->c) / (2 * p->c), 0, 1); float s = (p->a - p->b) / (2 * p->c), nn = 1.f / sqrtf(1 + s * s);
      float dx = (rr - L(p->a, p->b, t)) * nn + p->r, dz = fabsf(q.z) - p->c + p->r; return len(v(mx(dx, 0), mx(dz, 0), 0)) + mn(mx(dx, dz), 0) - p->r; }
    case TORUS: { float rr = hypotf(q.x, q.y) - p->a; return hypotf(rr, q.z) - p->b; }
    case BBALL: { // squashable ball with rolled strings pressed in along the seams
      V u = v(q.x / p->a, q.y / p->a, q.z / p->c); float R = len(u), sc = mn(p->a, p->c), m = 1e9f; V n = mul(u, 1 / (R + 1e-6f)); float d = (R - 1) * sc;
      if (d > .1f) return d;
      static const V AX[4] = {{1, 0, 0}, {0, 0, 1}, {.8776f, -.4794f, 0}, {-.8776f, -.4794f, 0}}; static const float OF[4] = {0, 0, .56f, .56f};
      for (int i = 0; i < 4; i++) { float o = dot(n, AX[i]); m = mn(m, fabsf(asinf(cl(o, -1, 1)) - asinf(OF[i]))); }
      float s = hypotf(m * sc, d - .003f) - p->r; if (s < d) { ALT = INK; return s; } return d; }
    case GRILLE: { V u = v(q.x / p->a, q.y / p->a, q.z / p->c); float R = len(u), d = (R - 1) * p->a; if (d > .1f) return d; V n = mul(u, 1 / (R + 1e-6f));
      float la = asinf(cl(n.z, -1, 1)), lo = atan2f(n.y, n.x), sl = .38f, so = .6283185f, ll = fabsf(la - sl * floorf(la / sl + .5f)), oo = fabsf(lo - so * floorf(lo / so + .5f)) * cosf(la);
      float s = hypotf(mn(ll, oo) * p->a, d - .004f) - p->r; if (s < d) { ALT = BONE; return s; } return d; }
    default: { float d2 = textd(q.x, q.y) + p->r * .8f, dz = fabsf(q.z) - p->c + p->r; return len(v(mx(d2, 0), mx(dz, 0), 0)) + mn(mx(d2, dz), 0) - p->r; }
  }
}
typedef struct { float d; int col; V q; int id; float mix; V colr; } Hit;
// rough = the hand-shaped surface; fine = also fingerprints, used only for normals
static float scene(V w, Hit *h, int fine) {
  float best = 1e9f; int bi = -1; V bq = {0}; float bk = 0; int bc2 = -1, ba = -1;
  for (int g = 0; g < NG; g++) {
   if (!G[g].always) { V gd = sub(w, G[g].c); float gr = G[g].r + mx(best, 0); if (dot(gd, gd) > gr * gr) continue; }
   for (int i = G[g].a; i < G[g].b; i++) {
    const Prim *p = &P[i]; V bd = sub(w, p->bc); float R = p->bound + mx(best, 0) + p->k;
    if (p->type != TEXT && dot(bd, bd) > R * R) { continue; }
    V q; float d = raw(p, w, &q); int alt = ALT;
    if (d < .12f && p->lump > 0) {
      V n = add(mul(q, 3.1f), add(BOIL, v(i * 7.3f, i * 3.1f, i * 1.7f)));
      d -= (noise(n) - .5f) * p->lump * 2.1f + (noise(mul(n, 2.7f)) - .5f) * p->lump * .8f;
      if (p->groove > 0) d += .5f * p->groove * (.5f + .5f * sinf(q.z * 62 + noise(mul(q, 5)) * 3.5f));
    }
    if (p->k > 0 && bi >= 0 && P[bi].group == p->group) {
      float k = p->k, e = mx(k - fabsf(best - d), 0) / k; float m = mn(best, d) - e * e * k * .25f;
      if (d < best) { bc2 = P[bi].col; bi = i; bq = q; } else bc2 = p->col; bk = e * .5f; best = m;
    } else if (d < best) { best = d; bi = i; bq = q; bk = 0; ba = alt; }
  }}
  if (h) { h->id = bi; h->q = bq; h->mix = bk; h->col = bi < 0 ? 0 : ba >= 0 ? ba : P[bi].col; h->d = best;
    h->colr = bi >= 0 ? COL[h->col] : v(0, 0, 0); if (bk > 0 && bc2 >= 0) h->colr = add(mul(h->colr, 1 - bk), mul(COL[bc2], bk)); }
  if (fine && bi >= 0) {
    V b = add(bq, v(bi * 1.9f + BOIL.x * .2f, bi * .7f, BOIL.y * .2f));
    float pr = sst(.6f, .74f, noise(mul(b, 1.9f))); // where a thumb pressed
    if (pr > 0) { V c = v(noise(mul(b, 1.3f)) * 3, noise(add(mul(b, 1.3f), v(9, 0, 0))) * 3, noise(add(mul(b, 1.3f), v(0, 9, 0))) * 3);
      best -= pr * .0019f * sinf(len(sub(mul(b, 1.f), c)) * 125 + noise(mul(b, 6)) * 5); }
    best -= .0035f * noise(mul(b, 26));
  }
  return best;
}
static V grad(V p, float e) {
  V a = v(1, -1, -1), b = v(-1, -1, 1), c = v(-1, 1, -1), d = v(1, 1, 1);
  V g = add(add(mul(a, scene(add(p, mul(a, e)), 0, 1)), mul(b, scene(add(p, mul(b, e)), 0, 1))), add(mul(c, scene(add(p, mul(c, e)), 0, 1)), mul(d, scene(add(p, mul(d, e)), 0, 1))));
  return norm(g);
}

static void groups(void) {
  for (int i = 0; i < NP;) { int j = i; V c = {0}; int n = 0; while (j < NP && P[j].group == P[i].group) { c = add(c, P[j].bc); n++; j++; }
    Grp *g = &G[NG++]; g->a = i; g->b = j; g->c = mul(c, 1.f / n); g->r = 0; g->always = P[i].type == TEXT; for (int k = i; k < j; k++) g->r = mx(g->r, len(sub(P[k].bc, g->c)) + P[k].bound + P[k].k); i = j; }
}

// ---- camera and light ----------------------------------------------------
static V LO, HI; static int FLOOR = 1; static V KEY, KC = {7.7f, 7.1f, 6.1f}, RIM, RC = {1.5f, 1.35f, 1.2f}; static float KR = 1.5f; static V AMB = {1, 1, 1};
static int box_hit(V o, V d, float *t0, float *t1) {
  float a = 0, b = 1e9f; const float *oo = &o.x, *dd = &d.x, *l = &LO.x, *h = &HI.x;
  for (int i = 0; i < 3; i++) { float inv = 1.f / (fabsf(dd[i]) < 1e-9f ? 1e-9f : dd[i]); float n = (l[i] - oo[i]) * inv, f = (h[i] - oo[i]) * inv; if (n > f) { float s = n; n = f; f = s; } a = mx(a, n); b = mn(b, f); }
  *t0 = a; *t1 = b; return a < b;
}
static float march(V o, V d, float tmax, int loose) {
  float t0, t1; if (!box_hit(o, d, &t0, &t1)) return -1; t1 = mn(t1, tmax);
  float t = t0;
  for (int i = 0; i < 120 && t < t1; i++) { float h = scene(add(o, mul(d, t)), 0, 0); if (h < (loose ? .004f : .0012f)) return t; t += h * .86f + .0004f; }
  return -1;
}
static inline float rnd(uint32_t *s) { *s = *s * 1664525u + 1013904223u; uint32_t x = *s; x ^= x >> 15; x *= 2246822519u; x ^= x >> 13; return (x >> 8) * (1.f / 16777216.f); }
static V sky(V d) { float t = cl(d.z * .5f + .5f, 0, 1); V c = add(mul(v(.62f, .55f, .52f), 1 - t), mul(v(.80f, .90f, 1.06f), t)); return had(mul(c, .74f), AMB); }
static V hemi(V n, float u, float w) {
  float r = sqrtf(u), a = 6.2831853f * w; V t = fabsf(n.z) < .9f ? norm(cross(n, v(0, 0, 1))) : v(1, 0, 0); V b = cross(n, t);
  return add(add(mul(t, r * cosf(a)), mul(b, r * sinf(a))), mul(n, sqrtf(mx(0, 1 - u))));
}
static V lamp(V p, V n, V view, V L0, V C, float R, float u, float w, float wrap, float spec, int *vis) {
  V to = norm(sub(L0, p)); V t = norm(cross(to, v(0, 0, 1))), b = cross(to, t); float r = R * sqrtf(u), a = 6.2831853f * w;
  V q = add(L0, add(mul(t, r * cosf(a)), mul(b, r * sinf(a)))); V d = sub(q, p); float D = len(d); d = mul(d, 1 / D);
  float nl = dot(n, d); float f = mx(0, (nl + wrap) / (1 + wrap)); if (f <= 0) { if (vis) *vis = 0; return v(0, 0, 0); }
  int blocked = march(add(p, mul(n, .012f)), d, D, 1) >= 0; if (vis) *vis = !blocked; if (blocked) return v(0, 0, 0);
  V hv = norm(add(d, view)); float s = spec * powf(mx(dot(n, hv), 0), 22) * mx(nl, 0);
  return mul(C, f + s);
}

static V CAM, FW, RT, UP; static float FOV, ORTHO; static int W, H, SPP; static float *BUF, *SHD; static int NEXT; static pthread_mutex_t MU = PTHREAD_MUTEX_INITIALIZER;
static V albedo(const Hit *h) { V b = add(h->q, v(h->id * 2.1f, 0, 0)); float t = .5f * noise(mul(b, 2.2f)) + .5f * noise(mul(b, 6.5f)); return mul(h->colr, .84f + .32f * t); }

static void pixel(int x, int y, float *out) {
  uint32_t s = (uint32_t)(y * 73856093) ^ (uint32_t)(x * 19349663); float cr[8]; for (int i = 0; i < 8; i++) cr[i] = rnd(&s);
  V acc = {0}; float al = 0, shE = 0, shF = 0; int fl = 0, hits = 0;
  for (int i = 0; i < SPP; i++) {
#define Q(n, g) fmodf(cr[n] + (i + 1) * g, 1.f)
    float jx = Q(0, .7548777f), jy = Q(1, .5698403f), u1 = Q(2, .8191725f), w1 = Q(3, .6710436f), u2 = Q(4, .5497005f), w2 = Q(5, .7390851f);
    float px = (x + jx - W * .5f) / W, py = (H * .5f - y - jy) / W; V o, d;
    if (ORTHO > 0) { o = add(CAM, add(mul(RT, px * ORTHO), mul(UP, py * ORTHO))); d = FW; }
    else { o = CAM; d = norm(add(FW, add(mul(RT, px * FOV), mul(UP, py * FOV)))); }
    float t = march(o, d, 1e9f, 0);
    if (t < 0) {
      if (FLOOR && d.z < 0) { // the table is invisible, only its shadow is kept
        V p = add(o, mul(d, -o.z / d.z)); V n = v(0, 0, 1); fl++;
        int vis; V e = lamp(p, n, mul(d, -1), KEY, KC, KR, u1, w1, 0, 0, &vis); float full = KC.x * dot(n, norm(sub(KEY, p))) * .5f; shF += full + .74f; if (vis) shE += .5f * e.x;
        V b = hemi(n, u2, w2); if (march(add(p, v(0, 0, .01f)), b, 1e9f, 1) < 0) shE += .74f;
      }
      continue;
    }
    hits++; al += 1; V thr = v(1, 1, 1), sum = {0}, p = add(o, mul(d, t)); V vd = mul(d, -1);
    for (int bn = 0; bn < 2; bn++) {
      Hit h; scene(p, &h, 0); if (h.col >= GLOW) { sum = add(sum, had(thr, mul(h.colr, bn ? 5.f : 1.7f))); break; } V n = grad(p, bn ? .004f : .0016f); V a = albedo(&h); float grz = powf(1 - mx(dot(n, vd), 0), 3);
      V dir = lamp(p, n, vd, KEY, KC, KR, bn ? rnd(&s) : u1, bn ? rnd(&s) : w1, .16f, bn ? 0 : .22f, 0);
      if (!bn) dir = add(dir, lamp(p, n, vd, RIM, RC, 1.6f, rnd(&s), rnd(&s), .1f, .2f, 0));
      V li = had(a, mul(dir, .333f)); if (!bn) li = add(li, mul(sky(n), .05f * grz));
      sum = add(sum, had(thr, li)); thr = had(thr, a);
      V nd = hemi(n, bn ? rnd(&s) : u2, bn ? rnd(&s) : w2); V np = add(p, mul(n, .012f)); float t2 = march(np, nd, 1e9f, 1);
      if (t2 < 0) { if (FLOOR && nd.z < 0) sum = add(sum, had(thr, v(.62f, .72f, .78f))); else sum = add(sum, had(thr, sky(nd))); break; }
      p = add(np, mul(nd, t2)); vd = mul(nd, -1);
    }
    acc = add(acc, v(mn(sum.x, 4), mn(sum.y, 4), mn(sum.z, 4)));
  }
  float a = al / SPP, sh = shF > 0 ? cl(1 - shE / shF, 0, 1) * (float)fl / SPP : 0;
  // fade the shadow out before it reaches the edge of the picture
  float ex = mn(x, W - 1 - x) / (float)W, ey = mn(y, H - 1 - y) / (float)W; sh *= sst(0, .07f, ex) * sst(0, .05f, ey) * .5f;
  V c = hits ? mul(acc, 1.f / hits) : v(0, 0, 0);
  out[0] = c.x; out[1] = c.y; out[2] = c.z; out[3] = a; SHD[y * W + x] = sh;
}
static void shadows(void) { // smooth the grain out of the table shadow, then lay it under the clay
  int R = mx(1, W / 200); float *t = malloc(W * H * 4);
  for (int pass = 0; pass < 2; pass++) for (int ax = 0; ax < 2; ax++) { memcpy(t, SHD, W * H * 4);
    for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) { float s = 0, n = 0; for (int k = -R; k <= R; k++) { int i = ax ? x : x + k, j = ax ? y + k : y; if (i < 0 || j < 0 || i >= W || j >= H) continue; float w = 1 - BUF[(j * W + i) * 4 + 3]; s += t[j * W + i]; n += w; } if (n > 0) SHD[y * W + x] = s / n * (1 - BUF[(y * W + x) * 4 + 3]); } }
  free(t);
  for (int i = 0; i < W * H; i++) { float *o = BUF + i * 4, a = o[3], sh = SHD[i], A = a + sh; const float dk[3] = {.030f, .022f, .060f}; if (A > 0) for (int k = 0; k < 3; k++) o[k] = (o[k] * a + dk[k] * sh) / A; o[3] = A; }
}
static void *worker(void *u) { (void)u; for (;;) { pthread_mutex_lock(&MU); int y = NEXT++; pthread_mutex_unlock(&MU); if (y >= H) return 0; for (int x = 0; x < W; x++) pixel(x, y, BUF + (y * W + x) * 4); } }

// ---- props ---------------------------------------------------------------
static void book(int c, V at, float turn, float w, float d, float h) {
  GROUP++; push(at, 0, 0, turn); float t = .085f;
  box(c, v(0, 0, t / 2), w, d, t, .036f); box(c, v(0, 0, h - t / 2), w, d, t, .036f);
  float ol = LUMP; LUMP = .008f; box(BONE, v(0, .06f, h / 2), w - .16f, d - .16f, h - 2 * t + .02f, .015f)->groove = .016f; LUMP = ol;
  put(BOX, c, v(0, -d / 2 + .045f, h / 2), 0, 0, 0, w / 2, .06f, h / 2, .055f); pop();
}
static void basketball(V at, float r, float sq, float ax, float ay, float az) {
  GROUP++; float k = 1 / sqrtf(sq); push(at, ax, ay, az); Prim *p = put(BBALL, BALL, v(0, 0, 0), 0, 0, 0, r * k, 0, r * sq, .03f * r); p->bound = r * mx(k, sq) + .08f; p->lump = .014f; pop();
}
static void mic(void) {
  GROUP++; cone(PLUM, v(0, 0, .75f), .17f, .27f, 1.5f, .05f, 0); torus(MARIGOLD, v(0, 0, 1.5f), .27f, .075f, 0, 0, 0);
  Prim *g = put(GRILLE, GREY, v(0, 0, 1.92f), 0, 0, 0, .43f, 0, .48f, .019f); g->bound = .58f; g->lump = .012f;
  sph(TOMATO, v(0, -.24f, 1.05f), .07f);
}
static void pencil(int c, float l) {
  GROUP++; put(HEX, c, v(0, 0, .42f + l / 2), 0, 0, 0, .165f, 0, l / 2, .03f)->bound = l / 2 + .3f;
  cone(CREAM, v(0, 0, .24f), .05f, .17f, .4f, .012f, 0); cone(INK, v(0, 0, .05f), .006f, .062f, .14f, .004f, 0);
  cone(GREY, v(0, 0, .5f + l), .185f, .185f, .2f, .03f, 0); ell(PINK, v(0, 0, .66f + l), .175f, .175f, .16f);
}
static V LOOK; static float ASP = 1, EXPO = 1;
static void cam(V at, V look, float fov) { CAM = at; LOOK = look; FOV = fov; }

#define IS(s) !strcmp(n, s)
#include "kiminou.h"
#include "sets.h"
static int build(const char *n, int f) {
  static const float sq4[4] = {0, 1, 0, -1}; float w = sq4[f & 3]; int frames = 4;
  cam(v(0, -7.6f, 3.1f), v(0, 0, 1.12f), .42f);
  if (!strncmp(n, "k-", 2)) { poses(n, f, &frames); return frames; }
  if (sets(n)) return 1;
  if (flats(n, f, &frames)) return frames;
  if (IS("hero")) {
    frames = 12; ASP = 1.12f; cam(v(0, -11.6f, 4.9f), v(.08f, 0, 2.62f), .56f);
    static const int B[10] = {PLUM, TOMATO, COURT, MARIGOLD, SKY, LILAC, TOMATO, CREAM, COURT, PLUM};
    static const float T[10] = {.05f, -.12f, .09f, -.03f, .15f, -.1f, .04f, -.16f, .11f, -.05f}, X[10] = {0, .06f, -.05f, .08f, -.03f, .05f, -.08f, .03f, .07f, -.02f}, HH[10] = {.34f, .3f, .36f, .29f, .33f, .3f, .35f, .28f, .32f, .3f};
    static const float HT[12] = {0, .5f, .92f, 1.2f, 1.36f, 1.42f, 1.36f, 1.2f, .92f, .5f, .02f, 0}, SQ[12] = {.8f, 1.09f, 1.05f, 1.02f, 1, 1, 1, 1.02f, 1.05f, 1.1f, .94f, .74f};
    float pr = f == 0 ? .968f : f == 11 ? .955f : f == 10 ? .985f : 1, z = 0;
    for (int i = 0; i < 10; i++) { float h = HH[i] * pr; book(B[i], v(X[i], (i & 1) * .04f, z), T[i] - .34f + (i == 3 || i == 6 || i == 8 ? 3.14159f : 0) + sinf(f * 2.4f + i) * .007f, (2.62f - i * .07f) * (2 - pr), 1.72f - i * .03f, h); z += h + .008f; }
    const char *ly = getenv("CLAY_LAYER"); if (ly && !strcmp(ly, "ball")) { NP = 0; FLOOR = 0; }
    if (!ly || strcmp(ly, "base")) basketball(v(.03f, 0, z + .66f * SQ[f] + HT[f]), .66f, SQ[f], .3f, .22f + f * .035f, .12f);
    if (!(ly && !strcmp(ly, "ball"))) {
    push(v(2.12f, -.3f, .1f), 0, .1f + (f == 0 || f == 11 ? .035f : 0), .3f); mic(); pop();
    GROUP++; cone(TOMATO, v(2.12f, -.3f, .1f), .55f, .46f, .2f, .08f, 0);
    push(v(-1.85f, -.75f, .02f), -.1f, .2f - (f == 0 || f == 11 ? .03f : 0), .2f); pencil(SKY, 2.2f); pop();
    GROUP++; ell(PINK, v(-1.5f, -1.5f, .16f), .27f, .2f, .16f); }
    LO = v(-3, -2.4f, -.02f); HI = v(3.1f, 1.6f, 6.6f);
  } else if (IS("mic")) {
    push(v(-.4f, 0, .12f), 0, .3f + w * .06f, 0); mic(); pop(); GROUP++; cone(TOMATO, v(-.38f, 0, .11f), .58f, .5f, .22f, .08f, 0);
  } else if (IS("ball")) {
    static const float h[4] = {0, .36f, .52f, .36f}, q[4] = {.85f, 1.06f, 1, 1.06f}; basketball(v(0, 0, 1.0f * q[f & 3] + h[f & 3]), 1.0f, q[f & 3], .3f, .22f + (f & 3) * .07f, .12f);
  } else if (IS("books")) {
    static const int c[4] = {COURT, MARIGOLD, TOMATO, LILAC}; static const float t[4] = {.12f, -.1f, .2f, -.06f};
    for (int i = 0; i < 4; i++) book(c[i], v((i & 1 ? -1 : 1) * .05f, 0, i * .47f), t[i] - .4f + (i == 1 ? 3.14159f : 0) + sq4[(f + i) & 3] * .05f, 2.2f - i * .12f, 1.55f, .46f);
  } else if (IS("pencil")) {
    push(v(-.55f, 0, .02f), 0, .42f + w * .07f, 0); pencil(MARIGOLD, 1.9f); pop(); GROUP++; V q[7]; for (int i = 0; i < 7; i++) q[i] = v(-1.0f + i * .32f, -.75f + (i & 1 ? .16f : -.12f), .06f); rope(INK, q, 7, .06f, .08f);
  } else if (IS("envelope")) {
    push(v(0, 0, .98f), -.12f, w * .05f, -.1f); GROUP++; box(BONE, v(0, 0, 0), 2.3f, .26f, 1.55f, .09f); V q[3] = {v(-1.05f, -.14f, .66f), v(0, -.17f, -.1f), v(1.05f, -.14f, .66f)}; rope(SKY, q, 3, .055f, .06f); GROUP++; ell(TOMATO, v(0, -.2f, -.06f), .22f, .1f, .22f); pop();
  } else if (IS("paper")) {
    push(v(0, 0, 1.12f), -.14f, w * .045f, .1f); GROUP++; box(BONE, v(0, 0, 0), 1.8f, .22f, 2.2f, .08f); GROUP++; box(INK, v(0, -.12f, .76f), 1.4f, .1f, .26f, .045f); box(SKY, v(-.38f, -.12f, .16f), .62f, .1f, .68f, .045f);
    for (int i = 0; i < 3; i++) box(GREY, v(.38f, -.12f, .4f - i * .24f), .62f, .09f, .1f, .04f); for (int i = 0; i < 3; i++) box(GREY, v(0, -.12f, -.4f - i * .22f), 1.4f, .09f, .1f, .04f); pop();
  } else if (IS("tree")) {
    push(v(0, 0, 0), 0, w * .03f, 0); GROUP++; caps(BARK, v(0, 0, .05f), v(.04f, 0, .8f), .24f, .17f, .1f); caps(BARK, v(.04f, 0, .8f), v(0, 0, 1.5f), .17f, .14f, .1f);
    for (int s = -1; s <= 1; s += 2) caps(BARK, v(0, 0, .85f), v(s * .7f, 0, 1.5f), .1f, .08f, .12f); for (int s = -1; s <= 1; s++) caps(BARK, v(0, 0, .15f), v(s * .75f, -.32f, .05f), .13f, .05f, .14f);
    GROUP++; float ol = LUMP; LUMP = .06f; ell(COURT, v(0, 0, 2.05f), .62f, .55f, .52f); sph(LEAF, v(-.74f, 0, 1.68f), .45f); sph(LEAF, v(.76f, 0, 1.7f), .47f); sph(LEAF, v(-.38f, -.22f, 2.2f), .36f); sph(COURT, v(.4f, -.26f, 2.12f), .38f); LUMP = ol;
    GROUP++; sph(TOMATO, v(-.72f, -.43f, 1.72f), .11f); sph(TOMATO, v(.12f, -.56f, 1.92f), .11f); sph(TOMATO, v(.8f, -.46f, 1.62f), .11f); sph(TOMATO, v(.36f, -.62f, 2.24f), .1f); pop();
  } else if (IS("camera")) {
    push(v(0, 0, .82f), -.05f, w * .05f, .24f); GROUP++; box(SKY, v(0, 0, 0), 2.1f, .85f, 1.4f, .16f); box(SKY, v(-.1f, 0, .76f), .8f, .6f, .36f, .1f)->k = .08f; GROUP++; cone(INK, v(0, -.5f, -.03f), .55f, .55f, .42f, .07f, 1.5708f); torus(BONE, v(0, -.71f, -.03f), .46f, .09f, 1.5708f, 0, 0); GROUP++; ell(LILAC, v(0, -.68f, -.03f), .36f, .16f, .36f); cone(TOMATO, v(.75f, 0, .77f), .16f, .16f, .18f, .05f, 0); box(CREAM, v(.74f, -.43f, .42f), .34f, .1f, .22f, .04f); pop();
  } else if (IS("clock")) {
    push(v(0, 0, 1.2f), 0, 0, .1f); GROUP++; cone(TOMATO, v(0, 0, 0), 1.0f, 1.0f, .46f, .12f, 1.5708f); GROUP++; cone(BONE, v(0, -.21f, 0), .8f, .8f, .1f, .035f, 1.5708f); float ol = LUMP; LUMP = .005f;
    for (int i = 0; i < 12; i++) { float a = i * .5235988f; sph(INK, v(.65f * sinf(a), -.27f, .65f * cosf(a)), i % 3 ? .045f : .07f); } float a = -.5f + f * .16f; caps(INK, v(0, -.3f, 0), v(.52f * sinf(a), -.3f, .52f * cosf(a)), .05f, .045f, 0); caps(COURT, v(0, -.3f, 0), v(.34f * sinf(1.1f), -.3f, .34f * cosf(1.1f)), .06f, .055f, 0); sph(TOMATO, v(0, -.33f, 0), .085f); LUMP = ol;
    GROUP++; for (int s = -1; s <= 1; s += 2) { ell(MARIGOLD, v(s * .64f, 0, .92f), .3f, .24f, .24f); caps(PLUM, v(s * .5f, 0, -.85f), v(s * .66f, 0, -1.08f), .13f, .1f, 0); } pop();
  } else if (IS("heart")) {
    static const float z[4] = {1, 1.05f, 1.02f, .97f}; float k = z[f & 3]; GROUP++; push(v(0, 0, 1.12f), -.08f, 0, 0); for (int s = -1; s <= 1; s += 2) { sph(TOMATO, v(s * .45f * k, 0, .38f * k), .56f * k)->k = .12f; caps(TOMATO, v(s * .45f * k, 0, .3f * k), v(0, 0, -.62f * k), .53f * k, .2f * k, .14f); }
    GROUP++; V q[4] = {v(-.1f, -.56f, .62f), v(.1f, -.6f, .3f), v(-.12f, -.58f, .05f), v(.03f, -.5f, -.3f)}; float ol = LUMP; LUMP = .004f; rope(PLUM, q, 4, .035f, 0); for (int i = 0; i < 3; i++) caps(PLUM, v(-.17f, -.59f, .47f - i * .3f), v(.17f, -.59f, .43f - i * .3f), .03f, .03f, 0); LUMP = ol; pop();
  } else if (IS("candle")) {
    GROUP++; cone(SKY, v(0, 0, .12f), .78f, .7f, .24f, .08f, 0); torus(SKY, v(.86f, 0, .2f), .2f, .07f, 1.5708f, 0, 0); GROUP++; cone(BONE, v(0, 0, .82f), .42f, .4f, 1.25f, .1f, 0); caps(BONE, v(-.27f, -.3f, 1.3f), v(-.3f, -.34f, .85f), .1f, .13f, .1f); caps(BONE, v(.2f, -.36f, 1.3f), v(.22f, -.4f, 1.05f), .09f, .12f, .1f); GROUP++; caps(INK, v(0, 0, 1.4f), v(.02f, 0, 1.62f), .035f, .035f, 0);
    float d = (float[]){0, .16f, -.04f, -.18f}[f & 3], hh = (float[]){.42f, .48f, .38f, .45f}[f & 3]; GROUP++; caps(MARIGOLD, v(0, 0, 1.85f), v(d, 0, 1.9f + hh), .24f, .05f, 0); GROUP++; caps(TOMATO, v(0, -.17f, 1.8f), v(d * .5f, -.17f, 1.82f + hh * .4f), .12f, .04f, 0);
  } else if (IS("btn") || IS("slab")) { // flat pieces used as button and card backgrounds
    const char *e = getenv("CLAY_COL"); int c = e ? atoi(e) : BONE, card = IS("slab"); FLOOR = 0; frames = 3; EXPO = .56f; float bw = card ? 5.6f : 5.5f, bh = card ? 3.8f : 1.42f;
    GROUP++; Prim *p = box(c, v(0, 0, 0), bw, bh, .3f, card ? .13f : .14f); p->lump = card ? .034f : .04f;
    // thumbed-down corners, so no two edges match
    for (int i = 0; i < 4; i++) { float sx = i & 1 ? 1 : -1, sy = i & 2 ? 1 : -1, r = .3f + .1f * h3(i, f, 7); ell(c, v(sx * (bw / 2 - r * 1.02f), sy * (bh / 2 - r * 1.02f), 0), r, r * .95f, .16f)->k = .12f; }
    ORTHO = 6.f; ASP = card ? .7f : .28f; CAM = v(0, 0, 8); LOOK = v(0, 0, 0); LO = v(-3, -2.1f, -.35f); HI = v(3, 2.1f, .4f); return frames;
  } else if (IS("abc")) { // the whole alphabet in pale clay; the site tints it
    frames = 1; FLOOR = 0; EXPO = .5f; GROUP++; Prim *p = put(TEXT, BONE, v(0, 0, 0), 0, 0, 0, 0, 0, .2f, .1f); p->lump = .03f; TS = 1.f / 134; ORTHO = TW * TS; ASP = (float)TH / TW;
    CAM = v(0, -.9f, 8); LOOK = v(0, 0, 0); LO = v(-TW * TS / 2, -TH * TS / 2, -.3f); HI = v(TW * TS / 2, TH * TS / 2, .32f); return frames;
  } else if (IS("name")) {
    frames = 3; FLOOR = 0; GROUP++; Prim *p = put(TEXT, TOMATO, v(0, 0, 0), 0, 0, 0, 0, 0, .2f, .1f); p->lump = .026f; TS = 6.f / TW; ORTHO = 6.f; ASP = (float)TH / TW;
    CAM = v(0, -.9f, 8); LOOK = v(0, 0, 0); LO = v(-3.1f, -3, -.3f); HI = v(3.1f, 3, .32f); return frames;
  }
  if (!IS("hero")) { LO = v(-1.9f, -1.5f, -.02f); HI = v(1.9f, 1.2f, 3.2f); }
  return frames;
}
static void edt(float *f, int n, float *d, int *vv, float *z) { // Felzenszwalb
  int k = 0; vv[0] = 0; z[0] = -1e20f; z[1] = 1e20f;
  for (int q = 1; q < n; q++) { float s; do { int r = vv[k]; s = ((f[q] + (float)q * q) - (f[r] + (float)r * r)) / (2.f * q - 2.f * r); } while (s <= z[k] && --k >= 0); if (k < 0) k = 0, s = -1e20f; else k++; vv[k] = q; z[k] = s; z[k + 1] = 1e20f; }
  k = 0; for (int q = 0; q < n; q++) { while (z[k + 1] < q) k++; float a = q - vv[k]; d[q] = a * a + f[vv[k]]; }
}
static float *dist(const uint8_t *g, int inv) {
  int M = TW > TH ? TW : TH; float *o = malloc(sizeof(float) * TW * TH), *a = malloc(4 * M), *b = malloc(4 * M), *z = malloc(4 * (M + 1)); int *q = malloc(4 * M);
  for (int i = 0; i < TW * TH; i++) o[i] = ((g[i] > 127) ^ inv) ? 0 : 1e12f;
  for (int x = 0; x < TW; x++) { for (int y = 0; y < TH; y++) a[y] = o[y * TW + x]; edt(a, TH, b, q, z); for (int y = 0; y < TH; y++) o[y * TW + x] = b[y]; }
  for (int y = 0; y < TH; y++) { memcpy(a, o + y * TW, 4 * TW); edt(a, TW, b, q, z); for (int x = 0; x < TW; x++) o[y * TW + x] = sqrtf(b[x]); }
  free(a); free(b); free(z); free(q); return o;
}
int main(int c, char **a) {
  if (c < 6) { fprintf(stderr, "clay <prop> <frame> <width> <samples> <out.rgba> [letters.pgm]\n"); return 1; }
  int f = atoi(a[2]); W = atoi(a[3]); SPP = atoi(a[4]);
  for (int i = 0; i < NC; i++) { float q[3]; for (int k = 0; k < 3; k++) { float s = ((HEX_[i] >> (16 - 8 * k)) & 255) / 255.f; q[k] = s <= .04045f ? s / 12.92f : powf((s + .055f) / 1.055f, 2.4f); } COL[i] = v(q[0], q[1], q[2]); }
  if (c > 6) { FILE *F = fopen(a[6], "rb"); int m; if (!F || fscanf(F, "P5 %d %d %d", &TW, &TH, &m) != 3) return 2; fgetc(F); uint8_t *g = malloc(TW * TH); if (fread(g, 1, TW * TH, F) != (size_t)(TW * TH)) return 2; fclose(F); float *o = dist(g, 0), *i = dist(g, 1); TF = malloc(4 * TW * TH); for (int k = 0; k < TW * TH; k++) TF[k] = o[k] - i[k]; }
  rotm(ST[0].m, 0, 0, 0); int hold = f / 2; BOIL = v(hold * 1.7f, hold * .9f, hold * 2.3f); BOIL = mul(BOIL, .16f);
  int frames = build(a[1], f); if (!NP) { fprintf(stderr, "unknown prop\n"); return 3; } groups();
  H = (int)(W * ASP + .5f); FW = norm(sub(LOOK, CAM)); RT = norm(cross(FW, fabsf(FW.z) > .98f ? v(0, 1, 0) : v(0, 0, 1))); UP = cross(RT, FW);
  if (!strncmp(a[1], "s-", 2) || strstr("radio knob vinyl drape moon cloud ground", a[1])) {} else if (!strcmp(a[1], "hero")) { KEY = v(-5.2f, -6.5f, 13.5f); RIM = v(6, 5, 7); KR = 2.1f; } else if (!FLOOR) { KEY = v(-4.5f, 4.5f, 5.2f); RIM = v(5, -3, 3.5f); KR = 1.3f; } else if (!strncmp(a[1], "k-", 2)) { KEY = v(-3.0f, -10.5f, 9.5f); RIM = v(5, 3.4f, 6.5f); KR = 1.9f; } else { KEY = v(-3.0f, -3.6f, 8.2f); RIM = v(3.6f, 3.4f, 4.6f); }
  BUF = calloc(W * H * 4, 4); SHD = calloc(W * H, 4); pthread_t th[8]; int nt = getenv("CLAY_THREADS") ? atoi(getenv("CLAY_THREADS")) : 3; for (int i = 0; i < nt; i++) pthread_create(&th[i], 0, worker, 0); for (int i = 0; i < nt; i++) pthread_join(th[i], 0);
  if (FLOOR) shadows();
  FILE *o = fopen(a[5], "wb"); for (int i = 0; i < W * H; i++) { uint8_t q[4]; for (int k = 0; k < 3; k++) { float x = BUF[i * 4 + k] * EXPO; x = x / (1 + .18f * x) * 1.06f; x = x <= .0031308f ? 12.92f * x : 1.055f * powf(x, 1 / 2.4f) - .055f; q[k] = (uint8_t)(cl(x, 0, 1) * 255 + .5f); } q[3] = (uint8_t)(cl(BUF[i * 4 + 3], 0, 1) * 255 + .5f); fwrite(q, 1, 4, o); }
  fclose(o); printf("{\"width\":%d,\"height\":%d,\"frames\":%d}\n", W, H, frames); return 0;
}
