import { findProductByNameService } from "../../providers/services/products/findProductByName";
import { getProductsService } from "../../providers/services/products/getProductsService";
import { loadProduct, loadProducts } from "./productSlice";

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
    const { product, status, error, timestamp } =
      await findProductByNameService(name);

    const message = error
      ? { error: { ...error } }
      : "Product found and loaded successfully 😊";

    dispatch(loadProduct({ product, message, timestamp }));

    return { product, message, timestamp, error };
  };
};
