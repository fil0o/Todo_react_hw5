import { ref, update } from 'firebase/database';
import { db } from '../firebase-config';

export const useUpdateTodo = () => {
	const updateTodo = async (id, oldTitle) => {
		const newTitle = prompt('Новое название:', oldTitle);
		if (!newTitle || newTitle === oldTitle) return;

		await update(ref(db, `todos/${id}`), { title: newTitle });
	};

	const toogleTodo = async (id, currentStatus) => {
		await update(ref(db, `todos/${id}`), { completed: !currentStatus });
	};
	return { updateTodo, toogleTodo };
};
