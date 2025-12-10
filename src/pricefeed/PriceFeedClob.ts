import { PriceFeed } from "./PriceFeed";
import { Token } from "../token";
import { ClobApi } from "../infra/ClobApi";
import { Market } from "../market/Market";

export class PriceFeedClob implements PriceFeed {
  constructor(private readonly market: Market, private readonly clobApi: ClobApi) {}

  async getPrice(token: Token): Promise<number> {
    const tokenId = this.market.tokenId(token);
    return this.clobApi.getPrice(tokenId);
  }
}

