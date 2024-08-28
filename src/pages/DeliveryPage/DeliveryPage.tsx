import styles from './DeliveryPage.module.css';

export function DeliveryPage() {
	return (
		<div className={styles.container}>
			<div className={styles.section}>
				<h2 className={styles.title}>YOUR CONTACT DETAILS</h2>
				<div className={styles.inputGroup}>
					<label className={styles.label}>Full Name</label>
					<input type="text" placeholder="Full name, last name and middle name" className={styles.input} />
				</div>
				<div className={styles.inputGroup}>
					<label className={styles.label}>Phone</label>
					<input type="text" placeholder="Phone" className={styles.input} />
				</div>
			</div>

			<div className={styles.section}>
				<h2 className={styles.title}>SHIPPING ADDRESS</h2>
				<div className={styles.inputGroup}>
					<label className={styles.label}>Address</label>
					<input type="text" placeholder="Shipping address" className={styles.input} />
				</div>
			</div>

			<div className={styles.section}>
				<h2 className={styles.title}>ORDER COMMENT</h2>
				<textarea placeholder="Enter a comment" className={styles.textarea}></textarea>
			</div>

			<button className={styles.nextButton}>NEXT</button>
		</div>
	);
}
