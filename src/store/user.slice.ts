import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
	name: 'user',
	initialState: {
		user_id: '904504072',
		product_id: 0,
		product_name: '',
	},
	reducers: {
		setUserId(state, action) {
			state.user_id = action.payload;
		},
		setProductId(state, action) {
			state.product_id = action.payload;
		},
		setProductName(state, action) {
			state.product_name = action.payload;
		},
	},
});

export const { setUserId, setProductId, setProductName } = userSlice.actions;
export default userSlice.reducer;
