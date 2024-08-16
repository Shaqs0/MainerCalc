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
							<p className={styles.no_underline}>Add Device</p>
						</Button>
					</div>
				</Link>      
				<div className={styles.input}>
					<p>Electricity cost:</p>
					<Input appearence="none_radius" placeholder='RUB/kWh'/>
				</div>
			</div>
		</div>
	);
}
