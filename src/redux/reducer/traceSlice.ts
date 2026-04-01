import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface TraceState {
  traceId: string | null;
}

const initialState: TraceState = {
  traceId: null,
};

const traceSlice = createSlice({
  name: "trace",
  initialState,
  reducers: {
    setTraceId: (state, action: PayloadAction<string>) => {
      state.traceId = action.payload;
    },
    clearTraceId: (state) => {
      state.traceId = null;
    },
  },
});

export const { setTraceId, clearTraceId } = traceSlice.actions;
export default traceSlice.reducer;