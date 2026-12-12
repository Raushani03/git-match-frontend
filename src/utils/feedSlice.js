import { createSlice } from "@reduxjs/toolkit";

const feedSlice = createSlice({
    name : "feed",
    initialState : null,
    reducers : {
        addToFeet : (state,action)=>{
            return action.payload
        },
    }
})

export default feedSlice.reducer ;
export const {addToFeet} = feedSlice.actions;