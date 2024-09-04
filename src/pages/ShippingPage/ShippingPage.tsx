import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Shipping.module.css';

export function ShippingPage() {
	const [deliveryMethod, setDeliveryMethod] = useState('');
	const navigate = useNavigate();

	const handleNextClick = () => {
		if (deliveryMethod) {
			const shippingData = {
				deliveryMethod,
			};
			localStorage.setItem('shippingData', JSON.stringify(shippingData));
			navigate('/contact');
		} else {
			alert('Пожалуйста, выберите метод доставки');
		}
	};

	return (
		<div className={styles.container}>
			<div className={styles.deliveryMethod}>
				<h2 className={styles.title}>Метод доставки</h2>

				<div className={styles.option}>
					<input
						type="radio"
						id="pickup"
						name="delivery"
						className={styles.radio}
						onChange={() => setDeliveryMethod('pickup')}
					/>
					<label htmlFor="pickup" className={styles.optionLabel}>
						<div className={styles.optionText}>
							Самовывоз из офиса в Москве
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
						onChange={() => setDeliveryMethod('delivery')}
					/>
					<label htmlFor="delivery" className={styles.optionLabel}>
						<div className={styles.optionText}>Доставка</div>
					</label>
				</div>
			</div>

			<button  className={styles.nextButton} onClick={handleNextClick}>
				Далее
			</button>
		</div>
	);
}
