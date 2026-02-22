import { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../firebase-config';

export const useGetTodos = () => {
	const [todos, setTodos] = useState([]);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const todosRef = ref(db, 'todos');

		// onValue — это слушатель. Он срабатывает каждый раз, когда данные в базе меняются.
		return onValue(todosRef, (snapshot) => {
			const data = snapshot.val();
			if (data) {
				// Firebase возвращает данные в виде объекта {id1: {...}, id2: {...}}
				// Превращаем его в массив, удобный для React
				const formattedTodos = Object.entries(data).map(([id, value]) => ({
					id,
					...value,
				}));
				setTodos(formattedTodos);
			} else {
				setTodos([]);
			}
			setIsLoading(false);
		});
	}, []);

	return { todos, setTodos, isLoading };
};
