const authService = require("../services/authService");

const signUp = async (req, res, next) => {
  try {
    const result = await authService.signUpUser(req.body);
    console.log(result);
    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "Error in SignUp", error });
  }
};

const login = async (req, res, next) => {
  try {
    const result = await authService.loginUser(req.body);
    console.log(result);
    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "Error in Login", error });
  }
};

module.exports = { signUp, login };
