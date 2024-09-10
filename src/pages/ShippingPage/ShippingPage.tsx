import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Shipping.module.css';
import { Button } from '../../components/ui';

export function ShippingPage() {
	const [deliveryMethod, setDeliveryMethod] = useState('');
	const navigate = useNavigate();

	const handleNextClick = () => {
		if (deliveryMethod) {
			const shippingData = {
				deliveryMethod,
			};
			localStorage.setItem('shippingData', JSON.stringify(shippingData));
			navigate('/front/v1/contact');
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
							<span className={styles.subText}>Москва, Электрический переулок, 3/10с1</span>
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

			<div className={styles.buttonWrapper}>
				<Button appearence="next" onClick={handleNextClick}>
      Далее	
				</Button>
			</div>
		</div>
	);
}
