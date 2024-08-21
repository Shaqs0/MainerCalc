import styles from './ShopDevicesPage.module.css';
import axios from 'axios';
import { DeviceCard } from '../../components/shared';
import { PREFIX } from '../../helpers/API';
import { useDispatch, useSelector } from 'react-redux';
import { setDeviceData } from '../../store/deviceCardSlice';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { RootState } from '../../store/store';

export interface Device {
  id: string;
  imageUrl?: string;
  title: string;
}


export function ShopDevicesPage () {
	const dispatch = useDispatch();
	const devices = useSelector((state: RootState) => state.device.devices);
	const navigate = useNavigate();

	const fetchData = async () => {
		try {
			const response = await axios.get<string[]>(`${PREFIX}/product/brand`, {
				headers: {
					'Content-Type': 'application/json',
					'ngrok-skip-browser-warning': 'any_value',
				},
			});
			const data: string[] = response.data;

			const deviceObjects: Device[] = data.map((title, index) => ({
				id: `device-${index}`,
				title,
				imageUrl: '/path/to/default-image.jpg'
			}));

			dispatch(setDeviceData(deviceObjects));
			console.log('Data stored in Redux:', deviceObjects);
		} catch (error) {
			console.error(`Error fetching data: ${error}`);
		}
	};

	const handleDeviceClick = async (brand: string) => {
		try {
			const response = await axios.get(`${PREFIX}/product/product/lite`, {
				headers: {
					'Content-Type': 'application/json',
					'ngrok-skip-browser-warning': 'any_value',
				},
				params: { brand },
			});

			const modelsData = response.data;

			if (Array.isArray(modelsData) && modelsData.length > 0) {
				navigate('/models', { state: { modelsData, brand } });
			} else {
				console.error('Invalid data format received:', modelsData);
			}
		} catch (error) {
			console.error(`Error fetching model data for ${brand}: ${error}`);
		}
	};

	useEffect(() => {
		fetchData();
		console.log('Data fetch initiated');
	}, [dispatch]);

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
							imageSrc={device.imageUrl || '/path/to/default-image.jpg'}
							title={device.title}
						/>
					</div>
				))}
			</div>
		</div>
	);
}