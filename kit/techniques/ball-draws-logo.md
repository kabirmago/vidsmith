# A ball draws the logo

A shiny ball loops and leaves a soft trail, shrinking as if it were ink. The trail closes into the mark, the background flips dark, the mark turns pale and sharp, and the name takes its place beside it.

![ball-draws-logo preview](../../assets/techniques/ball-draws-logo.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
K.comp("ball-draws-logo", 5);
var PURPLE = [.55, .35, .95], PALE = [.9, .88, 1];
K.solid([.96, .94, .89], "cream", 0, 5);
var deep = K.solid([.05, .08, .3], "deep", 2.7, 5);
K.keys(K.tr(deep, "ADBE Opacity"), [[2.7, 0], [3, 100]]);
var word = K.text("plan  note  share", 80, K.INK, 960, 420, K.BOLD, 0, 1, "c");
K.keys(K.tr(word, "ADBE Opacity"), [[.4, 100], [.9, 0]]);
// infinity-like path through nine points
var V = [[0,0],[170,-110],[300,0],[170,110],[0,0],[-170,-110],[-300,0],[-170,110],[0,0]];
var I = [[0,0],[-70,0],[0,-60],[70,0],[70,60],[70,0],[0,-60],[-70,0],[-70,60]];
var O = [[70,-60],[70,0],[0,60],[-70,0],[-70,-60],[-70,0],[0,60],[70,0],[0,0]];
var hub = K.hub(960, 540);
var trail = K.path(.9, 5, 960, 540, V, PURPLE, 46, I, O); trail.parent = hub; K.tr(trail, "ADBE Position").setValue([0, 0]);
var draw = K.trimEnd(trail);
var ball = K.rect(0, 2.6, 960, 540, 110, 110, 55, PURPLE);
var shine = K.rect(0, 2.6, 942, 522, 30, 30, 15, K.WHITE); shine.parent = ball;
// arc length of each segment, so ball and trail stay together
var len = [], total = 0;
for (var s = 0; s < 8; s++) {
  var p0 = V[s], p3 = V[s + 1], p1 = [p0[0] + O[s][0], p0[1] + O[s][1]], p2 = [p3[0] + I[s + 1][0], p3[1] + I[s + 1][1]], last = p0, d = 0;
  for (var k = 1; k <= 20; k++) {
    var u = k / 20, m = 1 - u, pt = [];
    for (var n = 0; n < 2; n++) pt[n] = m*m*m*p0[n] + 3*m*m*u*p1[n] + 3*m*u*u*p2[n] + u*u*u*p3[n];
    d += Math.sqrt(Math.pow(pt[0] - last[0], 2) + Math.pow(pt[1] - last[1], 2)); last = pt;
  }
  len.push(d); total += d;
}
var pos = K.tr(ball, "ADBE Position"), done = 0;
for (var v = 0; v < 9; v++) {
  var t = .9 + 1.6 * done / total;
  pos.setValueAtTime(t, [960 + V[v][0], 540 + V[v][1]]); draw.setValueAtTime(t, 100 * done / total);
  if (v < 8) done += len[v];
}
for (var j = 1; j <= 9; j++) pos.setSpatialTangentsAtKey(j, [I[j - 1][0], I[j - 1][1], 0], [O[j - 1][0], O[j - 1][1], 0]); // needs x, y, z
K.keys(K.tr(ball, "ADBE Scale"), [[.9, [100, 100]], [2.5, [25, 25]]], true);
var soft = K.fx(trail, "ADBE Gaussian Blur 2").property("ADBE Gaussian Blur 2-0001");
K.keys(soft, [[2.6, 25], [3, 0]]);
var stroke = trail.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Graphic - Stroke");
K.keys(stroke.property("ADBE Vector Stroke Color"), [[2.7, PURPLE], [3, PALE]]);
var name = K.text("Loopwise", 120, PALE, 960, 790, K.BOLD, 3.1, 5, "c");
K.rise(name, 3.1, 30);
K.keys(K.tr(hub, "ADBE Position"), [[3.8, [960, 540]], [4.3, [640, 540]]]);
K.keys(K.tr(hub, "ADBE Scale"), [[3.8, [100, 100]], [4.3, [55, 55]]]);
K.keys(K.tr(name, "ADBE Position"), [[3.8, [960, 790]], [4.3, [1170, 580]]]);
```
