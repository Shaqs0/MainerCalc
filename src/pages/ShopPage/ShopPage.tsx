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

	const handleAddToCart = useCallback((model: any) => {
		setCart((prevCart) => {
			const existingProductIndex = prevCart.findIndex((item) => item.product_id === model.product_id);

			if (existingProductIndex >= 0) {
				const updatedCart = [...prevCart];
				updatedCart[existingProductIndex] = {
					...updatedCart[existingProductIndex],
					quantity: updatedCart[existingProductIndex].quantity + 1,
				};
				return updatedCart;
			} else {
				return [...prevCart, { ...model, quantity: 1 }];
			}
		});
	}, []);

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
			// Ensure cart state is correct before sending requests
			if (cart.length > 0) {
				const products = cart.map((item) => ({
					person_id: user_id,
					product_id: item.product_id,
					product_name: item.name,
				}));

				// Send each product to the backend
				for (const product of products) {
					await axios.post(`${PREFIX}/basket/add-product`, product, {
						headers: {
							'Content-Type': 'application/json',
						},
					});
				}

				// Navigate to the cart page after all products are added
				navigate('/cart');
			} else {
				alert('Корзина пуста.');
			}
		} catch (error) {
			console.log(error);
			navigate('/cart');
		}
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
						hashrate={`${model.hashrate}`}
						priceRUB={`${model.priceRUB}`}
						priceUSDT={`${model.priceUSDT.toFixed(0)}`}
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
