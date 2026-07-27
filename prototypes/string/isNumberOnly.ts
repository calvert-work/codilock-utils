import { isNumberOnly } from "../../utils/string/isNumberOnly";

declare global {
	interface String {
		isNumberOnly(): boolean;
	}
}

String.prototype.isNumberOnly = function (): boolean {
	return isNumberOnly(this.toString());
};

export {};