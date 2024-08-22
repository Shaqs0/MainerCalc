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
  Energy_consumption: number;
  imageId?: number;
  imageUrl?: string;
}

export function ModelsPage() {
	const location = useLocation();
	const navigate = useNavigate();
	const { modelsData: initialModelsData, brand, devices: existingDevices, electricityCost } = location.state || {};
	const [modelsData, setModelsData] = useState<Model[]>([]);

	const fetchImages = async (models: Model[]) => {
		const modelsWithImages = await Promise.all(
			models.map(async (model) => {
				try {
					if (model.imageId && model.imageId >= 2) {
						const imageResponse = await axios.get(`${PREFIX}/product/image`, {
							headers: {
								'Content-Type': 'application/json',
								'ngrok-skip-browser-warning': 'any_value',
							},
							params: { imageId: model.imageId },
							responseType: 'blob',
						});

						const imageUrl = URL.createObjectURL(imageResponse.data);
						return { ...model, imageUrl };
					}
					return model;
				} catch (error) {
					console.error(`Ошибка при загрузке изображения для модели ${model.id}:`, error);
					return model;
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

	const handleModelClick = (model: Model) => {
		navigate('/quantity', { 
			state: { 
				selectedModel: model,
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
							description={`${model.hashrate} TH/s`}
						/>
					</div>
				))
			) : (
				<p>Модели для {brand} не найдены</p>
			)}
		</div>
	);
}
