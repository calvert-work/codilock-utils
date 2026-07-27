export const isFileAccepted = (accept: string[], file: File) => {
	return accept.some(type => {
		if (type === '*/*') {
			return true;
		}

		if (type === 'image/*') {
			return file.type.startsWith('image/');
		}

		if (type === 'video/*') {
			return file.type.startsWith('video/');
		}

		if (type === 'audio/*') {
			return file.type.startsWith('audio/');
		}

		return file.type === type;
	});
};
