const { AppDataSource } = require("../config/data-source");
const sendResponse = require("../utils/response");

const slugify = (text) =>
  text.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "") +
  "-" + Date.now();

const getAllProducts = async (req, res, next) => {
  try {
    const repo = AppDataSource.getRepository("Product");
    const { category, brand, minPrice, maxPrice, search, page = 1, limit = 10, sort = "createdAt", order = "DESC" } = req.query;

    const query = repo.createQueryBuilder("product")
      .leftJoinAndSelect("product.category", "category")
      .leftJoinAndSelect("product.seller", "seller")
      .where("product.isActive = :isActive", { isActive: true });

    if (category) query.andWhere("category.slug = :category", { category });
    if (brand) query.andWhere("product.brand = :brand", { brand });
    if (minPrice) query.andWhere("product.price >= :minPrice", { minPrice });
    if (maxPrice) query.andWhere("product.price <= :maxPrice", { maxPrice });
    if (search) query.andWhere("product.name ILIKE :search", { search: `%${search}%` });

    const allowedSort = ["price", "createdAt", "name"];
    const sortField = allowedSort.includes(sort) ? sort : "createdAt";
    query.orderBy(`product.${sortField}`, order.toUpperCase() === "ASC" ? "ASC" : "DESC");

    const total = await query.getCount();
    const products = await query
      .skip((page - 1) * limit)
      .take(parseInt(limit))
      .getMany();

    sendResponse(res, 200, true, "Products fetched", {
      products,
      pagination: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const repo = AppDataSource.getRepository("Product");
    const product = await repo.findOne({
      where: { id: req.params.id },
      relations: ["category", "seller", "reviews"],
    });
    if (!product) return sendResponse(res, 404, false, "Product not found");
    sendResponse(res, 200, true, "Product fetched", product);
  } catch (err) {
    next(err);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const { validationResult } = require("express-validator");
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const repo = AppDataSource.getRepository("Product");
    const categoryRepo = AppDataSource.getRepository("Category");

    const { name, description, price, discountPrice, stock, brand, categoryId } = req.body;

    const category = await categoryRepo.findOne({ where: { id: categoryId } });
    if (!category) return sendResponse(res, 404, false, "Category not found");

    const images = req.files ? req.files.map((f) => f.filename) : [];

    const product = repo.create({
      name,
      slug: slugify(name),
      description,
      price,
      discountPrice,
      stock,
      brand,
      images,
      category,
      seller: req.user,
    });

    await repo.save(product);
    sendResponse(res, 201, true, "Product created", product);
  } catch (err) {
    next(err);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const repo = AppDataSource.getRepository("Product");
    const product = await repo.findOne({
      where: { id: req.params.id },
      relations: ["seller"],
    });

    if (!product) return sendResponse(res, 404, false, "Product not found");

    if (req.user.role === "seller" && product.seller.id !== req.user.id) {
      return sendResponse(res, 403, false, "You can only update your own products");
    }

    const { name, description, price, discountPrice, stock, brand, categoryId, isActive } = req.body;

    if (name) { product.name = name; product.slug = slugify(name); }
    if (description) product.description = description;
    if (price) product.price = price;
    if (discountPrice) product.discountPrice = discountPrice;
    if (stock !== undefined) product.stock = stock;
    if (brand) product.brand = brand;
    if (isActive !== undefined) product.isActive = isActive;
    if (req.files && req.files.length > 0) product.images = req.files.map((f) => f.filename);

    if (categoryId) {
      const categoryRepo = AppDataSource.getRepository("Category");
      const category = await categoryRepo.findOne({ where: { id: categoryId } });
      if (category) product.category = category;
    }

    await repo.save(product);
    sendResponse(res, 200, true, "Product updated", product);
  } catch (err) {
    next(err);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const repo = AppDataSource.getRepository("Product");
    const product = await repo.findOne({
      where: { id: req.params.id },
      relations: ["seller"],
    });

    if (!product) return sendResponse(res, 404, false, "Product not found");

    if (req.user.role === "seller" && product.seller.id !== req.user.id) {
      return sendResponse(res, 403, false, "You can only delete your own products");
    }

    await repo.remove(product);
    sendResponse(res, 200, true, "Product deleted");
  } catch (err) {
    next(err);
  }
};

const getSellerProducts = async (req, res, next) => {
  try {
    const repo = AppDataSource.getRepository("Product");
    const products = await repo.find({
      where: { seller: { id: req.user.id } },
      relations: ["category"],
    });
    sendResponse(res, 200, true, "Seller products fetched", products);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct, getSellerProducts };