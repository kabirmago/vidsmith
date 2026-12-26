# Cursor becomes the object

An editor closes in on its own text cursor. The cursor blinks alone for a moment, then widens and turns into the next scene's main object while diamonds burst out behind it. Good for "I used to do this, now I do that".

![cursor-becomes-object preview](../../assets/techniques/cursor-becomes-object.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
K.comp("cursor-becomes-object", 4.5);
var AMBER = [1, .66, .2], BROWN = [.25, .12, .05], CREAM = [1, .86, .7], ORANGE = [1, .36, .12], BLUE = [.1, .2, .62], GEM = [.3, .52, 1];
K.solid(BROWN, "old world", 0, 4.5);
var pane = K.rect(0, 2.7, 960, 540, 900, 440, 14, [.1, .05, .03], AMBER, 2);
K.keys(K.rectPath(pane).property("ADBE Vector Rect Size"), [[1.3, [900, 440]], [1.8, [100, 140]]]);
K.keys(K.tr(pane, "ADBE Opacity"), [[2.3, 100], [2.6, 0]]);
var lines = ["const me = {", "  job: \"the old one\"", "};"];
for (var i = 0; i < 3; i++) {
  var l = K.text(lines[i], 44, CREAM, 560, 420 + i * 70, "Menlo-Regular", 0, 1.7);
  K.typeOn(l, lines[i], .1 + i * .3, 45);
  K.keys(K.tr(l, "ADBE Opacity"), [[1.3, 100], [1.55, 0]]);
}
var burst = [ORANGE, CREAM, BLUE];
for (var j = 0; j < 3; j++) { // the last one stays as the new background
  var d = K.rect(2.7, 4.5, 960, 540, 200, 200, 0, burst[j]);
  K.tr(d, "ADBE Rotate Z").setValue(45);
  K.keys(K.tr(d, "ADBE Scale"), [[2.7 + j * .12, [0, 0]], [3.25 + j * .12, [1150, 1150]]]);
}
var c = K.rect(0, 4.5, 960, 540, 8, 54, 2, AMBER), path = K.rectPath(c);
K.keys(K.tr(c, "ADBE Position"), [[1.3, [640, 544]], [1.8, [960, 540]]]);
K.tr(c, "ADBE Opacity").expression = "time > 1.8 && time < 2.3 ? (Math.floor(time * 8) % 2 ? 0 : 100) : 100";
K.keys(path.property("ADBE Vector Rect Size"), [[2.35, [8, 54]], [2.9, [230, 230]]]);
K.keys(path.property("ADBE Vector Rect Roundness"), [[2.35, 2], [2.9, 34]]);
K.keys(K.tr(c, "ADBE Rotate Z"), [[2.35, 0], [2.9, 45]]);
K.keys(c.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color"),
  [[2.35, AMBER], [2.8, GEM]]);
K.rise(K.text("Then it", 110, K.WHITE, 700, 578, K.BOLD, 3.2, 4.5, "r"), 3.2, 30);
K.rise(K.text("clicked", 110, CREAM, 1220, 578, K.BOLD, 3.2, 4.5, "l"), 3.45, 30);
```
