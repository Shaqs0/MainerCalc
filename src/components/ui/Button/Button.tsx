import styles from './Button.module.css';
import cn from 'classnames';
import { ButtonProps } from './Button.props';

export function Button ({ className, appearence = 'device', ...props }: ButtonProps) {
	return (
		<button 
			className={cn( className, {
				[styles['device']]: appearence === 'device',
				[styles['add_device']]: appearence === 'add_device',
				[styles['next']]: appearence === 'next',
			})} 
			{...props}
		/>
	);
}
