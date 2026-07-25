import { redirect } from "react-router-dom";
import { store } from "../../../store/store";

export const authLoader = () => {
  const { status } = store.getState().authentication;

  if (status !== "authenticated") {
    return redirect("/login");
  }

  return null;
};
