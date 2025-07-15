const db = require("../config/db");

const insertOne = async (userData) => {
  const dbInstance = db.getDB();
  return dbInstance.collection("users").insertOne(userData);
};

const findUser = async (payload) => {
  const dbInstance = db.getDB();
  return dbInstance.collection("users").findOne(payload);
};

const updateToken = async (email, authToken) => {
  const dbInstance = db.getDB();
  return dbInstance.collection("users").updateOne({email}, {$set: {authToken}});
}

const findUserByAuthToken = async (authToken) =>{
  const dbInstance = db.getDB();
  return dbInstance.collection("users").findOne({authToken});
}

module.exports = {
  insertOne,
  findUser,
  updateToken,
  findUserByAuthToken
};
