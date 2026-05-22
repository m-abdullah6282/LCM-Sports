const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Product",
  tableName: "products",
  columns: {
    id: { primary: true, type: "uuid", generated: "uuid" },
    name: { type: "varchar", length: 200 },
    slug: { type: "varchar", length: 220, unique: true },
    description: { type: "text", nullable: true },
    price: { type: "decimal", precision: 10, scale: 2 },
    discountPrice: { type: "decimal", precision: 10, scale: 2, nullable: true },
    stock: { type: "int", default: 0 },
    brand: { type: "varchar", length: 100, nullable: true },
    images: { type: "simple-array", nullable: true },
    isActive: { type: "boolean", default: true },
    createdAt: { type: "timestamp", createDate: true },
    updatedAt: { type: "timestamp", updateDate: true },
  },
  relations: {
    category: { type: "many-to-one", target: "Category", joinColumn: true, nullable: false },
    seller: { type: "many-to-one", target: "User", joinColumn: true, nullable: false },
    reviews: { type: "one-to-many", target: "Review", inverseSide: "product" },
    cartItems: { type: "one-to-many", target: "CartItem", inverseSide: "product" },
    orderItems: { type: "one-to-many", target: "OrderItem", inverseSide: "product" },
    wishlists: { type: "one-to-many", target: "Wishlist", inverseSide: "product" },
  },
});