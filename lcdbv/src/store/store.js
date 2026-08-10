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

let previousShoppingCart = store.getState().shoppingCart;

console.log("previous", previousShoppingCart);

store.subscribe(() => {
  const { status, userAuthenticated } = store.getState().authentication;
  localStorage.setItem("auth", JSON.stringify({ status, userAuthenticated }));

  const shoppingCart = store.getState().shoppingCart;

  console.log("currentShoppingCartInState", shoppingCart);

  if (shoppingCart === previousShoppingCart) return;
  previousShoppingCart = shoppingCart;

  if (status === "authenticated" && userAuthenticated) {
    localStorage.setItem(
      `shopping-cart-${userAuthenticated.id}`,
      JSON.stringify(shoppingCart),
    );
  }
});
