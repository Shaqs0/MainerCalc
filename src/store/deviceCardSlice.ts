
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Device } from '../pages/DevicesPage/DevicesPage';

interface DeviceState {
  devices: Device[];
}

const initialState: DeviceState = {
	devices: [], 
};

const deviceCardSlice = createSlice({
	name: 'device',
	initialState,
	reducers: {
		setDeviceData(state, action: PayloadAction<Device[]>) {
			state.devices = action.payload;
		},
	},
});

export const { setDeviceData } = deviceCardSlice.actions;
export default deviceCardSlice.reducer;
