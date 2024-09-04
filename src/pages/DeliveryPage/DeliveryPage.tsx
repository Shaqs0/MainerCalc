import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './DeliveryPage.module.css';
import { Button } from '../../components/ui';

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
				<h2 className={styles.title}>Ваши данные</h2>
				<div className={styles.inputGroup}>
					<label className={styles.label}>ФИО</label>
					<input
						type="text"
						placeholder="Имя Фамилия Отчество"
						className={styles.input}
						value={fullName}
						onChange={(e) => setFullName(e.target.value)}
					/>
				</div>
				<div className={styles.inputGroup}>
					<label className={styles.label}>Телефон</label>
					<input
						type="text"
						placeholder="Телефон"
						className={styles.input}
						value={phone}
						onChange={(e) => setPhone(e.target.value)}
					/>
				</div>
			</div>

			<div className={styles.section}>
				<h2 className={styles.title}>Адрес доставки</h2>
				<div className={styles.inputGroup}>
					<label className={styles.label}>Адрес</label>
					<input
						type="text"
						placeholder="Адрес доставки"
						className={styles.input}
						value={address}
						onChange={(e) => setAddress(e.target.value)}
					/>
				</div>
			</div>

			<div className={styles.section}>
				<h2 className={styles.title}>Комментарий для заказа</h2>
				<textarea
					placeholder="Введите комментарий"
					className={styles.textarea}
					value={comment}
					onChange={(e) => setComment(e.target.value)}
				></textarea>
			</div>

			<div className={styles.buttonWrapper}>
				<Button appearence="next" onClick={handleNext}>
      Далее	
				</Button>
			</div>
		</div>
	);
}
