const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Review",
  tableName: "reviews",
  columns: {
    id: { primary: true, type: "uuid", generated: "uuid" },
    rating: { type: "int" },
    comment: { type: "text", nullable: true },
    createdAt: { type: "timestamp", createDate: true },
    updatedAt: { type: "timestamp", updateDate: true },
  },
  relations: {
    customer: { type: "many-to-one", target: "User", joinColumn: true, nullable: false },
    product: { type: "many-to-one", target: "Product", joinColumn: true, nullable: false },
  },
});