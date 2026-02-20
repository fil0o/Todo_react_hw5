// Функция имитации получения данных с сервера
export async function addCommentToDB(prevState, formData) {
	const comment = formData.get('comment');

	// Имитируем задержку ответа от сервера
	await new Promise((resolve) => setTimeout(resolve, 1000));

	// Имитируем случайную ошибку сервера
	if (Math.random() < 0.6) {
		return {
			error: 'Не удалось отправить комментарий. Попробуйте снова.',
			success: false,
		};
	}

	return {
		success: true,
		newComment: {
			id: Date.now(),
			text: comment,
			error: null,
		},
	};
}
