const request = require("supertest");
const app = require("../app");
const { AppDataSource } = require("../config/data-source");

beforeAll(async () => {
  await AppDataSource.initialize();
});

afterAll(async () => {
  await AppDataSource.destroy();
});

describe("Order API", () => {
  let customerToken;
  let adminToken;
  let orderId;
  let productId;

  beforeAll(async () => {
    const customerRes = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: "customer@lcmsports.com", password: "customer123" });
    customerToken = customerRes.body.data.token;

    const adminRes = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: "admin@lcmsports.com", password: "admin123" });
    adminToken = adminRes.body.data.token;

    const productsRes = await request(app).get("/api/v1/products");
    productId = productsRes.body.data.products[0].id;

    await request(app)
      .post("/api/v1/cart")
      .set("Authorization", `Bearer ${customerToken}`)
      .send({ productId, quantity: 1 });
  });

  describe("POST /api/v1/orders", () => {
    it("should place an order", async () => {
      const res = await request(app)
        .post("/api/v1/orders")
        .set("Authorization", `Bearer ${customerToken}`)
        .send({
          shippingAddress: "123 Main St, Karachi, Pakistan",
          paymentMethod: "cod",
          notes: "Please deliver fast",
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty("id");
      orderId = res.body.data.id;
    });

    it("should fail with empty cart", async () => {
      const res = await request(app)
        .post("/api/v1/orders")
        .set("Authorization", `Bearer ${customerToken}`)
        .send({
          shippingAddress: "123 Main St, Karachi",
          paymentMethod: "cod",
        });

      expect(res.statusCode).toBe(400);
    });
  });

  describe("GET /api/v1/orders/my-orders", () => {
    it("should return customer orders", async () => {
      const res = await request(app)
        .get("/api/v1/orders/my-orders")
        .set("Authorization", `Bearer ${customerToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
    });
  });

  describe("GET /api/v1/orders/:id", () => {
    it("should return order by id", async () => {
      const res = await request(app)
        .get(`/api/v1/orders/${orderId}`)
        .set("Authorization", `Bearer ${customerToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.data).toHaveProperty("id");
    });
  });

  describe("PATCH /api/v1/orders/:id/status", () => {
    it("should update order status as admin", async () => {
      const res = await request(app)
        .patch(`/api/v1/orders/${orderId}/status`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({ status: "confirmed" });

      expect(res.statusCode).toBe(200);
      expect(res.body.data.status).toBe("confirmed");
    });

    it("should fail with invalid status", async () => {
      const res = await request(app)
        .patch(`/api/v1/orders/${orderId}/status`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({ status: "invalid_status" });

      expect(res.statusCode).toBe(400);
    });
  });

  describe("GET /api/v1/orders (admin)", () => {
    it("should return all orders as admin", async () => {
      const res = await request(app)
        .get("/api/v1/orders")
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.data).toHaveProperty("orders");
    });
  });
});