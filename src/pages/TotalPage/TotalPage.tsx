import { useSelector } from 'react-redux';
import styles from './TotalPage.module.css';
import { RootState } from '../../store/store';

export function TotalPage() {
	const electricityCost = useSelector((state: RootState) => state.electricity.electricityCost); // Типизируем state

	return (
		<div className={styles.container}>
			<div className={styles.topContent}>
				<div className={styles.deviceCard}>
					<img src="/path/to/image.jpg" alt="Device" className={styles.deviceImage} />
					<div className={styles.deviceInfo}>
						<p className={styles.deviceName}>Device Name</p>
						<p className={styles.deviceHashrate}>Hashrate: 0 TH</p>
					</div>
					<div className={styles.quantityControls}>
						<button className={styles.quantityButton}>-</button>
						<span className={styles.quantity}>0</span>
						<button className={styles.quantityButton}>+</button>
						<button className={styles.deleteButton}>🗑️</button>
					</div>
				</div>

				<button className={styles.addDeviceButton}>+ Add device</button>

				<div className={styles.electricityCost}>
					<p>Electricity cost:</p>
					<p>{electricityCost || '0'} RUB/kWh</p> {/* Отображение стоимости электричества */}
				</div>
			</div>

			<div className={styles.bottomButtonWrapper}>
				<button className={styles.nextButton}>NEXT</button>
			</div>
		</div>
	);
}
