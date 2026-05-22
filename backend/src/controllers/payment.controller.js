const { AppDataSource } = require("../config/data-source");
const sendResponse = require("../utils/response");

const processPayment = async (req, res, next) => {
  try {
    const { orderId, method, transactionId } = req.body;
    const orderRepo = AppDataSource.getRepository("Order");
    const paymentRepo = AppDataSource.getRepository("Payment");

    const order = await orderRepo.findOne({
      where: { id: orderId },
      relations: ["customer", "payment"],
    });

    if (!order) return sendResponse(res, 404, false, "Order not found");
    if (order.customer.id !== req.user.id && req.user.role !== "admin") {
      return sendResponse(res, 403, false, "Forbidden");
    }
    if (order.paymentStatus === "paid") {
      return sendResponse(res, 400, false, "Order already paid");
    }

    const payment = paymentRepo.create({
      order,
      amount: order.totalAmount,
      method,
      transactionId: transactionId || null,
      status: "completed",
    });

    await paymentRepo.save(payment);

    order.paymentStatus = "paid";
    order.status = "confirmed";
    await orderRepo.save(order);

    sendResponse(res, 201, true, "Payment processed", payment);
  } catch (err) {
    next(err);
  }
};

const getPaymentByOrder = async (req, res, next) => {
  try {
    const paymentRepo = AppDataSource.getRepository("Payment");
    const payment = await paymentRepo.findOne({
      where: { order: { id: req.params.orderId } },
      relations: ["order"],
    });

    if (!payment) return sendResponse(res, 404, false, "Payment not found");
    sendResponse(res, 200, true, "Payment fetched", payment);
  } catch (err) {
    next(err);
  }
};

module.exports = { processPayment, getPaymentByOrder };