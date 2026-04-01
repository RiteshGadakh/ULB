import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type RefreshState = Record<string, boolean>;

const initialState: RefreshState = {};

const refreshSlice = createSlice({
    name: 'refresh',
    initialState,
    reducers: {
        setModuleRefresh: ( state, action: PayloadAction<{ moduleName: string; refresh: boolean }> ) => {
            state[action.payload.moduleName] = action.payload.refresh;
        },

        clearModuleRefresh: (state, action: PayloadAction<{ moduleName: string }>) => {
            delete state[action.payload.moduleName];
        },

        resetRefresh: () => initialState,
    },
});

export const { setModuleRefresh, clearModuleRefresh, resetRefresh } = refreshSlice.actions;
export default refreshSlice.reducer;
