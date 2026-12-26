// The 10 s demo in the README, built only with the repo's own kit. Run it in After Effects; it adds a comp "demo".
// Reveal rules (references/logo-reveals.md): start with something that isn't the logo, let one action
// build it, icon first and name second, change the background at the lock, then hold still.
$.evalFile(File($.fileName).parent.parent.fsName + "/kit/lib.jsx");
(function () {
  var BG = [.063, .063, .078], PAPER = [.969, .965, .949], BLUE = [.357, .486, .98], INK = BG, GREY = [.66, .66, .64];
  K.comp("demo", 10);
  function sc(l, list) { K.keys(K.tr(l, "ADBE Scale"), list); }
  function op(l, list) { K.keys(K.tr(l, "ADBE Opacity"), list); }
  function at(l, list) { K.keys(K.tr(l, "ADBE Position"), list); }

  // 1. not the logo: a prompt
  var paper = K.solid(PAPER, "paper", 0, 5.6);
  var box = K.rect(0, 2.9, 960, 540, 1080, 170, 36, K.WHITE, [.86, .85, .82], 3); K.rise(box, .05, 40);
  var line = "make me a 10 second ad";
  K.rise(K.typeOn(K.text(line, 52, INK, 480, 558, K.FONT, 0, 2.9), line, .4, 18), .05, 40);
  // the button: it will become the first piece of the mark
  var b1 = K.rect(.1, 10, 1420, 540, 104, 104, 26, BLUE);
  K.cursor(1.6, 2.9, [[1.6, [1720, 930]], [2.3, [1432, 552]]]);
  K.press(b1, 2.45);

  // 2. one action: the button floods the frame, then shrinks into place
  at(b1, [[2.6, [1420, 540]], [3.0, [960, 540]], [3.45, [960, 540]], [4.1, [424, 480]], [5.6, [424, 480]]]);
  sc(b1, [[2.6, [100, 100]], [3.0, [220, 220]], [3.45, [2200, 2200]], [4.1, [81, 81]]]);
  var p1 = K.rectPath(b1); K.keys(p1.property("ADBE Vector Rect Roundness"), [[2.6, 26], [4.1, 26]]);

  // 3. it grows up: square -> rounder -> circle
  var b2 = K.rect(4.1, 10, 424, 480, 120, 120, 48, BLUE);
  at(b2, [[4.1, [424, 480]], [4.55, [556.5, 480]]]); sc(b2, [[4.1, [70, 70]], [4.55, [100, 100]]]);
  var b3 = K.rect(4.55, 10, 556.5, 480, 168, 168, 84, BLUE);
  at(b3, [[4.55, [556.5, 480]], [5.05, [730.5, 480]]]); sc(b3, [[4.55, [70, 70]], [5.05, [100, 100]]]);
  b1.moveToBeginning(); b2.moveToBeginning(); b3.moveToBeginning();

  // 4. the lock: background changes, the mark is centred then slides into the lockup
  var dark = K.solid(BG, "dark", 5.6, 10); dark.moveBefore(paper);
  var marks = [b1, b2, b3], homes = [[424.5, 480], [556.5, 480], [730.5, 480]];
  for (var i = 0; i < 3; i++) {
    var x = homes[i][0], y = homes[i][1];
    at(marks[i], [[5.35, [x + 375, y]], [5.9, [x, y]]]);
    op(marks[i], [[5.55, 100], [5.6, i === 0 ? 35 : (i === 1 ? 65 : 100)]]);
  }
  // before the lock the pieces sit centred
  at(b1, [[4.1, [799.5, 480]]]);
  at(b2, [[4.1, [799.5, 480]], [4.55, [931.5, 480]]]);
  at(b3, [[4.55, [931.5, 480]], [5.05, [1105.5, 480]]]);

  // 5. name second
  var name = K.text("vidsmith", 192, PAPER, 892, 540, K.BOLD, 5.8, 10, "l", -15);
  K.letters(name, 5.85, .7);
  var tag = K.text("Motion videos, built by an AI agent", 45, GREY, 901, 621, K.FONT, 6.5, 10); K.rise(tag, 6.5, 24);

  // 6. the timeline: keyframes pop as the playhead passes, then hold
  var rail = K.rect(5.9, 10, 960, 720, 1560, 3, 0, [.23, .23, .26]); sc(rail, [[5.9, [0, 100]], [6.5, [100, 100]]]);
  var dx = [360, 840, 1050, 1530];
  for (var d = 0; d < 4; d++) {
    var t = 6.5 + 1.3 * (dx[d] - 180) / 1560;
    var k = K.rect(t, 10, dx[d], 720, 18, 18, 0, PAPER); K.tr(k, "ADBE Rotate Z").setValue(45);
    sc(k, [[t, [0, 0]], [t + .15, [140, 140]], [t + .3, [100, 100]]]);
  }
  var head = K.rect(6.5, 10, 180, 720, 5, 66, 0, BLUE); at(head, [[6.5, [180, 720]], [7.8, [1200, 720]]]);
  var url = K.text("github.com/kabirmago/vidsmith", 34, GREY, 960, 960, K.FONT, 7.6, 10, "c", 10); K.rise(url, 7.6, 20);
})();
