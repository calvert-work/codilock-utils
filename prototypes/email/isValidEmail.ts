import { isValidEmail } from "../../utils/email/isValidEmail";

declare global {
	interface String {
		isValidEmail(): boolean;
	}
}

String.prototype.isValidEmail = function (): boolean {
	return isValidEmail(this.toString());
};

export {};