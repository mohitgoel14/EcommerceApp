const constant = require("../constants");
const { verifyAuthToken } = require("../services/redisService");

const addUserToBody = async (req, res, next) => {
  const authToken = req.headers["authorization"];

  if (!authToken) {
    return res
      .status(400)
      .json({ Error: constant.ERROR_MESSAGES.AUTH_TOKEN_IS_REQUIRED });
  }

  const user = await verifyAuthToken(authToken);
  if (!user) {
    return res.status(400).json({ Error: constant.ERROR_MESSAGES.LOGIN_FIRST });
  }

  req.user = user;
  next();
};

module.exports = {
  addUserToBody,
};
