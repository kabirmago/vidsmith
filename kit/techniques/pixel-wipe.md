# Pixel wipe

Square pixels sweep across in one bright colour, hide the scene change, then clear in the same direction. Each strip is a masked solid with Block Dissolve, so the edge stays ragged. Change the scene only while every strip is solid.

![pixel-wipe preview](../../assets/techniques/pixel-wipe.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
K.comp("pixel-wipe", 3.5);
var LIME = [.83, 1, .3], N = 16, STEP = .035, LEN = .28, IN = .9, SWAP = 1.75;
K.solid([.1, .2, .62], "before", 0, SWAP);
K.text("Before", 230, K.WHITE, 960, 620, K.BOLD, 0, SWAP, "c", -30);
K.solid([.1, .27, .2], "after", SWAP, 3.5);
K.text("After", 230, K.WHITE, 960, 620, K.BOLD, SWAP, 3.5, "c", -30);
for (var i = 0; i < N; i++) {
  var s = K.solid(LIME, "strip " + i, IN, 3.5), w = K.W / N, box = new Shape();
  box.vertices = [[i * w, 0], [(i + 1) * w, 0], [(i + 1) * w, K.H], [i * w, K.H]]; box.closed = true;
  s.property("ADBE Mask Parade").addProperty("ADBE Mask Atom").property("ADBE Mask Shape").setValue(box);
  var fx = K.fx(s, "ADBE Block Dissolve");
  fx.property("ADBE Block Dissolve-0002").setValue(40); // block width
  fx.property("ADBE Block Dissolve-0003").setValue(40); // block height
  fx.property("ADBE Block Dissolve-0005").setValue(0);  // hard edges
  var a = IN + i * STEP, b = SWAP + .05 + i * STEP;
  K.keys(fx.property("ADBE Block Dissolve-0001"), [[a, 100], [a + LEN, 0], [b, 0], [b + LEN, 100]], true);
}
```
