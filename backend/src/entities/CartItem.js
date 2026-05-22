const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "CartItem",
  tableName: "cart_items",
  columns: {
    id: { primary: true, type: "uuid", generated: "uuid" },
    quantity: { type: "int", default: 1 },
    createdAt: { type: "timestamp", createDate: true },
    updatedAt: { type: "timestamp", updateDate: true },
  },
  relations: {
    cart: { type: "many-to-one", target: "Cart", joinColumn: true, nullable: false },
    product: { type: "many-to-one", target: "Product", joinColumn: true, nullable: false },
  },
});