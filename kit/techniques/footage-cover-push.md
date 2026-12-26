# Footage cover-scale, slow push, in-points

Scale any clip to fill 16:9, push in slowly, and choose which second of the source to start from. The same file can be cut several times with different in-points. Set the two paths to your own clips.

![footage-cover-push preview](../../assets/techniques/footage-cover-push.gif)

```javascript
$.evalFile(File($.fileName).parent.parent.fsName + "/lib.jsx");
var A = "/path/to/your/clipA.mp4", B = "/path/to/your/clipB.mp4"; // edit these
K.comp("footage", 4);
K.clip(A, 0, 2, 3.0, 1.0, 1.1);   // show source from 3.0 s
K.clip(B, 2, 4, 0.5, 1.05, 1.15);
```
