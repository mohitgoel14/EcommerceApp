const productModel = require("../models/products");
const logger = require("../utils/logger");
const constants = require("../constants");
const redisUtil = require("../utils/redisUtils");

const addProduct = async (payload) => {
  const userID = payload.user._id.toString();
  payload.addBody.userID = userID;

  const result = await productModel.addProduct(payload.addBody);
  logger.info("Product Added in DB Successfully!!");
  return result;
};

const updateProduct = async (payload) => {
  const { user, _id } = payload;
  const role = user.role;
  const product = await productModel.findProductById(_id);
  if (!product) {
    throw new Error(constants.ERROR_MESSAGES.PRODUCT_NOT_FOUND);
  }

  if (role === constants.USERS_TYPE.ADMIN) {
    const result = await productModel.updateProduct(
      payload.updateBody,
      payload._id
    );
    return result;
  }
  if (role === constants.USERS_TYPE.SELLER) {
    if (product.userID !== user._id.toString()) {
      throw new Error(
        constants.ERROR_MESSAGES.CANNOT_UPDATE_OTHER_SELLER_PRODUCTS
      );
    }
    await redisUtil.del(user._id.toString());
    const result = await productModel.updateProduct(
      payload.updateBody,
      payload._id
    );
    logger.info("Updated From in DB Succesfully!!");
    return result;
  }
  throw new Error(
    constants.ERROR_MESSAGES.YOU_ARE_NOT_AUTHORIZED_FOR_THE_SERVICE
  );
};

const deleteProduct = async (payload) => {
  const { user, _id } = payload;
  const role = user.role;
  const product = await productModel.findProductById(_id);
  if (!product) {
    throw new Error(constants.ERROR_MESSAGES.PRODUCT_NOT_FOUND);
  }

  if (role === constants.USERS_TYPE.ADMIN) {
    const result = await productModel.deleteProduct({ _id });
    return result;
  }
  if (role === constants.USERS_TYPE.SELLER) {
    if (product.userID !== user._id.toString()) {
      throw new Error(
        constants.ERROR_MESSAGES.CANNOT_DELETE_OTHER_SELLER_PRODUCTS
      );
    }
    await redisUtil.del(user._id.toString());
    const result = await productModel.deleteProduct({ _id });
    logger.info("Deleted From The DB Successfully!!");
    return result;
  }
  throw new Error(
    constants.ERROR_MESSAGES.YOU_ARE_NOT_AUTHORIZED_FOR_THE_SERVICE
  );
};

const getProductByUserID = async (payload) => {
  const { user } = payload;
  const role = user.role;
  if (role === constants.USERS_TYPE.ADMIN) {
    return productModel.getProduct();
  }
  if (role === constants.USERS_TYPE.SELLER) {
    const data = await redisUtil.get(user._id.toString());
    if (data) {
      return JSON.parse(data);
    }
    const products = await productModel.getProductByUserID(user._id.toString());
    const result = await redisUtil.set(
      user._id.toString(),
      JSON.stringify(products)
    );
    await redisUtil.setExpiry(
      user._id.toString(),
      constants.REDIS_EXPIRY_TIMES.ONE_HOUR
    );
    logger.info(result, `Saved in redis for user : ${user._id.toString()}`);
    return products;
  }
  if (role === constants.USERS_TYPE.CUSTOMER) {
    return productModel.getProduct();
  } else {
    throw new Error(constants.ERROR_MESSAGES.INVALID_ROLE);
  }
};

module.exports = {
  addProduct,
  updateProduct,
  deleteProduct,
  getProductByUserID,
};
