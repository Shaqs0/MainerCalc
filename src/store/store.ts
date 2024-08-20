import { configureStore } from '@reduxjs/toolkit';
import { saveState } from './storage';
import cartSlice, { CART_PERSISTENT_STATE } from './cart.slice';
import deviceCardSlice from './deviceCardSlice';


export const store = configureStore({
	reducer: {
		device: deviceCardSlice,
		cart: cartSlice,
	}
});

store.subscribe(() => {
	saveState( store.getState().cart, CART_PERSISTENT_STATE);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispath = typeof store.dispatch