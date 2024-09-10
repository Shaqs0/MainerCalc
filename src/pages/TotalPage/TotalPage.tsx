import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { setElectricityCost } from '../../store/electricitySlice';
import styles from './TotalPage.module.css';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { PREFIX } from '../../helpers/API';
import { Button } from '../../components/ui';
import { setProductId, setProductName } from '../../store/user.slice';
import { Trash2 } from 'lucide-react';
import { Spinner } from '../../components/ui/Spinner/Spinner';


interface DeviceModel {
  id: number;
  name: string;
  hashrate: number;
  device_energy: number;
  energy_consumption: number;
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
	const [loading, setLoading] = useState<boolean>(false);

	useEffect(() => {
		if (location.state?.newDevice) {
			const newDevice: Device = location.state.newDevice;

			setDevices(prevDevices => {
				const existingDeviceIndex = prevDevices.findIndex(d => d.model.id === newDevice.model.id);

				if (existingDeviceIndex !== -1) {
					const updatedDevices = [...prevDevices];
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
		navigate('/front/v1/main/devices', { state: { devices, electricityCost } });
	};

	const handleNextClick = async () => {
		setLoading(true);
		try {
			const requestData = {
				price_of_electricity: parseFloat(electricityCost),
				devices: devices.map(device => ({
					device_id: device.model.id,
					device_quantity: device.quantity,
					device_name: device.model.name,
					device_energy: device.model.device_energy || device.model.energy_consumption || 0,
					device_hashrate: device.model.hashrate,
				}))
			};
	
			console.log('Request Data:', requestData);
	
			localStorage.setItem('requestData', JSON.stringify(requestData));
	
			const response = await axios.post(`${PREFIX}/calculate/bitcoin`, requestData, {
				headers: {
					'Content-Type': 'application/json',
				}
			});
	
			console.log('API Response:', response.data);
	
			navigate('/front/v1/main/devices/models/quantity/total/income', { state: { incomeData: response.data, devices: requestData.devices } }); // Pass the devices array to IncomePage
	
			setDevices([]);
		} catch (error) {
			if (axios.isAxiosError(error) && error.response?.status === 400) {
				alert('Пожалуйста, введите стоимость электричества');
			} else {
				console.error('Error sending data:', error);
			}
		} finally {
			setLoading(false);
		}
	};
	
	
	

	const handleQuantityChange = (device: Device, amount: number) => {
		setDevices(prevDevices => {
			const updatedDevices = prevDevices.map(d => {
				if (d.model.id === device.model.id) {
					return { ...d, quantity: Math.max(d.quantity + amount, 1) };
				}
				return d;
			});
			return updatedDevices;
		});
	};

	const handleRemoveDevice = (device: Device) => {
		setDevices(prevDevices => prevDevices.filter(d => d.model.id !== device.model.id));
	};

	useEffect(() => {
		devices.forEach(device => {
			dispatch(setProductId(device.model?.id));
			dispatch(setProductName(device.model?.name));
		});
	}, [devices, dispatch]);
    
	const getImageUrl = (id: number) => {
		return `${PREFIX}/product/image?imageId=${id}`;
	};

	return (
		<div className={styles.container}>
			<div className={styles.topContent}>
				{devices.map((device, index) => (
					<div key={index} className={styles.deviceCard}>
						<img 
							src={getImageUrl(device.model.id)} 
							alt="Device" 
							className={styles.deviceImage} 
						/>
						<div className={styles.deviceInfo}>
							<p className={styles.deviceName}>{device.model?.name || 'Device Name'}</p>
							<p className={styles.deviceHashrate}>Хэшрейт: {device.model?.hashrate || '0'}</p>
						</div>
						<div className={styles.quantityControls}>
							<button
								className={styles.quantityButton}
								onClick={() => handleQuantityChange(device, -1)}
							>
                                -
							</button>
							<span className={styles.quantity}>{device.quantity || '0'}</span>
							<button
								className={styles.quantityButton}
								onClick={() => handleQuantityChange(device, 1)}
							>
                                +
							</button>
							<button
								className={styles.deleteButton}
								onClick={() => handleRemoveDevice(device)}
							>
								<Trash2 className={styles.trash}/>
							</button>
						</div>
					</div>
				))}

				<button className={styles.addDeviceButton} onClick={handleAddDeviceClick}>
                    + Добавить устройство
				</button>

				<div className={styles.electricityCost}>
					<p>Стоимость электричества:</p>
					<input
						type="text"
						value={electricityCost}
						onChange={handleElectricityCostChange}
						placeholder="RUB/kWh"
						className={styles.inputField}
					/>
				</div>
			</div>

			{loading ? ( 
				<div className={styles.spinnerContainer}>
					<Spinner />
				</div>
			) : (
				<div className={styles.buttonWrapper}>
					<Button appearence="next" onClick={handleNextClick}>
      Далее
					</Button>
				</div>
			)}
		</div>
	);
}