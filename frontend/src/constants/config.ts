import { getAddress } from "viem";

const address = process.env.NEXT_PUBLIC_FUNDME_ADDRESS;

if (!address) {
  throw new Error("FUNDME address missing");
}

export const FUNDME_ADDRESS = getAddress(address);