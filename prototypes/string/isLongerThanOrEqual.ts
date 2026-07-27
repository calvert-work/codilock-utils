import { isLongerThanOrEqual } from "../../utils/string/isLongerThanOrEqual";

declare global {
  interface String {
    isLongerThanOrEqual(length: number): boolean;
  }
}

String.prototype.isLongerThanOrEqual = function (length: number): boolean {
  return isLongerThanOrEqual(this.toString(), length);
};

export {};
