import axios from 'axios';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { DeviceCard } from '../../components/shared';
import styles from './ShopDevicesPage.module.css';
import { PREFIX } from '../../helpers/API';
import { RootState } from '../../store/store';
import { setDeviceData } from '../../store/deviceCardSlice';

export interface Device {
    id: string;
    imageUrl?: string;
    title: string;
}

export function ShopDevicesPage() {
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

			console.log('Fetched brands:', data);

			const deviceObjects: Device[] = data.map((title, index) => ({
				id: `device-${index}`,
				title,
				imageUrl: '/path/to/default-image.jpg',
			}));

			dispatch(setDeviceData(deviceObjects));
			console.log('Data stored in Redux:', deviceObjects);
		} catch (error) {
			console.error(`Error fetching data: ${error}`);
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
    
			const modelsData = response.data;

			console.log('Data received for brand:', brand, modelsData);
    
			if (Array.isArray(modelsData) && modelsData.length > 0) {
				navigate('./shop', {
					state: {
						modelsData,
						brand,
						deviceDetails: modelsData[0],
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
							title={device.title}
						/>
					</div>
				))}
			</div>
		</div>
	);
}
