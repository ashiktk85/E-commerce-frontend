import { configureStore } from '@reduxjs/toolkit';
import authReducer from './user/slices/authSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

export default store;
