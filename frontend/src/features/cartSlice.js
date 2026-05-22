import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const qty = product.qty || 1;

      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        existingItem.qty += qty;
      } else {
        state.items.push({
          ...product,
          qty,
        });
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    updateQty: (state, action) => {
      const { id, qty } = action.payload;
      const item = state.items.find((product) => product.id === id);

      if (item) {
        item.qty = qty < 1 ? 1 : qty;
      }
    },

    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, updateQty, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;