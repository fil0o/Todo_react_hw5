import style from './TodoItem.module.css';

export const TodoItem = ({ todo }) => {
	const itemClass = `${style.item} ${todo.completed ? style.completed : ''}`;

	return (
		<li className={itemClass}>
			<input type="checkbox" checked={todo.completed} readOnly />
			<span className={style.text}>{todo.title}</span>

			{/* <button
				className={style.deleteButton}
				onClick={(e) => {
					e.stopPropagation();
					onDelete(todo.id);
				}}
			>
				X
			</button> */}
		</li>
	);
};
