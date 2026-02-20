import { useState } from 'react';
import style from './TodoForm.module.css';

export const TodoForm = ({ onAdd }) => {
	const [inputValue, setInputValue] = useState('');

	const handleSubmit = (e) => {
		e.preventDefault();
		if (inputValue.trim() === '') return;
		onAdd(inputValue.trim());
		setInputValue('');
	};

	return (
		<form className={style.form}>
			<input
				className={style.input}
				type="text"
				value={inputValue}
				onChange={(e) => setInputValue(e.target.value)}
			/>
			<button className={style.button} onClick={handleSubmit}>
				Добавить дело
			</button>
		</form>
	);
};
