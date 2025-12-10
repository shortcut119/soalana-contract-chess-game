import { keccak256, toBeHex, hexlify } from "ethers";

/**
 * NOTE: This is a placeholder port of the Python ct_helpers logic.
 * The original implements the exact conditional token ID derivation used on-chain.
 * Here we provide a deterministic helper to unblock scaffolding; it must be replaced
 * with a faithful implementation before mainnet use.
 */
export class CTHelpers {
  static getTokenId(
    conditionId: string,
    collateralAddress: string,
    tokenIndex: number
  ): number {
    const indexSet = 1 << tokenIndex;
    const collectionSeed = keccak256(
      CTHelpers.concatHex(conditionId, toBeHex(indexSet, 32))
    );
    const positionId = keccak256(
      CTHelpers.concatHex(collateralAddress, collectionSeed)
    );
    // Collapse to a 53-bit number for JS number use; real implementation should keep BigInt.
    const asBigInt = BigInt(positionId);
    return Number(asBigInt % BigInt(Number.MAX_SAFE_INTEGER));
  }

  private static concatHex(a: string, b: string): string {
    return hexlify(CTHelpers.concatBytes(a, b));
  }

  private static concatBytes(a: string, b: string): Uint8Array {
    const aBytes = Uint8Array.from(Buffer.from(a.replace(/^0x/, ""), "hex"));
    const bBytes = Uint8Array.from(Buffer.from(b.replace(/^0x/, ""), "hex"));
    const out = new Uint8Array(aBytes.length + bBytes.length);
    out.set(aBytes, 0);
    out.set(bBytes, aBytes.length);
    return out;
  }
}

