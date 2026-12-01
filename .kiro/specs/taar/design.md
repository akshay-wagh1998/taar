# Taar — Design (Kiro spec, design.md)

- Single-page vanilla web app: index.html, styles.css, app.js. No framework,
  no build step, no runtime network calls. Rationale: the telegram was lean;
  the resurrection should be too, and judges get a repo that runs by opening
  index.html.
- Telegraphese engine: a deterministic pipeline (phrase substitution pass,
  stopword filter, STOP join). Deterministic on purpose — the same message
  always wires the same way, which makes the demo repeatable on video.
- Cost meter: one anna per word (the counter's rate), computed on content
  words, STOP excluded.
- Morse transmission: Web Audio API, 600 Hz sine, 15 WPM (dot = 80 ms),
  standard inter-character and word spacing.
- Persistence: localStorage keys taar_log (last 20 entries) and
  taar_counter (telegram numbers).
- Visual language: dark telegraph-office wall, oil-lamp flicker (CSS radial
  gradient + keyframes), parchment card with double-rule border and a rotated
  PAID stamp. Fits the hackathon's "git commit to the darkness" theme.
