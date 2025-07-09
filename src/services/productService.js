const productModel = require("../models/products");

const addProduct = async (payload) => {
  const result = await productModel.addProduct(payload);
  console.log(result);
  return result;
};

const updateProduct = async (payload) => {
  const result = await productModel.updateProduct(payload);
  console.log(result);
  return result;
};

module.exports = { addProduct, updateProduct };
