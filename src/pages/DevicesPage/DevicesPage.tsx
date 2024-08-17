import { DeviceCard } from '../../components/shared';
import styles from './DevicesPage.module.css';

export function DevicesPage () {
	return (
		<div className={styles.content}>
			<p className={styles.title}>
				Выберите производителя
			</p>
			<div className={styles.card}>
				<DeviceCard/>
			</div>
		</div>
	);
}