import { configureStore } from '@reduxjs/toolkit';

import authUserReducer from '@redux/reducer/authUserSlice';
import dialogReducer from '@redux/reducer/dialogSlice';
import drawerReducer from '@redux/reducer/drawerSlice';
import refreshReducer from '@redux/reducer/refreshSlice';
import snackbarReducer from '@redux/reducer/snackbarMessageSlice';
import permissionReducer from '@redux/reducer/permissionSlice';
import LocationReducer from "@redux/reducer/locationSlice";
import traceReducer from "@redux/reducer/traceSlice";
const isUAT = import.meta.env.VITE_IS_LIVE === '0';

const rootReducer = {
    authUser: authUserReducer,
    dialog: dialogReducer,
    drawer: drawerReducer,
    refresh: refreshReducer,
    snackbar: snackbarReducer,
    permission: permissionReducer,
    location: LocationReducer,
    trace: traceReducer,

};

const store = configureStore({
    reducer: rootReducer,
    devTools: isUAT,
});
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

export default store;