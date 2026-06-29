import { configureStore } from "@reduxjs/toolkit";
import { authenticationSlice } from "./authentication/authenticationSlice";
import { productSlice } from "./products/productSlice";

export default configureStore({
  reducer: {
    authentication: authenticationSlice.reducer,
    products: productSlice.reducer,
  },
});
