const { ObjectId } = require("mongodb");
const cartModel = require("../models/cart");
const productModel = require("../models/products");
const logger = require("../utils/logger");
const redisUtil = require("../utils/redisUtils");

const addToCart = async (payload) => {
  logger.info("Paylod form cartService", payload);
  const productId = payload.body.productId;
  const quantity = payload.body.quantity;
  const userID = payload.user._id.toString();
  if (!productId) {
    logger.info("Wrong ProductId", productId);
    throw new Error("ProductId is Invalid");
  }

  const product = await productModel.findProductById(productId);
  if (!product) {
    logger.info("Product not found in DB", productId);
    throw new Error("Product not found");
  }

  if (!quantity || Number(quantity) <= 0) {
    logger.info("Invalid quantity", quantity);
    throw new Error("Quantity must be greater than 0");
  }

  if (Number(product.quantity) < Number(quantity)) {
    logger.info("Items Sold Out", quantity);
    throw new Error(
      `Items Sold Out: requested ${quantity}, available ${product.quantity}`
    );
  }

  const result = await cartModel.addToCart({
    product: productId,
    quantity,
    userID,
  });

  logger.info("Added to Cart Successfully!!");
  return result;
};

const getCart = async (user) => {
  logger.info("GET CART SERVICE", user);

  const userID = user._id.toString();

  const data = await redisUtil.get(userID);
  if (data) {
    logger.info("data found in redis");
    return JSON.parse(data);
  }

  logger.info("data not found in redis");

  const cartData = await cartModel.getCart({ userID });

  await redisUtil.set(userID, JSON.stringify(cartData));
  await redisUtil.expire(userID, constants.REDIS_EXPIRY_TIMES.ONE_HOUR);

  logger.info("result saved in redis");

  return cartData;
};

const updateCart = async (payload) => {
  logger.info("Update Cart Service", payload);
  const userID = payload.user._id.toString();
  const quantity = payload.body.quantity;
  const cartId = payload.body.cartId;
  const cartProduct = await cartModel.getCart({ _id: new ObjectId(cartId) });
  if (!cartProduct || cartProduct.length === 0) {
    throw new Error("No Product found in cart for this ID!!");
  }
  if (cartProduct[0].userID !== userID) {
    throw new Error("Product in cart is not of this User!!");
  }
  const product = await productModel.findProductById(cartProduct[0].product);
  if (!product) {
    logger.info("Product not found in DB", productId);
    throw new Error("Product not found");
  }

  if (!quantity || Number(quantity) < 0) {
    logger.info("Invalid quantity", quantity);
    throw new Error("Quantity must be greater than 0");
  }

  if (Number(product.quantity) < Number(quantity)) {
    logger.info("Items Sold Out", quantity);
    throw new Error(
      `Items Sold Out: requested ${quantity}, available ${product.quantity}`
    );
  }

  if (quantity === "0") {
    const result = cartModel.deleteCart(cartId);
    await redisUtil.del(userID);
    return result;
  }

  const result = await cartModel.updateCart(cartId, quantity);
  return result;
};

module.exports = { addToCart, getCart, updateCart };
