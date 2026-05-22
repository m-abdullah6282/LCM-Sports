const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Cart",
  tableName: "carts",
  columns: {
    id: { primary: true, type: "uuid", generated: "uuid" },
    createdAt: { type: "timestamp", createDate: true },
    updatedAt: { type: "timestamp", updateDate: true },
  },
  relations: {
    customer: { type: "one-to-one", target: "User", joinColumn: true, nullable: false },
    items: { type: "one-to-many", target: "CartItem", inverseSide: "cart", cascade: true },
  },
});