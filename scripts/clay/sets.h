// The film sets behind each page. Kiminou stands on z = 0 around x = 3.6, so that side stays clear,
// and the left third is kept plain because the page title sits on it. Sky is left transparent.
static void wallbox(int c, float x, float y, float z, float w, float d, float h, float r) { GROUP++; box(c, v(x, y, z), w, d, h, r)->lump = .014f; }
static void tree(float x, float y, float s, int c1, int c2) {
  GROUP++; caps(BARK, v(x, y, 0), v(x + .05f * s, y, 1.3f * s), .17f * s, .12f * s, .05f);
  float ol = LUMP; LUMP = .07f; GROUP++; sph(c1, v(x, y, 2.0f * s), .75f * s)->k = .1f; sph(c2, v(x - .6f * s, y, 1.65f * s), .52f * s)->k = .1f; sph(c2, v(x + .6f * s, y - .1f, 1.7f * s), .55f * s)->k = .1f; sph(c1, v(x + .1f, y - .35f * s, 2.35f * s), .5f * s)->k = .1f; LUMP = ol;
}
static void palm(float x, float y, float h) {
  GROUP++; caps(BARK, v(x, y, 0), v(x + .2f, y, h * .5f), .15f, .12f, .04f); caps(BARK, v(x + .2f, y, h * .5f), v(x + .25f, y, h), .12f, .09f, .04f);
  GROUP++; for (int i = 0; i < 7; i++) { float a = -.35f + i * .64f; V t = v(x + .25f, y, h), m = add(t, v(.75f * cosf(a), .3f * sinf(a * 2), .42f * sinf(a) + .2f)), e = add(t, v(1.35f * cosf(a), .4f * sinf(a * 2), .3f * sinf(a) - .3f)); caps(LEAF, t, m, .08f, .13f, .05f); caps(LEAF, m, e, .13f, .03f, .05f); }
}
static void house(float x, float y, float w, float h, int c, int roof, int seed) {
  GROUP++; box(c, v(x, y, h / 2), w, 1.6f, h, .08f); GROUP++; put(BOX, roof, v(x, y, h), 0, .7854f, 0, w * .39f, .95f, w * .39f, .07f);
  GROUP++; box(roof, v(x - w * .22f, y - .82f, .55f), w * .25f, .12f, 1.1f, .05f); sph(GOLD, v(x - w * .15f, y - .92f, .55f), .05f);
  GROUP++; for (int i = 0; i < 2; i++) for (int j = 0; j < 2; j++) { if (!j && !i) continue; float wx = x + (i ? .22f : -.22f) * w, wz = j ? h * .72f : h * .3f; int on = h3(seed, i, j) > .3f;
    box(BONE, v(wx, y - .8f, wz), w * .3f, .1f, h * .26f, .04f); box(on ? GLOW : PLUM, v(wx, y - .87f, wz), w * .23f, .08f, h * .2f, .03f); caps(BONE, v(wx, y - .92f, wz - h * .1f), v(wx, y - .92f, wz + h * .1f), .02f, .02f, 0); }
}
static void lampost(float x, float y, float h) {
  GROUP++; caps(INK, v(x, y, 0), v(x, y, h), .09f, .07f, .02f); caps(INK, v(x, y, h), v(x + .55f, y - .1f, h + .25f), .07f, .06f, .05f); cone(INK, v(x, y, .12f), .22f, .14f, .26f, .05f, 0);
  GROUP++; cone(INK, v(x + .62f, y - .1f, h + .16f), .3f, .1f, .24f, .04f, 0); GROUP++; ell(GLOW, v(x + .62f, y - .1f, h + .02f), .2f, .2f, .14f);
}
static void hoop(float x, float y, float s) {
  GROUP++; caps(GREY, v(x, y + .3f, 0), v(x, y + .3f, 3.6f * s), .1f, .1f, 0); caps(GREY, v(x, y + .3f, 3.6f * s), v(x, y - .3f, 3.9f * s), .09f, .09f, .05f);
  GROUP++; box(BONE, v(x, y - .4f, 4.1f * s), 2.0f * s, .12f, 1.3f * s, .06f); GROUP++; for (int i = -1; i <= 1; i += 2) { caps(TOMATO, v(x + i * .36f * s, y - .48f, 3.75f * s), v(x + i * .36f * s, y - .48f, 4.3f * s), .035f, .035f, 0); caps(TOMATO, v(x - .36f * s, y - .48f, (4.025f + i * .275f) * s), v(x + .36f * s, y - .48f, (4.025f + i * .275f) * s), .035f, .035f, 0); }
  GROUP++; torus(TOMATO, v(x, y - 1.0f, 3.62f * s), .46f * s, .05f, 0, 0, 0); GROUP++;
  for (int i = 0; i < 9; i++) { float a = i * .6981f, b = a + .35f; caps(BONE, v(x + .45f * s * cosf(a), y - 1.0f + .45f * s * sinf(a), 3.58f * s), v(x + .3f * s * cosf(b), y - 1.0f + .3f * s * sinf(b), 3.0f * s), .022f, .018f, 0); caps(BONE, v(x + .45f * s * cosf(a), y - 1.0f + .45f * s * sinf(a), 3.58f * s), v(x + .3f * s * cosf(a - .35f), y - 1.0f + .3f * s * sinf(a - .35f), 3.0f * s), .022f, .018f, 0); }
}
static void shelf(float x, float z, float w, float y, int seed) {
  GROUP++; box(BARK, v(x, y, z), w, .8f, .14f, .05f); float bx = x - w / 2 + .15f; static const int C[8] = {TOMATO, MARIGOLD, COURT, SKY, PLUM, CREAM, LILAC, PINK};
  for (int i = 0; bx < x + w / 2 - .3f && i < 26; i++) { float t = .15f + .15f * h3(seed, i, 1), h = .75f + .45f * h3(seed, i, 2); if (h3(seed, i, 5) > .86f) { bx += .3f; continue; }
    GROUP++; float lean = h3(seed, i, 6) > .85f ? .14f : 0; push(v(bx + t / 2, y - .05f, z + .07f + h / 2), 0, lean, 0); int c = C[(int)(h3(seed, i, 3) * 7.99f)]; box(c, v(0, 0, 0), t, .6f, h, .04f); box(c == CREAM ? TOMATO : CREAM, v(0, -.3f, h * .22f), t * .8f, .04f, .07f, .015f); pop(); bx += t + .025f + lean; }
}
static void curtain(float x0, float x1, float y, float top, int c, float gather) {
  GROUP++; int n = (int)(fabsf(x1 - x0) / .34f) + 1; float s = x1 > x0 ? 1 : -1;
  for (int i = 0; i < n; i++) { float t = i / (float)(n - 1), x = L(x0, x1, t), in = -s * gather * t; float y2 = y - (i & 1 ? .16f : 0); caps(c, v(x, y2, top), v(x + in, y2, top * .38f), .24f, .2f, .05f); caps(c, v(x + in, y2, top * .38f), v(x + in * .55f, y2, .1f), .2f, .27f, .05f); }
}
static int sets(const char *n) {
  if (strncmp(n, "s-", 2)) return 0;
  FLOOR = 0; ASP = .44f; cam(v(0, -20, 3.5f), v(0, 0, 2.72f), .8f); LUMP = .03f; LO = v(-11.5f, -5.5f, -.5f); HI = v(11.5f, 9, 8.4f);
  KEY = v(-6, -9, 9); KR = 2.4f; RIM = v(7, 2, 8);
  if (IS("s-street")) { // home: the block at dusk, the bay behind it
    KC = v(5.2f, 3.6f, 3.0f); KEY = v(-9, -10, 7); RIM = v(6.2f, -1.5f, 6.4f); RC = v(4.6f, 2.9f, 1.3f); AMB = v(.62f, .5f, .95f);
    wallbox(PLUM, 0, 1.5f, -.3f, 24, 14, .5f, .05f); wallbox(CREAM, 0, -.2f, -.13f, 24, 3.6f, .28f, .06f); for (int i = -5; i <= 5; i++) wallbox(LILAC, i * 2.1f + .3f, -.2f, .008f, .05f, 3.4f, .03f, .01f);
    GROUP++; float ol = LUMP; LUMP = .1f; ell(COURT, v(-7, 8, .2f), 6, 1.6f, 2.0f); ell(LEAF, v(1, 8.2f, 0), 6, 1.4f, 1.5f); ell(COURT, v(8.5f, 8, .1f), 5, 1.5f, 2.2f); LUMP = ol;
    GROUP++; for (int s = 0; s < 2; s++) { float x = s ? 1.9f : -3.4f; box(TOMATO, v(x - .22f, 6.4f, 2.5f), .2f, .3f, 5, .05f); box(TOMATO, v(x + .22f, 6.4f, 2.5f), .2f, .3f, 5, .05f); for (int k = 0; k < 4; k++) box(TOMATO, v(x, 6.4f, 1.7f + k * .98f), .6f, .24f, .18f, .04f); }
    GROUP++; box(TOMATO, v(0, 6.4f, 1.7f), 22, .5f, .2f, .05f); GROUP++; V q[15]; for (int i = 0; i < 15; i++) { float t = i / 7.f - 1; q[i] = v(-.75f + t * 2.65f, 6.4f, 2.05f + 2.85f * t * t); } rope(TOMATO, q, 15, .06f, 0); for (int i = 2; i < 13; i++) caps(TOMATO, q[i], v(q[i].x, 6.4f, 1.75f), .028f, .028f, 0);
    GROUP++; for (int s = -1; s <= 1; s += 2) { V r[7]; for (int i = 0; i < 7; i++) { float t = i / 6.f; r[i] = v(s < 0 ? -3.4f - t * 4 : 1.9f + t * 4, 6.4f, 4.9f - 3.1f * (1.6f * t - .6f * t * t)); } rope(TOMATO, r, 7, .06f, 0); }
    house(5.9f, 3.8f, 2.4f, 2.6f, SKY, PLUM, 1); house(8.7f, 3.8f, 2.4f, 2.1f, MARIGOLD, TOMATO, 2); house(-8.7f, 3.8f, 2.5f, 2.3f, PINK, PLUM, 5); 
    tree(2.95f, 3.1f, .95f, COURT, LEAF); palm(-6.5f, 3.3f, 4.3f); palm(10.2f, 2.6f, 4.9f); lampost(6.9f, 1.4f, 4.4f); lampost(-9.6f, 1.2f, 4.2f);
    GROUP++; box(TOMATO, v(8.6f, .9f, .55f), .55f, .5f, 1.1f, .1f); ell(TOMATO, v(8.6f, .9f, 1.1f), .3f, .27f, .22f); // mailbox-red hydrant
    book(COURT, v(1.35f, -.9f, .02f), .3f, 1.1f, .8f, .2f); book(MARIGOLD, v(1.38f, -.88f, .23f), -.15f, 1.0f, .75f, .18f); basketball(v(6.3f, -.9f, .44f), .42f, 1, .4f, .3f, .2f);
  } else if (IS("s-court")) {
    KC = v(8.4f, 6.9f, 5.0f); KEY = v(-8, -8, 11); AMB = v(.95f, .98f, 1.05f);
    wallbox(COURT, 0, 1, -.25f, 24, 13, .5f, .04f); wallbox(TOMATO, 4.0f, .6f, -.08f, 7.4f, 6.0f, .26f, .04f); GROUP++; { float ol = LUMP; LUMP = .01f; for (int i = 0; i < 2; i++) caps(BONE, v(i ? 7.6f : .4f, -2.3f, .07f), v(i ? 7.6f : .4f, 3.4f, .07f), .06f, .06f, 0); caps(BONE, v(.4f, 3.4f, .07f), v(7.6f, 3.4f, .07f), .06f, .06f, 0); caps(BONE, v(.4f, -2.3f, .07f), v(7.6f, -2.3f, .07f), .06f, .06f, 0); LUMP = ol; }
    hoop(7.0f, 3.4f, 1.12f); GROUP++; for (int i = -9; i <= 9; i++) caps(GREY, v(i * 1.25f, 6.2f, 0), v(i * 1.25f, 6.2f, 2.9f), .05f, .05f, 0); GROUP++; for (int k = 0; k < 4; k++) caps(GREY, v(-11.4f, 6.2f, .3f + k * .86f), v(11.4f, 6.2f, .3f + k * .86f), .035f, .035f, 0);
    tree(-9, 7.4f, 1.4f, COURT, LEAF); tree(-5.4f, 7.8f, 1.15f, LEAF, COURT); tree(-1.6f, 7.6f, 1.35f, COURT, LEAF); tree(2.4f, 7.8f, 1.2f, LEAF, COURT); tree(9.6f, 7.2f, 1.5f, COURT, LEAF);
    GROUP++; box(BARK, v(-8.4f, 3.2f, .8f), 3.2f, .7f, .16f, .05f); box(INK, v(-9.6f, 3.2f, .4f), .16f, .6f, .8f, .04f); box(INK, v(-7.2f, 3.2f, .4f), .16f, .6f, .8f, .04f); basketball(v(-8.9f, 3.1f, 1.28f), .4f, 1, .2f, .5f, 0); GROUP++; ell(BONE, v(-7.7f, 3.1f, .98f), .4f, .25f, .12f); basketball(v(8.8f, -.4f, .44f), .42f, 1, .5f, .2f, .3f);
  } else if (IS("s-studio")) { // KimYaps FM
    KC = v(4.6f, 3.6f, 3.6f); KEY = v(-5, -11, 7.6f); KR = 2; RIM = v(8, -1, 7); RC = v(4.0f, 1.8f, 2.6f); AMB = v(.72f, .6f, .98f);
    wallbox(PLUM, 0, 4.4f, 4, 24, .5f, 9, .05f); wallbox(BARK, 0, 0, -.25f, 24, 9, .5f, .05f); GROUP++; { Prim *q = cone(TOMATO, v(3.6f, .2f, .03f), 3.0f, 3.0f, .1f, .04f, 0); q->lump = .012f; }; GROUP++; { Prim *q = cone(MARIGOLD, v(3.6f, .2f, .06f), 2.3f, 2.3f, .12f, .04f, 0); q->lump = .012f; };
    GROUP++; box(INK, v(3.6f, 4.0f, 6.0f), 2.9f, .35f, 1.05f, .14f); GROUP++; box(GLOWR, v(3.6f, 3.84f, 6.0f), 2.5f, .16f, .72f, .1f); // the sign; its words are set by the page
    GROUP++; box(NIGHT, v(-.4f, 4.05f, 4.7f), 3.0f, .2f, 2.3f, .08f); for (int i = 0; i < 6; i++) { float h = .5f + .9f * h3(i, 4, 2); GROUP++; box(i & 1 ? SKY : LILAC, v(-1.6f + i * .48f, 3.88f, 3.62f + h / 2), .42f, .12f, h, .03f); for (int k = 0; k < 3; k++) if (h3(i, k, 9) > .35f) box(GLOW, v(-1.7f + i * .48f + (k & 1) * .18f, 3.8f, 3.8f + k * .22f), .08f, .04f, .1f, .015f)->lump = 0; } GROUP++; sph(GLOW, v(.5f, 3.9f, 5.35f), .22f);
    GROUP++; for (int i = -1; i <= 1; i++) box(CREAM, v(-.4f + i * 1.5f, 3.82f, 4.7f), i ? .2f : .1f, .24f, 2.6f, .06f); for (int i = -1; i <= 1; i += 2) box(CREAM, v(-.4f, 3.82f, 4.7f + i * 1.22f), 3.3f, .26f, .2f, .06f);
    for (int i = 0; i < 2; i++) { GROUP++; cone(INK, v(7.4f + i * 1.7f, 4.0f, 5.5f - i * .5f), .72f, .72f, .12f, .04f, 1.5708f); GROUP++; cone(i ? MARIGOLD : TOMATO, v(7.4f + i * 1.7f, 3.92f, 5.5f - i * .5f), .28f, .28f, .12f, .03f, 1.5708f); }
    GROUP++; box(MARIGOLD, v(7.6f, 2.2f, 1.5f), 1.9f, 1.4f, 3.0f, .16f); GROUP++; cone(INK, v(7.6f, 1.46f, 1.05f), .68f, .68f, .16f, .05f, 1.5708f); cone(INK, v(7.6f, 1.46f, 2.3f), .4f, .4f, .16f, .05f, 1.5708f); GROUP++; ell(LILAC, v(7.6f, 1.4f, 1.05f), .42f, .14f, .42f); ell(LILAC, v(7.6f, 1.4f, 2.3f), .22f, .12f, .22f);
    GROUP++; box(BARK, v(-.2f, 2.6f, 1.15f), 2.6f, 1.2f, .2f, .06f); for (int i = 0; i < 2; i++) box(BARK, v(i ? .9f : -1.3f, 2.6f, .55f), .2f, 1, 1.1f, .05f); GROUP++; box(SKY, v(-.2f, 2.5f, 1.42f), 1.9f, .95f, .34f, .08f); GROUP++; cone(INK, v(-.55f, 2.45f, 1.66f), .42f, .42f, .08f, .02f, 0); cone(TOMATO, v(-.55f, 2.45f, 1.7f), .14f, .14f, .08f, .02f, 0); GROUP++; caps(BONE, v(.45f, 2.6f, 1.75f), v(-.15f, 2.3f, 1.77f), .05f, .04f, 0);
    lampost(10.2f, 2.4f, 5); GROUP++; caps(INK, v(-10.2f, 2.8f, 0), v(-10.2f, 2.8f, 3.6f), .07f, .07f, 0); GROUP++; cone(CREAM, v(-10.2f, 2.8f, 3.9f), .8f, .45f, .9f, .06f, 0); ell(GLOW, v(-10.2f, 2.8f, 3.5f), .45f, .45f, .2f);
  } else if (IS("s-stage")) {
    KC = v(8.6f, 6.6f, 4.6f); KEY = v(4.5f, -11, 11); KR = 1.1f; RIM = v(-7, -4, 8); RC = v(1.8f, 1.2f, 2.2f); AMB = v(.6f, .5f, .72f);
    wallbox(PLUM, 0, 5.2f, 4, 24, .4f, 9, .05f); GROUP++; for (int i = -12; i <= 12; i++) box(i & 1 ? BARK : BALL, v(i * .95f, .3f, -.2f), .92f, 9, .4f, .05f)->lump = .015f;
    curtain(-11.4f, -7.9f, 2.6f, 8.2f, TOMATO, 1.2f); curtain(11.4f, 7.3f, 2.6f, 8.2f, TOMATO, 1.3f); GROUP++; for (int i = -17; i <= 17; i++) caps(TOMATO, v(i * .68f, 1.9f, 8.2f), v(i * .68f, 1.9f, 5.95f + .35f * fabsf(sinf(i * .9f))), .34f, .28f, .06f); GROUP++; for (int i = -17; i <= 17; i++) sph(GOLD, v(i * .68f, 1.75f, 5.62f + .35f * fabsf(sinf(i * .9f))), .11f);
    GROUP++; for (int i = -5; i <= 5; i++) ell(INK, v(i * 2.1f, -3.9f, .1f), .4f, .3f, .3f); GROUP++; for (int i = -5; i <= 5; i++) ell(GLOW, v(i * 2.1f, -3.7f, .27f), .27f, .16f, .14f);
    GROUP++; cone(INK, v(5.9f, .4f, .08f), .5f, .4f, .16f, .05f, 0); caps(INK, v(5.9f, .4f, .1f), v(5.9f, .4f, 3.5f), .05f, .05f, 0); push(v(5.9f, .3f, 3.4f), -.35f, -.15f, 0); mic(); pop(); GROUP++; box(MARIGOLD, v(.9f, 2.2f, .75f), 1.0f, .8f, 1.5f, .1f); book(SKY, v(.9f, 2.1f, 1.5f), .3f, .9f, .65f, .2f);
  } else if (IS("s-library")) {
    KC = v(7.0f, 5.4f, 4.0f); KEY = v(-7, -11, 9); RIM = v(9, -2, 6); RC = v(3.4f, 2.3f, 1.2f); AMB = v(.95f, .86f, .92f);
    wallbox(FOREST, 0, 4.6f, 4, 24, .4f, 9, .05f); wallbox(BARK, 0, 0, -.25f, 24, 9.4f, .5f, .05f); GROUP++; { Prim *q = cone(LILAC, v(3.6f, .1f, .03f), 3.4f, 3.4f, .1f, .04f, 0); q->lump = .012f; }; GROUP++; { Prim *q = cone(PLUM, v(3.6f, .1f, .06f), 2.6f, 2.6f, .12f, .04f, 0); q->lump = .012f; };
    for (int k = 0; k < 4; k++) shelf(6.0f, .9f + k * 1.55f, 10.4f, 3.95f, k + 2); GROUP++; box(BARK, v(.75f, 3.95f, 3.2f), .18f, .9f, 6.4f, .05f); box(BARK, v(11.2f, 3.95f, 3.2f), .18f, .9f, 6.4f, .05f);
    GROUP++; box(TOMATO, v(8.2f, 1.6f, .85f), 2.3f, 1.7f, .8f, .22f)->k = .1f; box(TOMATO, v(8.2f, 2.3f, 1.8f), 2.3f, .6f, 2.1f, .26f)->k = .1f; box(TOMATO, v(7.1f, 1.5f, 1.25f), .5f, 1.7f, 1.2f, .22f)->k = .1f; box(TOMATO, v(9.3f, 1.5f, 1.25f), .5f, 1.7f, 1.2f, .22f)->k = .1f; GROUP++; ell(MARIGOLD, v(8.2f, 1.6f, 1.6f), .6f, .3f, .45f);
    GROUP++; caps(INK, v(10.4f, 1.6f, 0), v(10.4f, 1.6f, 3.6f), .06f, .06f, 0); GROUP++; cone(CREAM, v(10.4f, 1.6f, 3.95f), .75f, .4f, .9f, .06f, 0); ell(GLOW, v(10.4f, 1.6f, 3.52f), .42f, .42f, .16f);
    static const int B[6] = {TOMATO, SKY, MARIGOLD, PLUM, LILAC, COURT}; for (int i = 0; i < 6; i++) book(B[i], v(1.1f + (i & 1) * .08f, .9f, i * .27f), .2f - i * .09f, 1.5f - i * .05f, 1.05f, .26f); GROUP++; ell(BONE, v(1.1f, .9f, 1.8f), .22f, .22f, .2f); torus(BONE, v(1.33f, .9f, 1.8f), .12f, .035f, 1.5708f, 0, 0);
  } else return 0;
  return 1;
}
// Pieces photographed straight on, so the page can lay a live dial, needle and lyrics over them.
static int flats(const char *n, int f, int *frames) {
  if (IS("radio")) { // three poses: the speakers thump
    static const float th[3] = {0, .16f, .07f}; float t = th[f % 3]; *frames = 3; FLOOR = 0; ORTHO = 7.4f; ASP = .64f; CAM = v(0, -9, 2.36f); LOOK = v(0, 0, 2.36f); LO = v(-3.7f, -1.6f, -.05f); HI = v(3.7f, 1.2f, 4.75f); KEY = v(-4.5f, -8, 7.5f); RIM = v(5, -4, 5); KR = 1.6f; EXPO = .82f; LUMP = .022f;
    GROUP++; V h[7] = {v(-2.4f, 0, 3.3f), v(-2.4f, 0, 3.85f), v(-1.9f, 0, 4.12f), v(0, 0, 4.18f), v(1.9f, 0, 4.12f), v(2.4f, 0, 3.85f), v(2.4f, 0, 3.3f)}; rope(PLUM, h, 7, .13f, .06f);
    GROUP++; caps(GREY, v(2.85f, .2f, 3.3f), v(3.35f, .2f, 4.55f), .05f, .035f, 0); sph(GOLD, v(3.35f, .2f, 4.57f), .09f);
    GROUP++; box(TOMATO, v(0, 0, 1.85f), 6.7f, 1.3f, 3.2f, .3f); GROUP++; for (int s = -1; s <= 1; s += 2) cone(PLUM, v(s * 2.3f, 0, .16f), .3f, .36f, .26f, .06f, 0);
    GROUP++; box(MARIGOLD, v(0, -.62f, 2.72f), 6.1f, .2f, 1.12f, .1f); GROUP++; box(NIGHT, v(0, -.72f, 2.72f), 5.75f, .12f, .84f, .05f)->lump = .008f;
    for (int s = -1; s <= 1; s += 2) { float x = s * 2.1f; GROUP++; cone(CREAM, v(x, -.66f, 1.12f), .92f, .92f, .22f, .09f, 1.5708f); GROUP++; cone(INK, v(x, -.76f, 1.12f), .74f, .74f, .16f, .05f, 1.5708f); for (int k = 0; k < 3; k++) torus(PLUM, v(x, -.84f, 1.12f), .3f + k * .16f, .035f, 1.5708f, 0, 0); GROUP++; ell(GOLD, v(x, -.84f, 1.12f), .22f + t * .3f, .14f + t, .22f + t * .3f); for (int k = 0; k < 4; k++) { float a = .785f + k * 1.5708f; sph(GOLD, v(x + .83f * cosf(a), -.8f, 1.12f + .83f * sinf(a)), .05f); } }
    GROUP++; cone(PLUM, v(0, -.64f, 1.18f), .84f, .84f, .16f, .05f, 1.5708f); for (int i = 0; i < 11; i++) { float a = -2.3f + i * .46f; GROUP++; sph(CREAM, v(.76f * sinf(a), -.74f, 1.18f + .76f * cosf(a)), .038f); }
    return 1;
  }
  if (IS("knob")) { *frames = 1; FLOOR = 0; ORTHO = 1.5f; CAM = v(0, -6, 0); LOOK = v(0, 0, 0); LO = v(-.8f, -.8f, -.8f); HI = v(.8f, .4f, .8f); KEY = v(-3, -6, 4); RIM = v(3, -3, 2); EXPO = .82f; GROUP++; cone(MARIGOLD, v(0, 0, 0), .62f, .54f, .5f, .1f, 1.5708f); for (int i = 0; i < 14; i++) { float a = i * .4488f; caps(MARIGOLD, v(.6f * sinf(a), .1f, .6f * cosf(a)), v(.56f * sinf(a), -.18f, .56f * cosf(a)), .055f, .05f, .03f); } GROUP++; caps(PLUM, v(0, -.27f, .26f), v(0, -.27f, .46f), .06f, .06f, 0); return 1; }
  if (IS("vinyl")) { *frames = 1; FLOOR = 0; ORTHO = 6.2f; CAM = v(0, 0, 9); LOOK = v(0, 0, 0); LO = v(-3.1f, -3.1f, -.3f); HI = v(3.1f, 3.1f, .4f); KEY = v(-5, 5, 6); RIM = v(6, -2, 4); EXPO = .8f; GROUP++; cone(INK, v(0, 0, 0), 2.95f, 2.95f, .24f, .06f, 0); for (int k = 0; k < 7; k++) torus(NIGHT, v(0, 0, .12f), 1.3f + k * .23f, .045f, 0, 0, 0); GROUP++; cone(TOMATO, v(0, 0, .12f), 1.02f, 1.02f, .16f, .05f, 0); GROUP++; caps(CREAM, v(-.5f, .45f, .22f), v(.5f, .45f, .22f), .08f, .08f, 0); caps(CREAM, v(-.3f, -.5f, .22f), v(.3f, -.5f, .22f), .06f, .06f, 0); GROUP++; sph(GOLD, v(0, 0, .2f), .12f); return 1; }
  if (IS("ground")) { *frames = 1; FLOOR = 0; ORTHO = 2.6f; CAM = v(0, 0, 8); LOOK = v(0, 0, 0); LO = v(-1.6f, -1.6f, -.3f); HI = v(1.6f, 1.6f, .4f); KEY = v(-5, 5, 2.6f); RIM = v(5, -4, 5); EXPO = .5f; GROUP++; box(BONE, v(0, 0, 0), 4, 4, .3f, .05f)->lump = .034f; for (int i = 0; i < 9; i++) { ell(BONE, v(2.4f * h3(i, 1, 1) - 1.2f, 2.4f * h3(i, 2, 1) - 1.2f, .05f), .35f + .3f * h3(i, 3, 1), .3f + .25f * h3(i, 4, 1), .13f)->k = .12f; } return 1; }
  if (IS("moon")) { *frames = 1; FLOOR = 0; ORTHO = 2.6f; CAM = v(0, -6, 0); LOOK = v(0, 0, 0); LO = v(-1.3f, -1.3f, -1.3f); HI = v(1.3f, 1, 1.3f); KEY = v(-3, -7, 4); RIM = v(4, -3, 2); EXPO = .85f; GROUP++; sph(CREAM, v(0, 0, 0), 1.15f)->lump = .05f; static const float C[5][3] = {{-.4f, .35f, .26f}, {.38f, .1f, .2f}, {-.1f, -.5f, .24f}, {.45f, .6f, .14f}, {-.68f, -.2f, .13f}}; for (int i = 0; i < 5; i++) { float x = C[i][0], z = C[i][1], y = -sqrtf(1.32f - x * x - z * z) - .005f; GROUP++; V q[9]; for (int k = 0; k < 9; k++) { float a = k * .7854f; q[k] = v(x + C[i][2] * cosf(a), y + .1f * C[i][2], z + C[i][2] * sinf(a)); } rope(MARIGOLD, q, 9, .035f, 0); } return 1; }
  if (IS("cloud")) { *frames = 1; FLOOR = 0; ORTHO = 4.6f; ASP = .5f; CAM = v(0, -8, .2f); LOOK = v(0, 0, .2f); LO = v(-2.3f, -1.2f, -1); HI = v(2.3f, 1, 1.5f); KEY = v(-3, -7, 6); RIM = v(4, -3, 3); LUMP = .05f; GROUP++; static const float B[6][3] = {{-1.5f, -.3f, .5f}, {-.8f, .15f, .7f}, {.1f, .35f, .85f}, {.95f, .05f, .66f}, {1.6f, -.35f, .45f}, {0, -.4f, .6f}}; for (int i = 0; i < 6; i++) ell(BONE, v(B[i][0], 0, B[i][1]), B[i][2], .5f, B[i][2] * .85f)->k = .12f; return 1; }
  if (IS("drape")) { *frames = 1; FLOOR = 0; ORTHO = 6; ASP = 1.1f; CAM = v(0, -9, 3.3f); LOOK = v(0, 0, 3.3f); LO = v(-3, -.9f, 0); HI = v(3, .5f, 6.6f); KEY = v(-3, -8, 8); RIM = v(5, -4, 5); GROUP++; for (int i = 0; i < 17; i++) { float x = -2.95f + i * .368f, y = i & 1 ? -.22f : 0; caps(TOMATO, v(x, y, 6.8f), v(x + .05f * sinf(i), y, 3.2f), .27f, .24f, .05f); caps(TOMATO, v(x + .05f * sinf(i), y, 3.2f), v(x, y, .3f), .24f, .29f, .05f); } GROUP++; for (int i = 0; i < 17; i++) sph(GOLD, v(-2.95f + i * .368f, -.32f, .2f), .13f); return 1; }
  return 0;
}
