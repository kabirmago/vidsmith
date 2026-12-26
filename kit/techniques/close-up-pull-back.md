# Close-up, then pull back

Icons turn in a dashed ring; cut to a stroke so large it fills the frame; the view rides along it to a big dot, then snaps back in 0.2 s to show it was the logo all along. The camera is a parent null: its anchor follows the path, its scale does the zoom.

![close-up-pull-back preview](../../assets/techniques/close-up-pull-back.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
K.comp("close-up-pull-back", 5);
var CREAM = [.98, .94, .84], ORANGE = [.95, .48, .12];
K.solid([.09, .07, .06], "bg", 0, 5);
var ring = K.rect(0, 1.2, 960, 540, 520, 520, 260, null, CREAM, 4);
var dash = ring.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Graphic - Stroke").property("ADBE Vector Stroke Dashes");
dash.addProperty("ADBE Vector Stroke Dash 1").setValue(18);
var spin = K.hub(960, 540);
for (var i = 0; i < 5; i++) {
  var a = i / 5 * Math.PI * 2;
  var icon = K.rect(0, 1.2, 960 + 260 * Math.cos(a), 540 + 260 * Math.sin(a), 90, 90, 24, ORANGE);
  icon.parent = spin;
}
K.keys(K.tr(spin, "ADBE Rotate Z"), [[0, 0], [1.2, 110]], true);
var V = [[-80,70],[10,-20],[-5,-110],[-35,-45],[-12,80],[45,62]];
var I = [[0,0],[-22,24],[24,0],[0,-32],[-26,0],[-12,14]];
var O = [[34,-16],[24,-28],[-24,0],[0,40],[22,0],[0,0]];
var cam = K.hub(960, 540);
var l = K.path(1.2, 5, 960, 540, V, CREAM, 24, I, O); l.parent = cam; K.tr(l, "ADBE Position").setValue([0, 0]);
var dot = K.rect(1.2, 5, 960, 540, 28, 28, 14, ORANGE); dot.parent = cam; K.tr(dot, "ADBE Position").setValue([82, 74]);
K.keys(K.tr(cam, "ADBE Anchor Point"), [[1.2, [-35, 25]], [1.7, [10, -20]], [2.1, [-5, -110]], [2.6, [-30, -15]], [3.3, [82, 74]], [3.5, [0, -15]]]);
K.keys(K.tr(cam, "ADBE Scale"), [[1.2, [1800, 1800]], [3.3, [1800, 1800]], [3.5, [170, 170]]]);
K.c.motionBlur = true; l.motionBlur = true; dot.motionBlur = true;
```
