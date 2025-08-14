const productService = require("../services/productService");
const logger = require("../utils/logger");
const constants = require("../constants");

const addProduct = async (req, res, next) => {
  try {
    const payload = {
      user: req.user,
      addBody: { ...req.body },
    };
    logger.info("Add Product Request Initiated", { userID: req.user._id });
    const result = await productService.addProduct(payload);
    logger.info("Product Added SuccessFully");
    res.status(200).json(result);
  } catch (error) {
    logger.error("Error in adding Product In controller");
    res.status(400).send({
      message: constants.ERROR_MESSAGES.ERROR_IN_ADDING_PRODUCTS,
      ErrorMessage: error.message,
    });
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const payload = {
      user: req.user,
      updateBody: { ...req.body },
      _id: req.headers._id,
    };
    const result = await productService.updateProduct(payload);
    logger.info("Product Updated Successfully");
    res.status(200).json(result);
  } catch (error) {
    logger.error("Error in UpdateProduct in Controller");
    res.status(400).send({
      message: constants.ERROR_MESSAGES.ERROR_IN_UPDATING_PRODUCTS,
      ErrorMessage: error.message,
    });
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const payload = {
      user: req.user,
      _id: req.headers._id,
    };
    const result = await productService.deleteProduct(payload);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).send({
      message: constants.ERROR_MESSAGES.ERROR_IN_DELETING_PRODUCTS,
      ErrorMessage: error.message,
    });
  }
};

const getProductByUserID = async (req, res, next) => {
  try {
    const payload = {
      user: req.user,
    };
    const result = await productService.getProductByUserID(payload);
    logger.info("Product is Get by userId Successfully");
    if (result.length === 0) {
      res
        .status(400)
        .json({ message: constants.ERROR_MESSAGES.PRODUCT_NOT_FOUND });
    }
    res.status(200).json(result);
  } catch (error) {
    logger.error("Error in getting Product by UserID in Controller");
    res.status(400).send({
      message: constants.ERROR_MESSAGES.ERROR_IN_GETTING_PRODUCTS_BY_USERID,
      ErrorMessage: error.message,
    });
  }
};

module.exports = {
  addProduct,
  updateProduct,
  deleteProduct,
  getProductByUserID,
};
