# Lessons

## Creative

- **A brand ad must look like the brand.** Real product, real footage, official logo files, matching type. Our abstract-metaphor ad was rejected.
- **References are inspiration, not a copy target.**

## ExtendScript and After Effects

- Nested ternaries are evaluated wrongly. Parenthesise them or use `if`. Ours silently right-aligned centred text.
- Set `inPoint` before `outPoint`.
- Temporal ease needs 1, 2 or 3 entries depending on the property: try each (`K.ease`).
- `DoScriptFile` hides errors. Wrap the build and report the error as a project folder name ([workflow](workflow/README.md#3-build)).

## Tools

- Some ffmpeg builds lack `drawtext`. Make text in After Effects.
- Verify renders with a contact sheet of frames. A script that ran is not a video that looks right.
- Sound-effect generation can be refused when the free queue is busy.
- Generating again charges again: get the script final before the voiceover.
