const joi = require("joi");
const logger = require("../utils/logger");
const constant = require("../constants");

const addToCartSchema = joi.object({
  productId: joi.string().required(),
  quantity: joi.string().required(),
});

const addToCart = async (req, res, next) => {
  try {
    const payload = {
      ...req.body,
    };
    const result = addToCartSchema.validate(payload);
    if (result.error) {
      throw new Error(result.error);
    } else {
      logger.info("Validation Passed in cart");
      next();
    }
  } catch (error) {
    logger.error("Unexpected Error in Validation", { error: error.message });
    res.status(400).json({
      error:
        error?.details?.[0]?.message ||
        error?.message ||
        constant.ERROR_MESSAGES.UNEXPECTED_ERROR_ERROR,
    });
  }
};

const updateCartSchema = joi.object({
  quantity: joi.string().required(),
  cartId: joi.string().required(),
});

const updateCart = async (req, res, next) => {
  try {
    const payload = {
      ...req.body,
    };
    const result = updateCartSchema.validate(payload);
    if (result.error) {
      throw new Error(result.error);
    } else {
      logger.info("Validation Passed in updateCart");
      next();
    }
  } catch (error) {
    logger.error("Unexpected Error in Validation of UpdateCart", { error: error.message });
    res.status(400).json({
      error:
        error?.details?.[0]?.message ||
        error?.message ||
        constant.ERROR_MESSAGES.UNEXPECTED_ERROR_ERROR,
    });
  }
};

module.exports = { addToCart , updateCart };
