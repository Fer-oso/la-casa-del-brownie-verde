import { useDispatch } from "react-redux";
import {
  startLoginUserWithUsernameAndPassword,
  startLogoutUser,
} from "../../store/authentication/authenticationThunk";
import { toast } from "sonner";

export const useAuth = () => {
  const dispatch = useDispatch();

  const login = async (username, password) => {
    try {
      const { userAuthenticated, status } = await dispatch(
        startLoginUserWithUsernameAndPassword({ username, password }),
      );

      return { userAuthenticated, status };
    } catch (error) {
      return { error };
    }
  };

  const logout = () => {
    const status = "unauthenticated";
    const userAuthenticated = {};

    dispatch(startLogoutUser());
  };

  return {
    login,
    logout,
  };
};
