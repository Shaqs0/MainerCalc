import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styles from './Income.module.css';
import { Bitcoin, Coins, HandCoins, Zap } from 'lucide-react';
import axios from 'axios';
import { PREFIX } from '../../helpers/API';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';

const formatNumber = (number: number, fractionDigits = 2) => {
	return number.toLocaleString('ru-RU', {
		minimumFractionDigits: fractionDigits,
		maximumFractionDigits: fractionDigits,
	});
};

export function IncomePage() {
	const location = useLocation();
	const navigate = useNavigate();
	const incomeData = location.state?.incomeData;
	const devices = location.state?.devices; 

	const user_id = useSelector((state: RootState) => state.user.user_id);
	const userId = encodeURIComponent(user_id.toString());

	const [isRequestSent, setIsRequestSent] = useState(false);

	useEffect(() => {
		const storedRequestStatus = sessionStorage.getItem('isRequestSent');
		const hasRequestBeenSent = storedRequestStatus === 'true';
	
		if (hasRequestBeenSent || isRequestSent) return;
	
		if (devices) {
			devices.forEach(async (device: any) => {
				const basketData = {
					person_id: userId,
					product_id: device.device_id,
					product_num: device.device_quantity,
					product_name: device.device_name || 'Default Name', 
					device_full_name: device.device_full_name|| 'Default Full Name',
				};

				console.log('Sending to basket:', basketData);
	
				try {
					const response = await axios.post(`${PREFIX}/basket/add-num-product`, basketData, {
						headers: {
							'Content-Type': 'application/json',
						},
					});
	
					console.log('Basket API Response:', response.data);
				} catch (error) {
					console.error('Error adding product to basket:', error);
				}
			});
		}
	
		sessionStorage.setItem('isRequestSent', 'true');
		setIsRequestSent(true);
	}, [isRequestSent, userId, devices]);

	const [activeTab, setActiveTab] = useState<'day' | 'week' | 'month'>('day');

	const renderContent = () => {
		const { income, cost_of_electricity, profit } = incomeData || {};
		let currentIncome, currentCost, currentProfit;

		switch (activeTab) {
		case 'day':
			currentIncome = income?.day || {};
			currentCost = cost_of_electricity?.day || {};
			currentProfit = profit?.day || {};
			break;
		case 'week':
			currentIncome = income?.week || {};
			currentCost = cost_of_electricity?.week || {};
			currentProfit = profit?.week || {};
			break;
		case 'month':
			currentIncome = income?.month || {};
			currentCost = cost_of_electricity?.month || {};
			currentProfit = profit?.month || {};
			break;
		default:
			return null;
		}

		return (
			<div className={styles.detailsContainer}>
				<div className={styles.details}>
					<div className={styles.detailItem}>
						<span><Coins className={styles.coinsIcon}/>Доход:</span>
						<div className={styles.valueContainer}>
							<span className={styles.btc}>{formatNumber(currentIncome.costPerBitcoin || 0, 8)} BTC</span>
							<span className={styles.rub}>{formatNumber(currentIncome.costPerRub || 0)} RUB</span>
							<span className={styles.rub}>{formatNumber(currentIncome.costPerUsdt || 0)} USDT</span>
						</div>
					</div>
					<div className={styles.detailItem}>
						<span><Zap className={styles.zapIcon}/>Затраты на электричество:</span>
						<div className={styles.valueContainer}>
							<span className={styles.btc}>{formatNumber(currentCost.costPerBitcoin || 0, 8)} BTC</span>
							<span className={styles.rub}>{formatNumber(currentCost.costPerRub || 0)} RUB</span>
							<span className={styles.rub}>{formatNumber(currentCost.costPerUsdt || 0)} USDT</span>
						</div>
					</div>
					<div className={styles.detailItem}>
						<span><HandCoins className={styles.handCoinsIcon}/>Прибыль:</span>
						<div className={styles.valueContainer}>
							<span className={styles.btc}>{formatNumber(currentProfit.costPerBitcoin || 0, 8)} BTC</span>
							<span className={styles.rub}>{formatNumber(currentProfit.costPerRub || 0)} RUB</span>
							<span className={styles.rub}>{formatNumber(currentProfit.costPerUsdt || 0)} USDT</span>
						</div>
					</div>
				</div>
				<div className={styles.footer}>
					<span><Bitcoin className={styles.bitcoinIcon}/>Цена биткоина:</span>
					<div className={styles.cost}>
						<span>{formatNumber(incomeData.curs_costPerBitcoinRUB || 0)} RUB</span>
						<span>{formatNumber(incomeData.curs_costPerBitcoinBTC || 0)} USD</span>
					</div>
				</div>
			</div>
		);
	};

	const handleOrderButtonClick = () => {
		sessionStorage.removeItem('isRequestSent');
		sessionStorage.removeItem('requestData'); 
		navigate('/cart');
	};
	

	return (
		<div className={styles.pageContainer}>
			<div className={styles.container}>
				<div className={styles.header}>
					<p>Ваш приблизительный доход:</p>
					<div className={styles.incomeValue}>
						<span className={styles.positive}>
							{formatNumber(incomeData?.profit?.[activeTab]?.costPerRub || 0)}
						</span>
						<span> РУБ/{activeTab === 'day' ? 'день' : activeTab === 'week' ? 'неделя' : 'месяц'}</span>
					</div>
				</div>
				<div className={styles.tabMenu}>
					<button
						className={`${styles.tabButton} ${activeTab === 'day' ? styles.active : ''}`}
						onClick={() => setActiveTab('day')}
					>
						День
					</button>
					<button
						className={`${styles.tabButton} ${activeTab === 'week' ? styles.active : ''}`}
						onClick={() => setActiveTab('week')}
					>
						Неделя
					</button>
					<button
						className={`${styles.tabButton} ${activeTab === 'month' ? styles.active : ''}`}
						onClick={() => setActiveTab('month')}
					>
						Месяц
					</button>
				</div>
				{incomeData ? renderContent() : <p>Загрузка данных...</p>}
			</div>
			<button className={styles.orderButton} onClick={handleOrderButtonClick}>
				ЗАКАЗАТЬ ASIC-МАЙНЕРЫ
			</button>
		</div>
	);
}