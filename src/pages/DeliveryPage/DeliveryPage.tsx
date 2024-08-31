import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './DeliveryPage.module.css';

export function DeliveryPage() {
	const [fullName, setFullName] = useState('');
	const [phone, setPhone] = useState('');
	const [address, setAddress] = useState('');
	const [comment, setComment] = useState('');
	const navigate = useNavigate();

	const handleNext = () => {
		const deliveryData = {
			fullName,
			phone,
			address,
			comment,
		};
		localStorage.setItem('deliveryData', JSON.stringify(deliveryData));
		navigate('/contact');
	};

	return (
		<div className={styles.container}>
			<div className={styles.section}>
				<h2 className={styles.title}>YOUR CONTACT DETAILS</h2>
				<div className={styles.inputGroup}>
					<label className={styles.label}>Full Name</label>
					<input
						type="text"
						placeholder="Full name, last name and middle name"
						className={styles.input}
						value={fullName}
						onChange={(e) => setFullName(e.target.value)}
					/>
				</div>
				<div className={styles.inputGroup}>
					<label className={styles.label}>Phone</label>
					<input
						type="text"
						placeholder="Phone"
						className={styles.input}
						value={phone}
						onChange={(e) => setPhone(e.target.value)}
					/>
				</div>
			</div>

			<div className={styles.section}>
				<h2 className={styles.title}>SHIPPING ADDRESS</h2>
				<div className={styles.inputGroup}>
					<label className={styles.label}>Address</label>
					<input
						type="text"
						placeholder="Shipping address"
						className={styles.input}
						value={address}
						onChange={(e) => setAddress(e.target.value)}
					/>
				</div>
			</div>

			<div className={styles.section}>
				<h2 className={styles.title}>ORDER COMMENT</h2>
				<textarea
					placeholder="Enter a comment"
					className={styles.textarea}
					value={comment}
					onChange={(e) => setComment(e.target.value)}
				></textarea>
			</div>

			<button className={styles.nextButton} onClick={handleNext}>NEXT</button>
		</div>
	);
}
