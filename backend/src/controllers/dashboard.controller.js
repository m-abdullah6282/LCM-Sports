const { AppDataSource } = require("../config/data-source");
const sendResponse = require("../utils/response");

const getAdminDashboard = async (req, res, next) => {
  try {
    const userRepo = AppDataSource.getRepository("User");
    const productRepo = AppDataSource.getRepository("Product");
    const orderRepo = AppDataSource.getRepository("Order");

    const totalUsers = await userRepo.count();
    const totalProducts = await productRepo.count();
    const totalOrders = await orderRepo.count();

    const revenue = await orderRepo
      .createQueryBuilder("order")
      .select("SUM(order.totalAmount)", "total")
      .where("order.paymentStatus = :status", { status: "paid" })
      .getRawOne();

    const recentOrders = await orderRepo.find({
      relations: ["customer", "items"],
      order: { createdAt: "DESC" },
      take: 5,
    });

    const lowStockProducts = await productRepo
      .createQueryBuilder("product")
      .where("product.stock <= :threshold", { threshold: 5 })
      .orderBy("product.stock", "ASC")
      .take(10)
      .getMany();

    const ordersByStatus = await orderRepo
      .createQueryBuilder("order")
      .select("order.status", "status")
      .addSelect("COUNT(*)", "count")
      .groupBy("order.status")
      .getRawMany();

    sendResponse(res, 200, true, "Admin dashboard fetched", {
      stats: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue: parseFloat(revenue?.total || 0).toFixed(2),
      },
      recentOrders,
      lowStockProducts,
      ordersByStatus,
    });
  } catch (err) {
    next(err);
  }
};

const getSellerDashboard = async (req, res, next) => {
  try {
    const productRepo = AppDataSource.getRepository("Product");
    const orderItemRepo = AppDataSource.getRepository("OrderItem");

    const myProducts = await productRepo.count({
      where: { seller: { id: req.user.id } },
    });

    const lowStock = await productRepo.find({
      where: { seller: { id: req.user.id } },
      order: { stock: "ASC" },
      take: 5,
    });

    const recentSales = await orderItemRepo
      .createQueryBuilder("item")
      .leftJoinAndSelect("item.product", "product")
      .leftJoinAndSelect("item.order", "order")
      .where("product.seller.id = :sellerId", { sellerId: req.user.id })
      .orderBy("order.createdAt", "DESC")
      .take(10)
      .getMany();

    const totalRevenue = recentSales.reduce((sum, item) => sum + item.price * item.quantity, 0);

    sendResponse(res, 200, true, "Seller dashboard fetched", {
      stats: { myProducts, totalRevenue: totalRevenue.toFixed(2) },
      lowStock,
      recentSales,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAdminDashboard, getSellerDashboard };