import axios, { AxiosInstance } from "axios";
import { randomDefaultPrice } from "../utils/pricing";

type ClobApiArgs = {
  host: string;
  chainId: number;
  privateKey: string;
};

export class ClobApi {
  private readonly client: AxiosInstance;

  constructor(args: ClobApiArgs) {
    this.client = axios.create({
      baseURL: args.host,
      timeout: 10_000,
    });
    // TODO: initialize API keys similar to py_clob_client
  }

  getCollateralAddress(): string {
    // TODO: fetch from API
    return "0x0";
  }

  getConditionalAddress(): string {
    // TODO: fetch from API
    return "0x0";
  }

  getExchange(): string {
    // TODO: fetch from API
    return "0x0";
  }

  async getPrice(_tokenId: number): Promise<number> {
    try {
      // TODO: call midpoint endpoint
      return randomDefaultPrice(0.5);
    } catch (err) {
      return randomDefaultPrice(0.5);
    }
  }
}

