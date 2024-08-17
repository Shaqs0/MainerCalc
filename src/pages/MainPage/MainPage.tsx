import styles from './MainPage.module.css';
import { Button, Input } from '../../components/ui';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export function MainPage() {
	return (
		<div className={styles.content}>
			<div className={styles.top}>
				<Link to='/devices' className={styles.link}>
					<div className={styles.add_device}>
						<Button appearence='add_device'>
							<Plus/>
							<p className={styles.no_underline}>Добавить устройство</p>
						</Button>
					</div>
				</Link>      
				<div className={styles.input}>
					<p>Стоимость электричества:</p>
					<Input appearence="none_radius" placeholder='RUB/kWh'/>
				</div>
				<div className={styles.buttonWrapper}>
					<Button appearence='next'>NEXT</Button>
				</div>
			</div>
		</div>
	);
}
