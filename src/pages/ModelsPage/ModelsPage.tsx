import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { DeviceCard } from '../../components/shared';
import styles from './ModelsPage.module.css';
import { PREFIX } from '../../helpers/API';

interface Model {
  id: number;
  name: string;
  hashrate: string;
  device_energy: number;
  imageId?: number;
  imageUrl?: string;
  energy_consumption: number;
  extraction: boolean;
}

export function ModelsPage() {
	const location = useLocation();
	const navigate = useNavigate();
	const { modelsData: initialModelsData, brand, devices: existingDevices, electricityCost } = location.state || {};
	const [modelsData, setModelsData] = useState<Model[]>(initialModelsData || []);
  
	const imageCache: { [key: number]: string } = {};

	useEffect(() => {
		const fetchImages = async () => {
			const updatedModels = await Promise.all(
				modelsData.map(async (model) => {
					if (imageCache[model.id]) {
						return { ...model, imageUrl: imageCache[model.id] };
					}

					try {
						const response = await axios.get(`${PREFIX}/product/image?imageId=${model.id}`, {
							responseType: 'blob',
						});

						if (response.status === 200) {
							const imageUrl = URL.createObjectURL(response.data);
							imageCache[model.id] = imageUrl; // Cache the image URL
							return { ...model, imageUrl };
						}
					} catch (error) {
						console.error(`Failed to fetch image for model ${model.id}:`, error);
						return model;
					}
					return model;
				})
			);
			setModelsData(updatedModels);
		};
		fetchImages();
	}, [modelsData]);

	useEffect(() => {
		return () => {
			modelsData.forEach((model) => {
				if (model.imageUrl) {
					URL.revokeObjectURL(model.imageUrl);
					// Optionally remove from cache here if desired
				}
			});
		};
	}, [modelsData]);

	const handleModelClick = (model: Model) => {
		navigate('/quantity', {
			state: {
				selectedModel: {
					...model,
					device_energy: model.device_energy || model.energy_consumption,
				},
				brand,
				devices: existingDevices,
				electricityCost,
			},
		});
	};

	return (
		<div className={styles.container}>
			<h1>Модели для {brand}</h1>
			{modelsData.length > 0 ? (
				modelsData.map((model) => (
					<div key={model.id}>
						<DeviceCard
							imageSrc={model.imageUrl || '/path/to/default-image.jpg'}
							title={model.name}
							description={model.hashrate} 
							extraction={model.extraction}
							onClick={() => handleModelClick(model)}
						/>
					</div>
				))
			) : (
				<p>Модели для {brand} не найдены</p>
			)}
		</div>
	);
}
