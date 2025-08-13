import { configureStore } from '@reduxjs/toolkit';
import bookReducer from "./bookSlice.js"; //import slice

const appStore = configureStore({
    reducer:{
        book: bookReducer, //add book slice for store
    }

})

export default appStore;
