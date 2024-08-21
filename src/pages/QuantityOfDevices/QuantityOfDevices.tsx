import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button, Input } from '../../components/ui';
import styles from './QuantityOfDevices.module.css';

export function QuantityOfDevices() {
	const location = useLocation();
	const navigate = useNavigate();
	const { selectedModel, brand } = location.state || {};
	const [deviceQuantity, setDeviceQuantity] = useState('');
	const [electricityCost, setElectricityCost] = useState('');

	const handleNextClick = () => {
		navigate('/total', { 
			state: { 
				selectedModel, 
				deviceQuantity,
				electricityCost // Передаем стоимость электроэнергии
			}
		});
	};

	return (
		<div className={styles.container}>
			<h1>Введите количество для {selectedModel?.name}</h1>
			<div>
				<p className={styles.title}>Количество устройств</p>
				<Input
					appearence="radius"
					placeholder="pcs"
					value={deviceQuantity}
					onChange={(e) => setDeviceQuantity(e.target.value)}
					className={styles.input}
				/>
			</div>
			<div>
				<p className={styles.title}>Стоимость электроэнергии</p>
				<Input
					appearence="radius"
					placeholder="RUB/kWh"
					value={electricityCost}
					onChange={(e) => setElectricityCost(e.target.value)}
					className={styles.input}
				/>
			</div>
			<div className={styles.buttonWrapper}>
				<Button appearence="next" onClick={handleNextClick}>
          NEXT
				</Button>
			</div>
		</div>
	);
}
