# A lamp reveals it

A hanging lamp lights a line of text, swings away and smears the words, then its beam lands on the logo, which sharpens from a gold blur and cools to white before the lamp leaves.

![lamp-reveal preview](../../assets/techniques/lamp-reveal.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
K.comp("lamp-reveal", 5);
var GOLD = [1, .76, .3];
K.solid([.05, .04, .04], "room", 0, 5);
var lamp = K.hub(960, -40);
var beam = K.poly(0, 5, 960, -40, [[-60, 300], [60, 300], [620, 1250], [-620, 1250]], GOLD);
K.tr(beam, "ADBE Opacity").setValue(22);
K.fx(beam, "ADBE Gaussian Blur 2").property("ADBE Gaussian Blur 2-0001").setValue(90);
var wire = K.path(0, 5, 960, -40, [[0, 0], [0, 240]], [.6, .6, .6], 4);
var shade = K.poly(0, 5, 960, -40, [[-40, 230], [40, 230], [90, 310], [-90, 310]], [.75, .72, .66]);
var parts = [beam, wire, shade];
for (var i = 0; i < 3; i++) { parts[i].parent = lamp; K.tr(parts[i], "ADBE Position").setValue([0, 0]); }
K.keys(K.tr(lamp, "ADBE Rotate Z"), [[0, 0], [1.2, 0], [1.8, 38], [2.5, 0], [4, 0], [4.7, -75]]);
var line = K.text("something bright is coming", 70, K.WHITE, 960, 680, K.FONT, 0, 2, "c");
var smear = K.fx(line, "ADBE Motion Blur");
smear.property("ADBE Motion Blur-0001").setValue(90);
K.keys(smear.property("ADBE Motion Blur-0002"), [[1.3, 0], [1.8, 250]]);
K.keys(K.tr(line, "ADBE Opacity"), [[1.35, 100], [1.8, 0]]);
var logo = K.text("lumo", 260, K.WHITE, 960, 740, K.BOLD, 2, 5, "c", -30);
var tint = K.fx(logo, "ADBE Fill").property("ADBE Fill-0002");
K.keys(tint, [[2.9, GOLD], [3.6, K.WHITE]]);
K.keys(K.fx(logo, "ADBE Gaussian Blur 2").property("ADBE Gaussian Blur 2-0001"), [[2.1, 80], [2.9, 0]]);
K.keys(K.tr(logo, "ADBE Opacity"), [[2.1, 0], [2.6, 100]]);
```
