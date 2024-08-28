import styles from './GoToPaymentPage.module.css';

export function GoToPaymentPage() {
	return (
		<div className={styles.container}>
			<div className={styles.card}>
				<img
					src="path-to-image.png"
					alt="Whatsminer M50"
					className={styles.productImage}
				/>
				<div className={styles.price}>1220 USDT</div>
				<div className={styles.productName}>Whatsminer M50</div>
				<div className={styles.hashrate}>Hashrate: 122 th</div>
				<div className={styles.quantityControl}>
					<button className={styles.deleteButton}>🗑</button>
					<button className={styles.minusButton}>-</button>
					<div className={styles.quantity}>1</div>
					<button className={styles.plusButton}>+</button>
				</div>
			</div>
			<div className={styles.card}>
				<img
					src="path-to-image.png"
					alt="Whatsminer M50"
					className={styles.productImage}
				/>
				<div className={styles.price}>1200 USDT</div>
				<div className={styles.productName}>Whatsminer M50</div>
				<div className={styles.hashrate}>Hashrate: 120 th</div>
				<div className={styles.quantityControl}>
					<button className={styles.deleteButton}>🗑</button>
					<button className={styles.minusButton}>-</button>
					<div className={styles.quantity}>1</div>
					<button className={styles.plusButton}>+</button>
				</div>
			</div>
			<button className={styles.nextButton}>
          Go to Payment
			</button>
		</div>
	);
}
