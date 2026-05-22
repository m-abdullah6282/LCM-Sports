const { AppDataSource } = require("../config/data-source");
const sendResponse = require("../utils/response");

const addReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const reviewRepo = AppDataSource.getRepository("Review");
    const productRepo = AppDataSource.getRepository("Product");

    const product = await productRepo.findOne({ where: { id: req.params.productId } });
    if (!product) return sendResponse(res, 404, false, "Product not found");

    const existing = await reviewRepo.findOne({
      where: { customer: { id: req.user.id }, product: { id: req.params.productId } },
    });
    if (existing) return sendResponse(res, 400, false, "You already reviewed this product");

    if (rating < 1 || rating > 5) return sendResponse(res, 400, false, "Rating must be between 1 and 5");

    const review = reviewRepo.create({
      rating: parseInt(rating),
      comment,
      customer: req.user,
      product,
    });

    await reviewRepo.save(review);
    sendResponse(res, 201, true, "Review added", review);
  } catch (err) {
    next(err);
  }
};

const getProductReviews = async (req, res, next) => {
  try {
    const reviewRepo = AppDataSource.getRepository("Review");
    const reviews = await reviewRepo.find({
      where: { product: { id: req.params.productId } },
      relations: ["customer"],
      order: { createdAt: "DESC" },
    });

    const avgRating = reviews.length
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : 0;

    sendResponse(res, 200, true, "Reviews fetched", { reviews, avgRating, total: reviews.length });
  } catch (err) {
    next(err);
  }
};

const deleteReview = async (req, res, next) => {
  try {
    const reviewRepo = AppDataSource.getRepository("Review");
    const review = await reviewRepo.findOne({
      where: { id: req.params.id },
      relations: ["customer"],
    });

    if (!review) return sendResponse(res, 404, false, "Review not found");
    if (review.customer.id !== req.user.id && req.user.role !== "admin") {
      return sendResponse(res, 403, false, "Forbidden");
    }

    await reviewRepo.remove(review);
    sendResponse(res, 200, true, "Review deleted");
  } catch (err) {
    next(err);
  }
};

module.exports = { addReview, getProductReviews, deleteReview };