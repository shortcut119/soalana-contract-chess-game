import { OrderBook } from "../../orderbook/OrderBookManager";
import { Order } from "../../order";
import { Token } from "../../token";
import { BaseStrategy, StrategyResult } from "../base/BaseStrategy";

export class AMMStrategy extends BaseStrategy {
  // TODO: add AMMConfig and manager; placeholder for now
  constructor(_config: unknown) {
    super();
  }

  getOrders(_orderbook: OrderBook, _tokenPrices: Record<Token, number>): StrategyResult {
    // TODO: implement AMM logic
    return { ordersToCancel: [], ordersToPlace: [] };
  }
}

