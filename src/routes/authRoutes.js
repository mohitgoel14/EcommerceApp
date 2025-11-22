const express = require("express");
const authValidator = require("../Validators/authValidator");
const authController = require("../controllers/authController");
const router = express.Router();


router.post("/signUp", authValidator.signUp,authController.signUp);
router.post("/login", authValidator.login,authController.login); 


module.exports = router;
