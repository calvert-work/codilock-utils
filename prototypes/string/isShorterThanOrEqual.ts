import { isShorterThanOrEqual } from "../../utils/string/isShorterThanOrEqual";

declare global {
  interface String {
    isShorterThanOrEqual(length: number): boolean;
  }
}

String.prototype.isShorterThanOrEqual = function (length: number): boolean {
  return isShorterThanOrEqual(this.toString(), length);
};

export {};
