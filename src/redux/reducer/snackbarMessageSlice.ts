import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type SnackbarType = 'success' | 'error' | 'warning' | 'info';

export interface SnackbarMessage {
    id: number;
    message: string;
    type: SnackbarType;
}

interface SnackbarState {
    messages: SnackbarMessage[];
}

const initialState: SnackbarState = {
    messages: [],
};

let nextSnackbarId = 1;

const snackbarMessageSlice = createSlice({
    name: 'snackbar',
    initialState,
    reducers: {
        showSnackbar: ( state, action: PayloadAction<{ message: string; type: SnackbarType; }> ) => {
            state.messages.push({ id: nextSnackbarId++, ...action.payload });
        },
        hideSnackbar: (state, action: PayloadAction<number>) => {
            state.messages = state.messages.filter((msg) => msg.id !== action.payload);
        },
        clearAllSnackbars: (state) => {
            state.messages = [];
        },
    },
});

export const { showSnackbar, hideSnackbar, clearAllSnackbars } = snackbarMessageSlice.actions;
export default snackbarMessageSlice.reducer;
