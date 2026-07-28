import { findProductByNameService } from "../../providers/services/products/findProductByName";
import { getProductsService } from "../../providers/services/products/getProductsService";
import { loadProduct, loadProductError, loadProducts } from "./productSlice";

export const startLoadProducts = () => {
  return async (dispatch, getState) => {
    const { products } = getState().products;

    if (products) {
      return { products };
    }
    const {
      products: fetchedProducts,
      error,
      timestamp,
    } = await getProductsService();
    console.log("me ejecute");
    const message = error
      ? { error: { ...error } }
      : "Products found and loaded successfully 😊";

    dispatch(loadProducts({ products: fetchedProducts, message, timestamp }));

    return { products: fetchedProducts, timestamp };
  };
};

export const starFindProductByName = (name) => {
  return async (dispatch) => {
    try {
      const { product, status, timestamp } =
        await findProductByNameService(name);

      dispatch(
        loadProduct({
          product,
          message: "Product found and loaded successfully 😊",
          timestamp,
        }),
      );

      return { product, timestamp, status };
    } catch (error) {
      // error acá es el objeto que arma tu service: { code, status, timestamp, message }
      dispatch(
        loadProductError({
          error,
          timestamp: error.timestamp,
        }),
      );

      // Re-lanzamos para que quien invocó el thunk decida qué hacer
      throw error;
    }
  };
};
