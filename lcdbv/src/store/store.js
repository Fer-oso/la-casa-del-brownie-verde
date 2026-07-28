import { configureStore } from "@reduxjs/toolkit";
import { authenticationSlice } from "./authentication/authenticationSlice";
import { productSlice } from "./products/productSlice";
import { shoppingCartSlice } from "./shoppingcart/shoppingCartSlice";

export const store = configureStore({
  reducer: {
    authentication: authenticationSlice.reducer,
    products: productSlice.reducer,
    shoppingCart: shoppingCartSlice.reducer,
  },
});

store.subscribe(() => {
  const { status, userAuthenticated } = store.getState().authentication;
  localStorage.setItem("auth", JSON.stringify({ status, userAuthenticated }));
});
