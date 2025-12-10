# poly-market-maker 

Scaffolded market-maker keeper for the Polymarket CLOB. It wires CLI options to an app that manages strategies, orderbook sync, pricing feed, gas pricing, and Prometheus metrics. Most trading, contract, and API logic are placeholders and need implementation before production use.

## Prerequisites
- Node.js 18+
- npm (default; pnpm/yarn not configured here)

## Setup
```bash
npm install
```

## Configuration
The CLI reads flags and/or environment variables:
- `--private-key` / `PRIVATE_KEY`: trader key
- `--rpc-url` / `RPC_URL`: Ethereum JSON-RPC endpoint
- `--clob-api-url` / `CLOB_API_URL`: CLOB HTTP API base
- `--sync-interval`: seconds between strategy syncs (default 30)
- `--refresh-frequency`: orderbook refresh frequency (seconds, default 5)
- `--gas-strategy`: `fixed | station | web3` (default `web3`)
- `--gas-station-url` / `GAS_STATION_URL`: gas station endpoint (if used)
- `--fixed-gas-price`: gwei when using `fixed`
- `--metrics-server-port`: Prometheus metrics port (default 9008)
- `--condition-id` / `CONDITION_ID`: market condition id
- `--strategy` / `STRATEGY`: `amm | bands`
- `--strategy-config` / `CONFIG`: path to strategy JSON config

Example (dev):
```bash
npm run dev -- \
  --private-key 0xabc... \
  --rpc-url https://rpc.example \
  --clob-api-url https://clob.example \
  --condition-id 0xcond... \
  --strategy amm \
  --strategy-config ./config/amm.json
```

## Running
- Dev (ts-node-dev): `npm run dev -- [options]`
- Build: `npm run build`
- Run built JS: `npm start -- [options]`

## Metrics
Prometheus endpoint on `/metrics` (default port `9008`). Uses `prom-client` with default metrics.

## Current state and TODOs
- CLOB API client, token IDs, pricing, and auth are placeholders.
- OrderBookManager lacks fetch/cancel/place implementation.
- AMM and Bands strategies are stubs; config schema not enforced.
- Contracts/helpers for approvals and balances are TODO.
- GasStation only returns fixed fallback; provider/station fetch pending.
- Tests are absent (`npm test` is a placeholder).

Use this repo as a starting point; expect to fill the TODOs before real trading.

