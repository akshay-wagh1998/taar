# Taar — the telegram, rewired

India's telegram service carried its last message on 14 July 2013. Taar
resurrects it as a lean web app: write plainly, and the counter compresses
your words into telegraphese, charges you honestly per word, prints the
vintage telegram card, and transmits it down the wire in real Morse code.

Built for the **Resurrection** category of Kiroween 2026: take dead
technology, rewire it with what we have now.

## What it does

- **Telegraphese compression** — a deterministic pipeline strips function
  words and swaps in classic wire phrases (RUSH, REGRET INFORM, ARRIVED
  SAFE), joining sentences with STOP.
- **The counter** — one anna a word. The meter shows plain words, wired
  words, and what you saved.
- **The card** — sender, recipient, message number, date, time, PAID stamp,
  parchment and double-rule border.
- **The wire** — your message plays as Morse code at 15 WPM through the Web
  Audio API. Close your eyes and it is 1954 again.
- **The wire log** — your last 20 telegrams, kept offline in localStorage.

## How to run it

Open `index.html`. That is the whole deployment story — no build step, no
dependencies, no network. The telegram was lean; so is its resurrection.

## Spec-driven development

The repo carries the full Kiro spec-driven workflow:

- `.kiro/specs/taar/` — requirements (EARS-style acceptance criteria),
  design, and the implementation task breakdown.
- `.kiro/steering/` — product, technology and structure steering documents.
- `.kiro/hooks/` — agent hooks configuration, including a post-edit syntax
  check on `app.js`.

## License

Apache-2.0. © 2026 Akshay Wagh.
