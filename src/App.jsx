import { useEffect, useState } from 'react';
import styles from './App.module.css';
import { ControlPanel, TodoList } from './components';

const App = () => {
	const [todos, setTodos] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [searchQuery, setSearchQuery] = useState('');
	const [isSorted, setIsSorted] = useState(false);

	const baseUrl = 'http://localhost:3005/todos';

	//Загрузка данных
	useEffect(() => {
		fetch(baseUrl)
			.then((res) => res.json())
			.then((data) => {
				setTodos(data);
				setIsLoading(false);
			})
			.catch((err) => {
				console.error('Ошибка в загрузке данных', err);
				setIsLoading(false);
			});
	}, []);

	// Логика CRUD
	const handleAdd = async () => {
		const title = prompt('Введите название задачи');
		if (!title) return;

		const response = await fetch(baseUrl, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ title, completed: false }),
		});
		const newTodo = await response.json();
		setTodos((prev) => [...prev, newTodo]);
	};

	const handleUpdate = async (id, oldTitle) => {
		const newTitle = prompt('Введите новое название задачи', oldTitle);
		if (!newTitle || newTitle === oldTitle) return;

		await fetch(`${baseUrl}/${id}`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ title: newTitle }),
		});
		setTodos((prev) =>
			prev.map((todo) => (todo.id === id ? { ...todo, title: newTitle } : todo)),
		);
	};

	const handleDelete = async (id) => {
		if (!window.confirm('Вы уверены, что хотите удалить эту задачу?')) return;

		await fetch(`${baseUrl}/${id}`, { method: 'DELETE' });
		setTodos((prev) => prev.filter((todo) => todo.id !== id));
	};

	// Вычисляем данные
	const filteredTodos = todos.filter((todo) =>
		todo.title.toLowerCase().includes(searchQuery.toLowerCase()),
	);

	const finalTodos = isSorted
		? [...filteredTodos].sort((a, b) => a.title.localeCompare(b.title))
		: filteredTodos;

	return (
		<div className={styles.wrapper}>
			<div className={styles.container}>
				<h1 className={styles.title}>Todo List (Json Server)</h1>
				<ControlPanel
					searchQuery={searchQuery}
					setSearchQuery={setSearchQuery}
					isSorted={isSorted}
					setIsSorted={setIsSorted}
					onAdd={handleAdd}
				/>

				{isLoading ? (
					<div className="loader"></div>
				) : (
					<TodoList
						todos={finalTodos}
						onUpdate={handleUpdate}
						onDelete={handleDelete}
					/>
				)}
			</div>
		</div>
	);
};

export default App;
