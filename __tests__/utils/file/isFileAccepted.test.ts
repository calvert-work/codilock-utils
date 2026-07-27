import { isFileAccepted } from "../../../utils/file/isFileAccepted";

describe("isFileAccepted util test", () => {
	const createFile = (type: string, name = "test.file") =>
		new File(["content"], name, { type });

	it.each([
		{
			name: "accepts all files with */*",
			accept: ["*/*"],
			fileType: "application/pdf",
			expected: true,
		},
		{
			name: "accepts image files with image/*",
			accept: ["image/*"],
			fileType: "image/png",
			expected: true,
		},
		{
			name: "rejects non-image files with image/*",
			accept: ["image/*"],
			fileType: "application/pdf",
			expected: false,
		},
		{
			name: "accepts video files with video/*",
			accept: ["video/*"],
			fileType: "video/mp4",
			expected: true,
		},
		{
			name: "rejects non-video files with video/*",
			accept: ["video/*"],
			fileType: "image/png",
			expected: false,
		},
		{
			name: "accepts audio files with audio/*",
			accept: ["audio/*"],
			fileType: "audio/mpeg",
			expected: true,
		},
		{
			name: "rejects non-audio files with audio/*",
			accept: ["audio/*"],
			fileType: "application/pdf",
			expected: false,
		},
		{
			name: "accepts exact MIME type match",
			accept: ["application/pdf"],
			fileType: "application/pdf",
			expected: true,
		},
		{
			name: "rejects incorrect MIME type match",
			accept: ["application/pdf"],
			fileType: "image/png",
			expected: false,
		},
		{
			name: "accepts when one of multiple types matches",
			accept: ["image/*", "application/pdf", "video/*"],
			fileType: "application/pdf",
			expected: true,
		},
		{
			name: "rejects when no types match",
			accept: ["image/*", "video/*"],
			fileType: "text/plain",
			expected: false,
		},
		{
			name: "returns false for empty accept list",
			accept: [],
			fileType: "image/png",
			expected: false,
		},
	])("$name", ({ accept, fileType, expected }) => {
		const file = createFile(fileType);

		expect(isFileAccepted(accept, file)).toBe(expected);
	});
});