# Technology steering — Taar

- Vanilla HTML/CSS/JS only. No frameworks, no build step, no runtime
  network access. Any change that adds a dependency needs a spec-level
  justification.
- All state lives in localStorage; nothing leaves the device.
- Audio goes through the Web Audio API with a single shared AudioContext.
- The compression pipeline is deterministic and pure — the same input always
  produces the same telegram — because the demo video must be repeatable.
- Keep files small and readable: index.html (structure), styles.css (theme),
  app.js (behaviour). Comments explain why, not what.
