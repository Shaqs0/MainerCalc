import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './ShopPage.module.css';
import { ShopDeviceCard } from '../../components/shared';
import { PREFIX } from '../../helpers/API';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { setProductId, setProductName } from '../../store/user.slice';
import { Spinner } from '../../components/ui/Spinner/Spinner';


export function ShopPage() {
	const location = useLocation();
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const { modelsData, brand } = location.state || {};
	const [images, setImages] = useState<{ modelId: string; imageUrl: string }[]>([]);
	const [cart, setCart] = useState<any[]>([]);
	const [loading, setLoading] = useState(true);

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
				console.log('Fetched images:', imageUrls);
			} catch (error) {
				console.error('Error fetching images:', error);
			} finally {
				setLoading(false); 
			}
		};

		fetchImages();
	}, [modelsData]);

	const handleAddToCart = useCallback((model: any) => {
		setCart((prevCart) => {
			const existingItemIndex = prevCart.findIndex(item => item.product_id === model.id);

			if (existingItemIndex > -1) {
				const updatedCart = prevCart.map((item, index) =>
					index === existingItemIndex
						? { ...item, quantity: item.quantity + 1 }
						: item
				);

				const updatedItem = updatedCart[existingItemIndex];
				const productData = {
					person_id: user_id,
					product_id: updatedItem.id,
					product_num: updatedItem.quantity,
					product_name: updatedItem.name,
					product_name_full: `${updatedItem.name} Full`,
				};

				axios.post(`${PREFIX}/basket/add-product`, productData, {
					headers: {
						'Content-Type': 'application/json',
					},
				}).then(() => {
					console.log(`Product ${updatedItem.id} quantity updated to ${updatedItem.quantity}`);
				}).catch(error => {
					console.error('Error adding product to cart:', error);
				});

				return updatedCart;
			} else {
				const image = images.find(img => img.modelId === model.id)?.imageUrl;
				const newCart = [...prevCart, { ...model, quantity: 1, image }];
        
				const productData = {
					person_id: user_id,
					product_id: model.id,
					product_num: 1,
					product_name: model.name,
					product_name_full: `${model.name} Full`,
				};

				axios.post(`${PREFIX}/basket/add-product`, productData, {
					headers: {
						'Content-Type': 'application/json',
					},
				}).then(() => {
					console.log(`Added new product ${model.id} to cart`);
				}).catch(error => {
					console.error('Error adding product to cart:', error);
				});

				return newCart;
			}
		});

		dispatch(setProductId(model.id));
		dispatch(setProductName(model.name));

	}, [images, dispatch, user_id]);

	const handleRemoveFromCart = useCallback((model: any) => {
		setCart((prevCart) => {
			const existingItemIndex = prevCart.findIndex(item => item.product_id === model.id);
	
			if (existingItemIndex > -1) {
				const updatedCart = prevCart.map((item, index) => {
					if (index === existingItemIndex) {
						const newQuantity = item.quantity - 1;
						return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
					}
					return item;
				}).filter(item => item !== null);
	
				const updatedItem = updatedCart.find(item => item?.product_id === model.id);
				const updatedQuantity = updatedItem?.quantity || 0;
	
				
				if (updatedQuantity > 0) {
					const productData = {
						person_id: user_id,
						product_id: updatedItem.product_id,
						product_num: updatedQuantity,
						product_name: updatedItem.name,
						product_name_full: `${updatedItem.name} Full`,
					};
	
					axios.post(`${PREFIX}/basket/add-product`, productData, {
						headers: {
							'Content-Type': 'application/json',
						},
					}).then(() => {
						console.log(`Product ${updatedItem.product_id} quantity updated to ${updatedQuantity}`);
					}).catch(error => {
						console.error('Error updating product in cart:', error);
					});
				} else {
					
					axios.post(`${PREFIX}/basket/remove-product`, {
						person_id: user_id,
						product_id: model.id,
					}, {
						headers: {
							'Content-Type': 'application/json',
						},
					}).then(() => {
						console.log(`Product ${model.id} removed from cart`);
					}).catch(error => {
						console.error('Error removing product from cart:', error);
					});
				}
	
				
				return updatedCart;
			}
	
			return prevCart;
		});
	
		dispatch(setProductId(model.id));
		dispatch(setProductName(model.name));
		console.log(`Removed or updated product ${model.id} from cart`);
	
	}, [dispatch, user_id]);
	
	
	
	

	const handleOrderClick = async () => {
		try {
			const products = cart.map((item) => ({
				person_id: user_id,
				product_id: item.product_id,
				product_num: item.quantity,
				product_name: item.name,
				product_name_full: `${item.name} Full`,
			}));

			console.log('Products being sent to /gopayment:', products);
  
			for (const product of products) {
				await axios.post(`${PREFIX}/basket/add-product`, product, {
					headers: {
						'Content-Type': 'application/json',
					},
				});
				console.log(`Product ${product.product_id} added to basket`);
			}

			navigate('/front/v1/cart', { state: { cart: products } });
		} catch (error) {
			console.error('Error processing order:', error);
		}
	};

	if (loading) {
		return <Spinner />;
	}

	return (
		<div className={styles.container}>
			<h1 className={styles.title}>Товары бренда: {brand}</h1>
			<div className={styles.cardContainer}>
				{modelsData.map((model: any, index: number) => (
					<ShopDeviceCard
						key={index}
						imageSrc={images.find(img => img.modelId === model.id)?.imageUrl || '/path/to/default-image.jpg'}
						product_id={model.id}
						title={model.name}
						hashrate={`${model.hashrate}`}
						priceRUB={`${model.priceRUB}`}
						priceUSDT={`${model.priceUSDT}`}
						productNew={model.product_new} 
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