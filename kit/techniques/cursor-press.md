# Cursor and press

A drawn cursor travels to a button and the button dips on the click. Land the cursor just before the press.

![cursor-press preview](../../assets/techniques/cursor-press.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
K.comp("cursor-press", 3);
K.solid(K.PAPER, "bg", 0, 3);
var btn = K.rect(0, 3, 960, 540, 360, 104, 26, K.ACCENT);
K.cursor(.3, 3, [[.3, [1600, 950]], [1.3, [1000, 550]]]);
K.press(btn, 1.45);
```
