const joi = require("joi");
const logger = require("../utils/logger");
const constant = require("../constants");

const addProductSchema = joi.object({
  productName: joi.string().required(),
  desc: joi.string().min(50).required(),
  price: joi.number().greater(0).required(),
  quantity: joi.string().required(),
  image: joi.string().uri().required(),
  discount: joi.string().required(),
  authorization: joi.string().required(),
});

const addProduct = async (req, res, next) => {
  try {
    const payload = {
      authorization: req.headers["authorization"],
      ...req.body,
    };
    const result = addProductSchema.validate(payload);
    if (result.error) {
      throw new Error(result.error);
    } else {
      logger.info("Validation Passed ");
      next();
    }
  } catch (error) {
    logger.error("Unexpected error in Validation ", { error: error.message });
    res.status(400).json({
      error:
        error?.details?.[0]?.message ||
        error?.message ||
        constant.ERROR_MESSAGES.UNEXPECTED_ERROR_ERROR,
    });
  }
};

const updateProductSchema = joi.object({
  _id: joi.string().required(),
  productName: joi.string().optional(),
  desc: joi.string().min(50).optional(),
  price: joi.number().greater(0).optional(),
  quantity: joi.string().optional(),
  image: joi.string().uri().optional(),
  discount: joi.string().optional(),
  authorization: joi.string().required(),
});

const updateProduct = async (req, res, next) => {
  try {
    const payload = {
      authorization: req.headers["authorization"],
      _id: req.headers["_id"],
      ...req.body,
    };
    const result = updateProductSchema.validate(payload);
    if (result.error) {
      throw new Error(result.error);
    } else {
      logger.info("Validation Passed");
      next();
    }
  } catch (error) {
    logger.error(constant.ERROR_MESSAGES.UNEXPECTED_ERROR_IN_VALIDATION, {
      error: error.message,
    });
    res.status(400).json({
      error:
        error?.details?.[0]?.message ||
        error?.message ||
        constant.ERROR_MESSAGES.UNEXPECTED_ERROR_ERROR,
    });
  }
};

const deleteProductSchema = joi.object({
  _id: joi.string().required(),
  authorization: joi.string().required(),
});

const deleteProduct = async (req, res, next) => {
  try {
    const payload = {
      _id: req.headers["_id"],
      authorization: req.headers["authorization"],
    };
    const result = deleteProductSchema.validate(payload);
    if (result.error) {
      throw new Error(result.error);
    } else {
      logger.info("Validation Passes");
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

const getProductByUserIDSchema = joi.object({
  authorization: joi.string().required(),
});

const getProductByUserID = async (req, res, next) => {
  try {
    const payload = {
      authorization: req.headers["authorization"],
    };
    const result = getProductByUserIDSchema.validate(payload);
    if (result.error) {
      throw new Error(result.error);
    } else {
      logger.info("Validation Passed");
      next();
    }
  } catch (error) {
    logger.error("Unexpected error in Vlaidation ", { error: error.message });
    res.status(400).json({
      error:
        error?.details?.[0]?.message ||
        error?.message ||
        constant.ERROR_MESSAGES.UNEXPECTED_ERROR_ERROR,
    });
  }
};

module.exports = {
  addProduct,
  updateProduct,
  deleteProduct,
  getProductByUserID,
};
