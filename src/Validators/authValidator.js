const joi = require("joi");

const signUpSchema = joi.object({
  userName: joi.string().required(),
  mobNo: joi.number().min(10).required(),
  email: joi.string().email().required(),
  password: joi
    .string()
    .pattern(
      new RegExp(
        "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$"
      )
    )
    .required()
    .messages({
      "string.pattern.base":
        "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character",
    }),
  address: joi.string().min(5).max(200).required(),
  role: joi.string().required(),
});

const signUp = (req, res, next) => {
  const response = {
    userName: req.body.userName,
    mobNo: req.body.mobNo,
    email: req.body.email,
    password: req.body.password,
    role: req.body.role,
    address: req.body.address,
  };
  const result = signUpSchema.validate(response); 
  if (result.error) {
    console.log(result.error);
    res.status(400).json({ error: result.error });
  } else {
    console.log("validate Passed");
  }
  next();
};

const loginSchema = joi.object({
  email: joi.string().email().required(),
  password: joi
    .string()
    .pattern(
      new RegExp(
        "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$"
      )
    )
    .required()
    .messages({
      "string.pattern.base":
        "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character",
    }),
});

const login = (req, res, next) => {
  const response = {
    email: req.body.email,
    password: req.body.password,
  };
  const result = loginSchema.validate(response);
  if (result.error) {
    console.log(result.error);
    res.status(400).json({ error: result.error });
  } else {
    console.log("validate Passed");
  }
  next();
};
module.exports = { signUp, login };
