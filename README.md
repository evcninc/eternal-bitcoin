# Eternal Bitcoin (EBTC) — Website

Static, mobile-first website for Eternal Bitcoin. All English.
Dark/gold design in the spirit of a modern Bitcoin.org.

## Narrative

2009-era fair launch: CPU mining on an ordinary computer, 50 EBTC block
reward, low initial difficulty, no premine, no ICO, no allocation.
Everyone starts from the same genesis block.

Honest status shown on the site: early network, genesis and blocks 1–3
mined and verified locally, public seed nodes and block explorer next.
No price or user numbers are claimed.

## Files

- `index.html` — hero, parameters, genesis block, how to mine, roadmap, FAQ
- `styles.css` — dark/gold theme, mobile-first
- `main.js` — copy-to-clipboard for the genesis hash
- `assets/logo.svg` — gold coin logo with the letter E

## Preview

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Not deployed. Deployment waits for EL's approval ("cocok").
