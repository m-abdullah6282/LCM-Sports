const { AppDataSource } = require("../config/data-source");
const sendResponse = require("../utils/response");

const getCart = async (req, res, next) => {
  try {
    const cartRepo = AppDataSource.getRepository("Cart");
    let cart = await cartRepo.findOne({
      where: { customer: { id: req.user.id } },
      relations: ["items", "items.product", "items.product.category"],
    });

    if (!cart) {
      cart = cartRepo.create({ customer: req.user, items: [] });
      await cartRepo.save(cart);
    }

    const total = cart.items.reduce((sum, item) => {
      const price = item.product.discountPrice || item.product.price;
      return sum + price * item.quantity;
    }, 0);

    sendResponse(res, 200, true, "Cart fetched", { ...cart, total });
  } catch (err) {
    next(err);
  }
};

const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const cartRepo = AppDataSource.getRepository("Cart");
    const cartItemRepo = AppDataSource.getRepository("CartItem");
    const productRepo = AppDataSource.getRepository("Product");

    const product = await productRepo.findOne({ where: { id: productId } });
    if (!product) return sendResponse(res, 404, false, "Product not found");
    if (product.stock < quantity) return sendResponse(res, 400, false, "Insufficient stock");

    let cart = await cartRepo.findOne({
      where: { customer: { id: req.user.id } },
      relations: ["items", "items.product"],
    });

    if (!cart) {
      cart = cartRepo.create({ customer: req.user, items: [] });
      await cartRepo.save(cart);
    }

    const existingItem = cart.items.find((i) => i.product.id === productId);

    if (existingItem) {
      existingItem.quantity += parseInt(quantity);
      await cartItemRepo.save(existingItem);
    } else {
      const newItem = cartItemRepo.create({ cart, product, quantity: parseInt(quantity) });
      await cartItemRepo.save(newItem);
    }

    const updatedCart = await cartRepo.findOne({
      where: { customer: { id: req.user.id } },
      relations: ["items", "items.product"],
    });

    sendResponse(res, 200, true, "Item added to cart", updatedCart);
  } catch (err) {
    next(err);
  }
};

const updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const cartItemRepo = AppDataSource.getRepository("CartItem");

    const item = await cartItemRepo.findOne({
      where: { id: req.params.itemId },
      relations: ["cart", "cart.customer", "product"],
    });

    if (!item) return sendResponse(res, 404, false, "Cart item not found");
    if (item.cart.customer.id !== req.user.id) return sendResponse(res, 403, false, "Forbidden");
    if (item.product.stock < quantity) return sendResponse(res, 400, false, "Insufficient stock");

    item.quantity = parseInt(quantity);
    await cartItemRepo.save(item);
    sendResponse(res, 200, true, "Cart item updated", item);
  } catch (err) {
    next(err);
  }
};

const removeCartItem = async (req, res, next) => {
  try {
    const cartItemRepo = AppDataSource.getRepository("CartItem");

    const item = await cartItemRepo.findOne({
      where: { id: req.params.itemId },
      relations: ["cart", "cart.customer"],
    });

    if (!item) return sendResponse(res, 404, false, "Cart item not found");
    if (item.cart.customer.id !== req.user.id) return sendResponse(res, 403, false, "Forbidden");

    await cartItemRepo.remove(item);
    sendResponse(res, 200, true, "Item removed from cart");
  } catch (err) {
    next(err);
  }
};

const clearCart = async (req, res, next) => {
  try {
    const cartRepo = AppDataSource.getRepository("Cart");
    const cartItemRepo = AppDataSource.getRepository("CartItem");

    const cart = await cartRepo.findOne({
      where: { customer: { id: req.user.id } },
      relations: ["items"],
    });

    if (!cart) return sendResponse(res, 404, false, "Cart not found");

    await cartItemRepo.remove(cart.items);
    sendResponse(res, 200, true, "Cart cleared");
  } catch (err) {
    next(err);
  }
};

module.exports = { getCart, addToCart, updateCartItem, removeCartItem, clearCart };