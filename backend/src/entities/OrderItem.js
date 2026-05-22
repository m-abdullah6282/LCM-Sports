const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "OrderItem",
  tableName: "order_items",
  columns: {
    id: { primary: true, type: "uuid", generated: "uuid" },
    quantity: { type: "int" },
    price: { type: "decimal", precision: 10, scale: 2 },
    createdAt: { type: "timestamp", createDate: true },
  },
  relations: {
    order: { type: "many-to-one", target: "Order", joinColumn: true, nullable: false },
    product: { type: "many-to-one", target: "Product", joinColumn: true, nullable: false },
  },
});