import { useEffect, useState } from 'react';
import axios from 'axios';
import styles from './CartPage.module.css';
import { PREFIX } from '../../helpers/API';
import { RootState } from '../../store/store';
import { useSelector } from 'react-redux';

export function CartPage() {
	const user_id = useSelector((state: RootState) => state.user.user_id);
	const [cartItems, setCartItems] = useState<any[]>([]); 

	const fetchData = async () => {
		try {
			const userIdStr = encodeURIComponent(user_id.toString());

			const response = await axios.get(`${PREFIX}/basket/get-product`, {
				params: { person_id: userIdStr },  
				headers: {
					'Content-Type': 'application/json',
				},
			});

			setCartItems(response.data); 
		} catch (error) {
			alert(error);
		}
	};

	useEffect(() => {
		fetchData(); 
	}, [user_id]);

	return (
		<div className={styles.cartContainer}>
			{cartItems.length > 0 ? (
				<div className={styles.order}>
					<div className={styles.orderHeader}>
						<span>Order Summary</span>
					</div>
					<div className={styles.orderDetails}>
						{cartItems.map((item) => (
							<div className={styles.itemDetails} key={item.product_id}>
								<img src="icemaker.png" alt={item.name} className={styles.itemImage} />
								<div className={styles.itemInfo}>
									<h3>{item.name}</h3>
									<p>Count: <span className={styles.highlight}>{item.product_num}</span></p>
								</div>
							</div>
						))}
					</div>
					<div className={styles.total}>
						<span>Total: </span>
						<span className={styles.totalAmount}>300 USDT</span> 
					</div>
					<div className={styles.checkoutOptions}>
						<button className={styles.optionButton}>Payment method</button>
						<button className={styles.optionButton}>Shipping method</button>
						<button className={styles.optionButton}>Contact details</button>
					</div>
					<div className={styles.checkoutActions}>
						<button className={styles.cancelButton}>Cancel</button>
						<button className={styles.checkoutButton} disabled>Checkout</button>
					</div>
				</div>
			) : (
				<p>No items in cart</p> 
			)}
		</div>
	);
}
