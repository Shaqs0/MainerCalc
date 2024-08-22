import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { setElectricityCost } from '../../store/electricitySlice';
import styles from './TotalPage.module.css';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useState, useEffect } from 'react';

interface DeviceModel {
  id: number;
  name: string;
  hashrate: number;
  Energy_consumption: number;
  imageUrl?: string;
}

interface Device {
  model: DeviceModel;
  quantity: number;
}

export function TotalPage() {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocation();
	const electricityCost = useSelector((state: RootState) => state.electricity.electricityCost);

	const [devices, setDevices] = useState<Device[]>(() => location.state?.devices || []);

	useEffect(() => {
		if (location.state?.newDevice) {
			const newDevice: Device = location.state.newDevice;

			setDevices(prevDevices => {
				const existingDeviceIndex = prevDevices.findIndex(d => d.model.id === newDevice.model.id);

				if (existingDeviceIndex !== -1) {
					const updatedDevices = [...prevDevices];
					// Ensure quantity is updated correctly
					updatedDevices[existingDeviceIndex].quantity = newDevice.quantity;
					return updatedDevices;
				} else {
					return [...prevDevices, newDevice];
				}
			});
		}
	}, [location.state?.newDevice]);

	const handleElectricityCostChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		dispatch(setElectricityCost(e.target.value));
	};

	const handleAddDeviceClick = () => {
		navigate('/devices', { state: { devices, electricityCost } });
	};

	const handleNextClick = async () => {
		try {
			const requestData = {
				price_of_electricity: parseFloat(electricityCost),
				devices: devices.map(device => ({
					device_id: device.model.id,
					device_quantity: device.quantity,
					device_energy: device.model.Energy_consumption,
					device_hashrate: device.model.hashrate
				}))
			};

			const response = await axios.post('http://5.35.92.24/api/v1/calculate/bitcoin', requestData, {
				headers: {
					'Content-Type': 'application/json',
				}
			});

			navigate('/income', { state: { incomeData: response.data } });
		} catch (error) {
			console.error('Error sending data:', error);
		}
	};

	return (
		<div className={styles.container}>
			<div className={styles.topContent}>
				{devices.map((device, index) => (
					<div key={index} className={styles.deviceCard}>
						<img src={device.model?.imageUrl || '/path/to/default-image.jpg'} alt="Device" className={styles.deviceImage} />
						<div className={styles.deviceInfo}>
							<p className={styles.deviceName}>{device.model?.name || 'Device Name'}</p>
							<p className={styles.deviceHashrate}>Hashrate: {device.model?.hashrate || '0'} TH</p>
						</div>
						<div className={styles.quantityControls}>
							<button className={styles.quantityButton}>-</button>
							<span className={styles.quantity}>{device.quantity || '0'}</span>
							<button className={styles.quantityButton}>+</button>
							<button className={styles.deleteButton}>🗑️</button>
						</div>
					</div>
				))}

				<button className={styles.addDeviceButton} onClick={handleAddDeviceClick}>
          + Add device
				</button>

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
