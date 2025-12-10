import { OrderBook } from "../../orderbook/OrderBookManager";
import { Order } from "../../order";
import { Token } from "../../token";

export type StrategyResult = {
  ordersToCancel: Order[];
  ordersToPlace: Order[];
};

export abstract class BaseStrategy {
  abstract getOrders(
    orderbook: OrderBook,
    tokenPrices: Record<Token, number>
  ): StrategyResult;
}

