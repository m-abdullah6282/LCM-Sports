const { AppDataSource } = require("../config/data-source");
const sendResponse = require("../utils/response");

const slugify = (text) => text.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");

const getAllCategories = async (req, res, next) => {
  try {
    const repo = AppDataSource.getRepository("Category");
    const categories = await repo.find({ where: { isActive: true } });
    sendResponse(res, 200, true, "Categories fetched", categories);
  } catch (err) {
    next(err);
  }
};

const getCategoryById = async (req, res, next) => {
  try {
    const repo = AppDataSource.getRepository("Category");
    const category = await repo.findOne({ where: { id: req.params.id } });
    if (!category) return sendResponse(res, 404, false, "Category not found");
    sendResponse(res, 200, true, "Category fetched", category);
  } catch (err) {
    next(err);
  }
};

const createCategory = async (req, res, next) => {
  try {
    const repo = AppDataSource.getRepository("Category");
    const { name, description } = req.body;

    const existing = await repo.findOne({ where: { name } });
    if (existing) return sendResponse(res, 400, false, "Category already exists");

    const category = repo.create({
      name,
      slug: slugify(name),
      description,
      image: req.file ? req.file.filename : null,
    });

    await repo.save(category);
    sendResponse(res, 201, true, "Category created", category);
  } catch (err) {
    next(err);
  }
};

const updateCategory = async (req, res, next) => {
  try {
    const repo = AppDataSource.getRepository("Category");
    const category = await repo.findOne({ where: { id: req.params.id } });
    if (!category) return sendResponse(res, 404, false, "Category not found");

    const { name, description, isActive } = req.body;
    if (name) { category.name = name; category.slug = slugify(name); }
    if (description) category.description = description;
    if (isActive !== undefined) category.isActive = isActive;
    if (req.file) category.image = req.file.filename;

    await repo.save(category);
    sendResponse(res, 200, true, "Category updated", category);
  } catch (err) {
    next(err);
  }
};

const deleteCategory = async (req, res, next) => {
  try {
    const repo = AppDataSource.getRepository("Category");
    const category = await repo.findOne({ where: { id: req.params.id } });
    if (!category) return sendResponse(res, 404, false, "Category not found");

    await repo.remove(category);
    sendResponse(res, 200, true, "Category deleted");
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory };