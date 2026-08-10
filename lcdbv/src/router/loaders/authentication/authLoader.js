import { redirect } from "react-router-dom";
import { store } from "../../../store/store";
import { requireAuth } from "../authGuard";

export const authLoader = () => {
  requireAuth();
  return null;
};
