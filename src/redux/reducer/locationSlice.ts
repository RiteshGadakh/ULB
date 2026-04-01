import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ProjectLocationState {
    latitude: string | null;
    longitude: string | null;
    address: string;
}

const initialState: ProjectLocationState = {
    latitude: null,
    longitude: null,
    address: "",
};

const projectLocationSlice = createSlice({
    name: "projectLocation",
    initialState,
    reducers: {
        setProjectLocation: (
            state,
            action: PayloadAction<{ latitude: string; longitude: string; address: string }>
        ) => {
            state.latitude = action.payload.latitude;
            state.longitude = action.payload.longitude;
            state.address = action.payload.address;
        },
        resetProjectLocation: () => initialState,
    },
});

export const { setProjectLocation, resetProjectLocation } = projectLocationSlice.actions;
export default projectLocationSlice.reducer;
