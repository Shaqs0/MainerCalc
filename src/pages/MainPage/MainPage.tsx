import styles from './MainPage.module.css';
import { Input } from '../../components/ui';


export function MainPage () {
	return (
		<div className={styles.input}>
			<Input appearence="none_radius"></Input>
		</div>
	);
}