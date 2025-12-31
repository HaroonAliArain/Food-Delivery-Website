import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: [],
    reducers: {
        AddItem: (state, action) => {
            let existItem = state.find((item) => item.id === action.payload.id);
            if (existItem) {
                existItem.quantity += 1;
            } else {
                state.push(action.payload);
            }
        },
        RemoveItem: (state, action) => {
            return state.filter((item) => item.id !== action.payload)
        },
        IncrementQuantity: (state, action) => {
            const item = state.find((item) => item.id === action.payload.id);
            if (item) {
                item.quantity += 1; 
            }
        },
        DecrementQuantity: (state, action) => {
            const item = state.find((item) => item.id === action.payload.id);
            if (item) {
                item.quantity -= 1; 
            }
        },
    }
})

export const { AddItem, RemoveItem, IncrementQuantity, DecrementQuantity } = cartSlice.actions;
export default cartSlice.reducer;
