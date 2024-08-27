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
		console.log('Adding model to cart:', model); // Debugging

		setCart((prevCart) => {
			console.log('Previous cart:', prevCart); // Debugging

			const existingProductIndex = prevCart.findIndex((item) => item.product_id === model.product_id);

			if (existingProductIndex >= 0) {
				// Update the quantity of the existing product
				const updatedCart = [...prevCart];
				updatedCart[existingProductIndex] = {
					...updatedCart[existingProductIndex],
					quantity: updatedCart[existingProductIndex].quantity + 1,
				};
				console.log('Updated cart:', updatedCart); // Debugging
				return updatedCart;
			} else {
				// Add the new product to the cart
				const newCart = [...prevCart, { ...model, quantity: 1 }];
				console.log('New cart:', newCart); // Debugging
				return newCart;
			}
		});
	}, [setCart]);
	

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
			}));

			for (const product of products) {
				await axios.post(`${PREFIX}/basket/add-product`, product, {
					headers: {
						'Content-Type': 'application/json',
					},
				});
			}

			navigate('/cart');
		} catch (error) {
			console.log(error);
			alert('Ошибка при добавлении товаров в корзину.' + error);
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