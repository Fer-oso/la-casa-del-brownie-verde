import {
  loginWithEmailAndPassword,
  refreshToken,
} from "../../providers/services/authentication/loginService";
import { login, logout, setToken } from "./authenticationSlice";

export const startLoginUserWithUsernameAndPassword = ({
  username,
  password,
}) => {
  return async (dispatch) => {
    const { data, timestamp, error } = await loginWithEmailAndPassword({
      username,
      password,
    });

    if (data) {
      const userAuthenticated = data;

      const status = "authenticated";

      dispatch(login({ userAuthenticated, status, timestamp }));

      return { userAuthenticated, status };
    }

    return { error };
  };
};

export const startLogoutUser = () => {
  return async (dispatch) => {
    const status = "unauthenticated";
    const userAuthenticated = {};
    dispatch(logout({ status, userAuthenticated }));
    // dispatch(resetShoppingCart());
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
