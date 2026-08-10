import { createSlice } from "@reduxjs/toolkit";
import { checkUserAuthenticatedInLocalStorage } from "../../utils/authentication/checkUserAuthenticatedInLocalStorage";

const initialState = checkUserAuthenticatedInLocalStorage();

export const authenticationSlice = createSlice({
  name: "authentication",
  initialState,

  reducers: {
    login: (state, action) => {
      state.status = action.payload.status;
      state.userAuthenticated = action.payload.userAuthenticated;
      state.timestamp = action.payload.timestamp;
    },
    logout: (state, action) => {
      state.status = action.payload.status;
      state.message = "User not authenticated";
      state.userAuthenticated = action.payload.userAuthenticated;
    },
    setToken: (state, action) => {
      state.userAuthenticated.token = action.payload.token;
    },
    failure: (state, action) => {
      state.status = "unauthenticated";
      state.error = action.payload.error;
      state.timestamp = action.payload.timestamp;
    },
  },
});

export const { login, logout, setToken, failure } = authenticationSlice.actions;
