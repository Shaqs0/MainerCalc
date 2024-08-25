import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import styles from './ShopPage.module.css';
import { ShopDeviceCard } from '../../components/shared';
import { PREFIX } from '../../helpers/API';

export function ShopPage() {
	const location = useLocation();
	const { modelsData, brand } = location.state || {};
	const [images, setImages] = useState<string[]>([]);
	const [cart, setCart] = useState<any[]>([]); 

	useEffect(() => {
		const fetchImages = async () => {
			try {
				const imagePromises = modelsData.map(async (model: any) => {
					const response = await axios.get(`${PREFIX}/product/image`, {
						responseType: 'blob',
						params: { imageId: model.imageId },
					});
					const imageUrl = URL.createObjectURL(response.data);
					return imageUrl;
				});

				const imageUrls = await Promise.all(imagePromises);
				setImages(imageUrls);
			} catch (error) {
				console.error('Error fetching images:', error);
			}
		};

		fetchImages();
	}, [modelsData]);


	const handleAddToCart = (model: any) => {
		setCart((prevCart) => [...prevCart, model]);
	};


	const handleRemoveFromCart = (model: any) => {
		setCart((prevCart) => {
			const updatedCart = prevCart.filter((item) => item !== model);
			return updatedCart;
		});
	};

	return (
		<div className={styles.container}>
			<h1 className={styles.title}>Товары бренда: {brand}</h1>
			<div className={styles.cardContainer}>
				{modelsData.map((model: any, index: number) => (
					<ShopDeviceCard
						key={index}
						imageSrc={images[index] || '/path/to/default-image.jpg'}
						title={model.name}
						hashrate={`${model.hashrate} TH/s`}
						priceRUB={`${model.priceRUB} RUB`}
						priceUSDT={`${model.priceUSDT} USDT`}
						onAddToCart={() => handleAddToCart(model)}
						onRemoveFromCart={() => handleRemoveFromCart(model)} // Передаем функцию удаления
					/>
				))}
			</div>

			
			{cart.length > 0 && (
				<button className={styles.cartButton}>
					Перейти в корзину
				</button>
			)}
		</div>
	);
}
