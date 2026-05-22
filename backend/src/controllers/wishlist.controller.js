const { AppDataSource } = require("../config/data-source");
const sendResponse = require("../utils/response");

const getWishlist = async (req, res, next) => {
  try {
    const repo = AppDataSource.getRepository("Wishlist");
    const wishlist = await repo.find({
      where: { customer: { id: req.user.id } },
      relations: ["product", "product.category"],
      order: { createdAt: "DESC" },
    });
    sendResponse(res, 200, true, "Wishlist fetched", wishlist);
  } catch (err) {
    next(err);
  }
};

const addToWishlist = async (req, res, next) => {
  try {
    const { productId } = req.body;
    const repo = AppDataSource.getRepository("Wishlist");
    const productRepo = AppDataSource.getRepository("Product");

    const product = await productRepo.findOne({ where: { id: productId } });
    if (!product) return sendResponse(res, 404, false, "Product not found");

    const existing = await repo.findOne({
      where: { customer: { id: req.user.id }, product: { id: productId } },
    });
    if (existing) return sendResponse(res, 400, false, "Product already in wishlist");

    const wishlist = repo.create({ customer: req.user, product });
    await repo.save(wishlist);
    sendResponse(res, 201, true, "Added to wishlist", wishlist);
  } catch (err) {
    next(err);
  }
};

const removeFromWishlist = async (req, res, next) => {
  try {
    const repo = AppDataSource.getRepository("Wishlist");
    const item = await repo.findOne({
      where: { id: req.params.id },
      relations: ["customer"],
    });

    if (!item) return sendResponse(res, 404, false, "Wishlist item not found");
    if (item.customer.id !== req.user.id) return sendResponse(res, 403, false, "Forbidden");

    await repo.remove(item);
    sendResponse(res, 200, true, "Removed from wishlist");
  } catch (err) {
    next(err);
  }
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist };