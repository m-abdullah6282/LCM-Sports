const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Category",
  tableName: "categories",
  columns: {
    id: { primary: true, type: "uuid", generated: "uuid" },
    name: { type: "varchar", length: 100, unique: true },
    slug: { type: "varchar", length: 120, unique: true },
    description: { type: "text", nullable: true },
    image: { type: "varchar", nullable: true },
    isActive: { type: "boolean", default: true },
    createdAt: { type: "timestamp", createDate: true },
    updatedAt: { type: "timestamp", updateDate: true },
  },
  relations: {
    products: { type: "one-to-many", target: "Product", inverseSide: "category" },
  },
});