const joi = require("joi");

const addProductSchema = joi.object({
  productName: joi.string().required(),
  desc: joi.string().required(),
  price: joi.string().required(),
  quantity: joi.string().required(),
  image: joi.string().uri().required(),
  discount: joi.string().required(),
  userID: joi.string().required(),
});

const addProduct = async (req, res, next) => {
  try {
    const result = addProductSchema.validate(req.body);
    if (result.error) {
      console.log(result.error);
      res.status(400).json({ error: result.error });
    } else {
      console.log("validate Passed");
    }
    next();
  } catch (error) {
    res.status(400).json({ error: error.details[0].message });
  }
};

const updateProductSchema = joi.object({
  _id: joi.string().required(),
  productName: joi.string().optional(),
  desc: joi.string().optional(),
  price: joi.string().optional(),
  quantity: joi.string().optional(),
  image: joi.string().uri().optional(),
  discount: joi.string().optional(),
  userID: joi.string().required(),
});

const updateProduct = async (req, res, next) => {
  try {
    const result = updateProductSchema.validate(req.body);
    if (result.error) {
      console.log(result.error);
      res.status(400).json({ error: result.error });
    } else {
      console.log("validate Passed");
    }
    next();
  } catch (error) {
    res.status(400).json({ error: error.details[0].message });
  }
};

const deleteProductSchema = joi.object({
  _id: joi.string().required(),
});

const deleteProduct = async (req, res, next) => {
  try {
    const result = deleteProductSchema.validate(req.body);
    if (result.error) {
      console.log(result.error);
      res.status(400).json({ error: result.error });
    } else {
      console.log("validate Passed");
    }
    next();
  } catch (error) {
    res.status(400).json({ error: error.details[0].message });
  }
};

const getProductSchema = joi.object({
  userID: joi.string().required(),
});

const getProduct = async (req, res, next) => {
  try {
    const result = getProductSchema.validate(req.query);
    if (result.error) {
      console.log(result.error);
      res.status(400).json({ error: result.error });
    } else {
      console.log("validation Passed");
    }
    next();
  } catch (error) {
    res.status(400).json({ error: error.details[0].message });
  }
};

const getProductByUserIDSchema = joi.object({
  userID: joi.string().required(),
  role: joi.string().required(),
});

const getProductByUserID = async (req, res, next) => {
  try {
    const result = getProductByUserIDSchema.validate(req.body);
    if (result.error) {
      console.log(result.error);
      res.status(400).json({ error: result.error });
    } else {
      console.log("validation Passed");
    }
    next();
  } catch (error) {
    res.status(400).json({ error: error.details[0].message });
  }
};

module.exports = {
  addProduct,
  updateProduct,
  deleteProduct,
  getProduct,
  getProductByUserID
};
