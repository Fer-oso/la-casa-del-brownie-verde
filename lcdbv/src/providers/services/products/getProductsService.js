import { axiosInstance } from "../../axios/axiosInstance";

const PATH_PRODUCTS = "products";

export const getProductsService = async () => {
  try {
    const { data } = await axiosInstance.get(PATH_PRODUCTS);
    return {
      products: data?.response ?? null,
      timestamp: data?.timestamp ?? null,
    };
  } catch (error) {
    if (error.response) {
      // Verificar si el error proviene de la respuesta del servidor
      console.log("Server Error:", {
        data: error.response,
        error: {
          ...error.response.data,
        },
      });

      throw {
        code: error.response.status,
        status: error.response.data?.status ?? "SERVER_ERROR",
        timestamp: new Date().toISOString(),
        message: error.response.data?.message ?? "Server error",
      };

      // Devuelve el mensaje de error del servidor
    } else if (error.request) {
      // No hubo respuesta del servidor
      console.log("No response received from server:", error.request);

      throw {
        code: 503,
        status: "ERR_CONNECTION_REFUSED",
        timestamp: new Date().toISOString(),
        message: "No response form server, Service Unavailable",
      };
    } else {
      // Error al configurar la solicitu
      console.log("Error setting up request:", error.message);

      throw {
        code: 500,
        status: "ERR_REQUEST_SETUP",
        timestamp: new Date().toISOString(),
        message: "Error setting up request",
      };
    }
  }
};
