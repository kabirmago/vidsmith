# Pieces click together

Opening words blur away, two outline pieces arrive tilted and apart, then turn and slide into one rounded square. The name types on as the background goes dark, and the lockup settles smaller.

![click-together preview](../../assets/techniques/click-together.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
K.comp("click-together", 4);
var BLUE = [.18, .42, .95], NAVY = [.04, .07, .2];
K.solid([.96, .95, .91], "cream", 0, 4);
var glow = K.solid([.7, .8, 1], "glow", 0, 4), oval = new Shape(); // soft blue patch: a feathered mask
oval.vertices = [[1250, 60], [1620, 380], [1250, 700], [880, 380]];
oval.inTangents = [[-200, 0], [0, -180], [200, 0], [0, 180]];
oval.outTangents = [[200, 0], [0, 180], [-200, 0], [0, -180]]; oval.closed = true;
var mask = glow.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
mask.property("ADBE Mask Shape").setValue(oval);
mask.property("ADBE Mask Feather").setValue([400, 400]);
var intro = K.text("scattered ideas", 90, NAVY, 960, 570, K.BOLD, 0, 1, "c");
K.keys(K.fx(intro, "ADBE Gaussian Blur 2").property("ADBE Gaussian Blur 2-0001"), [[.5, 0], [1, 90]]);
K.keys(K.tr(intro, "ADBE Opacity"), [[.6, 100], [1, 0]]);
var navy = K.solid(NAVY, "navy", 1.9, 4);
K.keys(K.tr(navy, "ADBE Opacity"), [[1.9, 0], [2.2, 100]]);
var hub = K.hub(960, 540);
var p = K.path(.8, 4, 960, 540, [[-110, 110], [-110, -110], [50, -110], [50, 20], [-30, 20]], BLUE, 34,
  [[0, 0], [0, 0], [0, 0], [70, 0], [0, 0]], [[0, 0], [0, 0], [70, 0], [0, 0], [0, 0]]);
var corner = K.path(.8, 4, 960, 540, [[110, -20], [110, 70], [70, 110], [-30, 110]], BLUE, 34,
  [[0, 0], [0, 0], [22, 0], [0, 0]], [[0, 0], [0, 22], [0, 0], [0, 0]]);
var parts = [[p, [-260, -90], -35], [corner, [270, 120], 40]];
for (var i = 0; i < 2; i++) {
  var l = parts[i][0]; l.parent = hub;
  K.keys(K.tr(l, "ADBE Position"), [[1.2, parts[i][1]], [1.8, [0, 0]]]);
  K.keys(K.tr(l, "ADBE Rotate Z"), [[1.2, parts[i][2]], [1.8, 0]]);
  K.keys(K.tr(l, "ADBE Opacity"), [[.8, 0], [1.2, 100]]);
}
K.keys(K.tr(hub, "ADBE Position"), [[1.95, [960, 540]], [2.35, [560, 540]]]);
var one = K.text("Tile", 160, K.WHITE, 1420, 595, K.BOLD, 2, 4, "r");
var two = K.text("works", 160, BLUE, 1426, 595, K.BOLD, 2, 4, "l");
K.letters(one, 2.3, .3); K.letters(two, 2.6, .35);
one.parent = hub; two.parent = hub;
K.keys(K.tr(hub, "ADBE Scale"), [[3.1, [100, 100]], [3.6, [80, 80]]]);
K.keys(K.tr(hub, "ADBE Position"), [[3.1, [560, 540]], [3.6, [640, 540]]]);
```
