import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { setElectricityCost } from '../../store/electricitySlice';
import styles from './TotalPage.module.css';
import { useLocation } from 'react-router-dom';

export function TotalPage() {
	const dispatch = useDispatch();
	const electricityCost = useSelector((state: RootState) => state.electricity.electricityCost);
	const location = useLocation();
	const { selectedModel, deviceQuantity } = location.state || {};

	const handleElectricityCostChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		dispatch(setElectricityCost(e.target.value));
	};

	return (
		<div className={styles.container}>
			<div className={styles.topContent}>
				<div className={styles.deviceCard}>
					<img src={selectedModel?.imageUrl || '/path/to/default-image.jpg'} alt="Device" className={styles.deviceImage} />
					<div className={styles.deviceInfo}>
						<p className={styles.deviceName}>{selectedModel?.name || 'Device Name'}</p>
						<p className={styles.deviceHashrate}>Hashrate: {selectedModel?.hashrate || '0'} TH</p>
					</div>
					<div className={styles.quantityControls}>
						<button className={styles.quantityButton}>-</button>
						<span className={styles.quantity}>{deviceQuantity || '0'}</span>
						<button className={styles.quantityButton}>+</button>
						<button className={styles.deleteButton}>🗑️</button>
					</div>
				</div>

				<button className={styles.addDeviceButton}>+ Add device</button>

				<div className={styles.electricityCost}>
					<p>Electricity cost:</p>
					<input
						type="text"
						value={electricityCost}
						onChange={handleElectricityCostChange}
						placeholder="RUB/kWh"
						className={styles.inputField}
					/>
				</div>
			</div>

			<div className={styles.bottomButtonWrapper}>
				<button className={styles.nextButton}>NEXT</button>
			</div>
		</div>
	);
}
