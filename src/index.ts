import { Command } from "commander";
import dotenv from "dotenv";
import { App } from "./app";

dotenv.config();

const program = new Command();

program
  .name("poly-market-maker")
  .description("Node.js/TypeScript port of the Polymarket market maker keeper")
  .option("--private-key <hex>", "Private key", process.env.PRIVATE_KEY)
  .option("--rpc-url <url>", "RPC URL", process.env.RPC_URL)
  .option("--clob-api-url <url>", "CLOB API URL", process.env.CLOB_API_URL)
  .option("--sync-interval <seconds>", "Seconds between synchronizations", "30")
  .option("--refresh-frequency <seconds>", "Order book refresh frequency", "5")
  .option("--gas-strategy <strategy>", "Gas strategy ['fixed','station','web3']", "web3")
  .option("--gas-station-url <url>", "Gas station URL", process.env.GAS_STATION_URL)
  .option("--fixed-gas-price <gwei>", "Fixed gas price (gwei)")
  .option("--metrics-server-port <port>", "Prometheus metrics server port", "9008")
  .option("--condition-id <id>", "Condition id of the market", process.env.CONDITION_ID)
  .option("--strategy <strategy>", "Strategy to use ['amm','bands']", process.env.STRATEGY)
  .option("--strategy-config <path>", "Strategy config JSON path", process.env.CONFIG)
  .allowExcessArguments(false);

program.parse();

const opts = program.opts();

async function main() {
  const app = new App({
    privateKey: opts.privateKey,
    rpcUrl: opts.rpcUrl,
    clobApiUrl: opts.clobApiUrl,
    syncInterval: Number(opts.syncInterval),
    refreshFrequency: Number(opts.refreshFrequency),
    gasStrategy: opts.gasStrategy,
    gasStationUrl: opts.gasStationUrl,
    fixedGasPrice: opts.fixedGasPrice ? Number(opts.fixedGasPrice) : undefined,
    metricsServerPort: Number(opts.metricsServerPort),
    conditionId: opts.conditionId,
    strategy: opts.strategy,
    strategyConfig: opts.strategyConfig,
  });

  await app.main();
}

// eslint-disable-next-line @typescript-eslint/no-floating-promises
main();

