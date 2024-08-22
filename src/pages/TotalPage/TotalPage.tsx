import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { setElectricityCost } from '../../store/electricitySlice';
import styles from './TotalPage.module.css';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

export function TotalPage() {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocation();
	const electricityCost = useSelector((state: RootState) => state.electricity.electricityCost);
	const { selectedModel, deviceQuantity } = location.state || {};

	const handleElectricityCostChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		dispatch(setElectricityCost(e.target.value));
	};

	const handleNextClick = async () => {
		try {
			const requestData = {
				price_of_electricity: parseFloat(electricityCost),
				devices: [
					{
						device_id: selectedModel?.id || 0,
						device_quantity: parseInt(deviceQuantity, 10) || 0,
						device_energy: selectedModel?.Energy_consumption || 0,
						device_hashrate: selectedModel?.hashrate || 0
					}
				]
			};

			// Отправка POST-запроса
			const response = await axios.post('http://5.35.92.24/api/v1/calculate/bitcoin', requestData, {
				headers: {
					'Content-Type': 'application/json',
				}
			});

			// Переход к странице /income с полученными данными
			navigate('/income', { state: { incomeData: response.data } });
		} catch (error) {
			// Обработка ошибки
			console.error('Error sending data:', error);
		}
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
				<button className={styles.nextButton} onClick={handleNextClick}>
					NEXT
				</button>
			</div>
		</div>
	);
}
