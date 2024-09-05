import { useState } from 'react';
import styles from './ShopDeviceCard.module.css';
import { Button } from '../../ui';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store/store';
import axios from 'axios';
import { PREFIX } from '../../../helpers/API';

interface ShopDeviceCardProps {
  product_id?: number;
  imageSrc: string;
  title: string;
  hashrate: string;
  priceRUB: string;
  priceUSDT: string;
  onAddToCart: () => void;
  onRemoveFromCart: () => void;
  productNew?: boolean;
}
export function ShopDeviceCard({
	product_id,
	imageSrc,
	title,
	hashrate,
	priceRUB,
	priceUSDT,
	onAddToCart,
	onRemoveFromCart,
	productNew,
}: ShopDeviceCardProps) {
	const userId = useSelector((state: RootState) => state.user.user_id);
	const user_id = encodeURIComponent(userId.toString());
	const [quantity, setQuantity] = useState(0);


	const updateQuantity = async () => {
		try {
			const response = await axios.post(`${PREFIX}/basket/product-subtract`, {
				person_id: user_id,
				product_id: product_id,
			});

			if (response.status === 200) {
				console.log('subtract');
			}
		} catch (error) {
			console.log(`Error updating quantity: ${error}`);
		}
	};


	const handleAdd = () => {
		setQuantity((prevQuantity) => prevQuantity + 1);
		onAddToCart();
	};

	const handleRemove = () => {
		setQuantity((prevQuantity) => prevQuantity - 1);
		updateQuantity();
		onRemoveFromCart();

	};

	return (
		<div className={styles.container}>
			<img src={imageSrc} alt={title} className={styles.image} />
			<div className={styles.details}>
				<div className={styles.header}>
					<span className={styles.title}>{title}</span>
					{productNew && <span className={styles.newBadge}>NEW</span>}
				</div>
				<span className={styles.hashrate}>{hashrate}</span>
				<span className={styles.price}>Цена (RUB): {priceRUB}</span>
				<span className={styles.price}>Цена (USDT): {priceUSDT}</span>
			</div>
			<div className={styles.actions}>
				{quantity > 0 ? (
					<div className={styles.quantityControl}>
						<Button onClick={handleRemove} disabled={quantity === 0}>-</Button>
						<span className={styles.quantity}>{quantity}</span>
						<Button onClick={handleAdd}>+</Button>
					</div>
				) : (
					<Button onClick={handleAdd} className={styles.addButton}>Добавить</Button>
				)}
			</div>
		</div>
	);
}