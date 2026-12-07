# Tip & Split Calculator

A tiny, dependency-free web app that works out the tip, the total and each person's share of a restaurant bill.

Built for **MLH Global Hack Week: Open Source Week** (challenge: *Build a Mini App with Grok Build*). The code was scaffolded and iterated on with an AI assistant, then tested locally.

## Features
- Bill amount, tip slider (0-40%), number of people
- Shows tip, total and per-person share
- Optional "round each share up to the next whole dollar"
- Works offline, light and dark theme, input validation with clear error messages
- All math is done in integer cents to avoid floating point surprises; the per-person share is rounded up to the next cent

## Usage
No build step. Either open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Tests
Requires Node.js 18+:

```bash
npm test
```

## Project layout
| File | Purpose |
|------|---------|
| `index.html`, `style.css` | UI |
| `app.js` | wires the UI to the calculator |
| `calc.js` | pure calculation logic (browser and Node) |
| `test/calc.test.js` | unit tests using `node:test` |

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md). Issues and pull requests are welcome.

## License
[MIT](LICENSE)
