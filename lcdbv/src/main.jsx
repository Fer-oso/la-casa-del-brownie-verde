import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { Provider } from "react-redux";
import { Toaster } from "sonner";
import store from "./store/store.js";
import { RouterProvider } from "react-router-dom";
import routes from "./router/routes.jsx";
import CartDrawer from "./pages/components/CartDrawer.jsx";
import { CartProvider } from "./hooks/shoppingCart/cartContext.jsx";

createRoot(document.getElementById("root")).render(
  <>
    <Toaster />
    <Provider store={store}>
      <CartProvider>
        <RouterProvider router={routes} />
      </CartProvider>
    </Provider>
  </>,
);
