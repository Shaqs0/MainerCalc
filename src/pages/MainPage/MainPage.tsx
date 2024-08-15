import styles from './MainPage.module.css';
import { Button, Input } from '../../components/ui';
import { Plus } from 'lucide-react';


export function MainPage () {
	return (
		<div className={styles.content}>
			<div className={styles.top}>
				<div className={styles.add_device}>
					<Button appearence='add_device'><Plus/> <p>Add Device</p></Button>
				</div>
				<div className={styles.input}>
					<Input appearence="none_radius"></Input>
				</div>
			</div>
		</div>
	);
}