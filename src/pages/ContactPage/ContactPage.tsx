import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './ContactPage.module.css';
import { PREFIX } from '../../helpers/API';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { Button } from '../../components/ui';
import { Spinner } from '../../components/ui/Spinner/Spinner';


export function ContactPage() {
	const [fullName, setFullName] = useState('');
	const [phone, setPhone] = useState('');
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();
	const userId = useSelector((state: RootState) => state.user.user_id);
	const user_id = encodeURIComponent(String(userId));

	const handleNext = async () => {
		setLoading(true); 
		const contactData = {
			fullName: String(fullName),
			phone: String(phone),
		};
		localStorage.setItem('contactData', JSON.stringify(contactData));

		await sendApplication();

		setLoading(false);
		navigate('/front/v1');
	};

	const sendApplication = async () => {
		const paymentData = JSON.parse(localStorage.getItem('paymentData'));
		const shippingData = JSON.parse(localStorage.getItem('shippingData'));
		const contactData = JSON.parse(localStorage.getItem('contactData'));

		const requestData = {
			person_id: String(user_id),
			payment_method: String(paymentData.payment_method),
			shipping_method: String(shippingData.deliveryMethod),
			contact_information: {
				surname: String(contactData.fullName.split(' ')[0] || ''),
				name: String(contactData.fullName.split(' ')[1] || ''),
				patronymic: String(contactData.fullName.split(' ')[2] || '')
			},
			phone_number: String(contactData.phone),
			save_person_data: true
		};

		try {
			const response = await axios.post(`${PREFIX}/basket/sending-application`, requestData, {
				headers: {
					'Content-Type': 'application/json',
				},
			});

			if (response.status === 200) {
				alert('Заявка успешно отправлена!');
			}
		} catch (error) {
			console.log('Error sending order:', error);
		}
	};

	return (
		<div className={styles.container}>
			<div className={styles.contactBox}>
				<div className={styles.contactTitle}>Ваши контактные данные</div>
				<input
					type="text"
					placeholder="Фамилия Имя Отчество"
					className={styles.inputField}
					value={fullName}
					onChange={(e) => setFullName(e.target.value)}
				/>
				<input
					type="text"
					placeholder="Телефон"
					className={styles.inputField}
					value={phone}
					onChange={(e) => setPhone(e.target.value)}
				/>
				<div className={styles.buttonWrapper}>
					<Button appearence="next" onClick={handleNext} disabled={loading}>
						Далее
					</Button>
				</div>
				{loading && <div className={styles.spinnerWrapper}><Spinner /></div>}
			</div>
		</div>
	);
}