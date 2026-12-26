<div align="center">

<a href="#readme"><img src="assets/banner.svg" alt="vidsmith" width="100%"></a>

[![After Effects](https://img.shields.io/badge/After%20Effects-tested%20on%202027-7a6ff0?style=for-the-badge)](workflow/README.md)
[![Platform](https://img.shields.io/badge/platform-macOS-333333?style=for-the-badge)](#faq)
[![Techniques](https://img.shields.io/badge/techniques-16-5b7cfa?style=for-the-badge)](#the-kit)
[![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)](LICENSE)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-2ea44f?style=for-the-badge)](CONTRIBUTING.md)

**vidsmith is a playbook and toolkit for making ads and motion videos with an AI coding agent, Adobe After Effects and ElevenLabs.**

<img src="assets/demo-build.gif" alt="A request is typed, an editor builds the ad layer by layer, and the finished vidsmith ad fills the screen" width="100%">

The demo above is an animation (not a screen recording), built with this repo's own kit: <a href="demo/demo.jsx">demo/demo.jsx</a>

</div>

## Table of contents

- [What you can make](#what-you-can-make)
- [Installation](#installation)
    - [Requirements](#requirements)
    - [Let your agent install it](#let-your-agent-install-it)
- [Quick start](#quick-start)
- [Usage](#usage)
    - [The stack](#the-stack)
    - [The workflow](#the-workflow)
    - [Repository layout](#repository-layout)
- [The kit](#the-kit)
- [References](#references)
- [FAQ](#faq)
- [Contributing](#contributing)

## What you can make

You describe the film; the agent writes the script, generates the audio, builds the comp, renders it and checks the frames.

- Short product ads with voiceover, music and sound effects
- Logo reveals and end cards
- Interface demos: typed prompts, cursor clicks, button transitions
- Footage montages with titles and word-per-beat cuts

The repo ships no footage, logos or fonts of other brands: bring your own, and check you have the right to use them.

## Installation

### Requirements

| Need | Note |
|---|---|
| Adobe After Effects | Licensed copy. Tested on 2027 |
| Claude Code | The agent that drives everything |
| Node.js 24 or later, git | For the After Effects MCP |
| ffmpeg | Audio cutting and checks |
| ElevenLabs account | The free plan does not allow commercial use (as of 2026-12) |
| Refero (optional) | Design research |

### Let your agent install it

```bash
git clone https://github.com/kabirmago/vidsmith.git vidsmith
cd vidsmith
claude
```

Then say: **"Install the `setup` folder for me."** The agent follows [`setup/README.md`](setup/README.md) and stops where you need to click or sign in. You can also follow that guide by hand.

[Back to top](#readme)

## Quick start

With setup done, open After Effects and ask your agent something like:

> Make a 15 second ad for my product. Read `workflow/README.md` first, work in `projects/my-ad/`, and use the techniques in `kit/`. Show me the script before generating any audio.

Put your footage, logo files and screenshots in `projects/my-ad/` (ignored by git).

To try one technique without the agent, see [running a snippet](kit/techniques/README.md).

## Usage

### The stack

| Piece | Job |
|---|---|
| Claude Code | Plans, writes ExtendScript, runs the tools, checks its own work |
| After Effects MCP | Lets the agent inspect the open project and capture frames |
| ElevenLabs MCP | Voiceover, music, sound effects |
| ffmpeg | Cuts audio, synthesizes simple effects, makes contact sheets |
| Refero (optional) | Design and brand-style research |

### The workflow

**Script → audio → build → render → check.** Each step, with its commands, is in [`workflow/README.md`](workflow/README.md). Audio generation spends credits, so settle the script first.

Read [`lessons.md`](lessons.md) before your first film.

### Repository layout

| Path | What is in it |
|---|---|
| [`setup/`](setup/README.md) | Install guide, written for an agent to follow |
| [`workflow/`](workflow/README.md) | How a film gets made |
| [`kit/lib.jsx`](kit/lib.jsx) | Shared ExtendScript helpers |
| [`kit/techniques/`](kit/techniques/README.md) | One file per motion trick |
| [`references/`](references/README.md) | What we learned from other films |
| [`demo/`](demo/demo.jsx) | Source of the demo animation |
| [`lessons.md`](lessons.md) | Mistakes we made so you don't |

[Back to top](#readme)

## The kit

| Group | Technique | What it does |
|---|---|---|
| Transitions | [button-world](kit/techniques/button-world.md) | A shape fills the frame, then shrinks into the next scene |
| Transitions | [button-flood](kit/techniques/button-flood.md) | Button colour floods the screen |
| Interface | [typed-text](kit/techniques/typed-text.md) | Typing via expression |
| Interface | [cursor-press](kit/techniques/cursor-press.md) | Cursor moves and clicks |
| Type | [rise-in-text](kit/techniques/rise-in-text.md) | Text rises and fades in |
| Type | [lower-third](kit/techniques/lower-third.md) | Product title over a blurred scrim |
| Type | [word-per-beat](kit/techniques/word-per-beat.md) | One word per beat |
| Footage | [footage-cover-push](kit/techniques/footage-cover-push.md) | Fill frame, slow push, in-points |
| Logo | [logo-lockup](kit/techniques/logo-lockup.md) | End card |
| Logo reveal | [focus-frame](kit/techniques/focus-frame.md) | Product narrows to a dot |
| Logo reveal | [click-together](kit/techniques/click-together.md) | Pieces assemble |
| Logo reveal | [ball-draws-logo](kit/techniques/ball-draws-logo.md) | A ball draws the mark |
| Logo reveal | [close-up-pull-back](kit/techniques/close-up-pull-back.md) | Huge stroke, then pull back |
| Logo reveal | [lamp-reveal](kit/techniques/lamp-reveal.md) | Light finds the logo |
| Sound | [music-ducking](kit/techniques/music-ducking.md) | Music drops under voice |
| Sound | [synth-sfx](kit/techniques/synth-sfx.md) | Whoosh and boom from ffmpeg |

[Back to top](#readme)

## References

Inspiration, not templates: take the principle, never copy the look.

| Reference | Principle |
|---|---|
| [Suno Studio launch film](references/suno-studio-launch.md) | One object keeps transforming |
| [Migma x OpenAI Dots](references/migma-openai-dots.md) | Scene changes joined by interface actions |
| [Five logo reveals](references/logo-reveals.md) | Ways to earn the logo |
| [Design research](references/design-research.md) | How we research style before designing |

## FAQ

**Does it work on Windows?**
Untested. The workflow has been run on macOS with After Effects 2027.

**Do I need to know After Effects?**
The agent writes the scripts, but you should be able to open the project, look at it and say what is wrong.

**Can I use another After Effects MCP?**
Some are listed in [setup](setup/README.md#2-other-ae-mcp-options-untested-by-us). We have not tested them.

**What does the audio cost?**
We measured about 271 credits for 17 s of voiceover, 465 for 31 s of music and 3 to 7 for a short sound effect. Check current ElevenLabs terms.

**Can I use this commercially?**
This repository is [MIT licensed](LICENSE). Separately, anything you make must respect the terms of your tools and the rights in your footage, logos and fonts.

## Contributing

New references and techniques are welcome. See [`CONTRIBUTING.md`](CONTRIBUTING.md).

---

vidsmith is not affiliated with or endorsed by Adobe, Anthropic, ElevenLabs, Refero or any brand named here.

[Back to top](#readme)
