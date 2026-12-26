# Rise-in text

Text slides up a few dozen pixels while fading in. Stagger lines by 0.2 to 1 s.

![rise-in-text preview](../../assets/techniques/rise-in-text.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
K.comp("rise-in", 3);
K.solid(K.BLACK, "bg", 0, 3);
K.rise(K.text("FIRST LINE.", 170, K.WHITE, 960, 500, K.BOLD, 0, 3, "c", -35), .2, 40);
K.rise(K.text("SECOND LINE.", 170, K.ACCENT, 960, 690, K.BOLD, 0, 3, "c", -35), 1.1, 40);
```
