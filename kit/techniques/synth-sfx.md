# Synthesized whoosh and boom (ffmpeg)

Free fallback when you want no credits spent or the sound-effect queue is busy.

![synth-sfx preview](../../assets/techniques/synth-sfx.gif)

```bash
# whoosh: filtered pink noise that swells and fades
ffmpeg -y -f lavfi -i "anoisesrc=color=pink:duration=0.6:amplitude=0.6" \
  -af "bandpass=f=900:width_type=o:w=2,afade=t=in:d=0.35:curve=exp,afade=t=out:st=0.35:d=0.25" whoosh.wav

# boom: low sine with a long tail
ffmpeg -y -f lavfi -i "sine=frequency=48:duration=1.6" \
  -af "afade=t=in:d=0.01,afade=t=out:st=0.05:d=1.55:curve=exp,volume=4" boom.wav
```

Place them with `K.sound(path, time, db)`: the whoosh starts about 0.3 s before a cut, the boom on it.
