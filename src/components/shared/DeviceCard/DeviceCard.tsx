import { Button } from '../../ui';
import styles from './DeviceCard.module.css';

interface DeviceCardProps {
	imageSrc: string;
	title: string;
	description?: string; 
}

export function DeviceCard({ imageSrc, title, description }: DeviceCardProps) {
	return (
		<div className={styles.content}>
			<img src={imageSrc} alt={title} className={styles.image} />
			<div className={styles.textContainer}>
				<h3 className={styles.title}>{title}</h3>
				{description && <p className={styles.description}>{description}</p>}
			</div>
			<Button appearence='device'>
				Подробнее
			</Button>
		</div>
	);
}
