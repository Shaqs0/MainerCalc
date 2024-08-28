import { InputProps } from './Input.props';
import cn from 'classnames';
import styles from './Input.module.css';

export function Input({ className, appearence = 'none_radius', placeholder, value, onChange, ...props }: InputProps) {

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
				onChange={handleChange}
				type="text"
				{...props}
			/>
			{placeholder && (
				<span
					className={cn(styles.placeholder, {
						[styles.shifted]: value && value.length > 0,
					})}
				>
					{placeholder}
				</span>
			)}
		</div>
	);
}
