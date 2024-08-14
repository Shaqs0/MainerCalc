import styles from './Input.module.css';
import { InputProps } from './Input.props';
import cn from 'classnames';

export function Input ({ className, appearence = 'none_radius', ...props }: InputProps) {
	return (
		<input className={cn( className, {
			[styles['none_radius']]: appearence === 'none_radius',
			[styles['radius']]: appearence === 'radius',
		})} {...props}/>
	);
}