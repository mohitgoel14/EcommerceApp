const { ObjectId } = require("mongodb");
const db = require("../config/db");

const addProduct = async (productData) => {
  const dbInstance = db.getDB();
  const result = await dbInstance.collection("products").insertOne(productData);
  return result;
};

const updateProduct = async (payload) => {
  const dbInstance = db.getDB();
  const filter = {
    _id: ObjectId(payload._id),
    userID: payload.userID,
  };
  delete payload._id;
  delete payload.userID;
  const result = await dbInstance.collection("products").updateOne(
    {filter},
    {
      $set: {
        payload
      },
    }
  );
  if(result.modifiedCount === 0 || result.matchedCount === 0){
    throw new Error("Product Not Found");
  }
  return result;
};

module.exports = { addProduct };
