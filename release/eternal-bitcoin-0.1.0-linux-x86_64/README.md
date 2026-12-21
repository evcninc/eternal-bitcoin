# Eternal Bitcoin (EBTC) — Linux x86_64 Release 0.1.0

Eternal Bitcoin is a fair-launch Proof-of-Work coin in the spirit of early
Bitcoin (2009): mine with an ordinary CPU, earn the full 50 EBTC block
reward, no premine, no ICO, no allocation, no presale. Everyone starts
from the same genesis block.

Based on Bitcoin Core v30.5.

## Network parameters

| Parameter | Value |
|---|---|
| Name / ticker | Eternal Bitcoin / EBTC |
| Max supply | 21,000,000 EBTC |
| Initial block reward | 50 EBTC |
| Halving | every 210,000 blocks |
| Target block time | ~10 minutes |
| Proof of Work | SHA-256d |
| P2P port | 19333 |
| RPC port | 19332 |
| Public seed node | `15.134.184.136:19333` |
| Address format | bech32 `ebtc1q...` |
| Genesis hash | `00000dde823948413e75167072955943b844702a3417e2cf3bc9fb253e15d663` |
| Genesis message | `Eternal Bitcoin 21/12/2026 - A new genesis, built to last forever` |

## Install

```bash
tar -xzf eternal-bitcoin-0.1.0-linux-x86_64.tar.gz
cd eternal-bitcoin-0.1.0-linux-x86_64
sha256sum -c SHA256SUMS
```

Requirements: 64-bit Linux (x86_64), glibc. No other dependencies.

## Run a node

```bash
mkdir -p ~/.eternalbitcoin
cp eternalbitcoin.conf.example ~/.eternalbitcoin/eternalbitcoin.conf
./bin/eternalbitcoind -daemon
./bin/eternalbitcoin-cli getblockcount
./bin/eternalbitcoin-cli getblockhash 0
```

`getblockhash 0` must print the genesis hash above. If it does not, you
are not on the Eternal Bitcoin network — stop and check your config.

## Create a wallet

```bash
./bin/eternalbitcoin-cli createwallet "miner"
./bin/eternalbitcoin-cli -rpcwallet=miner getnewaddress
```

That prints your `ebtc1q...` address. **Back up the wallet file**
(`~/.eternalbitcoin/miner/wallet.dat`) — it is the only key to your coins.
Never share it, never send it to anyone.

## Mine

Early difficulty is intentionally low, like Bitcoin in 2009, so an
ordinary CPU can find blocks:

```bash
./bin/eternalbitcoin-cli -rpcwallet=miner generatetoaddress 1 <your_ebtc1q_address>
./bin/eternalbitcoin-cli -rpcwallet=miner getbalance
```

Each block pays 50 EBTC to your address. Coinbase rewards mature after
100 blocks before they can be spent. Difficulty retargets automatically
every 2,016 blocks to keep blocks near 10 minutes as more miners join.
The reward itself only changes at each halving (210,000 blocks).

## Connect to other nodes

The public seed node is live at `15.134.184.136:19333`. It is already
included in `eternalbitcoin.conf.example`, so a node started with that
config connects to the network automatically:

```ini
addnode=15.134.184.136:19333
```

You can add more peers the same way in
`~/.eternalbitcoin/eternalbitcoin.conf`. After starting (or restarting)
the node, check your peers:

```bash
./bin/eternalbitcoin-cli getpeerinfo
./bin/eternalbitcoin-cli getconnectioncount
```

`getconnectioncount` should report at least 1 once the seed connection
is established, and `getblockcount` should sync to the network height.
If the seed is temporarily unreachable, the node still runs and can
mine locally; it will sync once a peer connection succeeds.

## Send EBTC

```bash
./bin/eternalbitcoin-cli -rpcwallet=miner sendtoaddress <ebtc1q_address> 1.0
```

## Stop the node

```bash
./bin/eternalbitcoin-cli stop
```

## Verify your download

```bash
sha256sum -c SHA256SUMS
```

Every file in this package must report `OK`.
