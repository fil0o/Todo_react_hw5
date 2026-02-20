import style from './TodoItem.module.css';

export const TodoItem = ({ id, title, onUpdate, onDelete }) => (
	<li className={style.item}>
		<span className={style.title}>{title}</span>
		<div className={style.actions}>
			<button
				className={`${style.button} ${style.updateButton}`}
				onClick={() => onUpdate(id, title)}
			>
				✎
			</button>
			<button
				className={`${style.button} ${style.deleteButton}`}
				onClick={() => onDelete(id)}
			>
				✖
			</button>
		</div>
	</li>
);
