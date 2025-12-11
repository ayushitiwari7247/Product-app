import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: JSON.parse(localStorage.getItem("cartItems")) || [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      state.cart.push(action.payload);

      // Save to localStorage
      localStorage.setItem("cartItems", JSON.stringify(state.cart));
    },

    removeFromCart: (state, action) => {
      state.cart = state.cart.filter(item => item.id !== action.payload);

      // Save to localStorage
      localStorage.setItem("cartItems", JSON.stringify(state.cart));
    },

    clearCart: (state) => {
      state.cart = [];

      // Save to localStorage
      localStorage.setItem("cartItems", JSON.stringify([]));
    }
  }
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
