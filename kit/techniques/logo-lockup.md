# Logo lockup reveal

Two marks rise in on black with a thin divider and a disclaimer line. Use official logo files that you have permission to use, and never redraw them. For unofficial work, say so on screen.

![logo-lockup preview](../../assets/techniques/logo-lockup.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
var LEFT = "/path/to/logo-a.png", RIGHT = "/path/to/logo-b.png"; // edit these
K.comp("lockup", 4);
K.solid(K.BLACK, "end", 0, 4);
K.rise(K.image(LEFT, 0, 4, 560, 520, 560), .05, 30);
var x = K.rect(.2, 4, 960, 524, 3, 110, 0, K.WHITE);
K.tr(x, "ADBE Opacity").setValue(45);
K.rise(K.image(RIGHT, 0, 4, 1360, 524, 600), .2, 30);
K.rise(K.text("Unofficial spec. Not affiliated with or endorsed by the brands shown.", 24, [.6, .6, .6], 960, 1000, K.FONT, 0, 4, "c", 10), .4, 10);
```
