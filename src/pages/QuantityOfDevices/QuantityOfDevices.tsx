import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button, Input } from '../../components/ui';
import styles from './QuantityOfDevices.module.css';

export function QuantityOfDevices() {
	const location = useLocation();
	const navigate = useNavigate();
	const { selectedModel, devices: existingDevices, electricityCost } = location.state || {};
	const [deviceQuantity, setDeviceQuantity] = useState('');
	const [electricityCostInput, setElectricityCostInput] = useState(electricityCost || '');

	const handleNextClick = () => {
		const newDevice = {
		  model: {
				...selectedModel,
				device_energy: selectedModel.device_energy || selectedModel.energy_consumption
		  },
		  quantity: parseInt(deviceQuantity, 10) || 1 
		};
	  
		navigate('./total', { 
		  state: { 
				newDevice,
				devices: existingDevices,
				electricityCost: electricityCostInput 
		  }
		});
	  };
	  

	return (
		<div className={styles.container}>
			<div>
				<p className={styles.title}>Введите количество устройств</p>
				<Input
					appearence="radius"
					placeholder="Шт"
					value={deviceQuantity}
					onChange={(e) => setDeviceQuantity(e.target.value)}
					className={styles.input}
				/>
			</div>
			<div className={styles.buttonWrapper}>
				<Button appearence="next" onClick={handleNextClick}>
      Далее
				</Button>
			</div>
		</div>

	);
}
