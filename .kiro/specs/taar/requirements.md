# Taar — Feature Requirements (Kiro spec, requirements.md)

Resurrection category: India's telegram service carried its last message on
14 July 2013. Taar resurrects the wire as a web app.

## User stories

1. As a sender, I want to write a plain message and have it compressed into
   telegraphese, so I pay for fewer words, exactly as one did at the counter.
2. As a sender, I want to see the before/after word count and the anna saved,
   so the compression feels real, not decorative.
3. As a sender, I want my message rendered as a vintage telegram card with
   sender, recipient, message number, date, time and a PAID stamp.
4. As a sender, I want to hear my message transmitted in Morse code, so the
   wire is audible, not just visual.
5. As a sender, I want a wire log of my recent telegrams, kept offline in
   localStorage, so the office remembers my traffic.

## Acceptance criteria (EARS)

- WHEN the sender clicks "Compress to telegraphese" on an empty message, THE
  SYSTEM SHALL do nothing.
- WHEN compression runs, THE SYSTEM SHALL remove function words, apply
  telegram phrase substitutions (RUSH, REGRET INFORM, ARRIVED SAFE), and join
  sentences with STOP.
- WHEN the card is sent, THE SYSTEM SHALL play the Morse rendering of the
  compressed message through the Web Audio API within 2 seconds.
- WHEN the sender reloads, THE SYSTEM SHALL restore the last 20 telegrams
  from localStorage.
- THE SYSTEM SHALL run with no network access and no external dependencies.
