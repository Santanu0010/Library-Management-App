import { createSlice } from "@reduxjs/toolkit";
import { books } from "./mockData";

const bookSlice = createSlice({
    name: "book",
    initialState:{
        items:books,
    },
    reducers:{
        addItem: (state,action) => {
            state.items.push(action.payload);
        },
        removeItem: (state,action) =>{
            state.items.pop();
        }
    }

});

export const{addItem,removeItem} = bookSlice.actions;

export default bookSlice.reducer;
