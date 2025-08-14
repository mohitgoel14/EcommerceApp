const { v4: uuidv4 } = require("uuid");
const authModel = require("../models/users");
const constant = require("../constants");
const redisUtil = require('../utils/redisUtils');
const jwt = require("jsonwebtoken");

const signUpUser = async ({
  userName,
  mobNo,
  email,
  password,
  address,
  role,
}) => {
  const result = await authModel.insertOne({
    userName,
    mobNo,
    email,
    password,
    address,
    role,
  });
  return result;
};

const loginUser = async ({ email, password }) => {
  const result = await authModel.findUser({
    email,
  });
  if (!result || result.password !== password) {
    throw new Error(constant.ERROR_MESSAGES.INVALID_EMAIL_PASSWORD);
  }
  const payload = {
    id : result._id,
    email : result.email,
    role : result.role
  }
  const authToken = jwt.sign(payload, process.env.JWT_SECRET_KEY,{
    expiresIn: "1d",
  })
  await redisUtil.set(authToken, JSON.stringify(result));
  await redisUtil.setExpiry(authToken, constant.REDIS_EXPIRY_TIMES.ONE_DAY);
  return { token: authToken, message: constant.SUCCESS_MESSAGES.LOGIN_SUCCESSFULLY };
};

module.exports = { signUpUser, loginUser };
