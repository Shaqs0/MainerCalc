import { Link } from 'react-router-dom';
import styles from './StartPage.module.css';

export function StartPage () {
	return (
		<div className={styles.container}>
			<Link to='/shop_devices' className={styles.btn}>
				SHOP
			</Link>
			<Link to='/main' className={styles.btn}>
				Calculator
			</Link>
			<Link to='/ref' className={styles.btn}>
				REF
			</Link>
		</div>
	);
}
