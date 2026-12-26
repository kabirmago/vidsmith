# Button flood transition

A pressed button stretches into a flat colour that wipes the whole screen; the next shot appears under a short fade of that colour.

![button-flood preview](../../assets/techniques/button-flood.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
K.comp("button-flood", 4);
K.solid(K.PAPER, "before", 0, 1.6);
K.solid([.3, .5, .4], "after", 1.6, 4);
var go = K.rect(0, 1.65, 715, 760, 550, 104, 26, K.INK);
K.press(go, .9);
K.keys(K.tr(go, "ADBE Position"), [[1.05, [715, 760]], [1.45, [960, 540]]]);
K.keys(K.tr(go, "ADBE Scale"), [[1.05, [100, 100]], [1.45, [420, 1150]]]);
var fl = K.solid(K.INK, "flip", 1.6, 1.95);
K.keys(K.tr(fl, "ADBE Opacity"), [[1.6, 100], [1.95, 0]]);
```
