const db = require("../config/db");

const insertOne = async (userData) => {
  const dbInstance = db.getDB();
  return dbInstance.collection("users").insertOne(userData);
};

const findUser = async ({ email }) => {
  const dbInstance = db.getDB();
  return dbInstance.collection("users").findOne({ email});
};

const updateToken = async (email, authToken) => {
  const dbInstance = db.getDB();
  return dbInstance.collection("users").updateOne({email}, {$set: {authToken}});
}

module.exports = {
  insertOne,
  findUser,
  updateToken,
};
