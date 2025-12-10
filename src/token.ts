export enum Token {
  A = "TokenA",
  B = "TokenB",
}

export const Collateral = "Collateral";

export function complement(token: Token): Token {
  return token === Token.A ? Token.B : Token.A;
}

