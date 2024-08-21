import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ElectricityState {
    electricityCost: string;
}

const initialState: ElectricityState = {
	electricityCost: '0',
};

const electricitySlice = createSlice({
	name: 'electricity',
	initialState,
	reducers: {
		setElectricityCost: (state, action: PayloadAction<string>) => {
			state.electricityCost = action.payload;
		},
	},
});

export const { setElectricityCost } = electricitySlice.actions;
export default electricitySlice.reducer;
