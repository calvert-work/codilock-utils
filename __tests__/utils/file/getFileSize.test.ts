import { getFileSize } from "../../../utils/file/getFileSize";

describe("getFileSize util test", () => {
	test("should format bytes B", () => {
		expect(getFileSize(500)).toBe("500 B");
	});

	test("should format bytes to KB", () => {
		expect(getFileSize(1024)).toBe("1.00 KB");
		expect(getFileSize(1536)).toBe("1.50 KB");
	});

	test("should format bytes to MB", () => {
		expect(getFileSize(1024 * 1024)).toBe("1.00 MB");
		expect(getFileSize(5 * 1024 * 1024)).toBe("5.00 MB");
	});

	test("should format bytes to GB", () => {
		expect(getFileSize(1024 * 1024 * 1024)).toBe("1.00 GB");
		expect(getFileSize(2.5 * 1024 * 1024 * 1024)).toBe("2.50 GB");
	});

	test("should format bytes to TB", () => {
		expect(getFileSize(1024 ** 4)).toBe("1.00 TB");
		expect(getFileSize(1.5 * 1024 ** 4)).toBe("1.50 TB");
	});

	test("should accept a File object", () => {
		const file = new File(["hello"], "test.txt", {
			type: "text/plain",
		});

		expect(getFileSize(file)).toBe("5 B");
	});
});