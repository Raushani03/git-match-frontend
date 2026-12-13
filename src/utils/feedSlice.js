import { createSlice } from "@reduxjs/toolkit";

const feedSlice = createSlice({
    name : "feed",
    initialState : null,
    reducers : {
        addToFeed : (state,action)=>{
            return action.payload
        },
        removeFromFeed :(state,action)=>{
            const newfeed = state.filter((i)=>{
             return i._id !== action.payload
            })
            return newfeed ;
        }
    }
})

export default feedSlice.reducer ;
export const {addToFeed , removeFromFeed} = feedSlice.actions;