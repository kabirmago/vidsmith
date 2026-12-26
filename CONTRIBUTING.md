# Contributing

## Add a reference

1. New file `references/<short-name>.md`: title and maker, what happens **in your own words**, what to borrow, a technique to try.
2. Add a row to `references/README.md`.

No screenshots, clips, transcripts or copied text.

## Add a technique

1. New file `kit/techniques/<short-name>.md`: two lines on what it does and when, then one runnable snippet that starts by loading `lib.jsx` and makes its own comp.
2. Put a helper in `kit/lib.jsx` only if two techniques need it.
3. Add a row to `kit/techniques/README.md`.
4. Run it in After Effects and look at the frames. If you couldn't, say "untested" in the file.

## Rules

- No video, image, audio, logo or font files (the only exceptions are our own `assets/banner.svg`, `assets/demo-build.gif` and the technique previews in `assets/techniques/`), and no third-party brand assets.
- No names of private people, email addresses, local home paths, tokens, account or session IDs, or signed URLs.
- Mark anything you have not tried yourself as untested.
- Date any price or plan term ("as of YYYY-MM").
