const { MongoClient } = require("mongodb");
const logger = require("../utils/logger");
const constant = require("../constants");

const url = process.env.DB_URL;


let db;

const ConnectDB = async (req, res, next) => {
  try {
    const client = new MongoClient(url);
    await client.connect();
    db = client.db(process.env.DB_NAME);
    logger.info("DB Connected Successfulyy!!");
  } catch (error) {
    logger.error("Failed to Connect to DB!!", error);
  }
};

const getDB = () => {
  if (db) {
    return db;
  } else {
    throw new Error(constant.ERROR_MESSAGES.DB_NOT_CONNECTED);
  }
};

module.exports = { ConnectDB, getDB };
