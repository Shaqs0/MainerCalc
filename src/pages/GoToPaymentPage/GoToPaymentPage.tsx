import { useLocation } from 'react-router-dom';
import styles from './GoToPaymentPage.module.css';

export function GoToPaymentPage() {
	const location = useLocation();
	const { cart } = location.state || {};

	return (
		<div className={styles.container}>
			{cart && cart.length > 0 ? (
				cart.map((item: any, index: number) => (
					<div key={index} className={styles.card}>
						<img
							src={item.image || 'path-to-image.png'} 
							alt={item.product_name}
							className={styles.productImage}
						/>
						<div className={styles.price}>{item.priceUSDT} USDT</div>
						<div className={styles.productName}>{item.product_name}</div>
						<div className={styles.hashrate}>Hashrate: {item.hashrate} th</div>
						<div className={styles.quantityControl}>
							<button className={styles.deleteButton}>🗑</button>
							<button className={styles.minusButton}>-</button>
							<div className={styles.quantity}>{item.quantity}</div>
							<button className={styles.plusButton}>+</button>
						</div>
					</div>
				))
			) : (
				<p>No items in cart</p>
			)}
			<button className={styles.nextButton}>
                Go to Payment
			</button>
		</div>
	);
}
