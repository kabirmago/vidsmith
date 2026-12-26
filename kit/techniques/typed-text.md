# Typed text

An expression reveals one character at a time. Good for prompts and replies. Keep strings to one line each.

![typed-text preview](../../assets/techniques/typed-text.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
K.comp("typed-text", 4);
K.solid(K.PAPER, "bg", 0, 4);
var s = "What should we make today?";
K.typeOn(K.text(s, 54, K.INK, 440, 540, K.FONT, 0, 4), s, .4, 24);
```
