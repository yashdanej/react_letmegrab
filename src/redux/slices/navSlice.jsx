import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    page: "home"
}

const navSlice = createSlice({
    name: "nav",
    initialState,
    reducers: {
        setPage: (state, action) => {
            state.page = action.payload
        }
    }
});

export const {setPage} = navSlice.actions;
export default navSlice.reducer