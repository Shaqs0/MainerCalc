import { useState } from 'react';
import styles from './Shipping.module.css';
import { useNavigate } from 'react-router-dom';

export function ShippingPage() {
	const [deliveryMethod, setDeliveryMethod] = useState('');
	const navigate = useNavigate();

	const handleNextClick = () => {
		console.log('Selected delivery method:', deliveryMethod);
		if (deliveryMethod === 'delivery') {
			navigate('/delivery');
		} else if (deliveryMethod === 'pickup') {
			navigate('/cart');
		} else {
			alert('Please select a delivery method');
		}
	};

	return (
		<div className={styles.container}>
			<div className={styles.deliveryMethod}>
				<h2 className={styles.title}>DELIVERY METHOD</h2>
				<div className={styles.option}>
					<input
						type="radio"
						id="pickup"
						name="delivery"
						className={styles.radio}
						onChange={() => {
							setDeliveryMethod('pickup');
							console.log('Method set to pickup');
						}}
					/>
					<label htmlFor="pickup">
						<div className={styles.optionText}>
							Pickup from the office in Moscow
							<br />
							<span className={styles.subText}>Polikarpova street, 27c3 (10:00-21:00)</span>
						</div>
					</label>
				</div>
				<div className={styles.option}>
					<input
						type="radio"
						id="delivery"
						name="delivery"
						className={styles.radio}
						onChange={() => {
							setDeliveryMethod('delivery');
							console.log('Method set to delivery');
						}}
					/>
					<label htmlFor="delivery">
						<div className={styles.optionText}>Delivery</div>
					</label>
				</div>
			</div>
			<button className={styles.nextButton} onClick={handleNextClick}>
				NEXT
			</button>
		</div>
	);
}