import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './PaymentPage.module.css';
import { Button } from '../../components/ui';

export function PaymentPage() {
	const [selectedOption, setSelectedOption] = useState('');
	const navigate = useNavigate();

	const handleOptionChange = (event) => {
		setSelectedOption(event.target.value);
	};

	const handleNextClick = () => {
		if (selectedOption) {
			const paymentData = {
				payment_method: selectedOption
			};
			localStorage.setItem('paymentData', JSON.stringify(paymentData));
			navigate('/front/v1/shipping');
		} else {
			alert('Пожалуйста, выберите метод оплаты');
		}
	};

	return (
		<div className={styles.container}>
			<div className={styles.paymentMethodBox}>
				<div className={styles.paymentMethodTitle}>Метод оплаты</div>
				<div className={styles.paymentMethodOption}>
					<label htmlFor="usdtSelf">USDT (оплатить самостоятельно)</label>
					<input
						type="radio"
						id="usdtSelf"
						name="paymentMethod"
						value="USDT (оплатить самостоятельно)"
						checked={selectedOption === 'USDT (оплатить самостоятельно)'}
						onChange={handleOptionChange}
					/>
				</div>
				<div className={styles.paymentMethodOption}>
					<label htmlFor="usdtManager">USDT (оплата с менеджером)</label>
					<input
						type="radio"
						id="usdtManager"
						name="paymentMethod"
						value="USDT (оплата с менеджером)"
						checked={selectedOption === 'USDT (оплата с менеджером)'}
						onChange={handleOptionChange}
					/>
				</div>
				<div className={styles.paymentMethodOption}>
					<label htmlFor="cashlessVat">Безналичный расчёт с НДС</label>
					<input
						type="radio"
						id="cashlessVat"
						name="paymentMethod"
						value="Безналичный расчёт с НДС"
						checked={selectedOption === 'Безналичный расчёт с НДС'}
						onChange={handleOptionChange}
					/>
				</div>
				<div className={styles.paymentMethodOption}>
					<label htmlFor="cardTransfer">На карту</label>
					<input
						type="radio"
						id="cardTransfer"
						name="paymentMethod"
						value="На карту"
						checked={selectedOption === 'На карту'}
						onChange={handleOptionChange}
					/>
				</div>
				<div className={styles.paymentMethodOption}>
					<label htmlFor="cash">Наличными</label>
					<input
						type="radio"
						id="cash"
						name="paymentMethod"
						value="Наличными"
						checked={selectedOption === 'Наличными'}
						onChange={handleOptionChange}
					/>
				</div>
				<div className={styles.buttonWrapper}>
					<Button appearence="next" onClick={handleNextClick}>
      Далее	
					</Button>
				</div>
			</div>
		</div>
	);
}
