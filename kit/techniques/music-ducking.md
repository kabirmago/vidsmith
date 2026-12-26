# Music ducking under voiceover

Keyframe the music down just before each line and back up after it, then fade out at the end. If two lines sit close together, skip the lift between them so keys do not overlap.

![music-ducking preview](../../assets/techniques/music-ducking.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
var MUSIC = "/path/to/music.wav"; // edit these
var VO = [["/path/to/vo1.wav", .5, 1.2], ["/path/to/vo2.wav", 3.5, 1.8]]; // file, start, length
K.comp("ducking", 8);
var mu = K.sound(MUSIC, 0, -9), k = [];
for (var i = 0; i < VO.length; i++) {
  var at = VO[i][1], len = VO[i][2];
  K.sound(VO[i][0], at, 3);
  k.push([at - .2, [-9, -9]], [at, [-15, -15]], [at + len, [-15, -15]], [at + len + .25, [-9, -9]]);
}
k.push([7, [-9, -9]], [7.95, [-42, -42]]);
K.keys(mu.property("ADBE Audio Group").property("ADBE Audio Levels"), k, true);
```
