import { isMatchLength } from "../../utils/string/isMatchLength";

declare global {
  interface String {
    isMatchLength(length: number): boolean;
  }
}

String.prototype.isMatchLength = function (length: number): boolean {
  return isMatchLength(this.toString(), length);
};

export {};