# Eternal Bitcoin (EBTC)

Static, mobile-first website for Eternal Bitcoin. All English. Dark/gold design in the spirit of
a modern Bitcoin.org. Live at https://eternalbitcoin.vercel.app

## Narrative

2009-era fair launch: CPU mining on an ordinary computer, 50 EBTC block
reward, low initial difficulty, no premine, no ICO, no allocation.
Everyone starts from the same genesis block.

## Public seed node — live

The public seed node runs 24/7 at `15.134.184.136:19333`. Join the network:

```sh
./eternalbitcoind -daemon -addnode=15.134.184.136:19333
```

or put this line in `eternalbitcoin.conf`:

```ini
addnode=15.134.184.136:19333
```

Honest status: blocks 1–3 are on the public chain (public height 3 at the
21 December 2026 launch check); see the live explorer for the current
height. No price or user numbers are claimed.

## Download

Prebuilt Linux node (v0.1.0): download
[eternal-bitcoin-0.1.0-linux-x86_64.2.tar.gz](https://github.com/evcninc/eternal-bitcoin/releases/download/v0.1.0/eternal-bitcoin-0.1.0-linux-x86_64.2.tar.gz),
or see the
[v0.1.0 release](https://github.com/evcninc/eternal-bitcoin/releases/tag/v0.1.0).

```sh
curl -LO https://github.com/evcninc/eternal-bitcoin/releases/download/v0.1.0/eternal-bitcoin-0.1.0-linux-x86_64.2.tar.gz
tar -xzf eternal-bitcoin-0.1.0-linux-x86_64.2.tar.gz
cd eternal-bitcoin-0.1.0-linux-x86_64
```

## Files

- `index.html` — hero, parameters, genesis block, how to mine, wallet
  (create, balance, send/receive, import), roadmap, FAQ
- `styles.css` — dark/gold theme, mobile-first
- `main.js` — copy-to-clipboard for the genesis hash
- `assets/logo.webp` — official orange coin logo with the letter E
- Live block explorer: http://15.134.184.136:8080/ (reads the public
  chain directly from the seed node)
