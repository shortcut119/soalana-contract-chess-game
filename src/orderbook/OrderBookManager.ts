import { Order } from "../order";

export type OrderBook = {
  orders: Order[];
  balances: Record<string, number>;
};

export class OrderBookManager {
  constructor(private readonly refreshFrequency: number) {}

  async start() {
    // TODO: start background refresh loop
  }

  async getOrderBook(): Promise<OrderBook> {
    // TODO: fetch and reconcile open orders and balances
    return { orders: [], balances: {} };
  }

  async cancelAllOrders(): Promise<void> {
    // TODO: implement cancel all
  }
}

