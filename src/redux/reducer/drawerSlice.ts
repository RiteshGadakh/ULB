import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type DrawerWidthOptions = 'xl' | 'lg' | 'md' | 'sm' | '';

interface DrawerState {
    drawerType: string;
    open: boolean;
    drawerData: any;
    isFullScreen: boolean;
    drawerWidth: DrawerWidthOptions;
    title: string;
}

const initialState: DrawerState = {
    drawerType: '',
    open: false,
    drawerData: {},
    title: '',
    isFullScreen: false,
    drawerWidth: '',
};

const drawerSlice = createSlice({
    name: 'drawer',
    initialState,
    reducers: {
        openDrawer: (state, action: PayloadAction<Partial<DrawerState>>) => {
            Object.assign(state, { open: true, ...action.payload });
        },
        closeDrawer: () => initialState,
    },
});

export const { openDrawer, closeDrawer } = drawerSlice.actions;
export default drawerSlice.reducer;
