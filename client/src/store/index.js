import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import hydrationReducer from './hydrationSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    hydration: hydrationReducer
  }
});

export default store;
