import { useEffect, useState } from 'react';
import styles from './App.module.css';
import { TodoItem, TodoForm } from './components';

const App = () => {
	const [todos, setTodos] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchTodos = async () => {
			try {
				const response = await fetch(
					'https://jsonplaceholder.typicode.com/todos?_limit=30',
				);
				const data = await response.json();
				setTodos(data);
			} catch (error) {
				console.error('Error fetching todos:', error);
			} finally {
				setLoading(false);
			}
		};

		fetchTodos();
	}, []);

	const deleteTodo = (indexToDelete) => () => {
		setTodos(todos.filter((_, index) => index !== indexToDelete));
	};

	const addTodo = (newTodo) => {
		setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }]);
	};

	const toggleTodo = (id) => {
		setTodos(
			todos.map((todo) =>
				todo.id === id ? { ...todo, completed: !todo.completed } : todo,
			),
		);
	};

	const editTodo = (id, newText) => {
		setTodos(
			todos.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo)),
		);
	};

	return (
		<div className={styles.wrapper}>
			<div className={styles.container}>
				<h1 className={styles.title}>Список дел</h1>
				{loading && <div className={styles.loader}></div>}

				<TodoForm onAdd={addTodo} />

				<ul className={styles.list}>
					{todos.map((todo) => (
						<TodoItem
							key={todo.id}
							todo={todo}
							onDelete={deleteTodo}
							onToggle={toggleTodo}
							editTodo={editTodo}
						/>
					))}
				</ul>
			</div>
		</div>
	);
};

export default App;
