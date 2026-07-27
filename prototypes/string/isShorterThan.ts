import { isShorterThan } from "../../utils/string/isShorterThan";

declare global {
  interface String {
    isShorterThan(length: number): boolean;
  }
}

String.prototype.isShorterThan = function (length: number): boolean {
  return isShorterThan(this.toString(), length);
};

export {};
