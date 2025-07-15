const { findUserByAuthToken } = require("../models/users")

const addUserToBody = async(req, res, next) =>{
    const authToken = req.body.authToken;
    const user = findUserByAuthToken(authToken);
    if(!user){
        res.status(400).json({Error:"Please login First"});
    }
    req.user = user;
    next();
}

module.exports = {
    addUserToBody
}