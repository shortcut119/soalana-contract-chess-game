import { CTHelpers } from "./ctHelpers";
import { Token } from "../token";

export class Market {
  readonly conditionId: string;
  private readonly tokenIds: Record<Token, number>;

  constructor(conditionId: string, collateralAddress: string) {
    this.conditionId = conditionId;
    this.tokenIds = {
      [Token.A]: CTHelpers.getTokenId(conditionId, collateralAddress, 0),
      [Token.B]: CTHelpers.getTokenId(conditionId, collateralAddress, 1),
    };
  }

  tokenId(token: Token): number {
    return this.tokenIds[token];
  }

  token(tokenId: number): Token {
    const entry = Object.entries(this.tokenIds).find(
      ([, id]) => id === tokenId
    );
    if (!entry) throw new Error(`Unrecognized token id ${tokenId}`);
    return entry[0] as Token;
  }
}

