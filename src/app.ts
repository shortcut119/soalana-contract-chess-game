import { Lifecycle } from "./lifecycle";
import { StrategyManager } from "./strategy/StrategyManager";
import { OrderBookManager } from "./orderbook/OrderBookManager";
import { PriceFeedClob } from "./pricefeed/PriceFeedClob";
import { ClobApi } from "./infra/ClobApi";
import { Market } from "./market/Market";
import { Contracts } from "./infra/Contracts";
import { GasStation, GasStrategy } from "./infra/GasStation";
import { Strategy } from "./strategy/Strategy";
import { setupLogging } from "./utils/logging";
import { Metrics } from "./infra/metrics";

export type AppArgs = {
  privateKey: string;
  rpcUrl: string;
  clobApiUrl: string;
  syncInterval: number;
  refreshFrequency: number;
  gasStrategy: string;
  gasStationUrl?: string;
  fixedGasPrice?: number;
  metricsServerPort: number;
  conditionId: string;
  strategy: string;
  strategyConfig: string;
};

export class App {
  private readonly args: AppArgs;
  private readonly lifecycle: Lifecycle;
  private readonly strategyManager: StrategyManager;
  private readonly orderBookManager: OrderBookManager;
  private readonly priceFeed: PriceFeedClob;
  private readonly clobApi: ClobApi;
  private readonly contracts: Contracts;
  private readonly gasStation: GasStation;
  private readonly market: Market;
  private readonly metrics: Metrics;

  constructor(args: AppArgs) {
    setupLogging();
    this.args = args;

    this.metrics = new Metrics(args.metricsServerPort);
    this.gasStation = new GasStation({
      strategy: args.gasStrategy as GasStrategy,
      gasStationUrl: args.gasStationUrl,
      fixedGasPrice: args.fixedGasPrice,
    });

    this.clobApi = new ClobApi({
      host: args.clobApiUrl,
      chainId: 0, // TODO: wire actual chain id from provider
      privateKey: args.privateKey,
    });

    this.market = new Market(args.conditionId, this.clobApi.getCollateralAddress());
    this.contracts = new Contracts({ gasStation: this.gasStation });
    this.priceFeed = new PriceFeedClob(this.market, this.clobApi);
    this.orderBookManager = new OrderBookManager(args.refreshFrequency);
    this.strategyManager = new StrategyManager(
      args.strategy as Strategy,
      args.strategyConfig,
      this.priceFeed,
      this.orderBookManager
    );

    this.lifecycle = new Lifecycle();
  }

  async main() {
    this.lifecycle.onStartup(async () => {
      await this.startup();
    });
    this.lifecycle.every(this.args.syncInterval, async () => {
      await this.synchronize();
    });
    this.lifecycle.onShutdown(async () => {
      await this.shutdown();
    });

    await this.lifecycle.run();
  }

  private async startup() {
    // TODO: wire approvals and initial fetch
    await this.orderBookManager.start();
  }

  private async synchronize() {
    await this.strategyManager.synchronize();
  }

  private async shutdown() {
    await this.orderBookManager.cancelAllOrders();
  }
}

