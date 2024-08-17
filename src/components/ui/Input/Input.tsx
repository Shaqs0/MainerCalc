import { InputProps } from './Input.props';
import cn from 'classnames';
import { useState } from 'react';
import styles from './Input.module.css';

export function Input({ className, appearence = 'none_radius', placeholder, ...props }: InputProps) {
	const [value, setValue] = useState('');

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const newValue = e.target.value;
		if (newValue.length <= 5) {
			setValue(newValue);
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
				onChange={handleChange}
				type="number"
				{...props}
				style={{ '--value-length': value.length } as React.CSSProperties}
			/>
			{placeholder && (
				<span
					className={cn(styles.placeholder, {
						[styles.shifted]: value.length > 3,
					})}
				>
					{placeholder}
				</span>
			)}
		</div>
	);
}
