import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './PaymentPage.module.css';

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
			alert('Please select a payment method');
		}
	};

	return (
		<div className={styles.container}>
			<div className={styles.paymentMethodBox}>
				<div className={styles.paymentMethodTitle}>PAYMENT METHOD</div>
				<div className={styles.paymentMethodOption}>
					<label htmlFor="usdtSelf">USDT (pay by myself)</label>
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
					<label htmlFor="usdtManager">USDT (pay with the manager)</label>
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
					<label htmlFor="cashlessVat">Cashless payment with VAT</label>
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
					<label htmlFor="cardTransfer">Transfer from card to card</label>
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
					<label htmlFor="cash">Cash</label>
					<input
						type="radio"
						id="cash"
						name="paymentMethod"
						value="Cash"
						checked={selectedOption === 'Cash'}
						onChange={handleOptionChange}
					/>
				</div>
				<button className={styles.nextButton} onClick={handleNextClick}>
                    NEXT
				</button>
			</div>
		</div>
	);
}
