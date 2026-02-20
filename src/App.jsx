import { useState } from 'react';
import styles from './App.module.css';
import { ControlPanel, TodoList } from './components';
import {
	useGetTodos,
	useAddTodo,
	useDeleteTodo,
	useUpdateTodo,
	useFilteredTodos,
	useDebounce,
	useToggleTodo,
} from './hooks';

const App = () => {
	// Стейты управления UI
	const [searchQuery, setSearchQuery] = useState(''); // Быстрый стейт для инпута
	const [isSorted, setIsSorted] = useState(false);

	// Замедленная версия поискового запроса
	const debouncedSearchQuery = useDebounce(searchQuery, 300);

	// Логика данных
	const { todos, setTodos, isLoading } = useGetTodos();

	// Логика действий (передача доступа к setTodos)
	const { addTodo } = useAddTodo(setTodos);
	const { deleteTodo } = useDeleteTodo(setTodos);
	const { updateTodo } = useUpdateTodo(setTodos);
	const { toggleTodo } = useToggleTodo(setTodos);

	// Логика отображения (фильтрация и сортировка)
	const finalTodos = useFilteredTodos(todos, debouncedSearchQuery, isSorted);

	return (
		<div className={styles.wrapper}>
			<div className={styles.container}>
				<h1 className={styles.title}>Todo List (Json Server)</h1>
				<ControlPanel
					searchQuery={searchQuery}
					setSearchQuery={setSearchQuery}
					isSorted={isSorted}
					setIsSorted={setIsSorted}
					onAdd={addTodo}
				/>

				{isLoading ? (
					<div className="loader"></div>
				) : (
					<TodoList
						todos={finalTodos}
						onUpdate={updateTodo}
						onDelete={deleteTodo}
						onToggle={toggleTodo}
					/>
				)}
			</div>
		</div>
	);
};

export default App;
