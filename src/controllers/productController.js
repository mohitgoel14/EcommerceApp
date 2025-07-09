const productService = require("../services/productService");

const addProduct = async (req, res, next) => {
  try {
    const result = productService.addProduct(req.body);
    console.log(result);
    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: "Error in adding Product", error });
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const result = productService.updateProduct(req.body);
    console.log(result);
    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: "Error in Updating Product", error });
  }
};

module.exports = { addProduct, updateProduct };
