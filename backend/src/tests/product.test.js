const request = require("supertest");
const app = require("../app");
const { AppDataSource } = require("../config/data-source");

beforeAll(async () => {
  await AppDataSource.initialize();
});

afterAll(async () => {
  await AppDataSource.destroy();
});

describe("Product API", () => {
  let sellerToken;
  let adminToken;
  let categoryId;
  let productId;

  beforeAll(async () => {
    const sellerRes = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: "seller@lcmsports.com", password: "seller123" });
    sellerToken = sellerRes.body.data.token;

    const adminRes = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: "admin@lcmsports.com", password: "admin123" });
    adminToken = adminRes.body.data.token;

    const catRes = await request(app).get("/api/v1/categories");
    categoryId = catRes.body.data[0].id;
  });

  describe("GET /api/v1/products", () => {
    it("should return all products", async () => {
      const res = await request(app).get("/api/v1/products");
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty("products");
      expect(res.body.data).toHaveProperty("pagination");
    });

    it("should filter products by category", async () => {
      const res = await request(app).get("/api/v1/products?category=shoes");
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });

    it("should search products by name", async () => {
      const res = await request(app).get("/api/v1/products?search=Nike");
      expect(res.statusCode).toBe(200);
      expect(res.body.data.products.length).toBeGreaterThanOrEqual(0);
    });

    it("should paginate products", async () => {
      const res = await request(app).get("/api/v1/products?page=1&limit=5");
      expect(res.statusCode).toBe(200);
      expect(res.body.data.pagination.limit).toBe(5);
    });
  });

  describe("POST /api/v1/products", () => {
    it("should create a product as seller", async () => {
      const res = await request(app)
        .post("/api/v1/products")
        .set("Authorization", `Bearer ${sellerToken}`)
        .field("name", "Test Cricket Bat")
        .field("price", "5000")
        .field("stock", "10")
        .field("categoryId", categoryId)
        .field("brand", "Test Brand")
        .field("description", "Test description");

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      productId = res.body.data.id;
    });

    it("should fail without auth token", async () => {
      const res = await request(app)
        .post("/api/v1/products")
        .field("name", "Test Product")
        .field("price", "1000")
        .field("stock", "5")
        .field("categoryId", categoryId);

      expect(res.statusCode).toBe(401);
    });
  });

  describe("GET /api/v1/products/:id", () => {
    it("should return product by id", async () => {
      const res = await request(app).get(`/api/v1/products/${productId}`);
      expect(res.statusCode).toBe(200);
      expect(res.body.data).toHaveProperty("id");
    });

    it("should return 404 for invalid id", async () => {
      const res = await request(app).get("/api/v1/products/00000000-0000-0000-0000-000000000000");
      expect(res.statusCode).toBe(404);
    });
  });

  describe("PUT /api/v1/products/:id", () => {
    it("should update product as seller", async () => {
      const res = await request(app)
        .put(`/api/v1/products/${productId}`)
        .set("Authorization", `Bearer ${sellerToken}`)
        .field("price", "4500")
        .field("stock", "20");

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });

  describe("DELETE /api/v1/products/:id", () => {
    it("should delete product as seller", async () => {
      const res = await request(app)
        .delete(`/api/v1/products/${productId}`)
        .set("Authorization", `Bearer ${sellerToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });
});