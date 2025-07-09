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
  productName: joi.string().required(),
  desc: joi.string().required(),
  price: joi.string().required(),
  quantity: joi.string().required(),
  image: joi.string().uri().required(),
  discount: joi.string().required(),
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

module.exports = {
  addProduct,
  updateProduct,
};
