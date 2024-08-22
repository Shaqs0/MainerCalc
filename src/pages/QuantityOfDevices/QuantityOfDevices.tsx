import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button, Input } from '../../components/ui';
import styles from './QuantityOfDevices.module.css';

export function QuantityOfDevices() {
	const location = useLocation();
	const navigate = useNavigate();
	const { selectedModel, brand, devices: existingDevices, electricityCost } = location.state || {};
	const [deviceQuantity, setDeviceQuantity] = useState('');
	const [electricityCostInput, setElectricityCostInput] = useState(electricityCost || '');

	const handleNextClick = () => {
		const newDevice = {
			model: selectedModel,
			quantity: parseInt(deviceQuantity, 10) || 1 
		};

		navigate('/total', { 
			state: { 
				newDevice,
				devices: existingDevices,
				electricityCost: electricityCostInput 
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
					value={electricityCostInput}
					onChange={(e) => setElectricityCostInput(e.target.value)}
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
