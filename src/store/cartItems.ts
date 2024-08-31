import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CartItem {
    product_id: string;
    name: string;
    quantity: number;
    priceUSDT: number;
    hashrate: string;
    image: string | undefined;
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
		addItemsToCart: (state, action: PayloadAction<CartItem[]>) => {
			state.items = action.payload;
		},
	},
});

export const { addItemsToCart } = cartSlice.actions;
export default cartSlice.reducer;
