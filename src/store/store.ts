import { configureStore } from '@reduxjs/toolkit';
import cartSlice, { CART_PERSISTENT_STATE } from './cart.slice';
import deviceCardSlice from './deviceCardSlice';
import electricityReducer from './electricitySlice';
import { saveState } from './storage';
import modelReducer from './modelSlice';
import userReducer from './user.slice';



export const store = configureStore({
	reducer: {
		device: deviceCardSlice,
		cart: cartSlice,
		electricity: electricityReducer,
		model: modelReducer,
		user: userReducer,
	},
});

store.subscribe(() => {
	saveState(store.getState().cart, CART_PERSISTENT_STATE);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
