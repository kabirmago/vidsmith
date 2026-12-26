// The demo: watch the ad build itself. A request is typed, an editor opens, the video assembles
// layer by layer, then the preview grows to fill the screen. Built only with the repo's kit.
$.evalFile(File($.fileName).parent.parent.fsName + "/kit/lib.jsx");
(function () {
  var BG = [.063, .063, .078], PANEL = [.102, .102, .125], EDGE = [.18, .18, .22], PAPER = [.969, .965, .949],
      BLUE = [.357, .486, .98], GREY = [.55, .55, .58], SOFT = [.82, .82, .84], D = 15, MONO = "Menlo-Regular";
  function at(l, list) { K.keys(K.tr(l, "ADBE Position"), list); }
  function sc(l, list) { K.keys(K.tr(l, "ADBE Scale"), list); }
  function op(l, list) { K.keys(K.tr(l, "ADBE Opacity"), list); }
  function pop(l, t) { sc(l, [[t, [0, 0]], [t + .3, [115, 115]], [t + .5, [100, 100]]]); return l; }

  // ===== the ad being made (its own comp, shown in the preview) =====
  var card = K.comp("demo-card", D);
  K.solid([.13, .13, .16], "empty canvas", 0, D);
  var sheet = K.rect(4.7, D, 960, 540, 200, 200, 100, PAPER); sc(sheet, [[4.7, [0, 0]], [5.5, [1200, 1200]]]);
  var h1 = K.text("Say what you want.", 150, BG, 960, 520, K.BOLD, 6.0, 9.8, "c", -35); K.rise(h1, 6.0, 90);
  var h2 = K.text("Watch it get built.", 150, BLUE, 960, 700, K.BOLD, 7.3, 9.8, "c", -35); K.rise(h2, 7.3, 90);
  var burst = K.rect(9.4, D, 960, 540, 200, 200, 100, BG); sc(burst, [[9.4, [0, 0]], [10.0, [1200, 1200]]]);
  var spec = [[424.5, 84, 21, 35], [556.5, 120, 48, 65], [730.5, 168, 84, 100]], marks = [];
  for (var i = 0; i < 3; i++) {
    var t = 8.5 + i * .18, m = K.rect(t, D, spec[i][0] + 375, 250, spec[i][1], spec[i][1], spec[i][2], BLUE);
    pop(m, t);
    at(m, [[9.4, [spec[i][0] + 375, 250]], [10.1, [spec[i][0], 480]]]);
    op(m, [[9.4, 100], [10.1, spec[i][3]]]);
    marks.push(m);
  }
  var name = K.text("vidsmith", 192, PAPER, 892, 540, K.BOLD, 10.0, D, "l", -15);
  K.letters(name, 10.05, .8);
  K.rise(K.text("Motion videos, built by an AI agent", 45, GREY, 901, 621, K.FONT, 10.8, D), 10.8, 24);
  K.rise(K.text("github.com/kabirmago/vidsmith", 40, GREY, 960, 920, K.FONT, 12.8, D, "c", 10), 12.8, 20);

  // ===== the editor =====
  var main = K.comp("demo", D);
  K.solid(BG, "bg", 0, D);
  // preview and timeline slide in
  var frame = K.rect(3.2, D, 1260, 389, 1248, 706, 18, null, EDGE, 4);
  var view = main.layers.add(card); K.span(view, 3.2, D);
  at(view, [[3.2, [2600, 389]], [4.0, [1260, 389]], [11.5, [1260, 389]], [12.7, [960, 540]]]);
  sc(view, [[11.5, [64.5, 64.5]], [12.7, [100, 100]]]);
  at(frame, [[3.2, [2600, 389]], [4.0, [1260, 389]]]); op(frame, [[11.5, 100], [11.8, 0]]);
  var ui = [];
  var tl = K.rect(3.4, D, 1260, 903, 1240, 274, 18, PANEL, EDGE, 3); at(tl, [[3.4, [1260, 1300]], [4.2, [1260, 903]]]); ui.push(tl);
  // request panel: a wide prompt that becomes the side column
  var side = K.rect(.1, D, 960, 540, 1300, 190, 34, PANEL, EDGE, 3); ui.push(side);
  var path = K.rectPath(side);
  K.keys(path.property("ADBE Vector Rect Size"), [[3.0, [1300, 190]], [3.9, [560, 1000]]]);
  at(side, [[3.0, [960, 540]], [3.9, [320, 540]]]);
  var ask = "make an ad for vidsmith";
  var big = K.typeOn(K.text(ask, 60, PAPER, 560, 562, MONO, .1, 3.1), ask, .6, 14);
  K.text("\u203a", 80, BLUE, 420, 566, K.BOLD, .1, 3.1);
  var caret = K.rect(.1, 3.1, 600, 540, 20, 70, 2, BLUE);
  K.tr(caret, "ADBE Position").expression = 'var n = Math.max(0, Math.min(' + ask.length + ', Math.floor((time - .6) * 14))); [566 + n * 36.1, 540]';
  K.tr(caret, "ADBE Opacity").expression = 'time > .6 && time < 2.3 ? 100 : (Math.floor(time * 2.4) % 2 ? 0 : 100)';

  var you = K.text("\u203a " + ask, 27, PAPER, 76, 120, MONO, 3.9, D); K.rise(you, 3.9, 20); ui.push(you);

  // each step: a chat line, a timeline layer, and something new in the preview
  var steps = [[4.6, "Painting the background", "background"], [5.9, "Writing the headline", "headline"],
               [7.2, "Adding the second line", "subline"], [8.4, "Animating the logo", "logo"], [9.9, "Revealing the name", "name"]];
  function tx(s) { return 860 + (s - 4) / 7.4 * 1000; }
  for (var k = 0; k < steps.length; k++) {
    var s = steps[k][0], y = 200 + k * 78, row = 808 + k * 46;
    var dot = K.rect(s, D, 90, y - 9, 18, 18, 9, BLUE); pop(dot, s); ui.push(dot);
    var say = K.text(steps[k][1], 29, SOFT, 118, y, K.FONT, s, D); K.rise(say, s, 20); ui.push(say);
    var lab = K.text(steps[k][2], 24, GREY, 668, row + 8, MONO, s, D); K.rise(lab, s, 14); ui.push(lab);
    var x0 = tx(s), w = 1860 - x0;
    var bar = K.rect(s, D, x0, row, 0, 30, 8, BLUE);
    K.keys(K.rectPath(bar).property("ADBE Vector Rect Size"), [[s, [0, 30]], [s + .5, [w, 30]]]);
    at(bar, [[s, [x0, row]], [s + .5, [x0 + w / 2, row]]]);
    K.tr(bar, "ADBE Opacity").setValue(45); ui.push(bar);
    for (var d = 0; d < 2; d++) {
      var key = K.rect(s + d * .3, D, x0 + 14 + d * 62, row, 14, 14, 0, PAPER);
      K.tr(key, "ADBE Rotate Z").setValue(45); pop(key, s + d * .3); ui.push(key);
    }
  }
  var head = K.rect(4.2, D, 860, 900, 4, 250, 0, PAPER); at(head, [[4.2, [860, 900]], [4.6, [tx(4.6), 900]]]);
  K.keys(K.tr(head, "ADBE Position"), [[11.4, [tx(11.4), 900]]], true); ui.push(head);
  var done = K.text("\u2713 rendered", 34, BLUE, 76, 640, K.BOLD, 11.1, D); K.rise(done, 11.1, 20); ui.push(done);

  // the editor falls away and the ad takes the screen
  for (var u = 0; u < ui.length; u++) op(ui[u], [[11.5, K.tr(ui[u], "ADBE Opacity").valueAtTime(11.5, false)], [11.9, 0]]);
  view.moveToBeginning();

  var comps = [card, main];
  for (var c = 0; c < 2; c++) {
    comps[c].motionBlur = true;
    for (var n = 1; n <= comps[c].numLayers; n++) comps[c].layer(n).motionBlur = true;
  }
  caret.motionBlur = false;
  main.openInViewer();
})();
