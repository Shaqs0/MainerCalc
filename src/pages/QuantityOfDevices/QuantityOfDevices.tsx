import { Input } from '../../components/ui';
import styles from './QuantityOfDevices.module.css';

export function QuantityOfDevices() {
	return (
		<div className={styles.container}>
			<p className={styles.title}>Количество устройств</p>
			<Input appearence='radius' placeholder='pcs' className={styles.input} />
		</div>
	);
}
