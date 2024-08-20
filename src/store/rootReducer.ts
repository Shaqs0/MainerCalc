import { combineReducers } from '@reduxjs/toolkit';
import deviceCardSlice from './deviceCardSlice';


const rootReducer = combineReducers({
	deviceCard: deviceCardSlice,

});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
