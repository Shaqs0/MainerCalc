import { useLocation } from 'react-router-dom';
import { DeviceCard } from '../../components/shared';
import styles from './ModelsPage.module.css';

export function ModelsPage() {
	const location = useLocation();
	const { modelsData, brand } = location.state || {};

	return (
		<div className={styles.container}>
			<h1>Models for {brand}</h1>
			{modelsData ? (
				modelsData.map((model: any, index: number) => (
					<DeviceCard
						key={index}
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
