import { axiosInstance } from "../../axios/axiosInstance";
import { ApiError } from "../ErrorResponse";

const PATH_LOGIN = "auth/login";
const PATH_REFRESH_TOKEN = "auth/refresh";

export const loginWithEmailAndPassword = async ({ username, password }) => {
  try {
    const { data } = await axiosInstance.post(`${PATH_LOGIN}`, {
      username,
      password,
    });

    return { data: data.response, timestamp: data.timestamp };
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

export const refreshToken = async (username) => {
  try {
    const response = await axiosInstance.post(PATH_REFRESH_TOKEN, username);

    const data = await response.data;

    return { data };
  } catch (error) {
    // Verificar si el error proviene de la respuesta del servidor
    if (error.response) {
      // La respuesta del servidor tiene un código de error (por ejemplo, 404)
      console.log("Server Error:", error.response.data);

      return {
        error: {
          status: error.response.status,
          message: error.response.data?.message,
        },
      }; // Devuelve el mensaje de error del servidor
    } else if (error.request) {
      // No hubo respuesta del servidor
      console.log("No response received from server:", error.request);

      return { error: { message: "No response from server" } };
    } else {
      // Error al configurar la solicitu
      console.log("Error setting up request:", error.message);

      return { error: "Error setting up request" };
    }
  }
};
