import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from './store';

interface CartItem {
    product_id: string;
    name: string;
    hashrate: string;
    priceRUB: string;
    priceUSDT: string;
    quantity: number;
}

interface CartState {
    items: CartItem[];
}

const initialState: CartState = {
	items: [],
};

const cartSlice = createSlice({
	name: 'cart',
	initialState,
	reducers: {
		addToCart(state, action: PayloadAction<CartItem>) {
			const existingItemIndex = state.items.findIndex(item => item.product_id === action.payload.product_id);
			if (existingItemIndex >= 0) {
				state.items[existingItemIndex].quantity += 1;
			} else {
				state.items.push({ ...action.payload, quantity: 1 });
			}
		},
		removeFromCart(state, action: PayloadAction<{ product_id: string }>) {
			const existingItemIndex = state.items.findIndex(item => item.product_id === action.payload.product_id);
			if (existingItemIndex >= 0 && state.items[existingItemIndex].quantity > 1) {
				state.items[existingItemIndex].quantity -= 1;
			} else {
				state.items = state.items.filter(item => item.product_id !== action.payload.product_id);
			}
		},
		clearCart(state) {
			state.items = [];
		}
	},
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;

export const selectCartItems = (state: RootState) => state.cart.items;

export default cartSlice.reducer;
