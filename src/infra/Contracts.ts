import { GasStation } from "./GasStation";

type ContractsArgs = {
  gasStation: GasStation;
};

export class Contracts {
  constructor(private readonly args: ContractsArgs) {}

  // TODO: port approvals and balance helpers using ethers Contracts
}

