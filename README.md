# Voice Calculator

A sample calculator that understands spoken math in multiple languages, built with
the browser's Web Speech API (no build step, no dependencies).

## Run it

Open `index.html` in Chrome or Edge (the Web Speech API needs a Chromium-based
browser and, outside `localhost`, HTTPS). For example:

```
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## Use it

- Click the keypad or **Speak**, then say a calculation.
- Pick a language from the dropdown first — recognition, parsing, and the
  spoken result all switch to match it.
- Supported languages: English, Español, Français, Deutsch, हिन्दी.
- Say "clear" (or the language's equivalent, e.g. "borrar", "effacer",
  "löschen", "साफ") to reset.

Examples:

| Language | Say | Result |
|---|---|---|
| English | "twelve plus seven" | 19 |
| Español | "cien dividido entre 4" | 25 |
| Français | "dix fois trois" | 30 |
| Deutsch | "zwanzig minus fünf" | 15 |
| हिन्दी | "बारह जमा सात" | 19 |

## How it works

- `app.js` holds a per-language table of number words (ones/tens/hundred),
  operator words, decimal words, and a clear command.
- Speech is transcribed with `SpeechRecognition`, walked token-by-token to
  build a flat `[number, operator, number, ...]` list (spoken digits like
  "12" and word numbers like "twelve" both resolve to the same token), then
  evaluated with a small precedence-aware evaluator (no `eval`).
- The result is shown on screen and read back with `SpeechSynthesis`.

**Known limitation:** browsers usually transcribe spoken digits directly
(e.g. "12"), which this app handles natively. Fused compound number words in
some languages (e.g. German "einundzwanzig") aren't decomposed — say the
digits, or use the keypad, for those cases.
