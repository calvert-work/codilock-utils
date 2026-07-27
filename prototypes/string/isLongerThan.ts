import { isLongerThan } from "../../utils/string/isLongerThan";

declare global {
  interface String {
    isLongerThan(length: number): boolean;
  }
}

String.prototype.isLongerThan = function (length: number): boolean {
  return isLongerThan(this.toString(), length);
};

export {};
