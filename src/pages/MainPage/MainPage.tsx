import { useDispatch, useSelector } from 'react-redux';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import styles from './MainPage.module.css';
import { Button, Input } from '../../components/ui';
import { setElectricityCost } from '../../store/electricitySlice';
import { RootState } from '../../store/store';

export function MainPage() {
	const dispatch = useDispatch();
	const electricityCost = useSelector((state: RootState) => state.electricity.electricityCost);
	const navigate = useNavigate();

	const handleNextClick = () => {
		navigate('./devices'); 
	};

	return (
		<div className={styles.content}>
			<div className={styles.top}>
				<Button
					appearence='add_device'
					onClick={handleNextClick}
					className={styles.add_device}
				>
					<Plus />
					<p className={styles.no_underline}>Добавить устройство</p>
				</Button>
        
				<div className={styles.input}>
					<label className={styles.inputLabel}>Стоимость электричества:</label>
					<Input
						appearence="none_radius"
						placeholder='RUB/kWh'
						value={electricityCost === '0' ? '' : electricityCost}
						onChange={(e) => dispatch(setElectricityCost(e.target.value))}
					/>
				</div>
			</div>
		</div>
	);
}
