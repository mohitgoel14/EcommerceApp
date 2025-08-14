const cartService = require("../services/cartService");
const logger = require("../utils/logger");
const constants = require("../constants");

const addToCart = async (req, res, next) => {
  try {
    const payload = {
      user: req.user,
      body: { ...req.body },
    };
    logger.info("Add Product Request Initiated", { userID: req.user._id });
    const result = await cartService.addToCart(payload);
    logger.info("Product Added SuccessFully");
    res.status(200).json(result);
  } catch (error) {
    logger.error("Error in adding Product In CartController", error);
    res.status(400).send({
      message: constants.ERROR_MESSAGES.ERROR_IN_ADDING_PRODUCTS,
      ErrorMessage: error.message,
    });
  }
};

const getCart = async (req, res, next) => {
  try {
    logger.info("GET CART CONTROLLER");
    const result = await cartService.getCart(req.user);
    logger.info("Products in cart get Successful");
    res.status(200).json(result);
  } catch (error) {
    logger.error("Error in getting Product In CartController", error);
    res.status(400).send({
      message: constants.ERROR_MESSAGES.ERROR_IN_ADDING_PRODUCTS,
      ErrorMessage: error.message,
    });
  }
};

const updateCart = async (req, res, next) => {
  try {
    logger.info("Update Cart Controller");
    const payload = {
      user: req.user,
      body: { ...req.body },
    };
    const result = await cartService.updateCart(payload);
    logger.info("Updated in Cart", result);
    res.status(200).json({ message: "Cart Updated Successfully!!" });
  } catch (error) {
    logger.error("Error in updating Product In CartController", error);
    res.status(400).send({
      message: constants.ERROR_MESSAGES.ERROR_IN_ADDING_PRODUCTS,
      ErrorMessage: error.message,
    });
  }
};

module.exports = { addToCart, getCart, updateCart };
