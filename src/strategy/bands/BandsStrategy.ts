import { OrderBook } from "../../orderbook/OrderBookManager";
import { Order } from "../../order";
import { Token } from "../../token";
import { BaseStrategy, StrategyResult } from "../base/BaseStrategy";

export class BandsStrategy extends BaseStrategy {
  constructor(_config: unknown) {
    super();
  }

  getOrders(_orderbook: OrderBook, _tokenPrices: Record<Token, number>): StrategyResult {
    // TODO: implement Bands logic
    return { ordersToCancel: [], ordersToPlace: [] };
  }
}

