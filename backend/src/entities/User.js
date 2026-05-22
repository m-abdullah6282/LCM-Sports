const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "User",
  tableName: "users",
  columns: {
    id: { primary: true, type: "uuid", generated: "uuid" },
    name: { type: "varchar", length: 100 },
    email: { type: "varchar", length: 150, unique: true },
    password: { type: "varchar" },
    role: { type: "enum", enum: ["admin", "seller", "customer"], default: "customer" },
    avatar: { type: "varchar", nullable: true },
    isActive: { type: "boolean", default: true },
    createdAt: { type: "timestamp", createDate: true },
    updatedAt: { type: "timestamp", updateDate: true },
  },
  relations: {
    products: { type: "one-to-many", target: "Product", inverseSide: "seller" },
    orders: { type: "one-to-many", target: "Order", inverseSide: "customer" },
    reviews: { type: "one-to-many", target: "Review", inverseSide: "customer" },
    wishlist: { type: "one-to-many", target: "Wishlist", inverseSide: "customer" },
    cart: { type: "one-to-one", target: "Cart", inverseSide: "customer" },
  },
});