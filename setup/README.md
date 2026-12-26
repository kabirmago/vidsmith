# Setup (instructions for the agent)

You are installing this stack for the person you work for. Run the steps in order, check each one, and stop to ask when a step needs a click, a sign-in, a password or money. Never write keys or tokens into this repo.

## 0. Check what is there

- Adobe After Effects installed and licensed (the person does this).
- `node -v` (the recommended MCP needs Node 24 or later), `git --version`, `ffmpeg -version`, `claude --version`.

## 1. After Effects MCP (recommended)

[Dsrupt-Technologies/dsrupt-after-effects-mcp](https://github.com/Dsrupt-Technologies/dsrupt-after-effects-mcp) (MIT). No panel or plugin goes into After Effects. Read its README first; if it differs from this, follow the README.

```bash
mkdir -p ~/mcp && cd ~/mcp
git clone https://github.com/Dsrupt-Technologies/dsrupt-after-effects-mcp.git
cd dsrupt-after-effects-mcp
npm ci --ignore-scripts
npm run build
node dist/cli/index.js doctor
node dist/cli/index.js install-claude-code
node dist/cli/index.js install-skill
```

**Do not move or rename the folder afterwards**: the MCP config points at its absolute path.

The person has to:

1. In After Effects: Settings → Scripting & Expressions → turn on **Allow Scripts to Write Files and Access Network**.
2. On macOS, allow the Automation prompt that lets the terminal control After Effects.

Verify with After Effects open: `node dist/cli/index.js check-ae`, then restart Claude Code and call `ae_project_info`.

Version note: its README lists After Effects 2024 to 2026. We used it on 2027, where live inspection and frame capture worked. Our builds ran as ExtendScript through `osascript` and renders through `aerender` (see [workflow](../workflow/README.md)).

## 2. Other AE MCP options (untested by us)

| Repo | What its README says |
|---|---|
| [DaxPerera/after-effects-mcp](https://github.com/DaxPerera/after-effects-mcp) | Compositions, layers, keyframes, expressions; uses an AE panel; AE 2022+ |
| [Engine-Room-Games/after-effects-mcp](https://github.com/Engine-Room-Games/after-effects-mcp) | npm package and Claude Desktop bundle; uses a panel; tested on AE 2026; macOS and Windows |
| [VolksRat71/after-effects-mcp-vision](https://github.com/VolksRat71/after-effects-mcp-vision) | CEP extension with frame capture; also Illustrator; AE 2022+; installer is unsigned |

Read the code and licence before installing any of them. Run only one AE MCP at a time to keep the agent's tool list small.

## 3. ElevenLabs MCP

```bash
claude mcp add --transport http --scope user elevenlabs https://api.elevenlabs.io/v1/mcp
```

Then the person runs `/mcp` inside Claude Code and signs in.

Plan terms **as of 2026-12** (check [elevenlabs.io/pricing](https://elevenlabs.io/pricing) for current ones): the free plan has 10,000 credits a month, does not allow commercial use and requires attribution. Use a paid plan for anything commercial.

## 4. ffmpeg

macOS: `brew install ffmpeg`. Windows: `winget install ffmpeg`. Some builds lack the `drawtext` filter; nothing here needs it.

## 5. Refero (optional)

Design research from real products and brand styles. See [refero.design/mcp](https://refero.design/mcp) for account requirements.

```bash
claude mcp add --transport http --scope user refero https://api.refero.design/mcp
npx skills add https://github.com/referodesign/refero_skill --skill refero-design
```

Sign in with `/mcp`.

## Done when

`claude mcp list` shows the servers connected, `ae_project_info` answers, and `ffmpeg -version` runs. Tell the person anything you skipped.
