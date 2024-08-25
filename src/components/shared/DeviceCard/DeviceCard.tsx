import { Button } from '../../ui';
import styles from './DeviceCard.module.css';

interface DeviceCardProps {
  imageSrc?: string;
  title: string;
  description?: string;
}

export function DeviceCard({ imageSrc, title, description }: DeviceCardProps) {
	return (
		<div className={styles.content}>
			<div className={styles.textContainer}>
			</div>
			<Button className={styles.button}>
				<div className={styles.buttonContent}>
					{imageSrc && (
						<img src={imageSrc} alt={title} className={styles.buttonImage} />
					)}
					<div className={styles.buttonText}>
						<span className={styles.buttonTitle}>{title}</span>
						<span className={styles.buttonHashrate}>{description}</span>
					</div>
				</div>
			</Button>
		</div>
	);
}
