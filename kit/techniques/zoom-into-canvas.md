# Zoom into the canvas

A blank canvas inside an app window fills with a picture, then the camera pushes in until that picture is the whole frame. The next scene is its own comp placed inside the window, so there is no cut: it is already playing when it fills the screen.

![zoom-into-canvas preview](../../assets/techniques/zoom-into-canvas.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
// the next scene, in its own comp
var scene = K.comp("zoom-scene", 4.5);
K.solid([.08, .2, .1], "scene bg", 0, 4.5);
var sun = K.rect(0, 4.5, 1350, 330, 900, 900, 450, [.38, .5, .1]);
var soft = K.fx(sun, "ADBE Gaussian Blur 2");
soft.property("ADBE Gaussian Blur 2-0001").setValue(200);
soft.property("ADBE Gaussian Blur 2-0003").setValue(0); // Repeat Edge Pixels off, or the blur is cut off square
K.keys(K.tr(sun, "ADBE Position"), [[0, [1450, 280]], [4.5, [1200, 400]]], true);
K.rise(K.text("The next scene", 170, K.WHITE, 960, 600, K.BOLD, 2.8, 4.5, "c", -30), 2.8, 50);
// the window around it
K.comp("zoom-into-canvas", 4.5);
var PANEL = [.13, .13, .15], LINE = [.24, .24, .28];
K.solid([.88, .9, .95], "desk", 0, 4.5);
var cam = K.hub(1010, 500);
function add(l, x, y) { l.parent = cam; K.tr(l, "ADBE Position").setValue([x, y]); return l; }
add(K.rect(0, 4.5, 960, 540, 1240, 760, 18, PANEL, LINE, 3), -50, 40);
add(K.rect(0, 4.5, 960, 540, 260, 640, 8, [.17, .17, .2]), -520, 60);
add(K.rect(0, 4.5, 960, 540, 200, 640, 8, [.17, .17, .2]), 450, 60);
add(K.rect(0, 4.5, 960, 540, 720, 180, 8, [.17, .17, .2]), -20, 290);
for (var i = 0; i < 3; i++) add(K.rect(0, 4.5, 960, 540, 16, 16, 8, [[1, .37, .34], [1, .74, .18], [.16, .79, .25]][i]), -640 + i * 26, -315);
add(K.rect(0, 4.5, 960, 540, 640, 360, 0, K.WHITE), 0, 0); // blank canvas
var pic = K.span(K.c.layers.add(scene), 0, 4.5); add(pic, 0, 0);
K.tr(pic, "ADBE Scale").setValue([100 / 3, 100 / 3]); // 640 of 1920
var fx = K.fx(pic, "ADBE Block Dissolve");
fx.property("ADBE Block Dissolve-0002").setValue(80);
fx.property("ADBE Block Dissolve-0003").setValue(80);
fx.property("ADBE Block Dissolve-0005").setValue(0);
K.keys(fx.property("ADBE Block Dissolve-0001"), [[.9, 100], [1.5, 0]], true);
K.keys(K.tr(cam, "ADBE Position"), [[1.7, [1010, 500]], [2.6, [960, 540]]]);
K.keys(K.tr(cam, "ADBE Scale"), [[1.7, [100, 100]], [2.6, [300.5, 300.5]]]);
```
