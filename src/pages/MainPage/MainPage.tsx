import { useDispatch, useSelector } from 'react-redux';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import styles from './MainPage.module.css';
import { RootState } from '../../store/store';
import { Button, Input } from '../../components/ui';
import { setElectricityCost } from '../../store/electricitySlice';

export function MainPage() {
	const dispatch = useDispatch();
	const electricityCost = useSelector((state: RootState) => state.electricity.electricityCost);
	const navigate = useNavigate();

	const handleNextClick = () => {
		navigate('/devices'); 
	};

	return (
		<div className={styles.content}>
			<div className={styles.top}>
				<Button
					appearence='add_device'
					onClick={handleNextClick}
				>
					<Plus />
					<p className={styles.no_underline}>Добавить устройство</p>
				</Button>
				<div className={styles.input}>
					<p>Стоимость электричества:</p>
					<Input
						appearence="none_radius"
						placeholder='RUB/kWh'
						value={electricityCost}
						onChange={(e) => dispatch(setElectricityCost(e.target.value))}
					/>
				</div>
			</div>
		</div>
	);
}
