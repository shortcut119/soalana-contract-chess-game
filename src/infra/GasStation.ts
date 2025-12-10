export enum GasStrategy {
  FIXED = "fixed",
  STATION = "station",
  WEB3 = "web3",
}

type GasStationArgs = {
  strategy?: GasStrategy | string;
  gasStationUrl?: string;
  fixedGasPrice?: bigint | number;
};

export class GasStation {
  private readonly strategy: GasStrategy;
  private readonly gasStationUrl?: string;
  private readonly fixedGasPrice: bigint;

  constructor(args: GasStationArgs) {
    this.strategy = (args.strategy as GasStrategy) ?? GasStrategy.WEB3;
    this.gasStationUrl = args.gasStationUrl;
    const defaultFixed = 100_000_000_000n;
    this.fixedGasPrice =
      typeof args.fixedGasPrice === "number"
        ? BigInt(args.fixedGasPrice)
        : args.fixedGasPrice ?? defaultFixed;
  }

  async getGasPrice(): Promise<bigint> {
    switch (this.strategy) {
      case GasStrategy.FIXED:
        return BigInt(this.fixedGasPrice);
      case GasStrategy.STATION:
        // TODO: fetch from gas station
        return BigInt(this.fixedGasPrice);
      case GasStrategy.WEB3:
      default:
        // TODO: fetch from provider
        return BigInt(this.fixedGasPrice);
    }
  }
}

