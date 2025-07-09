const {v4: uuidv4} = require("uuidv4")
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

const loginUser = async ({email, password}) => {
  const result = await authModel.findUser({
    email
  });
  if(!result || result.password !== password){
    throw new Error("Invalid Email/Password!!");
  }
  const authToken = uuidv4();
  await authModel.updateToken(email, authToken);
  return authToken;
};
module.exports = { signUpUser, loginUser };
