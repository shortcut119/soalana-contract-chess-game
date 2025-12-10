import fs from "node:fs";
import { PriceFeed } from "../pricefeed/PriceFeed";
import { OrderBookManager } from "../orderbook/OrderBookManager";
import { Strategy, parseStrategy } from "./Strategy";
import { BaseStrategy } from "./base/BaseStrategy";
import { AMMStrategy } from "./amm/AMMStrategy";
import { BandsStrategy } from "./bands/BandsStrategy";
import { Token } from "../token";
import { MAX_DECIMALS } from "../types/constants";

export class StrategyManager {
  private readonly strategyImpl: BaseStrategy;

  constructor(
    strategy: Strategy | string,
    configPath: string,
    private readonly priceFeed: PriceFeed,
    private readonly orderBookManager: OrderBookManager
  ) {
    const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    const strategyEnum = parseStrategy(String(strategy));

    if (strategyEnum === Strategy.AMM) {
      this.strategyImpl = new AMMStrategy(config);
    } else {
      this.strategyImpl = new BandsStrategy(config);
    }
  }

  async synchronize() {
    const orderbook = await this.orderBookManager.getOrderBook();
    const tokenPrices = await this.getTokenPrices();
    const { ordersToCancel, ordersToPlace } = this.strategyImpl.getOrders(
      orderbook,
      tokenPrices
    );
    // TODO: call orderBookManager cancel/place once implemented
    return { ordersToCancel, ordersToPlace };
  }

  private async getTokenPrices(): Promise<Record<Token, number>> {
    const priceA = Number(
      (await this.priceFeed.getPrice(Token.A)).toFixed(MAX_DECIMALS)
    );
    const priceB = Number((1 - priceA).toFixed(MAX_DECIMALS));
    return { [Token.A]: priceA, [Token.B]: priceB };
  }
}

