const { ObjectId } = require("mongodb");
const db = require("../config/db");
const constant = require("../constants");

const addToCart = async (payload) => {
  const dbInstance = db.getDB();
  const result = await dbInstance.collection("cart").insertOne(payload);
  return result;
};

const getCart = (filter) => {
  const dbInstance = db.getDB();
  return dbInstance.collection("cart").find(filter).toArray();
};

const deleteCart = (cartId) => {
  const dbInstance = db.getDB();
  return dbInstance.collection("cart").deleteOne({ _id: new ObjectId(cartId) });
};

const updateCart = (cartId, quantity) => {
  const dbInstance = db.getDB();
  return dbInstance.collection("cart").updateOne(
    { _id: new ObjectId(cartId) },
    {
      $set: {
        quantity: quantity,
      },
    }
  );
};

module.exports = { addToCart, getCart, deleteCart, updateCart };
