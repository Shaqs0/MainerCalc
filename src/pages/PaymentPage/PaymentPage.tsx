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
			navigate('/shipping');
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
						value="USDT (pay by myself)"
						checked={selectedOption === 'USDT (pay by myself)'}
						onChange={handleOptionChange}
					/>
				</div>
				<div className={styles.paymentMethodOption}>
					<label htmlFor="usdtManager">USDT (оплата с менеджером)</label>
					<input
						type="radio"
						id="usdtManager"
						name="paymentMethod"
						value="USDT (pay with the manager)"
						checked={selectedOption === 'USDT (pay with the manager)'}
						onChange={handleOptionChange}
					/>
				</div>
				<div className={styles.paymentMethodOption}>
					<label htmlFor="cashlessVat">Безналичный расчёт с НДС</label>
					<input
						type="radio"
						id="cashlessVat"
						name="paymentMethod"
						value="Cashless payment with VAT"
						checked={selectedOption === 'Cashless payment with VAT'}
						onChange={handleOptionChange}
					/>
				</div>
				<div className={styles.paymentMethodOption}>
					<label htmlFor="cardTransfer">На карту</label>
					<input
						type="radio"
						id="cardTransfer"
						name="paymentMethod"
						value="Transfer from card to card"
						checked={selectedOption === 'Transfer from card to card'}
						onChange={handleOptionChange}
					/>
				</div>
				<div className={styles.paymentMethodOption}>
					<label htmlFor="cash">Наличными</label>
					<input
						type="radio"
						id="cash"
						name="paymentMethod"
						value="Cash"
						checked={selectedOption === 'Cash'}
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
