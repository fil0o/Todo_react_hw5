import { ref, push } from 'firebase/database';
import { db } from '../firebase-config';

export const useAddTodo = () => {
	const addTodo = async () => {
		const title = prompt('Название:');
		if (!title) return;

		const todoRef = ref(db, 'todos');
		await push(todoRef, {
			title,
			completed: false,
		});
	};
	return { addTodo };
};
