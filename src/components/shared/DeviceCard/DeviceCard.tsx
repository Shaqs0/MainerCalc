import { Button } from '../../ui';
import styles from './DeviceCard.module.css';

interface DeviceCardProps {
  imageSrc?: string;
  title: string;
  description?: string;
  extraction?: boolean;
  onClick?: () => void;
}

export function DeviceCard({ imageSrc, title, description, extraction = true, onClick }: DeviceCardProps) {
	return (
		<div 
			className={`${styles.content} ${!extraction ? styles.disabled : ''}`} 
			onClick={extraction ? onClick : undefined}
		>
			<div className={styles.textContainer}>
				<Button className={styles.button}>
					<div className={styles.buttonContent}>
						{imageSrc && (
							<img src={imageSrc} alt={title} className={styles.buttonImage} />
						)}
						<div className={styles.buttonText}>
							<span className={styles.buttonTitle}>{title}</span>
							<span className={styles.buttonHashrate}> {description}</span> 
							{!extraction && (
								<span className={styles.unavailableText}>Товар для расчёта недоступен</span>
							)}
						</div>
					</div>
				</Button>
			</div>
		</div>
	);
}
