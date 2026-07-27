import { capitalize } from "../../utils/string/capitalize";

declare global {
  interface String {
    capitalize(): string;
  }
}

String.prototype.capitalize = function (): string {
  return capitalize(this.toString());
};

export { };