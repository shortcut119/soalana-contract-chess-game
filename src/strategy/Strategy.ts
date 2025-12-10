export enum Strategy {
  AMM = "amm",
  BANDS = "bands",
}

export function parseStrategy(value: string): Strategy {
  const normalized = value?.toLowerCase();
  if (normalized === Strategy.AMM) return Strategy.AMM;
  if (normalized === Strategy.BANDS) return Strategy.BANDS;
  throw new Error(`Invalid strategy: ${value}`);
}

