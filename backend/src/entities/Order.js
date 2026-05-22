const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Order",
  tableName: "orders",
  columns: {
    id: { primary: true, type: "uuid", generated: "uuid" },
    status: {
      type: "enum",
      enum: ["pending", "confirmed", "packed", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    totalAmount: { type: "decimal", precision: 10, scale: 2 },
    shippingAddress: { type: "text" },
    paymentMethod: { type: "varchar", length: 50, default: "cod" },
    paymentStatus: { type: "enum", enum: ["unpaid", "paid", "refunded"], default: "unpaid" },
    notes: { type: "text", nullable: true },
    createdAt: { type: "timestamp", createDate: true },
    updatedAt: { type: "timestamp", updateDate: true },
  },
  relations: {
    customer: { type: "many-to-one", target: "User", joinColumn: true, nullable: false },
    items: { type: "one-to-many", target: "OrderItem", inverseSide: "order", cascade: true },
    payment: { type: "one-to-one", target: "Payment", inverseSide: "order" },
  },
});