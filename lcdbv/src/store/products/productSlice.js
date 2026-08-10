import { createSlice } from "@reduxjs/toolkit";

export const productSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    product: {},
  },
  reducers: {
    loadProducts: (state, action) => {
      state.products = action.payload.products;
      state.timestamp = action.payload.timestamp;
      state.message = action.payload.message;
      state.error = action.payload.error;
    },
    loadProduct: (state, action) => {
      state.product = action.payload.product;
      state.timestamp = action.payload.timestamp;
      state.message = action.payload.message;
      state.error = action.payload.error;
    },
    loadProductsError: (state, action) => {
      state.products = action.payload.products;
      state.timestamp = action.payload.timestamp;
      state.message = action.payload.message;
      state.error = action.payload.error;
    },
    loadProductError: (state, action) => {
      state.product = action.payload.product;
      state.timestamp = action.payload.timestamp;
      state.message = action.payload.message;
      state.error = action.payload.error;
    },
  },
});

export const {
  loadProducts,
  loadProduct,
  loadProductError,
  loadProductsError,
} = productSlice.actions;
