import { createSlice } from '@reduxjs/toolkit';

const modelSlice = createSlice({
	name: 'model',
	initialState: {
		selectedModel: null,
		deviceQuantity: '',
	},
	reducers: {
		setSelectedModel(state, action) {
			state.selectedModel = action.payload;
		},
		setDeviceQuantity(state, action) {
			state.deviceQuantity = action.payload;
		},
	},
});

export const { setSelectedModel, setDeviceQuantity } = modelSlice.actions;
export default modelSlice.reducer;
