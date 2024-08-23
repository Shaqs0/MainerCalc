import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { DeviceCard } from '../../components/shared';
import styles from './ModelsPage.module.css';
import { PREFIX } from '../../helpers/API';

interface Model {
  id: number;
  name: string;
  hashrate: number;
  device_energy: number;
  imageId?: number;
  imageUrl?: string;
  energy_consumption: number;
}

export function ModelsPage() {
	const location = useLocation();
	const navigate = useNavigate();
	const { modelsData: initialModelsData, brand, devices: existingDevices, electricityCost } = location.state || {};
	const [modelsData, setModelsData] = useState<Model[]>([]);

	useEffect(() => {
		console.log('Initial Models Data:', initialModelsData);
	}, [initialModelsData]);

	const fetchImages = async (models: Model[]) => {
		console.log('Fetching images for models:', models);
  
		const modelsWithImages = await Promise.all(
			models.map(async (model) => {
				try {
					if (model.imageId && model.imageId >= 2) {
						console.log(`Fetching image for model ${model.id} with imageId ${model.imageId}`);
						const imageResponse = await axios.get(`${PREFIX}/product/image`, {
							headers: {
								'Content-Type': 'application/json',
								'ngrok-skip-browser-warning': 'any_value',
							},
							params: { imageId: model.imageId },
							responseType: 'blob',
						});
    
						if (imageResponse.status === 200) {
							const imageUrl = URL.createObjectURL(imageResponse.data);
							console.log('Image URL:', imageUrl);
							return { ...model, imageUrl };
						} else {
							console.error(`Error fetching image: ${imageResponse.statusText}`);
							return { ...model, imageUrl: '/path/to/default-image.jpg' };
						}
					}
					return { ...model, imageUrl: '/path/to/default-image.jpg' };
				} catch (error) {
					console.error(`Ошибка при загрузке изображения для модели ${model.id}:`, error);
					return { ...model, imageUrl: '/path/to/default-image.jpg' };
				}
			})
		);
  
		setModelsData(modelsWithImages);
	};

	useEffect(() => {
		if (initialModelsData && initialModelsData.length > 0) {
			fetchImages(initialModelsData);
		}
	}, [initialModelsData]);

	useEffect(() => {
		return () => {
			modelsData.forEach((model) => {
				if (model.imageUrl) {
					URL.revokeObjectURL(model.imageUrl);
				}
			});
		};
	}, [modelsData]);

	const handleModelClick = (model: Model) => {
		console.log('Model clicked:', model);
		navigate('/quantity', { 
		  state: { 
				selectedModel: {
			  ...model,
			  device_energy: model.device_energy || model.energy_consumption
				},
				brand,
				devices: existingDevices,
				electricityCost 
		  }
		});
	  };
	  

	return (
		<div className={styles.container}>
			<h1>Модели для {brand}</h1>
			{modelsData.length > 0 ? (
				modelsData.map((model) => (
					<div key={model.id} onClick={() => handleModelClick(model)}>
						<DeviceCard
							imageSrc={model.imageUrl || '/path/to/default-image.jpg'}
							title={model.name}
							description={` ${model.hashrate} TH/s`}
						/>
					</div>
				))
			) : (
				<p>Модели для {brand} не найдены</p>
			)}
		</div>
	);
}
