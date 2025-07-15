const { MongoClient } = require("mongodb");

const url = process.env.DB_URL;

let db;

const ConnectDB = async (req, res, next) => {
  try {
    const client = new MongoClient(url);
    await client.connect();
    db = client.db(process.env.DB_NAME);
    console.log("DB Connected Successfully!!");
  } catch (error) {
    console.log("Failed to connect TO DB !!", error);
  }
};

const getDB = () => {
  if (db) {
    return db;
  } else {
    throw new Error("DB not Connected!!");
  }
};

module.exports = { ConnectDB, getDB };

