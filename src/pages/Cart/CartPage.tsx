import styles from './CartPage.module.css';

export function CartPage () {
	return (
		<div className={styles.cartContainer}>
			<div className={styles.order}>
				<div className={styles.orderHeader}>
					<span>Order #</span>
				</div>
				<div className={styles.orderDetails}>
					<div className={styles.itemDetails}>
						<img src="icemaker.png" alt="IceRiver KS0 Ultra" className={styles.itemImage} />
						<div className={styles.itemInfo}>
							<h3>IceRiver KS0 Ultra</h3>
							<p>Hashrate: <span className={styles.highlight}>400 gh</span></p>
							<p>Count: <span className={styles.highlight}>1</span></p>
						</div>
						<div className={styles.itemPrice}>
							<h3>300 USDT</h3>
						</div>
					</div>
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
		</div>
	);
}
