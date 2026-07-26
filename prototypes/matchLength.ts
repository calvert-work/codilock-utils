import { matchLength } from "../utils/matchLength";

declare global {
  interface String {
    matchLength(length: number): boolean;
  }
}

String.prototype.matchLength = function (length: number): boolean {
  return matchLength(this.toString(), length);
};

export {};