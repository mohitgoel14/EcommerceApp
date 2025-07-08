const authModel = require("../models/users");

const signUpUser = async ({userName, mobNo, email, password, address, role}) => {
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

const loginUser = async (email, password) => {
  const result = await authModel.findUser({
    email,
    password,
  });
  return result;
};
module.exports = { signUpUser, loginUser };
