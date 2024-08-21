import { useLocation } from 'react-router-dom';
import styles from './ShopPage.module.css';
import { ShopDeviceCard } from '../../components/shared';

export function ShopPage() {
	const location = useLocation();
	const models = location.state?.modelsData || [];
	const brand = location.state?.brand || 'Неизвестный бренд'; 

	return (
		<div className={styles.container}>
			<h1 className={styles.title}>Товары бренда: {brand}</h1>
			<div className={styles.cardContainer}>
				{models.map((model: any, index: number) => (
					<ShopDeviceCard
						key={index}
						imageSrc={model.imageUrl || '/path/to/default-image.jpg'} 
						title={model.name} 
						hashrate={model.hashrate} 
						price={model.price || 'Не указана'} 
					/>
				))}
			</div>
		</div>
	);
}
