import {
  loginWithEmailAndPassword,
  refreshToken,
} from "../../providers/services/authentication/loginService";
import { resetShoppingCart } from "../shoppingcart/shoppingCartSlice";
import { startResetShoppingCart } from "../shoppingcart/shoppingCartThunk";
import { login, logout, setToken, failure } from "./authenticationSlice";

export const startLoginUserWithUsernameAndPassword = ({
  username,
  password,
}) => {
  return async (dispatch) => {
    try {
      const { data: userAuthenticated, timestamp } =
        await loginWithEmailAndPassword({
          username,
          password,
        });

      const status = "authenticated";

      dispatch(login({ userAuthenticated, status, timestamp }));

      return { userAuthenticated, status };
    } catch (error) {
      console.error("Error al iniciar sesión:", error);

      dispatch(
        failure({
          error: {
            code: error.code,
            status: error.status,
            message: error.message,
          },
          timestamp: error.timestamp,
        }),
      );

      throw error;
    }
  };
};

export const startLogoutUser = () => {
  return async (dispatch) => {
    const status = "unauthenticated";
    const userAuthenticated = {};
    dispatch(logout({ status, userAuthenticated }));
    //dispatch(startResetShoppingCart());
    // dispatch(resetProducts());
  };
};

export const startRefreshToken = (username) => {
  return async (dispatch) => {
    try {
      const { data } = await refreshToken(username);
      dispatch(setToken(data));
      return data;
    } catch (error) {
      console.log(error);
    }
  };
};
