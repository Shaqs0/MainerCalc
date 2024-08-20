import { Button } from '../../components/ui';
import styles from './CartPage.module.css';

export function CartPage() {
	return (
		<div className={styles.container}>
			<div className={styles.order}>
				<p className={styles.order_header}>Order #</p>
				<div className={styles.order_content}>
					<p className={styles.item_name}>Jasminer X16-P</p>
					<div className={styles.order_info}>
						<p className={styles.label}>Hashrate:</p>
						<span className={styles.value}>5800 mh</span>
					</div>
					<div className={styles.order_info}>
						<p className={styles.label}>Count:</p>
						<span className={styles.value}>1</span>
					</div>
				</div>
				<div className={styles.order_footer}>
					<p>Total:</p>
					<span>6499 USDT</span>
				</div>
			</div>
			<div className={styles.pay}>
				<Button>USDT (pay by myself)</Button>
				<Button>Shipping method</Button>
				<Button>Contact details</Button>
			</div>
			<div className={styles.footer}>
				<p className={styles.cancel}>Cancel</p>
				<button className={styles.check}>Checkout</button>
			</div>
		</div>
	);
}
