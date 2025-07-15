const productModel = require("../models/products");
const userModel = require("../models/users")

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

const deleteProduct = async (payload) => {
  const result = await productModel.deleteProduct(payload);
  console.log(result);
  return result;
};



const getProductByUserID = async (payload) => {
  const { authToken } = payload;
  const role = req.user.role;
  if (role === "admin") {
    return await productModel.getProduct(payload);
  }
  if (role === "seller") {
    return await productModel.getProductByUserID(UserID);
  }
  if (role === "customer") {
    return await productModel.getProduct(payload);
  } else {
    throw new Error("Invalid Role");
  }
};

module.exports = {
  addProduct,
  updateProduct,
  deleteProduct,
  getProduct,
  getProductByUserID,
};
