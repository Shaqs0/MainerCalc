import { Link } from 'react-router-dom';
import styles from './StartPage.module.css';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { setUserId } from '../../store/user.slice';

export function StartPage() {
	const dispatch = useDispatch();
	const user = window.Telegram.WebApp.initDataUnsafe.user;

	useEffect(() => {
		dispatch(setUserId(user?.id.toString()));
	}, [dispatch]);

	return (
		<div className={styles.container}>
			<Link to='./shop_devices' className={styles.btn}>
				<img src='src/pages/StartPage/shop.jpg' alt='Shop' />
			</Link>
			<Link to='/main' className={styles.btn}>
				<img src='src/pages/StartPage/calc.jpg' alt='Calculator' />
			</Link>
		</div>
	);
}
