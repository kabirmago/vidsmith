# Product becomes the logo (focus frame)

A busy product view narrows to one point: brackets swing in and spin, the panel rounds into a circle and shrinks to a dot, the brackets snap round it, then the name arrives. Says: messy data, focused.

![focus-frame preview](../../assets/techniques/focus-frame.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
K.comp("focus-frame", 5);
var GREEN = [.2, .85, .45], DARK = [.03, .14, .09];
K.solid(DARK, "dark", 0, 5);
var pale = K.solid([.92, .93, .92], "pale", 1.9, 5);
K.keys(K.tr(pale, "ADBE Opacity"), [[1.9, 0], [2.2, 100]]);
var hub = K.hub(960, 540);
var card = K.rect(0, 5, 960, 540, 820, 520, 8, K.WHITE, GREEN, 3); card.parent = hub;
var rc = K.rectPath(card);
K.keys(rc.property("ADBE Vector Rect Size"), [[.9, [820, 520]], [1.5, [520, 520]]]);
K.keys(rc.property("ADBE Vector Rect Roundness"), [[.9, 8], [1.5, 260]]);
K.keys(K.tr(card, "ADBE Scale"), [[1.5, [100, 100]], [2.2, [18, 18]]]);
K.keys(card.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color"),
  [[1.7, K.WHITE], [2.1, GREEN]]);
for (var r = 0; r < 6; r++) for (var q = 0; q < 4; q++) { // table cells
  var cell = K.rect(0, 1.3, 690 + q * 180, 365 + r * 70, 150, 34, 6, GREEN);
  K.keys(K.tr(cell, "ADBE Opacity"), [[0, 25 + ((r + q * 2) % 4) * 20], [.9, 70], [1.25, 0]]);
}
for (var i = 0; i < 4; i++) { // one corner bracket, turned four ways
  var br = K.path(.3, 5, 960, 540, [[-300, -170], [-300, -300], [-170, -300]], i % 2 ? K.INK : GREEN, 34,
    [[0, 0], [0, 70], [0, 0]], [[0, -70], [0, 0], [0, 0]]);
  br.parent = hub;
  K.keys(K.tr(br, "ADBE Rotate Z"), [[.3, i * 90 - 200], [1.2, i * 90], [2.3, i * 90 + 360]]);
  K.keys(K.tr(br, "ADBE Scale"), [[.3, [240, 240]], [1.2, [115, 115]], [1.5, [115, 115]], [2.3, [26, 26]]]);
}
K.keys(K.tr(hub, "ADBE Position"), [[2.6, [960, 540]], [3.1, [640, 540]]]);
var name = K.text("Dotframe", 150, K.INK, 790, 570, K.BOLD, 2.8, 5, "l", -20);
K.letters(name, 2.9, .7);
var wide = name.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
var amount = wide.property("ADBE Text Animator Properties").addProperty("ADBE Text Tracking Amount");
var all = wide.property("ADBE Text Selectors").addProperty("ADBE Text Selector"); // selects every letter
K.keys(amount, [[2.9, 45], [3.9, 0]]);
K.rise(K.text("by Example Studio", 30, [.4, .42, .4], 798, 630, K.FONT, 2.8, 5), 3.7, 12);
```
