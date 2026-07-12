import { createSlice } from "@reduxjs/toolkit";

const initialState = []
const customerSlice = createSlice({
    name:"customers",
    initialState: initialState,
    reducers:{
        addCustomer(state,action){
            state.push(action.payload);
        },
        removeCustomer(state,action){
            const delInd = action.payload;
            return state.filter((val,ind)=> ind !== delInd)
        }
    }
})

export const {addCustomer,removeCustomer} = customerSlice.actions;
export default customerSlice.reducer;
