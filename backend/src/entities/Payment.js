const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Payment",
  tableName: "payments",
  columns: {
    id: { primary: true, type: "uuid", generated: "uuid" },
    amount: { type: "decimal", precision: 10, scale: 2 },
    method: { type: "varchar", length: 50 },
    status: { type: "enum", enum: ["pending", "completed", "failed", "refunded"], default: "pending" },
    transactionId: { type: "varchar", nullable: true },
    createdAt: { type: "timestamp", createDate: true },
    updatedAt: { type: "timestamp", updateDate: true },
  },
  relations: {
    order: { type: "one-to-one", target: "Order", joinColumn: true, nullable: false },
  },
});