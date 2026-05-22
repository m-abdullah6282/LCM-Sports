import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  orders: [],
};

const statuses = [
  "pending",
  "confirmed",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
];

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    placeOrder: (state, action) => {
      const newOrder = {
        status: "pending",
        paymentStatus:
          action.payload.paymentMethod === "Cash on Delivery"
            ? "Pending"
            : "Paid",
        ...action.payload,
      };

      state.orders.unshift(newOrder);
    },

    updateOrderStatus: (state, action) => {
      const { id, status } = action.payload;

      if (!statuses.includes(status)) return;

      const order = state.orders.find((item) => item.id === id);

      if (order) {
        order.status = status;
      }
    },
  },
});

export const { placeOrder, updateOrderStatus } = orderSlice.actions;

export default orderSlice.reducer;