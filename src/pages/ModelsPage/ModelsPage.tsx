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

	// Функция для загрузки изображений
	const fetchImages = async (models: Model[]) => {
		const modelsWithImages = await Promise.all(models.map(async (model) => {
			try {
				// Убедимся, что у модели есть imageId, и он больше или равен 2
				if (model.imageId && model.imageId >= 2) {
					const imageResponse = await axios.get(`${PREFIX}/product/image`, {
						headers: {
							'Content-Type': 'application/json',
							'ngrok-skip-browser-warning': 'any_value',
						},
						params: { imageId: model.imageId },
						responseType: 'blob', // Ожидаем бинарный ответ
					});

					// Создаем URL для отображения изображения
					const imageUrl = URL.createObjectURL(imageResponse.data);
					return { ...model, imageUrl };
				}
				return model;
			} catch (error) {
				console.error(`Ошибка при загрузке изображения для модели ${model.id}:`, error);
				return model;
			}
		}));

		setModelsData(modelsWithImages);
	};

	// Выполнение загрузки изображений после первого рендера
	useEffect(() => {
		if (initialModelsData && initialModelsData.length > 0) {
			fetchImages(initialModelsData);
		}
	}, [initialModelsData]);

	return (
		<div className={styles.container}>
			<h1>Модели для {brand}</h1>
			{modelsData.length > 0 ? (
				modelsData.map((model) => (
					<DeviceCard
						key={model.id}
						imageSrc={model.imageUrl || '/path/to/default-image.jpg'}
						title={model.name}
						description={`Hashrate: ${model.hashrate} TH/s`}
					/>
				))
			) : (
				<p>Модели для {brand} не найдены</p>
			)}
		</div>
	);
}
