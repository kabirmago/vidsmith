# Button becomes the world

A small button grows until it fills the frame, covers a scene change, then shrinks into an object in the next shot. Change the scene while the frame is fully covered. Keep the button layer on top.

![button-world preview](../../assets/techniques/button-world.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
K.comp("button-world", 5);
K.solid(K.PAPER, "before", 0, 2.2);
K.solid(K.INK, "after", 2.2, 5);
var b = K.rect(0, 5, 1400, 700, 80, 80, 20, K.ACCENT);
K.keys(K.rectPath(b).property("ADBE Vector Rect Roundness"), [[1, 20], [1.25, 40]]);
K.keys(K.tr(b, "ADBE Position"), [[1.1, [1400, 700]], [1.45, [960, 540]], [1.8, [960, 540]], [2.6, [1500, 300]]]);
K.keys(K.tr(b, "ADBE Scale"), [[1.1, [100, 100]], [1.45, [150, 150]], [1.8, [3000, 3000]], [2.2, [3000, 3000]], [2.6, [180, 180]]]);
```
