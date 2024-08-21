import { createSlice } from '@reduxjs/toolkit';

const electricitySlice = createSlice({
	name: 'electricity',
	initialState: {
		electricityCost: ''
	},
	reducers: {
		setElectricityCost(state, action) {
			state.electricityCost = action.payload;
		}
	}
});

export const { setElectricityCost } = electricitySlice.actions;
export default electricitySlice.reducer;
