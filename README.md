# CIN and LLPIN checker

Paste CINs and LLPINs, one per line, to see whether each is well formed and what it encodes.

## Files
- `cin.js`: decoding rules (pure functions)
- `app.js`: page behaviour, filters, CSV download
- `index.html`: layout and styles
- `test.js`: run with `node --test`

Flow: textarea → `run()` → `decode()` per line → `render()`.

## Formats
CIN (21): listing (L/U), industry (5 digits), state (2), year (4), company type (3), registration number (6).
LLPIN: 3 letters, hyphen, 4 digits. It carries no state or year.

## Decisions
- No framework or server: nothing to build, and pasted data stays in the browser.
- Errors name the position, so a typo can be fixed quickly.
- Lists are capped at 5,000 lines and shown 100 at a time.

## Limits
- Checks format only, not whether the entity exists.
- State and type code lists come from public guides, not an official MCA schema.
- The 1850 earliest year and rejecting all-zero serials are assumptions.
- FCRN and FLLPIN are not supported.

## Sources
- https://razorpay.com/rize/blogs/corporate-identification-number
- https://www.indiafilings.com/learn/cin-number-meaning
- https://www.incorpx.io/blog/llpin-llp-identification-number
