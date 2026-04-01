import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type DialogSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

type DialogState = {
    isOpen: boolean;
    dialogType: string;
    isFullScreen: boolean;
    status: string;
    payload: any;
    title: string;
    size: DialogSize;
};

type DialogPayload = Partial<Omit<DialogState, 'isOpen'>>;

const initialState: DialogState = {
    isOpen: false,
    dialogType: '',
    isFullScreen: false,
    status: '',
    payload: null,
    title: '',
    size: 'sm',
};

const dialogSlice = createSlice({
    name: 'dialog',
    initialState,
    reducers: {
        openDialog: (state, action: PayloadAction<DialogPayload>) => {
            Object.assign(state, { isOpen: true, ...action.payload });
        },
        closeDialog: () => initialState,
    },
});

export const { openDialog, closeDialog } = dialogSlice.actions;
export default dialogSlice.reducer;
