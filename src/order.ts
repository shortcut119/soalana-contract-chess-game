import { Token } from "./token";

export enum Side {
  BUY = "BUY",
  SELL = "SELL",
}

export type Order = {
  size: number;
  price: number;
  side: Side;
  token: Token;
  id?: string;
};

