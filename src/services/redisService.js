const jwt = require("jsonwebtoken");
const { findUser } = require("../models/users");
const redisUtil = require("../utils/redisUtils");

const verifyAuthToken = async (authHeader) => {
  const token = authHeader.split(" ")[1];
  if (!token) {
    throw new Error("Token missing");
  }
  // Verify JWT
  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
  } catch (err) {
    throw new Error("Invalid or expired token");
  }

  const { email } = decoded;

  const redisResult = await redisUtil.get(token);
  if (redisResult) {
    return JSON.parse(redisResult);
  }

  const user = await findUser({ email });
  if (!user) {
    throw new Error("User not found");
  }

  await redisUtil.set(token, JSON.stringify(user));
  await redisUtil.setExpiry(token, 86400);

  return user;
};

module.exports = {
    verifyAuthToken,
}