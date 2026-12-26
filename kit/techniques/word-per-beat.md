# Word-per-beat montage

One huge word per beat over fast cuts, each settling from slightly oversized. Put cuts and words on the music.

![word-per-beat preview](../../assets/techniques/word-per-beat.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
K.comp("word-per-beat", 3);
var cols = [[.2, .3, .4], [.4, .3, .2], [.2, .35, .25]], words = ["ONE", "TWO", "THREE"];
for (var i = 0; i < 3; i++) {
  var a = i * .9, b = a + .9;
  K.solid(cols[i], "shot " + i, a, b); // replace with K.clip(...)
  var t = K.text(words[i], 330, K.WHITE, 960, 660, K.BOLD, a, b, "c", -35);
  K.keys(K.tr(t, "ADBE Scale"), [[a, [116, 116]], [a + .25, [100, 100]]]);
}
```
