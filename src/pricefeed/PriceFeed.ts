import { Token } from "../token";

export interface PriceFeed {
  getPrice(token: Token): Promise<number>;
}

