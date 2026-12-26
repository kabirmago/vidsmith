# Workflow: script → audio → build → render → check

Work in your own folder under `projects/` (ignored by git), with `art/`, `src/`, `audio/` inside.

## 1. Script

- Decide length, format and the one idea. Write a beat sheet: time, what is on screen, voiceover line, sound.
- Collect real material first: product captures, footage you may use, official logo files, the brand's type (or the closest licensed match).
- Research references ([references/](../references/README.md)) before designing.

## 2. Audio

- Voiceover: generate **one take** of the whole script, then cut it into lines using the word timestamps the tool returns.
  `ffmpeg -i take.mp3 -ss 1.20 -to 3.02 audio/vo2.wav`
- Music: one track of the film's length. Sound effects: a few short ones.
- Costs we measured: about 17 s of voiceover = 271 credits, 31 s of music = 465, a short sound effect = 3 to 7. Generating again charges again.
- When the free queue is busy it can refuse sound effects. Synthesize them instead ([whoosh and boom](../kit/techniques/synth-sfx.md)).

## 3. Build

One `make.jsx` that rebuilds the whole comp from nothing, so every change is an edit and a rerun. Load helpers from [`kit/lib.jsx`](../kit/lib.jsx). Save the project from the script.

`DoScriptFile` hides errors, so run through a wrapper that reports them as a project folder name. `run.jsx`:

```javascript
try { $.evalFile(File($.fileName).parent.fsName + "/make.jsx"); app.project.items.addFolder("DONE"); }
catch (e) { app.project.items.addFolder("ERR L" + e.line + " " + e.message); }
```

macOS (change the year to yours):

```bash
osascript -e "tell application \"Adobe After Effects 2027\" to DoScriptFile \"$PWD/run.jsx\""
```

Then look for `DONE` or `ERR …` in the project panel (or ask the agent to read it with the MCP). If your script closes or replaces the open project, save that first.

## 4. Render

Quote paths, since the app folder has spaces. List your output module templates in After Effects if this one is missing.

```bash
rm -f raw.mp4
nice -n 10 "/Applications/Adobe After Effects 2027/aerender" \
  -project "$PWD/spec.aep" -comp Spec \
  -OMtemplate "H.264 - Match Render Settings - 15 Mbps" \
  -output "$PWD/raw.mp4" > render.log 2>&1
```

## 5. Check

Make a contact sheet and **look at it**: text alignment, overlaps, blank frames, wrong footage.

```bash
ffmpeg -v error -y -i raw.mp4 -vf "fps=1.6,scale=320:180,tile=5x10:padding=4:color=red" -frames:v 1 sheet.jpg
```

That covers about 31 s; raise the tile rows for longer films. Check fast transitions with single frames (`ffmpeg -ss 3.3 -i raw.mp4 -frames:v 1 f.png`), and listen once with sound.
