const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Wishlist",
  tableName: "wishlists",
  columns: {
    id: { primary: true, type: "uuid", generated: "uuid" },
    createdAt: { type: "timestamp", createDate: true },
  },
  relations: {
    customer: { type: "many-to-one", target: "User", joinColumn: true, nullable: false },
    product: { type: "many-to-one", target: "Product", joinColumn: true, nullable: false },
  },
});