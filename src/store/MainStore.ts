import { configureStore } from "@reduxjs/toolkit";

import AuthSlice from '@/store/AuthSlice'


const MainStore = configureStore({
    reducer:{
        authStore: AuthSlice,
    }
});

export type RootState = ReturnType<typeof MainStore.getState>
export type AppDispatch = typeof MainStore.dispatch

export default MainStore
