const { ObjectId } = require("mongodb");
const db = require("../config/db");
const constant = require("../constants");

const addProduct = async (productData) => {
  const dbInstance = db.getDB();
  const result = await dbInstance.collection("products").insertOne(productData);
  return result;
};

const findProductById = async (_id) => {
  const dbInstance = db.getDB();
  const result = await dbInstance
    .collection("products")
    .findOne({ _id: new ObjectId(_id) });
  return result;
};

const updateProduct = async (payload, _id) => {
  const dbInstance = db.getDB();
  const filter = {
    _id: new ObjectId(_id),
  };
  const result = await dbInstance.collection("products").updateOne(filter, {
    $set: { ...payload },
  });
  if (result.modifiedCount === 0 || result.matchedCount === 0) {
    throw new Error(constant.ERROR_MESSAGES.PRODUCT_NOT_FOUND);
  }
  return result;
};

const deleteProduct = async (payload) => {
  const dbInstance = db.getDB();
  const result = await dbInstance.collection("products").deleteOne({
    _id: new ObjectId(payload._id),
  });
  return result;
};

const getProduct = async () => {
  const dbInstance = db.getDB();
  const result = await dbInstance.collection("products").find().toArray();
  return result;
};

const getProductByUserID = async (userID) => {
  const dbInstance = db.getDB();
  const result = await dbInstance
    .collection("products")
    .find({ userID })
    .toArray();
  return result;
};

module.exports = {
  addProduct,
  updateProduct,
  deleteProduct,
  getProduct,
  getProductByUserID,
  findProductById,
};
