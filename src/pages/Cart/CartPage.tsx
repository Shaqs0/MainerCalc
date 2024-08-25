import { useEffect, useState } from 'react';
import axios from 'axios';
import { PREFIX } from '../../helpers/API';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import styles from './CartPage.module.css';

interface CartItem {
  product_id: number;
  product_name: string;
  quantity: number;
}

export function CartPage() {
	const [cartItems, setCartItems] = useState<CartItem[]>([]);
	const user_id = useSelector((state: RootState) => state.user.user_id);

	useEffect(() => {

		const fetchCartItems = async () => {
			try {
				const response = await axios.get(`${PREFIX}/basket/get-product`, {
					params: { person_id: user_id },
				});
				setCartItems(response.data); 
			} catch (error) {
				console.error('Error fetching cart items:', error);
			}
		};

		fetchCartItems();
	}, [user_id]);

	const handleRemoveFromCart = async (product_id: number) => {
		try {
			await axios.delete(`${PREFIX}/basket/product-delete`, {
				data: {
					person_id: user_id,
					product_id: product_id,
				},
				headers: {
					'Content-Type': 'application/json',
				},
			});

			setCartItems(cartItems.filter(item => item.product_id !== product_id));
		} catch (error) {
			console.error('Error removing product from cart:', error);
		}
	};

	const handleIncreaseQuantity = async (product_id: number) => {
		try {
			await axios.post(`${PREFIX}/basket/product-add`, {
				person_id: user_id,
				product_id: product_id,
			});

			setCartItems(cartItems.map(item =>
				item.product_id === product_id ? { ...item, quantity: item.quantity + 1 } : item
			));
		} catch (error) {
			console.error('Error increasing product quantity:', error);
		}
	};

	const handleDecreaseQuantity = async (product_id: number) => {
		try {
			await axios.post(`${PREFIX}/basket/product-subtract`, {
				person_id: user_id,
				product_id: product_id,
			});

			setCartItems(cartItems.map(item =>
				item.product_id === product_id ? { ...item, quantity: Math.max(item.quantity - 1, 1) } : item
			));
		} catch (error) {
			console.error('Error decreasing product quantity:', error);
		}
	};

	return (
		<div className={styles.cartContainer}>
			<h1>Корзина</h1>
			{cartItems.length === 0 ? (
				<p>Ваша корзина пуста</p>
			) : (
				cartItems.map(item => (
					<div key={item.product_id} className={styles.cartItem}>
						<p>{item.product_name}</p>
						<div className={styles.quantityControls}>
							<button onClick={() => handleDecreaseQuantity(item.product_id)}>-</button>
							<span>{item.quantity}</span>
							<button onClick={() => handleIncreaseQuantity(item.product_id)}>+</button>
						</div>
						<button onClick={() => handleRemoveFromCart(item.product_id)}>Удалить</button>
					</div>
				))
			)}
		</div>
	);
}
