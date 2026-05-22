const { AppDataSource } = require("../config/data-source");
const sendResponse = require("../utils/response");
const { orderValidator } = require("../validators/order.validator");
const { validationResult } = require("express-validator");

const placeOrder = async (req, res, next) => {
  const queryRunner = AppDataSource.createQueryRunner();
  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const { shippingAddress, paymentMethod, notes } = req.body;

    const cartRepo = AppDataSource.getRepository("Cart");
    const cart = await cartRepo.findOne({
      where: { customer: { id: req.user.id } },
      relations: ["items", "items.product"],
    });

    if (!cart || cart.items.length === 0) {
      return sendResponse(res, 400, false, "Cart is empty");
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const item of cart.items) {
      const product = item.product;
      if (product.stock < item.quantity) {
        await queryRunner.rollbackTransaction();
        return sendResponse(res, 400, false, `Insufficient stock for ${product.name}`);
      }

      const price = parseFloat(product.discountPrice || product.price);
      totalAmount += price * item.quantity;

      product.stock -= item.quantity;
      await queryRunner.manager.save(product);

      orderItems.push({
        product,
        quantity: item.quantity,
        price,
      });
    }

    const order = queryRunner.manager.create("Order", {
      customer: req.user,
      shippingAddress,
      paymentMethod,
      notes,
      totalAmount,
      status: "pending",
      paymentStatus: "unpaid",
    });

    const savedOrder = await queryRunner.manager.save(order);

    for (const item of orderItems) {
      const orderItem = queryRunner.manager.create("OrderItem", {
        order: savedOrder,
        product: item.product,
        quantity: item.quantity,
        price: item.price,
      });
      await queryRunner.manager.save(orderItem);
    }

    const cartItemRepo = AppDataSource.getRepository("CartItem");
    await cartItemRepo.remove(cart.items);

    await queryRunner.commitTransaction();

    const fullOrder = await AppDataSource.getRepository("Order").findOne({
      where: { id: savedOrder.id },
      relations: ["items", "items.product", "customer"],
    });

    sendResponse(res, 201, true, "Order placed successfully", fullOrder);
  } catch (err) {
    await queryRunner.rollbackTransaction();
    next(err);
  } finally {
    await queryRunner.release();
  }
};

const getMyOrders = async (req, res, next) => {
  try {
    const repo = AppDataSource.getRepository("Order");
    const orders = await repo.find({
      where: { customer: { id: req.user.id } },
      relations: ["items", "items.product"],
      order: { createdAt: "DESC" },
    });
    sendResponse(res, 200, true, "Orders fetched", orders);
  } catch (err) {
    next(err);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const repo = AppDataSource.getRepository("Order");
    const order = await repo.findOne({
      where: { id: req.params.id },
      relations: ["items", "items.product", "customer", "payment"],
    });

    if (!order) return sendResponse(res, 404, false, "Order not found");

    if (req.user.role === "customer" && order.customer.id !== req.user.id) {
      return sendResponse(res, 403, false, "Forbidden");
    }

    sendResponse(res, 200, true, "Order fetched", order);
  } catch (err) {
    next(err);
  }
};

const getAllOrders = async (req, res, next) => {
  try {
    const repo = AppDataSource.getRepository("Order");
    const { status, page = 1, limit = 10 } = req.query;

    const query = repo.createQueryBuilder("order")
      .leftJoinAndSelect("order.customer", "customer")
      .leftJoinAndSelect("order.items", "items")
      .leftJoinAndSelect("items.product", "product")
      .orderBy("order.createdAt", "DESC");

    if (status) query.where("order.status = :status", { status });

    const total = await query.getCount();
    const orders = await query.skip((page - 1) * limit).take(parseInt(limit)).getMany();

    sendResponse(res, 200, true, "All orders fetched", {
      orders,
      pagination: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ["pending", "confirmed", "packed", "shipped", "delivered", "cancelled"];

    if (!validStatuses.includes(status)) {
      return sendResponse(res, 400, false, "Invalid status");
    }

    const repo = AppDataSource.getRepository("Order");
    const order = await repo.findOne({ where: { id: req.params.id } });
    if (!order) return sendResponse(res, 404, false, "Order not found");

    order.status = status;
    await repo.save(order);
    sendResponse(res, 200, true, "Order status updated", order);
  } catch (err) {
    next(err);
  }
};

const cancelOrder = async (req, res, next) => {
  const queryRunner = AppDataSource.createQueryRunner();
  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    const repo = AppDataSource.getRepository("Order");
    const order = await repo.findOne({
      where: { id: req.params.id },
      relations: ["items", "items.product", "customer"],
    });

    if (!order) return sendResponse(res, 404, false, "Order not found");
    if (order.customer.id !== req.user.id && req.user.role !== "admin") {
      return sendResponse(res, 403, false, "Forbidden");
    }
    if (["shipped", "delivered"].includes(order.status)) {
      return sendResponse(res, 400, false, "Cannot cancel order at this stage");
    }

    for (const item of order.items) {
      item.product.stock += item.quantity;
      await queryRunner.manager.save(item.product);
    }

    order.status = "cancelled";
    await queryRunner.manager.save(order);
    await queryRunner.commitTransaction();

    sendResponse(res, 200, true, "Order cancelled", order);
  } catch (err) {
    await queryRunner.rollbackTransaction();
    next(err);
  } finally {
    await queryRunner.release();
  }
};

module.exports = { placeOrder, getMyOrders, getOrderById, getAllOrders, updateOrderStatus, cancelOrder };