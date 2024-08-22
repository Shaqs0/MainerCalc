import { useState } from 'react';
import styles from './Income.module.css';
import { Bitcoin, Coins, HandCoins, Zap } from 'lucide-react';

const formatNumber = (number: number, fractionDigits = 2) => {
	return number.toLocaleString('en-US', {
		minimumFractionDigits: fractionDigits,
		maximumFractionDigits: fractionDigits,
	});
};

export function IncomePage() {
	const [activeTab, setActiveTab] = useState<'day' | 'week' | 'month'>('day');

	const renderContent = () => {
		switch (activeTab) {
		case 'day':
			return (
				<div className={styles.detailsContainer}>
					<div className={styles.details}>
						<div className={styles.detailItem}>
							<span><Coins className={styles.coinsIcon}/>Income:</span>
							<div className={styles.valueContainer}>
								<span className={styles.btc}>{formatNumber(0.00051088, 8)} BTC</span>
								<span className={styles.usd}>{formatNumber(30.63)} USD</span>
							</div>
						</div>
						<div className={styles.detailItem}>
							<span><Zap className={styles.zapIcon}/>Electricity cost:</span>
							<div className={styles.valueContainer}>
								<span className={styles.btc}>{formatNumber(69.58141043, 8)} BTC</span>
								<span className={styles.usd}>{formatNumber(4171392.00)} USD</span>
							</div>
						</div>
						<div className={styles.detailItem}>
							<span><HandCoins className={styles.handCoinsIcon}/>Profit:</span>
							<div className={styles.valueContainer}>
								<span className={`${styles.btc} ${styles.negative}`}>{formatNumber(-69.58089955, 8)} BTC</span>
								<span className={`${styles.usd} ${styles.negative}`}>{formatNumber(-4171361.37)} USD</span>
							</div>
						</div>
					</div>
					<div className={styles.footer}>
						<span><Bitcoin className={styles.bitcoinIcon}/>Bitcoin price:</span>
						<span>{formatNumber(59949.81)} USD</span>
					</div>
				</div>
			);
		case 'week':
			return (
				<div className={styles.detailsContainer}>
					<div className={styles.details}>
						<div className={styles.detailItem}>
							<span><Coins className={styles.coinsIcon}/>Income:</span>
							<div className={styles.valueContainer}>
								<span className={styles.btc}>{formatNumber(0.00043575, 8)} BTC</span>
								<span className={styles.usd}>{formatNumber(25.31)} USD</span>
							</div>
						</div>
						<div className={styles.detailItem}>
							<span><Zap className={styles.zapIcon}/>Electricity cost:</span>
							<div className={styles.valueContainer}>
								<span className={styles.btc}>{formatNumber(0.00000000, 8)} BTC</span>
								<span className={styles.usd}>{formatNumber(0.00)} USD</span>
							</div>
						</div>
						<div className={styles.detailItem}>
							<span><HandCoins className={styles.handCoinsIcon}/>Profit:</span>
							<div className={styles.valueContainer}>
								<span className={styles.btc}>{formatNumber(0.00043575, 8)} BTC</span>
								<span className={styles.usd}>{formatNumber(25.31)} USD</span>
							</div>
						</div>
					</div>
					<div className={styles.footer}>
						<span><Bitcoin className={styles.bitcoinIcon}/>Bitcoin price:</span>
						<span>{formatNumber(58084.97)} USD</span>
					</div>
				</div>
			);
		case 'month':
			return (
				<div className={styles.detailsContainer}>
					<div className={styles.details}>
						<div className={styles.detailItem}>
							<span><Coins className={styles.coinsIcon}/>Income:</span>
							<div className={styles.valueContainer}>
								<span className={styles.btc}>{formatNumber(0.01523064, 8)} BTC</span>
								<span className={styles.usd}>{formatNumber(914.49)} USD</span>
							</div>
						</div>
						<div className={styles.detailItem}>
							<span><Zap className={styles.zapIcon}/>Electricity cost:</span>
							<div className={styles.valueContainer}>
								<span className={styles.btc}>{formatNumber(2087.44243056, 8)} BTC</span>
								<span className={styles.usd}>{formatNumber(125131776.00)} USD</span>
							</div>
						</div>
						<div className={styles.detailItem}>
							<span><HandCoins className={styles.handCoinsIcon}/>Profit:</span>
							<div className={styles.valueContainer}>
								<span className={`${styles.btc} ${styles.negative}`}>{formatNumber(-2087.42719992, 8)} BTC</span>
								<span className={`${styles.usd} ${styles.negative}`}>{formatNumber(-125130861.51)} USD</span>
							</div>
						</div>
					</div>
					<div className={styles.footer}>
						<span><Bitcoin className={styles.bitcoinIcon}/>Bitcoin price:</span>
						<span>{formatNumber(59949.81)} USD</span>
					</div>
				</div>
			);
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
						<span className={styles.negative}>{formatNumber(-4171361.37)}</span>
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
