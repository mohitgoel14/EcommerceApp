const db = require("../config/db");

const insertOne = async (userData) => {
  const dbInstance = db.getDB();
  return dbInstance.collection("users").insertOne(userData);
};

const findUser = async ({ email, password }) => {
  const dbInstance = db.getDB();
  return dbInstance.collection("users").findOne({ email, password });
};

module.exports = {
  insertOne,
  findUser
};
