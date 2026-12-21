# Shot ledger

A browser-only espresso ratio calculator and Starbucks-style drink builder. Weigh your dose and yield, dial in the grind, build a drink, then save and rate it. Drinks and beans live in your browser (localStorage with an IndexedDB mirror) and can be exported as a JSON backup — no account, no server, no install.

**Open it:** https://redledr.github.io/shot_ledger/

**Dev build:** https://redledr.github.io/shot_ledger/dev/ — testing ground with its own separate browser storage. New ideas are tried there first; the main page is the released build. Records do not carry over automatically — use **Download backup file** on one page and **Restore from a backup file** on the other.

Works on Windows, macOS, Linux, iOS and Android — anything with a modern browser. To use it offline, download the folder (`index.html`, `qrcode.min.js`, `zxing.min.js`, icons and manifest) and open `index.html` directly; the app itself needs no network (only the optional web fonts do).

**Install:** open the page in Chrome (Android) or Safari (iOS) and use *Install app* / *Add to Home Screen*. After the first load the app and its fonts are cached, so it also works offline. There are no third-party requests.
