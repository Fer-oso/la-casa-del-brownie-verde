import { redirect } from "react-router-dom";
import { store } from "../../store/store";

export const requireAuth = () => {
  const { status } = store.getState().authentication;
  if (status !== "authenticated") {
    throw redirect("/login");
  }
};
