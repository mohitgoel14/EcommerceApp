const authService = require("../services/authService");
const constants = require("../constants");

const signUp = async (req, res, next) => {
  try {
    const result = await authService.signUpUser(req.body);
    console.log(result);
    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: constants.ERROR_MESSAGES.ERROR_IN_SIGN_UP,
      ErrorMessage: error.message,
    });
  }
};

const login = async (req, res, next) => {
  try {
    const result = await authService.loginUser(req.body);
    console.log(result);
    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    res
      .status(400)
      .send({
        message: constants.ERROR_MESSAGES.ERROR_IN_LOGIN,
        ErrorMessage: error.message,
      });
  }
};

module.exports = { signUp, login };
