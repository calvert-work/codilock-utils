import { isValidPassword } from "../../utils/password/isValidPassword";

declare global {
	interface String {
		isValidPassword(): boolean;
	}
}

String.prototype.isValidPassword = function (): boolean {
	return isValidPassword(this.toString());
};

export {};