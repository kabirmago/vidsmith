# Lower-third product title

A large product name with a small tracked descriptor and a hairline, over a blurred dark scrim so it reads on any footage.

![lower-third preview](../../assets/techniques/lower-third.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
K.comp("lower-third", 4);
K.solid([.35, .4, .45], "footage stand-in", 0, 4);
var scrim = K.rect(0, 4, 960, 1000, 2100, 420, 0, K.BLACK);
K.tr(scrim, "ADBE Opacity").setValue(42);
var blur = scrim.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2");
blur.property("ADBE Gaussian Blur 2-0001").setValue(280);
K.rise(K.text("PRODUCT", 190, K.WHITE, 96, 940, K.BOLD, 0, 4, "l", -35), .1, 60);
K.rise(K.text("WHAT IT IS IN FOUR WORDS", 30, K.WHITE, 104, 1008, K.FONT, 0, 4, "l", 140), .3);
var line = K.rect(0, 4, 960, 1040, 1728, 2, 0, K.WHITE);
K.tr(line, "ADBE Opacity").setValue(40);
```
