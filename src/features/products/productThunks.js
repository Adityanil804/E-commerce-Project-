import { createAsyncThunk } from "@reduxjs/toolkit";

//fetch all productas


export const fetchProducts = createAsyncThunk(
    "auth/fetchProducts",
    async (_, thunkAPI) => {
        try {
            const response = await fetch("https://fakestoreapi.com/products")
            if (!response.ok) {
                throw new Error("Failed to Fetch Products");
            }
            return await response.json();
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    },
);

//fetch single product by id 

export const fetchProductById = createAsyncThunk(
    "products/fetchProductById",
    async (id, thunkAPI) => {
        try {
            const response = await fetch(`https://fakestoreapi.com/products/${id}`);
            if (!response.ok) {
                throw new Error("failed to Fetch item")
            }
            return await response.json();
        } catch (error) {
            return thunkAPI.rejectWithValue(error.meaasge);
        }
    },
);


