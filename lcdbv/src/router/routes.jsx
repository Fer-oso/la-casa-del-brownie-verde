import { createBrowserRouter } from "react-router-dom";
import { getProductsService } from "../providers/services/products/getProductsService";
import { startLoadProducts } from "../store/products/productThunk";
import {
  loaderFindProductByName,
  loaderProducts,
} from "./loaders/products/loadProducts";
import App from "../App";
import { Home } from "../pages/home/Home";
import ShoppingCartPage from "../pages/shoppingcart/ShoppingCartPage";
import CheckoutPage from "../pages/checkout/CheckOutPage";
import OrderPage from "../pages/order/OrderPage";
import MyOrdersPage from "../pages/order/MyOrdersPage";
import OrderDetailsPage from "../pages/order/OrderDetailsPage";
import ProductDetail from "../pages/product/ProductDetail";
import Login from "../pages/auth/Login";
import { authLoader } from "./loaders/authentication/authLoader";

export const routes = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <App />,
      loader: authLoader,
      children: [
        {
          index: true,
          element: <Home />,
          loader: loaderProducts,
        },
        {
          path: "/products/:productName",
          element: <ProductDetail />,
          loader: loaderFindProductByName,
        },
        {
          path: "/shopping-cart",
          element: <ShoppingCartPage />,
        },
        {
          path: "/checkout",
          element: <CheckoutPage />,
        },
        {
          path: "/my-orders",
          element: <MyOrdersPage />,
        },
        {
          path: "/my-orders/:orderId",
          element: <OrderPage />,
        },
        {
          path: "/my-orders/:orderId/details",
          element: <OrderDetailsPage />,
        },
      ],
    },
    {
      path: "/login",
      element: <Login />,
    },
  ]);

  return router;
};

export default routes();
