import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './ShopPage.module.css';
import { ShopDeviceCard } from '../../components/shared';
import { PREFIX } from '../../helpers/API';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';

export function ShopPage() {
	const location = useLocation();
	const navigate = useNavigate();
	const { modelsData, brand } = location.state || {};
	const [images, setImages] = useState<string[]>([]);
	const [cart, setCart] = useState<any[]>([]);
	const userId = useSelector((state: RootState) => state.user.user_id);
	const user_id = encodeURIComponent(userId.toString());

	useEffect(() => {
		const fetchImages = async () => {
			try {
				const imagePromises = modelsData.map(async (model: any) => {
					const response = await axios.get(`${PREFIX}/product/image`, {
						responseType: 'blob',
						params: { imageId: model.id },
					});
					const imageUrl = URL.createObjectURL(response.data);
					return { modelId: model.id, imageUrl }; 
				});

				const imageUrls = await Promise.all(imagePromises);
				setImages(imageUrls);
			} catch (error) {
				console.error('Error fetching images:', error);
			}
		};

		fetchImages();
	}, [modelsData]);

	const handleAddToCart = useCallback((model: any) => {
		console.log('Current Cart:', cart);
	
		setCart((prevCart) => {
			const updatedCart = [...prevCart];
			const image = images.find(img => img.modelId === model.id)?.imageUrl; 

			updatedCart.push({ ...model, quantity: 1, image }); 
			console.log('Updated Cart:', updatedCart);

			return updatedCart;
		});
	}, [cart, images]);

	const handleRemoveFromCart = (model: any) => {
		setCart((prevCart) => {
			const existingProduct = prevCart.find((item) => item.product_id === model.product_id);

			if (existingProduct && existingProduct.quantity > 1) {
				return prevCart.map((item) =>
					item.product_id === model.product_id
						? { ...item, quantity: item.quantity - 1 }
						: item
				);
			} else {
				return prevCart.filter((item) => item.product_id !== model.product_id);
			}
		});
	};

	const handleOrderClick = async () => {
		try {
			const products = cart.map((item) => ({
				person_id: user_id,
				product_id: item.product_id,
				product_name: item.name,
				quantity: item.quantity, 
				priceUSDT: item.priceUSDT, 
				hashrate: item.hashrate, 
				image: item.image, 
			}));

			console.log('Products being sent to /gopayment:', products);
	
			for (const product of products) {
				await axios.post(`${PREFIX}/basket/add-product`, product, {
					headers: {
						'Content-Type': 'application/json',
					},
				});
			}

			navigate('/gopayment', { state: { cart: products } });
		} catch (error) {
			console.log(error);
		}
	};
	

	return (
		<div className={styles.container}>
			<h1 className={styles.title}>Товары бренда: {brand}</h1>
			<div className={styles.cardContainer}>
				{modelsData.map((model: any, index: number) => (
					<ShopDeviceCard
						key={index}
						imageSrc={images.find(img => img.modelId === model.id)?.imageUrl || '/path/to/default-image.jpg'}
						title={model.name}
						hashrate={`${model.hashrate}`}
						priceRUB={`${model.priceRUB}`}
						priceUSDT={`${model.priceUSDT}`}
						onAddToCart={() => handleAddToCart(model)}
						onRemoveFromCart={() => handleRemoveFromCart(model)}
					/>
				))}
			</div>

			{cart.length > 0 && (
				<button className={styles.cartButton} onClick={handleOrderClick}>
					Перейти в корзину
				</button>
			)}
		</div>
	);
}
