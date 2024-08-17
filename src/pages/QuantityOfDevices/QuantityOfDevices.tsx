import { Button, Input } from '../../components/ui';
import styles from './QuantityOfDevices.module.css';

export function QuantityOfDevices() {
	return (
		<div className={styles.container}>
			<div>
				<p className={styles.title}>Количество устройств</p>
				<Input appearence='radius' placeholder='pcs' className={styles.input} />
			</div>
			<div className={styles.buttonWrapper}>
				<Button appearence='next'>NEXT</Button>
			</div>
		</div>
	);
}
