// The clay Kiminou: one figure, posed by moving the hands, head, face and feet.
// Sculpted from his author portrait (jacket) and media-day photo (red uniform).
typedef struct {
  V eR, hR, eL, hL;          // elbows and hands; R is on the viewer's left
  float tilt, turn, nod;     // head
  int mouth;                 // 0 grin, 1 open grin, 2 small "o", 3 shout, 4 closed smile
  float brow, blink, lx, lz; // face
  float sway, bob;           // locs, body height
  V fR, fL, kR, kL;          // feet and knees
  int phones, kit, gR, gL;           // 1 = uniform; grips: 0 open, 1 fist, 2 relaxed
} Pose;

#define LIFT .42f  // longer legs: everything above the hip sits this much higher
static void shrink(int from, V c, float s) { // resize everything sculpted since `from` about a point
  c = add(ST[SP].t, mv(ST[SP].m, c));
  for (int i = from; i < NP; i++) { Prim *q = &P[i]; q->pos = add(c, mul(sub(q->pos, c), s)); q->p2 = add(c, mul(sub(q->p2, c), s)); q->bc = add(c, mul(sub(q->bc, c), s));
    q->a *= s; q->b *= s; q->c *= s; q->r *= s; q->k *= s; q->bound *= s; }
}
static Pose stand(void) {
  Pose p; memset(&p, 0, sizeof p);
  p.eR = v(-.98f, .02f, 2.0f); p.hR = v(-.92f, -.22f, 1.42f); p.eL = v(.98f, .02f, 2.0f); p.hL = v(.92f, -.22f, 1.42f);
  p.fR = v(-.34f, 0, .1f); p.fL = v(.34f, 0, .1f); p.kR = v(-.31f, -.05f, .82f); p.kL = v(.31f, -.05f, .82f); p.gR = p.gL = 2; return p;
}
static void hand(V e, V h, int grip, float side) {
  V d = norm(sub(h, e)), s = norm(cross(d, v(0, 1, 0))), u = cross(s, d); GROUP++;
  float ol = LUMP; LUMP = .012f; caps(SKIN, h, add(h, mul(d, .1f)), .15f, .16f, .05f);
  for (int i = 0; i < 4; i++) { float a = (i - 1.5f); V b = add(add(h, mul(d, .16f)), mul(s, a * .075f));
    if (grip == 1) { caps(SKIN, b, add(b, add(mul(d, .06f), mul(u, .12f))), .062f, .06f, .03f); }
    else { float sp = grip ? .03f : .085f, l = (i == 0 || i == 3 ? .2f : .26f) * (grip ? .8f : 1); caps(SKIN, b, add(b, add(mul(d, l), mul(s, a * sp))), .06f, .052f, .03f); } }
  V t = add(h, mul(s, side * .1f)); caps(SKIN, t, add(t, add(mul(s, side * (grip ? .08f : .18f)), mul(d, .13f))), .065f, .056f, .04f); LUMP = ol;
}
static void face(const Pose *p) {
  // skull and jaw, melted together
  GROUP++; LUMP = .012f;
  ell(SKIN, v(0, 0, 0), .66f, .62f, .8f)->k = .14f; ell(SKIN, v(0, -.07f, -.4f), .47f, .5f, .47f)->k = .14f; for (int s = -1; s <= 1; s += 2) caps(SKIN, v(s * .5f, -.08f, -.3f), v(s * .2f, -.38f, -.76f), .13f, .13f, .12f);
  for (int s = -1; s <= 1; s += 2) { ell(SKIN, v(s * .36f, -.38f, -.1f), .2f, .18f, .15f)->k = .12f; ell(SKIN, v(s * .67f, .02f, -.06f), .09f, .14f, .19f)->k = .05f; }
  caps(SKIN, v(0, -.57f, .12f), v(0, -.68f, -.1f), .06f, .095f, .1f); for (int s = -1; s <= 1; s += 2) sph(SKIN, v(s * .1f, -.635f, -.13f), .072f)->k = .06f;
  float ol = LUMP; LUMP = .004f;
  for (int s = -1; s <= 1; s += 2) {
    GROUP++; float z = .1f;
    if (p->blink > .5f) { V q[4] = {v(s * .12f, -.625f, z), v(s * .21f, -.625f, z - .035f), v(s * .3f, -.6f, z - .035f), v(s * .38f, -.555f, z + .005f)}; rope(HAIR, q, 4, .024f, 0); }
    else { float dn = p->lz < -.04f ? .045f : 0; ell(BONE, v(s * .25f, -.545f, z - dn), .135f, .095f, .088f - dn * .7f); GROUP++; ell(IRIS, v(s * .25f + p->lx, -.612f, z + p->lz), .07f, .042f, .075f); GROUP++; ell(HAIR, v(s * .25f + p->lx, -.64f, z + p->lz), .036f, .026f, .04f); GROUP++; sph(BONE, v(s * .25f + p->lx - .025f, -.664f, z + p->lz + .028f), .015f);
      GROUP++; float o = p->lz < -.04f ? -.045f : p->brow > .04f ? .03f : 0; V q[4] = {v(s * .1f, -.6f, z + .02f + o), v(s * .19f, -.64f, z + .07f + o), v(s * .31f, -.615f, z + .075f + o), v(s * .41f, -.52f, z + .015f + o)}; rope(SKIN, q, 4, .044f, .03f); GROUP++; for (int i = 0; i < 4; i++) q[i] = add(q[i], v(s * .004f, -.026f, -.032f)); rope(HAIR, q, 4, .013f, 0); }
    GROUP++; float b = p->brow; V w[4] = {v(s * .12f, -.605f, .268f + b), v(s * .22f, -.6f, .3f + b), v(s * .33f, -.56f, .31f + b), v(s * .44f, -.48f, .245f + b * .7f)};
    for (int i = 0; i < 3; i++) caps(HAIR, w[i], w[i + 1], i == 2 ? .036f : .038f, i == 2 ? .018f : .038f, .02f);
  }
  // mouth
  if (p->mouth == 4) { GROUP++; V q[5]; for (int i = 0; i < 5; i++) { float x = (i - 2) * .125f; q[i] = v(x, -.6f + x * x * .9f, -.45f + x * x * 1.7f); } rope(LIP, q, 5, .032f, .02f); }
  else {
    float w = p->mouth == 2 ? .13f : p->mouth == 3 ? .27f : .3f, top = p->mouth == 2 ? -.38f : -.36f, drop = p->mouth == 0 ? .15f : p->mouth == 1 ? .27f : p->mouth == 2 ? .2f : .38f, cv = p->mouth == 3 ? .5f : p->mouth == 2 ? 0 : 1.0f;
    V u[9], l[9]; int n = 9;
    for (int i = 0; i < n; i++) { float t = (i - 4) / 4.f, x = t * w, y = -.605f + x * x * 1.0f; float zu = top + cv * x * x, hh = drop * sqrtf(mx(0, 1 - t * t)); u[i] = v(x, y, zu); l[i] = v(x, y - .01f, zu - hh); }
    GROUP++; for (int i = 1; i < n - 1; i++) caps(p->mouth ? MOUTH : BONE, add(u[i], v(0, .045f, -.01f)), add(l[i], v(0, .045f, .02f)), .055f, .055f, 0);
    if (p->mouth) { GROUP++; for (int i = 1; i < n - 1; i++) caps(BONE, add(u[i], v(0, .012f, -.035f)), add(u[i + 1 < n - 1 ? i + 1 : i], v(0.001f, .012f, -.035f)), .042f, .042f, 0); if (p->mouth != 2) { GROUP++; ell(PINK, v(0, -.585f, top - drop + .09f), w * .6f, .05f, .06f); } }
    GROUP++; rope(LIP, u, n, .029f, .02f); rope(LIP, l, n, .034f, .02f);
    if (!p->mouth) { GROUP++; for (int i = -2; i <= 2; i++) { float x = i * .078f; caps(GREY, v(x, -.627f + x * x, top + cv * x * x - .05f), v(x, -.63f + x * x, top + cv * x * x - drop * .7f), .005f, .005f, 0); } }
  }
  GROUP++; float mz = p->mouth == 3 ? -.285f : -.29f; V m[5] = {v(-.27f, -.535f, mz - .055f), v(-.15f, -.605f, mz + .01f), v(0, -.625f, mz + .012f), v(.15f, -.605f, mz + .01f), v(.27f, -.535f, mz - .055f)}; rope(HAIR, m, 5, .017f, 0);
  GROUP++; float gz = p->mouth == 3 ? -.86f : p->mouth == 1 ? -.79f : -.72f; LUMP = .03f; ell(HAIR, v(0, -.42f, gz), .2f, .13f, .1f)->k = .05f; for (int s = -1; s <= 1; s += 2) { V q[4] = {v(s * .14f, -.47f, gz + .04f), v(s * .33f, -.42f, -.72f), v(s * .54f, -.23f, -.48f), v(s * .64f, -.1f, -.12f)}; for (int i = 0; i < 3; i++) caps(HAIR, q[i], q[i + 1], .075f - i * .012f, .063f - i * .012f, .04f); V u[4] = {v(s * .28f, -.55f, -.35f), v(s * .345f, -.525f, -.47f), v(s * .3f, -.52f, -.62f), v(s * .15f, -.5f, -.74f)}; rope(HAIR, u, 4, .026f, .03f); }
  // hair: a cap, then twisted locs falling from a centre part
  GROUP++; ell(HAIR, v(0, .2f, .22f), .7f, .62f, .7f); LUMP = .02f;
  for (int s = -1; s <= 1; s += 2) for (int i = 0; i < 11; i++) {
    GROUP++; float a = .98f + i * .205f, j = h3(i, s + 5, 3) - .5f, ex = s * sinf(a) * (.74f + .05f * (i & 1)), ey = -cosf(a) * .62f + .1f, y0 = -.36f + i * .088f, z1 = -.62f - .22f * h3(i, s + 2, 9);
    V pr = v(s * .045f, y0, .2f + .72f * sqrtf(mx(.05f, 1 - (y0 - .13f) * (y0 - .13f) / .46f)) + .02f);
    for (int k = 1; k <= 11; k++) { float t = k / 11.f; V q;
      if (t < .5f) { float r = t * 2, th = r * 1.5708f; q = v(s * .045f + (ex - s * .045f) * sinf(th), y0 + (ey - y0) * sinf(th), .16f + (pr.z - .16f) * cosf(th)); }
      else { float r = (t - .5f) * 2; q = v(ex * (1 + .06f * r) + p->sway * r * r + j * .1f * r, ey - .03f * r, .16f + (z1 - .16f) * r); }
      caps(HAIR, pr, q, k & 1 ? .1f : .066f, k & 1 ? .066f : .1f, 0); pr = q; }
    if (i == 2 || i == 6) { V g = add(pr, v(0, 0, .3f)); torus(GOLD, g, .1f, .026f, 0, 0, 0); }
  }
  LUMP = ol;
}
static void kiminou(const Pose *p) {
  float ol = LUMP; int k = p->kit; push(v(0, 0, p->bob + LIFT), 0, 0, 0);
  LUMP = .022f; int top = k ? JERSEY : TEE, slv = k ? SKIN : JACKET;
  GROUP++; caps(SKIN, v(0, .02f, 2.75f), v(0, 0, 3.15f), .23f, .22f, .05f); ell(SKIN, v(0, -.17f, 2.72f), .22f, .2f, .22f)->k = .06f;
  GROUP++; ell(top, v(0, 0, 2.42f), .68f, .36f, .42f)->k = .15f; for (int s = -1; s <= 1; s += 2) ell(top, v(s * .24f, -.2f, 2.42f), .27f, .19f, .2f)->k = .08f; ell(top, v(0, 0, 1.85f), .46f, .3f, .52f)->k = .15f;
  if (k) {
    GROUP++; for (int s = -1; s <= 1; s += 2) { caps(BONE, v(s * .36f, -.22f, 2.76f), v(s * .5f, -.24f, 2.3f), .11f, .12f, .05f); caps(BONE, v(s * .36f, .14f, 2.78f), v(s * .36f, -.22f, 2.76f), .11f, .11f, .05f); }
    GROUP++; V n[5] = {v(-.24f, -.2f, 2.86f), v(-.15f, -.36f, 2.68f), v(0, -.41f, 2.56f), v(.15f, -.36f, 2.68f), v(.24f, -.2f, 2.86f)}; rope(INK, n, 5, .04f, .02f);
    GROUP++; ell(JERSEY, v(0, 0, 1.45f), .52f, .37f, .26f)->k = .1f; for (int s = -1; s <= 1; s += 2) { V f = s < 0 ? p->kR : p->kL; caps(JERSEY, v(s * .25f, 0, 1.35f), add(f, v(0, .02f, .12f - LIFT * .5f)), .3f, .31f, .1f); }
  } else {
    GROUP++; for (int s = -1; s <= 1; s += 2) { caps(JACKET, v(s * .56f, .03f, 2.52f), v(s * .43f, .02f, 1.52f), .26f, .2f, .14f); caps(JACKET, v(s * .32f, .2f, 2.52f), v(s * .27f, .16f, 1.5f), .27f, .22f, .14f); }
    for (int s = -1; s <= 1; s += 2) { GROUP++; caps(LAPEL, v(s * .27f, -.2f, 2.84f), v(s * .43f, -.33f, 2.44f), .09f, .13f, .06f); caps(LAPEL, v(s * .43f, -.33f, 2.44f), v(s * .3f, -.31f, 1.8f), .13f, .06f, .06f); caps(LAPEL, v(s * .25f, -.2f, 2.84f), v(s * .16f, .2f, 2.92f), .07f, .07f, .04f); }
    GROUP++; sph(GOLD, v(.27f, -.29f, 1.72f), .05f);
    LUMP = .004f; GROUP++; V n[7] = {v(-.21f, -.24f, 2.86f), v(-.15f, -.34f, 2.72f), v(-.07f, -.39f, 2.61f), v(0, -.405f, 2.57f), v(.07f, -.39f, 2.61f), v(.15f, -.34f, 2.72f), v(.21f, -.24f, 2.86f)}; rope(GOLD, n, 7, .02f, 0);
    GROUP++; caps(GOLD, v(0, -.42f, 2.55f), v(0, -.43f, 2.27f), .034f, .034f, 0); caps(GOLD, v(-.085f, -.425f, 2.45f), v(.085f, -.425f, 2.45f), .034f, .034f, 0); LUMP = .022f;
  }
  for (int s = -1; s <= 1; s += 2) {
    V sh = v(s * .72f, 0, 2.56f), e = s < 0 ? p->eR : p->eL, h = s < 0 ? p->hR : p->hL; V d = norm(sub(h, e));
    GROUP++; caps(slv, sh, e, k ? .235f : .25f, k ? .15f : .185f, .1f); if (k) ell(slv, mul(add(sh, e), .5f), .2f, .2f, .2f)->k = .1f; caps(slv, e, sub(h, mul(d, k ? .02f : .1f)), k ? .16f : .185f, k ? .11f : .155f, .1f);
    if (!k) { GROUP++; caps(TEE, sub(h, mul(d, .1f)), sub(h, mul(d, .04f)), .14f, .14f, 0); }
    hand(e, h, s < 0 ? p->gR : p->gL, s < 0 ? 1 : -1);
  }
  pop();
  for (int s = -1; s <= 1; s += 2) { V f = s < 0 ? p->fR : p->fL, kn = add(s < 0 ? p->kR : p->kL, v(0, 0, LIFT * .5f)), hip = v(s * .23f, 0, 1.4f + LIFT + p->bob);
    GROUP++; int c = k ? SKIN : DENIM; caps(c, hip, kn, .27f, k ? .17f : .19f, .1f); caps(c, kn, add(f, v(0, .06f, .16f)), k ? .17f : .19f, k ? .1f : .15f, .1f); if (k) ell(c, add(mul(add(kn, f), .5f), v(0, .09f, .14f)), .15f, .16f, .26f)->k = .08f;
    if (k) { GROUP++; caps(BONE, add(f, v(0, .06f, .12f)), add(f, v(0, .06f, .32f)), .135f, .14f, .02f); }
    GROUP++; int so = k ? JERSEY : MARIGOLD; caps(so, add(f, v(0, .1f, .07f)), add(f, v(s * .05f, -.3f, .03f)), .17f, .16f, .08f); GROUP++; caps(BONE, add(f, v(0, .12f, -.05f)), add(f, v(s * .05f, -.33f, -.05f)), .165f, .165f, .02f)->lump = .008f;
    GROUP++; for (int i = 0; i < 3; i++) caps(BONE, add(f, v(-.08f + s * .02f, -.08f - i * .1f, .235f - i * .022f)), add(f, v(.08f + s * .02f, -.08f - i * .1f, .235f - i * .022f)), .022f, .022f, 0); }
  push(v(0, -.02f, 3.56f + LIFT + p->bob), p->nod, p->tilt, p->turn); int fr = NP; face(p); if (p->phones) { LUMP = .01f; GROUP++; V q[9]; for (int i = 0; i < 9; i++) { float a = (i - 4) * .37f; q[i] = v(.97f * sinf(a), .02f, .16f + .9f * cosf(a)); } rope(PLUM, q, 9, .085f, .04f); for (int s = -1; s <= 1; s += 2) { GROUP++; ell(MARIGOLD, v(s * .98f, -.04f, .04f), .17f, .3f, .36f); GROUP++; ell(PLUM, v(s * 1.1f, -.04f, .04f), .1f, .2f, .25f); } } shrink(fr, v(0, 0, -.35f), .8f); pop(); LUMP = ol;
}
static void poses(const char *n, int f, int *frames) {
  Pose p = stand(); static const float S8[8] = {0, .7f, 1, .7f, 0, -.7f, -1, -.7f}; float w = S8[f & 7];
  cam(v(0, -13.5f, 3.3f), v(0, 0, 2.42f), .31f); ASP = 1.3f; LO = v(-2.1f, -1.6f, -.02f); HI = v(2.1f, 1.1f, 5.2f); *frames = 8; if (getenv("CLAY_FACE")) cam(v(0, -13.5f, 4.6f), v(0, 0, 3.85f), .13f);
  if (IS("k-wave")) { // hello: right hand up, a book under the other arm
    p.eR = v(-1.12f, -.1f, 2.72f); p.hR = v(-1.22f + w * .22f, -.25f, 3.32f - fabsf(w) * .04f); p.gR = 0;
    p.eL = v(1.0f, .05f, 2.05f); p.hL = v(.72f, -.5f, 1.78f); p.gL = 1; p.tilt = -.06f - w * .03f; p.sway = w * .05f; p.bob = -.02f * fabsf(w); p.mouth = f == 3 || f == 4 || f == 5 ? 1 : 0; p.blink = f == 6; p.brow = f == 3 || f == 4 ? .05f : 0;
    push(v(.92f, -.42f, 1.86f + LIFT), 1.5708f, .12f, 1.2f); push(v(0, 0, -.13f), 0, 0, 0); book(TOMATO, v(0, 0, 0), 0, .72f, .98f, .27f); pop(); pop();
  } else if (IS("k-dribble")) {
    static const float z[8] = {1.9f, 1.5f, .86f, .36f, .86f, 1.42f, 1.8f, 1.98f}, q[8] = {1, 1.05f, 1.1f, .8f, 1.1f, 1.04f, 1, .95f}, hz[8] = {1.86f, 1.76f, 1.74f, 1.78f, 1.84f, 1.92f, 1.98f, 2.0f};
    p.kit = 1; p.bob = -.16f + (hz[f & 7] - 1.86f) * .2f; p.fR = v(-.52f, .1f, .1f); p.fL = v(.5f, -.25f, .1f); p.kR = v(-.5f, -.22f, .8f); p.kL = v(.46f, -.5f, .82f);
    p.eR = v(-1.12f, -.05f, 2.2f); p.hR = v(-1.2f, -.62f, hz[f & 7] + .16f); p.gR = 0; p.eL = v(1.08f, -.2f, 2.1f); p.hL = v(.78f, -.75f, 2.28f); p.gL = 2;
    p.turn = -.12f; p.tilt = .04f * w; p.sway = -.05f * w; p.mouth = f < 4 ? 0 : 1; p.lx = -.03f; p.blink = 0; p.brow = .02f; basketball(v(-1.24f, -.86f, z[f & 7]), .36f, q[f & 7], .3f + f * .5f, .22f, .1f);
  } else if (IS("k-talk")) {
    static const int m[8] = {1, 0, 2, 1, 3, 1, 4, 2}; static const float ex[8] = {0, .1f, .22f, .22f, .3f, .2f, .05f, 0};
    p.eR = v(-.98f, -.18f, 2.0f); p.hR = v(-.52f, -.82f, 2.5f); p.gR = 1; p.eL = v(1.1f, -.1f, 2.08f); p.hL = v(1.3f, -.62f, 2.3f + ex[f & 7]); p.gL = 0;
    p.mouth = m[f & 7]; p.tilt = .05f * w; p.turn = -.08f; p.brow = ex[f & 7] * .2f; p.blink = f == 6; p.sway = -.05f * w;
    push(v(-.47f, -.9f, 2.28f + LIFT), -.2f, .2f, 0); GROUP++; cone(PLUM, v(0, 0, .26f), .075f, .11f, .7f, .03f, 0); torus(MARIGOLD, v(0, 0, .62f), .115f, .035f, 0, 0, 0); GROUP++; Prim *g = put(GRILLE, GREY, v(0, 0, .8f), 0, 0, 0, .19f, 0, .21f, .011f); g->bound = .3f; g->lump = .006f; pop();
  } else if (IS("k-read")) {
    static const float lx[8] = {-.05f, -.03f, -.01f, .01f, .03f, .05f, .05f, -.05f};
    p.eR = v(-1.0f, -.12f, 2.02f); p.hR = v(-.5f, -.74f, 2.02f); p.eL = v(1.0f, -.12f, 2.02f); p.hL = v(.5f, -.74f, 2.02f); p.gR = p.gL = 1; p.nod = .2f; p.lz = -.05f; p.lx = lx[f & 7] * .6f; p.mouth = f > 3 && f < 7 ? 0 : 4; p.brow = f > 3 && f < 7 ? .05f : 0; p.blink = f == 7; p.tilt = .03f * w;
    push(v(0, -.92f, 2.1f + LIFT), -.45f, 0, 0); for (int s = -1; s <= 1; s += 2) { push(v(0, 0, 0), 0, 0, s * .28f); GROUP++; box(SKY, v(s * .42f, 0, 0), .86f, .08f, 1.1f, .035f); GROUP++; box(BONE, v(s * .4f, .06f, 0), .78f, .1f, 1.0f, .03f)->lump = .008f; pop(); }
    if (f == 6) { GROUP++; caps(BONE, v(0, .1f, .1f), v(.12f, .42f, .22f), .03f, .03f, 0); } GROUP++; caps(MARIGOLD, v(-.42f, -.17f, .2f), v(-.42f, -.17f, .2f), .1f, .1f, 0); pop();
  } else if (IS("k-walk")) {
    float a = f * .7853982f, s = sinf(a), c = cosf(a); p.bob = -.05f + .06f * fabsf(s);
    // walks towards the viewer's right, turned three-quarters
    push(v(0, 0, 0), 0, 0, .95f); p.fR = v(-.24f, -.62f * c, .1f + .26f * mx(0, s)); p.fL = v(.24f, .62f * c, .1f + .26f * mx(0, -s)); p.kR = v(-.27f, -.34f * c - .22f - .14f * mx(0, s), .84f + .1f * mx(0, s)); p.kL = v(.27f, .34f * c - .22f - .14f * mx(0, -s), .84f + .1f * mx(0, -s));
    p.eR = v(-.88f, .3f * c + .06f, 2.02f); p.hR = v(-.82f, .55f * c - .28f, 1.56f); p.eL = v(.88f, -.3f * c + .06f, 2.02f); p.hL = v(.82f, -.55f * c - .28f, 1.56f); p.gR = p.gL = 1; p.turn = -.4f; p.sway = .05f * s; p.tilt = .03f * c; p.mouth = 0; p.blink = f == 5;
  } else if (IS("k-dj")) { // on air: headphones, one hand on a cup, the other riding the beat
    static const int m[8] = {0, 4, 1, 0, 2, 1, 0, 4}; float b = f & 1 ? 1 : 0;
    p.eR = v(-1.2f, -.12f, 2.5f); p.hR = v(-.78f, -.3f, 3.26f); p.gR = 2; p.eL = v(1.12f, -.15f, 2.1f); p.hL = v(1.16f, -.78f, 2.36f + .12f * w); p.gL = 0;
    p.mouth = m[f & 7]; p.nod = .1f * b; p.tilt = -.07f + .04f * w; p.bob = -.05f * b; p.sway = .07f * w; p.brow = f == 2 || f == 5 ? .05f : 0; p.blink = f == 1; p.phones = 1;
  } else if (IS("k-shrug")) {
    float u = (float[]){0, .3f, .8f, 1, 1, .9f, .4f, .1f}[f & 7]; p.eR = v(-1.02f, -.1f, 2.0f + .06f * u); p.eL = v(1.02f, -.1f, 2.0f + .06f * u); p.hR = v(-1.36f, -.5f, 2.1f + .3f * u); p.hL = v(1.36f, -.5f, 2.1f + .3f * u); p.gR = p.gL = 0; p.tilt = .13f * u; p.brow = .08f * u; p.mouth = u > .6f ? 2 : 4; p.lx = -.04f * u; p.blink = f == 7; p.sway = .06f * u;
  } else return;
  kiminou(&p);
}
