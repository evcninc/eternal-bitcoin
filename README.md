# Eternal Bitcoin (EBTC)

Static, mobile-first website for Eternal Bitcoin, with a snapshot block
explorer under `explorer/`. All English. Dark/gold design in the spirit of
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

Honest status: the public chain starts from the genesis block on the seed
node. Blocks 1–3 were mined and verified on a local test node and are not
part of the public chain yet; the first blocks mined through the seed are
the public chain's first blocks. No price or user numbers are claimed.

## Download

Prebuilt Linux node: see the
[v0.1.0 release](https://github.com/evcninc/eternal-bitcoin/releases/tag/v0.1.0).

## Files

- `index.html` — hero, parameters, genesis block, how to mine, roadmap, FAQ
- `styles.css` — dark/gold theme, mobile-first
- `main.js` — copy-to-clipboard for the genesis hash
- `assets/logo.webp` — official orange coin logo with the letter E
- `explorer/` — snapshot block explorer (live explorer reading the seed
  node is next)
