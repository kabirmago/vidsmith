// Shared ExtendScript helpers. Load with $.evalFile(<path to this file>), then use K.*
// K.comp() adds a new comp to the open project. It never closes or resets anything.
var K = (function () {
  var K = { W: 1920, H: 1080, D: 8, FPS: 30, c: null };
  var cache = {};
  K.WHITE = [1, 1, 1]; K.BLACK = [0, 0, 0]; K.INK = [.08, .08, .08]; K.PAPER = [.97, .97, .95]; K.ACCENT = [.2, .4, .9];
  K.FONT = "HelveticaNeue"; K.BOLD = "HelveticaNeue-Bold"; // PostScript names; use the brand's type

  K.comp = function (name, seconds) {
    K.D = seconds || K.D;
    K.c = app.project.items.addComp(name, K.W, K.H, 1, K.D, K.FPS);
    K.c.openInViewer();
    return K.c;
  };
  K.tr = function (l, n) { return l.property("ADBE Transform Group").property(n); };
  // ease() arrays need 1, 2 or 3 entries depending on the property, so try each
  K.ease = function (p) {
    for (var i = 1; i <= p.numKeys; i++)
      for (var n = 1; n <= 3; n++) {
        var e = []; for (var k = 0; k < n; k++) e.push(new KeyframeEase(0, 75));
        try { p.setTemporalEaseAtKey(i, e, e); break; } catch (x) {}
      }
  };
  K.keys = function (p, list, linear) {
    for (var i = 0; i < list.length; i++) p.setValueAtTime(list[i][0], list[i][1]);
    if (!linear) K.ease(p);
  };
  // inPoint first, then outPoint
  K.span = function (l, a, b) { l.startTime = 0; l.inPoint = a; l.outPoint = b; return l; };
  K.item = function (path) {
    if (!cache[path]) cache[path] = app.project.importFile(new ImportOptions(new File(path)));
    return cache[path];
  };

  K.solid = function (col, name, a, b) { return K.span(K.c.layers.addSolid(col, name, K.W, K.H, 1, K.D), a, b); };
  K.shape = function (a, b, x, y) {
    var l = K.c.layers.addShape(); K.span(l, a, b); K.tr(l, "ADBE Position").setValue([x, y]); return l;
  };
  function group(l) { return l.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group").property("ADBE Vectors Group"); }
  function paint(g, col, sCol, sW) {
    if (sCol) {
      var s = g.addProperty("ADBE Vector Graphic - Stroke");
      s.property("ADBE Vector Stroke Color").setValue(sCol); s.property("ADBE Vector Stroke Width").setValue(sW);
    }
    if (col) g.addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(col);
  }
  K.rect = function (a, b, x, y, w, h, r, col, sCol, sW) {
    var l = K.shape(a, b, x, y), g = group(l), s = g.addProperty("ADBE Vector Shape - Rect");
    s.property("ADBE Vector Rect Size").setValue([w, h]); s.property("ADBE Vector Rect Roundness").setValue(r);
    paint(g, col, sCol, sW); return l;
  };
  // the rect path of a layer made by K.rect (re-fetch after adding properties)
  K.rectPath = function (l) { return l.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property(1); };
  K.poly = function (a, b, x, y, pts, col, sCol, sW) {
    var l = K.shape(a, b, x, y), g = group(l), p = g.addProperty("ADBE Vector Shape - Group"), s = new Shape();
    s.vertices = pts; s.closed = true; p.property("ADBE Vector Shape").setValue(s); paint(g, col, sCol, sW); return l;
  };
  // just: "l" (default), "c", "r". No nested ternaries: ExtendScript gets them wrong.
  K.text = function (str, size, col, x, y, font, a, b, just, track) {
    var l = K.c.layers.addText(str), p = l.property("ADBE Text Properties").property("ADBE Text Document"), d = p.value;
    d.resetCharStyle(); d.fontSize = size; d.fillColor = col; d.font = font; d.applyFill = true; d.applyStroke = false;
    d.tracking = track === undefined ? -10 : track;
    var j = ParagraphJustification.LEFT_JUSTIFY;
    if (just === "c") j = ParagraphJustification.CENTER_JUSTIFY;
    if (just === "r") j = ParagraphJustification.RIGHT_JUSTIFY;
    d.justification = j;
    p.setValue(d); K.tr(l, "ADBE Position").setValue([x, y]); return K.span(l, a, b);
  };
  K.typeOn = function (l, str, t, cps) {
    var safe = str.replace(/\\/g, "\\\\").replace(/"/g, "\\\"");
    l.property("ADBE Text Properties").property("ADBE Text Document").expression =
      'var s = "' + safe + '"; s.substr(0, Math.max(0, Math.floor((time - ' + t + ') * ' + cps + ')))';
    return l;
  };
  K.rise = function (l, t, dy) {
    var v = K.tr(l, "ADBE Position").value;
    K.keys(K.tr(l, "ADBE Position"), [[t, [v[0], v[1] + (dy || 36)]], [t + .4, [v[0], v[1]]]]);
    K.keys(K.tr(l, "ADBE Opacity"), [[t, 0], [t + .25, 100]]);
    return l;
  };
  K.cursor = function (a, b, path) {
    var l = K.poly(a, b, 0, 0, [[0, 0], [0, 50], [13, 39], [22, 58], [32, 53], [23, 35], [40, 34]], K.INK, K.WHITE, 5);
    K.keys(K.tr(l, "ADBE Position"), path); return l;
  };
  K.press = function (l, t) {
    var s = K.tr(l, "ADBE Scale").value;
    K.keys(K.tr(l, "ADBE Scale"), [[t - .08, [s[0], s[1]]], [t, [s[0] * .86, s[1] * .86]], [t + .14, [s[0], s[1]]]]);
  };
  // show a clip from srcIn during [a,b], scaled to cover the frame, with a slow push from s0 to s1
  K.clip = function (path, a, b, srcIn, s0, s1) {
    var f = K.item(path), l = K.c.layers.add(f);
    l.startTime = a - srcIn; l.inPoint = a; l.outPoint = b;
    if (l.hasAudio) l.audioEnabled = false;
    var k = Math.max(K.W / f.width, K.H / f.height) * 100;
    K.keys(K.tr(l, "ADBE Scale"), [[a, [k * (s0 || 1), k * (s0 || 1)]], [b, [k * (s1 || 1.06), k * (s1 || 1.06)]]], true);
    return l;
  };
  // still image (logo, icon) at a given pixel width
  K.image = function (path, a, b, x, y, width) {
    var f = K.item(path), l = K.c.layers.add(f); K.span(l, a, b);
    var k = width / f.width * 100; K.tr(l, "ADBE Scale").setValue([k, k]); K.tr(l, "ADBE Position").setValue([x, y]); return l;
  };
  K.sound = function (path, at, db, len) {
    var l = K.c.layers.add(K.item(path)); l.startTime = at; if (len) l.outPoint = at + len;
    l.property("ADBE Audio Group").property("ADBE Audio Levels").setValue([db, db]); return l;
  };
  // open stroked path with round ends; inT/outT are optional bezier tangents
  K.path = function (a, b, x, y, pts, col, width, inT, outT) {
    var l = K.shape(a, b, x, y), g = group(l), p = g.addProperty("ADBE Vector Shape - Group"), s = new Shape();
    s.vertices = pts; if (inT) s.inTangents = inT; if (outT) s.outTangents = outT; s.closed = false;
    p.property("ADBE Vector Shape").setValue(s); paint(g, null, col, width);
    var st = g.property("ADBE Vector Graphic - Stroke");
    st.property("ADBE Vector Stroke Line Cap").setValue(2); st.property("ADBE Vector Stroke Line Join").setValue(2);
    return l;
  };
  // add Trim Paths to a shape layer and return its End property (0-100), for drawing on
  K.trimEnd = function (l) {
    var g = l.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group");
    return g.addProperty("ADBE Vector Filter - Trim").property("ADBE Vector Trim End");
  };
  // invisible parent at x,y. Parent layers to it first, then key them relative to that point.
  K.hub = function (x, y) {
    var n = K.c.layers.addNull(K.D); K.tr(n, "ADBE Position").setValue([x, y]); return n;
  };
  // letters of a text layer appear one by one between t and t + dur; returns the animator
  K.letters = function (l, t, dur) {
    var a = l.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
    a.property("ADBE Text Animator Properties").addProperty("ADBE Text Opacity").setValue(0);
    var sel = a.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
    K.keys(sel.property("ADBE Text Percent Start"), [[t, 0], [t + dur, 100]], true);
    return a;
  };
  // add an effect by match name and return it
  K.fx = function (l, name) { return l.property("ADBE Effect Parade").addProperty(name); };
  return K;
})();
