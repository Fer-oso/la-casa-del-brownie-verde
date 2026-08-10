import {
  getProductsService,
  findProductByNameService,
} from "../../providers/services/products/productsService";
import {
  loadProduct,
  loadProductError,
  loadProducts,
  loadProductsError,
} from "./productSlice";

export const startLoadProducts = () => {
  return async (dispatch, getState) => {
    const { products } = getState().products;

    if (products?.length) {
      return { products };
    }

    try {
      const { products: fetchedProducts, timestamp } =
        await getProductsService();

      dispatch(
        loadProducts({
          products: fetchedProducts,
          message: "Productos cargados con éxito",
          timestamp,
        }),
      );

      return { products: fetchedProducts };
    } catch (error) {
      console.error("Error al cargar los productos:", error);

      dispatch(
        loadProductsError({
          products: [],
          message: error.message,
          error,
          timestamp: error.timestamp,
        }),
      );

      throw error;
    }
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
          products: [],
          message: error.message,
          error,
          timestamp: error.timestamp,
        }),
      );

      // Re-lanzamos para que quien invocó el thunk decida qué hacer
      throw error;
    }
  };
};
