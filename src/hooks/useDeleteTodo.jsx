import { ref, remove } from 'firebase/database';
import { db } from '../firebase-config';

export const useDeleteTodo = () => {
	const deleteTodo = async (id) => {
		const todoRef = ref(db, `todos/${id}`);
		await remove(todoRef);
	};
	return { deleteTodo };
};
