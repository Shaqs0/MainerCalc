import { Button } from '../../ui';
import styles from './DeviceCard.module.css';

interface DeviceCardProps {
	imageSrc: string;
	title: string;
}

export function DeviceCard({ imageSrc, title }: DeviceCardProps) {
	return (
		<div className={styles.content}>
			<img src={imageSrc} alt={title} className={styles.image} />
			<h3 className={styles.title}>{title}</h3>
			<Button appearence='device'>
				{title}  
			</Button>
		</div>
	);
}
