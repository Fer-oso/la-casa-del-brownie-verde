import { axiosInstance } from "../../axios/axiosInstance";
import { ApiError } from "../ErrorResponse";

const PATH_SHOPPINGCART = "shoppingcart";

export const createShoppingCartService = async (formDataProduct) => {
  try {
    const { data } = await axiosInstance.post(
      `${PATH_SHOPPINGCART}`,
      formDataProduct,
    );

    console.log(data);

    return { data: data?.response ?? null, status: data?.status ?? null };
  } catch (error) {
    if (error.response) {
      // Verificar si el error proviene de la respuesta del servidor
      console.log("Server Error:", {
        response: error.response,
      });

      throw new ApiError({
        code: error.response.status,
        status: error.response.data?.status ?? "SERVER_ERROR",
        timestamp: new Date().toISOString(),
        message: error.response.data?.message ?? "Server error",
      });

      // Devuelve el mensaje de error del servidor
    } else if (error.request) {
      // No hubo respuesta del servidor
      console.log("No response received from server:", error.request);

      throw new ApiError({
        code: 503,
        status: "ERR_CONNECTION_REFUSED",
        timestamp: new Date().toISOString(),
        message: "No response form server, Service Unavailable",
      });
    } else {
      // Error al configurar la solicitu
      console.log("Error setting up request:", error.message);

      throw new ApiError({
        code: 500,
        status: "ERR_REQUEST_SETUP",
        timestamp: new Date().toISOString(),
        message: "Error setting up request",
      });
    }
  }
};
export const updateShoppingCartService = async (formDataProduct) => {
  try {
    const { data } = await axiosInstance.put(
      `${PATH_SHOPPINGCART}`,
      formDataProduct,
    );

    console.log(data);

    return { data: data?.response ?? null, status: data?.status ?? null };
  } catch (error) {
    if (error.response) {
      // Verificar si el error proviene de la respuesta del servidor
      console.log("Server Error:", {
        response: error.response,
      });

      throw new ApiError({
        code: error.response.status,
        status: error.response.data?.status ?? "SERVER_ERROR",
        timestamp: new Date().toISOString(),
        message: error.response.data?.message ?? "Server error",
      });

      // Devuelve el mensaje de error del servidor
    } else if (error.request) {
      // No hubo respuesta del servidor
      console.log("No response received from server:", error.request);

      throw new ApiError({
        code: 503,
        status: "ERR_CONNECTION_REFUSED",
        timestamp: new Date().toISOString(),
        message: "No response form server, Service Unavailable",
      });
    } else {
      // Error al configurar la solicitu
      console.log("Error setting up request:", error.message);

      throw new ApiError({
        code: 500,
        status: "ERR_REQUEST_SETUP",
        timestamp: new Date().toISOString(),
        message: "Error setting up request",
      });
    }
  }
};
