import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export interface Product {
    id?: number;
    name: string;
    price: number;
    description: string;
    imageUrl: string;
}
const products: Product[] = [];

export const getAllProducts = createAsyncThunk("getAllProducts", async () => {
    try {
        const response = await axios.get("http://localhost:8080/products");

        return response.data;
    } catch (error) {
        console.log("Error", error);
        return [];
    }
});

export const addProduct = createAsyncThunk("addProduct", async (new_product: Product) => {
    try {
        const res = await axios.post("http://localhost:8080/products", new_product);
        return res.data
    } catch (error) {
        console.log("Error", error);
        return [];
    }
});

export const deleteProduct = createAsyncThunk("deleteProduct", async (id: number) => {
    try {
        await axios.delete(`http://localhost:8080/products/${id}`);
        return id;
    } catch (error) {
        console.log("Error", error);
        return 0;
    }
}
);

const sliceProduct = createSlice({
    name: "products",
    initialState: {
        product: products,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getAllProducts.pending, () => {
                console.log("Đang xử lý dữ liệu");
            })
            .addCase(getAllProducts.fulfilled, (state, action: any) => {
                state.product = action.payload;
            })
            .addCase(addProduct.fulfilled, (state, action) => {
                state.product.push(action.payload)
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.product = state.product.filter(p => p.id !== action.payload);
            })
    },
});

export default sliceProduct.reducer;