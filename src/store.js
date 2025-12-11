import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

const preloadedState = {
  cart: {
    cart: JSON.parse(localStorage.getItem("cartItems")) || []
  }
};

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState,
});

export default store;
