import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./slice/sliceProduct"
const store = configureStore({
    reducer: {
        product: productSlice
    }
})

export default store;