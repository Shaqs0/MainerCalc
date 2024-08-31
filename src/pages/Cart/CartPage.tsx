import { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import styles from './CartPage.module.css';
import { PREFIX } from '../../helpers/API';
import { Trash2 } from 'lucide-react';
import { RootState } from '../../store/store';

export function CartPage() {
	const user_id = useSelector((state: RootState) => state.user.user_id);
	const [cartItems, setCartItems] = useState<any[]>([]);
	const [prices, setPrices] = useState<{ [key: number]: { priceRub: number, priceUsdt: number } }>({});
	const [totalPriceUsdt, setTotalPriceUsdt] = useState<number>(0);
	const [totalPriceRub, setTotalPriceRub] = useState<number>(0);
	const [courseUsdt, setCourseUsdt] = useState<number>(0);
	const navigate = useNavigate();

	const fetchData = async () => {
		try {
			const userIdStr = encodeURIComponent(user_id.toString());
			const response = await axios.get(`${PREFIX}/basket/get-product`, {
				params: { person_id: userIdStr },
				headers: {
					'Content-Type': 'application/json',
				},
			});

			const items = response.data;
			setCartItems(items);

			await fetchPrices(items);

			const totalPriceData = await fetchTotalPrice();
			setTotalPriceUsdt(totalPriceData.priceUsdt);
			setTotalPriceRub(totalPriceData.priceRub);
			setCourseUsdt(totalPriceData.courseUsdt);
		} catch (error) {
			setCartItems([]);
			console.log(error);
		}
	};

	const fetchTotalPrice = async () => {
		try {
			const userIdStr = encodeURIComponent(user_id.toString());
			const response = await axios.get(`${PREFIX}/basket/price-all-product`, {
				params: { person_id: userIdStr },
				headers: {
					'Content-Type': 'application/json',
				},
			});

			return {
				priceRub: response.data.priceRub,
				priceUsdt: response.data.priceUsdt,
				courseUsdt: response.data.courseUsdt,
			};
		} catch (error) {
			console.log('Error fetching total price:', error);
			return { priceRub: 0, priceUsdt: 0, courseUsdt: 0 };
		}
	};

	const fetchPrices = async (items: any[]) => {
		const newPrices: { [key: number]: { priceRub: number, priceUsdt: number } } = {};

		const pricePromises = items.map(async (item) => {
			try {
				const response = await axios.get(`${PREFIX}/basket/product-price`, {
					params: {
						product_id: item.product_id,
						product_num: item.product_num,
					},
					headers: {
						'Content-Type': 'application/json',
					},
				});

				if (response.status === 200) {
					newPrices[item.product_id] = {
						priceRub: response.data.priceRub,
						priceUsdt: response.data.priceUsdt,
					};
				} else {
					console.log('Error fetching product price');
				}
			} catch (error) {
				console.log(`Error fetching price for product ${item.product_id}: ${error}`);
			}
		});

		await Promise.all(pricePromises);
		setPrices(newPrices);
	};

	const increaseQuantity = async (product_id: number) => {
		try {
			const response = await axios.post(`${PREFIX}/basket/product-add`, {
				person_id: user_id,
				product_id: product_id,
			});

			if (response.status === 200) {
				fetchData();
			}
		} catch (error) {
			console.log(`Error increasing quantity: ${error}`);
		}
	};

	const decreaseQuantity = async (product_id: number) => {
		try {
			const response = await axios.post(`${PREFIX}/basket/product-subtract`, {
				person_id: user_id,
				product_id: product_id,
			});

			if (response.status === 200) {
				fetchData();
			}
		} catch (error) {
			console.log(`Error decreasing quantity: ${error}`);
		}
	};

	const deleteProduct = async (product_id: number) => {
		try {
			const response = await axios.delete(`${PREFIX}/basket/product-delete`, {
				data: {
					person_id: user_id,
					product_id: product_id,
				},
			});

			if (response.status === 200) {
				fetchData();
			}
		} catch (error) {
			console.log(`Error deleting product: ${error}`);
		}
	};

	useEffect(() => {
		fetchData();
	}, [user_id]);

	useEffect(() => {
		fetchTotalPrice();
	});

	const getImageUrl = (product_id: number) => {
		return `${PREFIX}/product/image?imageId=${product_id}`;
	};

	const handleCheckout = () => {
		const cartData = {
			person_id: user_id,
			items: cartItems,
			total_price_usdt: totalPriceUsdt,
			total_price_rub: totalPriceRub
		};
		localStorage.setItem('cartData', JSON.stringify(cartData));
		navigate('/payment');
	};

	return (
		<div className={styles.cartContainer}>
			<h2>Order #</h2>
			{cartItems.length > 0 ? (
				<div className={styles.order}>
					<div className={styles.orderDetails}>
						{cartItems.map((item) => (
							<div className={styles.itemDetails} key={item.product_id}>
								<img
									src={getImageUrl(item.product_id)}
									alt={item.name}
									className={styles.itemImage}
								/>
								<div className={styles.itemInfo}>
									<h3>{item.name}</h3>
									<p>Hashrate: <span>{item.hashrate}</span> TH</p>
									<p className={styles.itemPrice}>
										{prices[item.product_id]?.priceUsdt || 'Loading...'} USDT
									</p>
									<p>
                                        Count: <span className={styles.highlight}>{item.product_num >= 1 ? item.product_num : 1}</span>
									</p>
								</div>
								<div className={styles.quantityButtons}>
									<button className={styles.btn} onClick={() => decreaseQuantity(item.product_id)}>
										<span className={styles.trash}>-</span>
									</button>
									<button className={styles.btn} onClick={() => deleteProduct(item.product_id)}>
										<Trash2 className={styles.trash} />
									</button>
									<button className={styles.btn} onClick={() => increaseQuantity(item.product_id)}>
										<span className={styles.trash}>+</span>
									</button>
								</div>
							</div>
						))}
					</div>
					<div className={styles.total}>
						<span>Total:</span>
						<div className={styles.total_values}>
							<span>{totalPriceUsdt.toFixed(2)} USDT</span>
							<span>{totalPriceRub.toFixed(2)} RUB</span>
						</div>
					</div>
					<div className={styles.checkoutOptions}>
						<Link to='/payment' className={styles.optionButton}>
                            Payment method
						</Link>

						<Link to='/shipping' className={styles.optionButton}>
                            Shipping method
						</Link>
						<Link to='/contact' className={styles.optionButton}>
                            Contact details
						</Link>
					</div>
					<div className={styles.checkoutActions}>
						<button className={styles.checkoutButton} onClick={handleCheckout}>
                            Checkout
						</button>
					</div>
				</div>
			) : (
				<div className={styles.order}>
					<div className={styles.orderDetails}>
						<p className={styles.emptyCartMessage}>В данный момент ваша корзина пуста</p>
					</div>
					<div className={styles.checkoutActions}>
						<button className={styles.continueShoppingButton} onClick={() => navigate('/shop')}>
                            Продолжить покупки
						</button>
					</div>
				</div>
			)}
		</div>
	);
}
