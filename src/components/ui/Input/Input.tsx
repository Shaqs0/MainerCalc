import { InputProps } from './Input.props';
import cn from 'classnames';
import styles from './Input.module.css';
import { useState } from 'react';

export function Input({ className, appearence = 'none_radius', placeholder, value, onChange, ...props }: InputProps) {
	const [isFocused, setIsFocused] = useState(false);

	const handleFocus = () => {
		setIsFocused(true);
	};

	const handleBlur = () => {
		if (!value) {
			setIsFocused(false);
		}
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const newValue = e.target.value;
		if (newValue.length <= 5 && /^\d*\.?\d*$/.test(newValue)) {
			if (onChange) {
				onChange(e);  
			}
		}
	};

	return (
		<div className={cn(styles.inputWrapper, className)}>
			<input
				className={cn(styles.input, {
					[styles.noneRadius]: appearence === 'none_radius',
					[styles.radius]: appearence === 'radius',
				})}
				value={value}
				onFocus={handleFocus}
				onBlur={handleBlur}
				onChange={handleChange}
				type="text"
				{...props}
			/>
			{placeholder && !isFocused && !value && (
				<span className={styles.placeholder}>
					{placeholder}
				</span>
			)}
		</div>
	);
}
