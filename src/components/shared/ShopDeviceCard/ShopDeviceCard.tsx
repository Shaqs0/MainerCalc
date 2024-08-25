import { useState, useEffect } from 'react';
import styles from './ShopDeviceCard.module.css';
import { Button } from '../../ui';

interface ShopDeviceCardProps {
	imageSrc: string;
	title: string;
	hashrate: string;
	priceRUB: string;
	priceUSDT: string;
	onAddToCart: () => void;
	onRemoveFromCart: () => void; 
}

export function ShopDeviceCard({
	imageSrc,
	title,
	hashrate,
	priceRUB,
	priceUSDT,
	onAddToCart,
	onRemoveFromCart
}: ShopDeviceCardProps) {
	const [quantity, setQuantity] = useState(0);

	useEffect(() => {
		if (quantity > 0) {
			onAddToCart();
		} else {
			onRemoveFromCart();
		}
	}, [quantity, onAddToCart, onRemoveFromCart]);

	const handleAdd = () => {
		setQuantity(prevQuantity => prevQuantity + 1);
	};

	const handleRemove = () => {
		if (quantity > 0) {
			setQuantity(prevQuantity => prevQuantity - 1);
		}
	};

	return (
		<div className={styles.container}>
			<img src={imageSrc} alt={title} className={styles.image} />
			<div className={styles.details}>
				<div className={styles.header}>
					<span className={styles.title}>{title}</span>
				</div>
				<span className={styles.hashrate}>{hashrate}</span>
				<span className={styles.price}>Цена (RUB): {priceRUB}</span>
				<span className={styles.price}>Цена (USDT): {priceUSDT}</span>
			</div>
			<div className={styles.actions}>
				{quantity > 0 ? (
					<div className={styles.quantityControl}>
						<Button onClick={handleRemove}>-</Button>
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
