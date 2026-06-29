import { createSlice } from "@reduxjs/toolkit";
import { useCheckUserAuthenticated } from "../../hooks/authentication/useCheckUserAuthenticated";

const initialState = useCheckUserAuthenticated();

export const authenticationSlice = createSlice({
  name: "authentication",
  initialState,

  reducers: {
    login: (state, action) => {
      state.status = action.payload.status;
      state.userAuthenticated = action.payload.userAuthenticated;
      state.timestamp = action.payload.timestamp;
    },
  },
});

export const { login } = authenticationSlice.actions;
