import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import styles from './Income.module.css';
import { Bitcoin, Coins, HandCoins, Zap } from 'lucide-react';

const formatNumber = (number: number | undefined, fractionDigits = 2) => {
	if (number === undefined || number === null) {
		return 'N/A'; 
	}
	return number.toLocaleString('en-US', {
		minimumFractionDigits: fractionDigits,
		maximumFractionDigits: fractionDigits,
	});
};

interface IncomeData {
    income: number; // BTC
    electricityCost: number; // BTC
    profit: number; // BTC
    bitcoinPrice: number; // USD
}

export function IncomePage() {
	const location = useLocation();
	const { incomeData } = location.state as { incomeData?: IncomeData };

	const [activeTab, setActiveTab] = useState<'day' | 'week' | 'month'>('day');

	const income = incomeData?.income ?? 0;
	const electricityCost = incomeData?.electricityCost ?? 0;
	const profit = incomeData?.profit ?? 0;
	const bitcoinPrice = incomeData?.bitcoinPrice ?? 0;

	const renderContent = () => {
		if (!incomeData) {
			return <p>No data available</p>;
		}

		switch (activeTab) {
		case 'day':
			return (
				<div className={styles.detailsContainer}>
					<div className={styles.details}>
						<div className={styles.detailItem}>
							<span><Coins className={styles.coinsIcon}/>Income:</span>
							<div className={styles.valueContainer}>
								<span className={styles.btc}>{formatNumber(income, 8)} BTC</span>
								<span className={styles.usd}>{formatNumber(income * bitcoinPrice)} USD</span>
							</div>
						</div>
						<div className={styles.detailItem}>
							<span><Zap className={styles.zapIcon}/>Electricity cost:</span>
							<div className={styles.valueContainer}>
								<span className={styles.btc}>{formatNumber(electricityCost, 8)} BTC</span>
								<span className={styles.usd}>{formatNumber(electricityCost * bitcoinPrice)} USD</span>
							</div>
						</div>
						<div className={styles.detailItem}>
							<span><HandCoins className={styles.handCoinsIcon}/>Profit:</span>
							<div className={styles.valueContainer}>
								<span className={`${styles.btc} ${styles.negative}`}>{formatNumber(profit, 8)} BTC</span>
								<span className={`${styles.usd} ${styles.negative}`}>{formatNumber(profit * bitcoinPrice)} USD</span>
							</div>
						</div>
					</div>
					<div className={styles.footer}>
						<span><Bitcoin className={styles.bitcoinIcon}/>Bitcoin price:</span>
						<span>{formatNumber(bitcoinPrice)} USD</span>
					</div>
				</div>
			);
		case 'week':
			return null;
		case 'month':
			return null;
		default:
			return null;
		}
	};

	return (
		<div className={styles.pageContainer}>
			<div className={styles.container}>
				<div className={styles.header}>
					<p>Your approximate income:</p>
					<div className={styles.incomeValue}>
						<span className={styles.negative}>{formatNumber(profit)}</span>
						<span> USD/day</span>
					</div>
				</div>
				<div className={styles.tabMenu}>
					<button
						className={`${styles.tabButton} ${activeTab === 'day' ? styles.active : ''}`}
						onClick={() => setActiveTab('day')}
					>
                        Day
					</button>
					<button
						className={`${styles.tabButton} ${activeTab === 'week' ? styles.active : ''}`}
						onClick={() => setActiveTab('week')}
					>
                        Week
					</button>
					<button
						className={`${styles.tabButton} ${activeTab === 'month' ? styles.active : ''}`}
						onClick={() => setActiveTab('month')}
					>
                        Month
					</button>
				</div>
				{renderContent()}
			</div>
			<button className={styles.orderButton}>ORDER ASIC-MINERS</button>
		</div>
	);
}
