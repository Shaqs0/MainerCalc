import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styles from './Income.module.css';
import { Bitcoin, Coins, HandCoins, Zap } from 'lucide-react';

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
					{/* Блок с доходом */}
					<div className={styles.detailItem}>
						<span><Coins className={styles.coinsIcon}/>Доход:</span>
						<div className={styles.valueContainer}>
							<span className={styles.btc}>{formatNumber(currentIncome.costPerBitcoin || 0, 8)} BTC</span>
							<span className={styles.rub}>{formatNumber(currentIncome.costPerRub || 0)} RUB</span>
							<span className={styles.rub}>{formatNumber(currentIncome.costPerUsdt || 0)} USDT</span>
						</div>
					</div>
					{/* Блок с расходами на электричество */}
					<div className={styles.detailItem}>
						<span><Zap className={styles.zapIcon}/>Затраты на электричество:</span>
						<div className={styles.valueContainer}>
							<span className={styles.btc}>{formatNumber(currentCost.costPerBitcoin || 0, 8)} BTC</span>
							<span className={styles.rub}>{formatNumber(currentCost.costPerRub || 0)} RUB</span>
							<span className={styles.rub}>{formatNumber(currentCost.costPerUsdt || 0)} USDT</span>
						</div>
					</div>
					{/* Блок с прибылью */}
					<div className={styles.detailItem}>
						<span><HandCoins className={styles.handCoinsIcon}/>Прибыль:</span>
						<div className={styles.valueContainer}>
							<span className={styles.btc}>{formatNumber(currentProfit.costPerBitcoin || 0, 8)} BTC</span>
							<span className={styles.rub}>{formatNumber(currentProfit.costPerRub || 0)} RUB</span>
							<span className={styles.rub}>{formatNumber(currentProfit.costPerUsdt || 0)} USDT</span>
						</div>
					</div>
				</div>
				{/* Отображение цены биткоина */}
				<div className={styles.footer}>
					<span><Bitcoin className={styles.bitcoinIcon}/>Цена биткоина:</span>
					<span>{formatNumber(incomeData.curs_costPerBitcoinRUB || 0)} RUB</span>
				</div>
			</div>
		);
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
						<span> RUB/{activeTab}</span>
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
			<button className={styles.orderButton} onClick={() => navigate('/cart')}>
        ЗАКАЗАТЬ ASIC-МАЙНЕРЫ
			</button>
		</div>
	);
}
