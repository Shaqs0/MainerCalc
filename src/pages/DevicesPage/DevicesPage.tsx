import axios from 'axios';
import { DeviceCard } from '../../components/shared';
import { PREFIX } from '../../helpers/API';
import styles from './DevicesPage.module.css';

import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { RootState } from '../../store/store';
import { setDeviceData } from '../../store/deviceCardSlice';
import { Spinner } from '../../components/ui/Spinner/Spinner';

export interface Device {
  id: string;
  imageUrl?: string;
  title: string;
}

export function DevicesPage() {
	const dispatch = useDispatch();
	const devices = useSelector((state: RootState) => state.device.devices);
	const navigate = useNavigate();
	const location = useLocation();
	const { devices: existingDevices, electricityCost } = location.state || {};

	const [loading, setLoading] = useState(true);

	const fetchData = async () => {
		try {
			const response = await axios.get<string[]>(`${PREFIX}/product/brand`, {
				headers: {
					'Content-Type': 'application/json',
					'ngrok-skip-browser-warning': 'any_value',
				},
			});
			console.log('Brands Data:', response.data);

			const data: string[] = response.data;
			const deviceObjects: Device[] = data.map((title, index) => ({
				id: `device-${index}`,
				title,
				imageUrl: '/path/to/default-image.jpg',
			}));

			dispatch(setDeviceData(deviceObjects));
		} catch (error) {
			console.error(`Error fetching data: ${error}`);
		} finally {
			setLoading(false); // Данные загружены, обновляем состояние
		}
	};

	const handleDeviceClick = async (brand: string) => {
		try {
			const response = await axios.get(`${PREFIX}/product/product`, {
				headers: {
					'Content-Type': 'application/json',
					'ngrok-skip-browser-warning': 'any_value',
				},
				params: { brand },
			});
			console.log('Models Data:', response.data);

			const modelsData = response.data;
			if (Array.isArray(modelsData) && modelsData.length > 0) {
				const devicesWithEnergyAndExtraction = modelsData.map((model: any) => ({
					id: model.id,
					name: model.name,
					device_energy: model.device_energy || 0,
					extraction: model.extraction,
					hashrate: model.hashrate || 0,
				}));

				navigate('/models', {
					state: {
						modelsData: devicesWithEnergyAndExtraction,
						brand,
						devices: existingDevices,
						electricityCost,
					},
				});
			} else {
				console.error('Invalid data format received:', modelsData);
			}
		} catch (error) {
			console.error(`Error fetching model data for ${brand}: ${error}`);
		}
	};

	useEffect(() => {
		fetchData();
	}, [dispatch]);

	if (loading) {
		return <Spinner />;
	}

	return (
		<div className={styles.content}>
			<p className={styles.title}>Выберите производителя</p>
			<div className={styles.cardContainer}>
				{devices.map((device: Device) => (
					<div
						key={device.id}
						onClick={() => handleDeviceClick(device.title)}
						className={styles.cardWrapper}
					>
						<DeviceCard
							title={device.title}
						/>
					</div>
				))}
			</div>
		</div>
	);
}
