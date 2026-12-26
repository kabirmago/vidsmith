# ElevenLabs + After Effects agent stack

How to make ads and motion videos with an AI coding agent (Claude Code), Adobe After Effects and ElevenLabs. You describe the film; the agent writes the script, generates the audio, builds the comp, renders it and checks the frames.

## The stack

| Piece | Job |
|---|---|
| Claude Code | Plans, writes ExtendScript, runs the tools, checks its own work |
| After Effects MCP | Lets the agent inspect the open project and capture frames |
| ElevenLabs MCP | Voiceover, music, sound effects |
| ffmpeg | Cuts audio, synthesizes simple effects, makes contact sheets |
| Refero (optional) | Design and brand-style research |

## Get started

Clone this repo, open it with your agent and say: **"Install the `setup` folder for me."**

## Map

| Folder | What is in it |
|---|---|
| [`setup/`](setup/README.md) | Install guide, written for an agent to follow |
| [`workflow/`](workflow/README.md) | Script → audio → build → render → check |
| [`kit/lib.jsx`](kit/lib.jsx) | Shared ExtendScript helpers |
| [`kit/techniques/`](kit/techniques/README.md) | One file per motion trick, each with a snippet |
| [`references/`](references/README.md) | What we learned from other films, and design research |
| [`lessons.md`](lessons.md) | Mistakes we made so you don't |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | How to add a reference or technique |

## Status

The workflow has been run on macOS with After Effects 2027. Windows is untested. No media, fonts or brand assets are included: bring your own, and check you have the right to use them.

This project is not affiliated with or endorsed by Adobe, Anthropic, ElevenLabs, Refero or any brand named here.
