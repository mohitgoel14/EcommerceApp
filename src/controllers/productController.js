const productService = require("../services/productService");

const addProduct = async (req, res, next) => {
  try {
    const result = await productService.addProduct(req.body);
    console.log(result);
    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: "Error in adding Product", error });
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const result = await productService.updateProduct(req.body);
    console.log(result);
    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "Error in Updating Product", error });
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const result = await productService.deleteProduct(req.body);
    console.log(result);
    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "Error in Deleting Product", error });
  }
};



const getProductByUserID = async (req, res, next) => {
  try {
    const result = await productService.getProductByUserID(req.body);
    console.log(result);
    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    res
      .status(400)
      .json({ message: "Error in Getting Product By USERID", error });
  }
};

module.exports = {
  addProduct,
  updateProduct,
  deleteProduct,
  getProduct,
  getProductByUserID,
};

