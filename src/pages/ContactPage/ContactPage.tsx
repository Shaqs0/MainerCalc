import styles from './ContactPage.module.css';

export function ContactPage () {
	return (
		<div className={styles.container}>
			<div className={styles.contactBox}>
				<div className={styles.contactTitle}>Your Contact Details</div>
				<input 
					type="text" 
					placeholder="Full name, last name and middle name" 
					className={styles.inputField}
				/>
				<input 
					type="text" 
					placeholder="Phone" 
					className={styles.inputField}
				/>
				<button className={styles.nextButton}>Next</button>
			</div>
		</div>
	);
}
