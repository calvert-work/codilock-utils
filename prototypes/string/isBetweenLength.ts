import { isBetweenLength } from "../../utils/string/isBetweenLength";

declare global {
  interface String {
    isBetweenLength(minLength: number, maxLength: number): boolean;
  }
}

String.prototype.isBetweenLength = function (minLength: number, maxLength: number): boolean {
  return isBetweenLength(this.toString(), minLength, maxLength);
};

export {};
