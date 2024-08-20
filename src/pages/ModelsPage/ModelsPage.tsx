import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { DeviceCard } from '../../components/shared';
import styles from './ModelsPage.module.css';
import { PREFIX } from '../../helpers/API';

interface Model {
  id: number;
  name: string;
  hashrate: number;
  Energy_consumption: number;
  imageId?: number;
  imageUrl?: string;
}

export function ModelsPage() {
	const location = useLocation();
	const { modelsData: initialModelsData, brand } = location.state || {};
	const [modelsData, setModelsData] = useState<Model[]>([]);

	const fetchImages = async (models: Model[]) => {
		const modelsWithImages = await Promise.all(models.map(async (model) => {
			try {
				if (model.imageId) {
					const imageResponse = await axios.get(`${PREFIX}/product/image`, {
						headers: {
							'Content-Type': 'application/json',
							'ngrok-skip-browser-warning': 'any_value',
						},
						params: { imageId: model.imageId },
						responseType: 'blob'
					});
					alert(imageResponse);

					const imageUrl = URL.createObjectURL(imageResponse.data);
					return { ...model, imageUrl };
				}
				return model;
			} catch (error) {
				console.error(`Error fetching image for model ${model.id}:`, error);
				return model; 
			}
		}));

		setModelsData(modelsWithImages);
	};

	useEffect(() => {
		fetchImages(initialModelsData);
	}, []);

	return (
		<div className={styles.container}>
			<h1>Models for {brand}</h1>
			{modelsData.length > 0 ? (
				modelsData.map((model) => (
					<DeviceCard
						key={model.id}
						imageSrc={model.imageUrl || '/path/to/default-image.jpg'}
						title={model.name}
						description={`Hashrate: ${model.hashrate} TH/s, Energy: ${model.Energy_consumption} W`}
					/>
				))
			) : (
				<p>No models found for {brand}</p>
			)}
		</div>
	);
}
