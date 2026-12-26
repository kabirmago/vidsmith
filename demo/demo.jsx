// The 10 s demo in the README, built only with the repo's own kit. Run it in After Effects; it adds a comp "demo".
// Reveal rules (references/logo-reveals.md): start with something that isn't the logo, let one action
// build it, icon first and name second, change the background at the lock, then hold still.
// Borrowed: button-becomes-the-world, a swooping ball with a trail, a focus frame that snaps shut.
$.evalFile(File($.fileName).parent.parent.fsName + "/kit/lib.jsx");
(function () {
  var BG = [.063, .063, .078], PAPER = [.969, .965, .949], BLUE = [.357, .486, .98], INK = BG, GREY = [.66, .66, .64];
  K.comp("demo", 10);
  function sc(l, list) { K.keys(K.tr(l, "ADBE Scale"), list); }
  function op(l, list) { K.keys(K.tr(l, "ADBE Opacity"), list); }
  function at(l, list) { K.keys(K.tr(l, "ADBE Position"), list); }

  // 1. not the logo: a prompt
  var paper = K.solid(PAPER, "paper", 0, 10);
  var box = K.rect(0, 2.9, 960, 540, 1080, 170, 36, K.WHITE, [.86, .85, .82], 3); K.rise(box, .05, 40);
  var line = "make me a 10 second ad";
  K.rise(K.typeOn(K.text(line, 52, INK, 480, 558, K.FONT, 0, 2.9), line, .3, 22), .05, 40);
  // the burst that flips the background; it sits under the mark
  var wipe = K.rect(5.85, 10, 1105.5, 480, 200, 200, 100, BG);
  sc(wipe, [[5.85, [60, 60]], [6.35, [2400, 2400]]]);

  // 2. one action: click, squash, flood, shrink to a ball
  var b1 = K.rect(.1, 10, 1420, 540, 104, 104, 26, BLUE);
  var cur = K.cursor(1.35, 2.6, [[1.35, [1720, 930]], [2.0, [1432, 552]]]);
  at(b1, [[2.45, [1420, 540]], [2.95, [960, 540]], [3.45, [960, 540]]]);
  sc(b1, [[2.02, [100, 100]], [2.1, [84, 84]], [2.24, [100, 100]], [2.4, [76, 76]], [2.95, [2200, 2200]], [3.0, [2200, 2200]], [3.42, [81, 81]]]);
  var round = K.rectPath(b1).property("ADBE Vector Rect Roundness");
  K.keys(round, [[3.0, 26], [3.42, 52], [4.45, 52], [4.62, 26]]);

  // swoop with a trail (same path, a few frames late, smaller and fainter)
  var arc = [[960, 540], [1330, 330], [960, 190], [590, 370], [799.5, 480]], when = [3.45, 3.72, 3.96, 4.2, 4.48];
  function swoop(l, late) { for (var i = 0; i < arc.length; i++) K.tr(l, "ADBE Position").setValueAtTime(when[i] + late, arc[i]); }
  swoop(b1, 0);
  for (var g = 1; g <= 7; g++) {
    var late = g * .03, ghost = K.rect(3.45 + late, 4.48 + late, 960, 540, 84, 84, 42, BLUE);
    swoop(ghost, late); K.tr(ghost, "ADBE Opacity").setValue(60 - g * 7); K.tr(ghost, "ADBE Scale").setValue([100 - g * 9, 100 - g * 9]);
    ghost.moveAfter(b1);
  }

  // 3. it lands and grows up: square -> rounder -> circle, each with a small overshoot
  sc(b1, [[4.48, [81, 81]], [4.56, [104, 62]], [4.68, [72, 95]], [4.8, [81, 81]]]);
  function split(a, size, radius, from, to) {
    var l = K.rect(a, 10, from, 480, size, size, radius, BLUE);
    at(l, [[a, [from, 480]], [a + .24, [to + 16, 480]], [a + .4, [to, 480]]]);
    sc(l, [[a, [30, 30]], [a + .24, [116, 116]], [a + .4, [100, 100]]]);
    return l;
  }
  var b2 = split(4.72, 120, 48, 799.5, 931.5), b3 = split(4.95, 168, 84, 931.5, 1105.5);
  var marks = [b1, b2, b3];

  // focus frame snaps shut around the three pieces
  var corners = [[718, 362, 1, 1], [1228, 362, -1, 1], [718, 598, 1, -1], [1228, 598, -1, -1]];
  for (var c = 0; c < 4; c++) {
    var q = corners[c], br = K.path(5.38, 6.05, q[0], q[1], [[0, 56 * q[3]], [0, 0], [56 * q[2], 0]], INK, 10);
    at(br, [[5.38, [q[0] - 260 * q[2], q[1] - 180 * q[3]]], [5.68, [q[0] + 12 * q[2], q[1] + 12 * q[3]]], [5.8, [q[0], q[1]]], [5.85, [q[0], q[1]]], [6.05, [q[0] - 320 * q[2], q[1] - 220 * q[3]]]]);
    op(br, [[5.38, 0], [5.5, 100], [5.85, 100], [6.05, 0]]);
  }

  // 4. the lock: background bursts dark from the circle, two rings, a pop, then the lockup
  for (var r = 0; r < 2; r++) {
    var t0 = 5.85 + r * .14, ring = K.rect(t0, t0 + .8, 1105.5, 480, 200, 200, 100, null, BLUE, 5 - r * 2);
    sc(ring, [[t0, [80, 80]], [t0 + .8, [640, 640]]]); op(ring, [[t0, 90], [t0 + .8, 0]]);
  }
  var centred = [799.5, 931.5, 1105.5], homes = [424.5, 556.5, 730.5], fade = [35, 65, 100], size = [81, 100, 100];
  for (var i = 0; i < 3; i++) {
    K.tr(marks[i], "ADBE Position").setValueAtTime(5.98, [centred[i], 480]);
    at(marks[i], [[5.98 + i * .05, [centred[i], 480]], [6.55 + i * .05, [homes[i] - 14, 480]], [6.75 + i * .05, [homes[i], 480]]]);
    sc(marks[i], [[5.8, [size[i], size[i]]], [5.88, [size[i] * .8, size[i] * .8]], [6.02, [size[i] * 1.16, size[i] * 1.16]], [6.18, [size[i], size[i]]]]);
    op(marks[i], [[5.9, 100], [6.2, fade[i]]]);
    marks[i].moveToBeginning();
  }
  cur.moveToBeginning();

  // 5. name second: letters rise one after another
  var name = K.text("vidsmith", 192, PAPER, 892, 540, K.BOLD, 6.45, 10, "l", -15);
  var an = K.letters(name, 6.48, .6);
  an.property("ADBE Text Animator Properties").addProperty("ADBE Text Position 3D").setValue([0, 110, 0]);
  var tag = K.text("Motion videos, built by an AI agent", 45, GREY, 901, 621, K.FONT, 7.05, 10); K.rise(tag, 7.05, 24);

  // 6. the timeline: keyframes pop as the playhead passes, then hold
  var rail = K.rect(6.6, 10, 960, 720, 1560, 3, 0, [.23, .23, .26]); sc(rail, [[6.6, [0, 100]], [7.15, [100, 100]]]);
  var dx = [360, 840, 1050, 1530];
  for (var d = 0; d < 4; d++) {
    var t = 7.1 + 1.1 * (dx[d] - 180) / 1560;
    var k = K.rect(t, 10, dx[d], 720, 18, 18, 0, PAPER); K.tr(k, "ADBE Rotate Z").setValue(45);
    sc(k, [[t, [0, 0]], [t + .14, [170, 170]], [t + .28, [100, 100]]]);
  }
  var head = K.rect(7.1, 10, 180, 720, 5, 66, 0, BLUE); at(head, [[7.1, [180, 720]], [8.3, [1200, 720]]]);
  var url = K.text("github.com/kabirmago/vidsmith", 34, GREY, 960, 960, K.FONT, 8.1, 10, "c", 10); K.rise(url, 8.1, 20);

  K.c.motionBlur = true;
  for (var m = 1; m <= K.c.numLayers; m++) K.c.layer(m).motionBlur = true;
})();
