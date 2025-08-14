const express = require("express");
const cartValidation = require("../Validators/cartValidation");
const cartController = require("../controllers/cartController");
const cartCustomer = require("../middleware/cartCustomer");
const { addUserToBody } = require("../middleware/role");
const router = express.Router();

router.post("/add", addUserToBody,  cartCustomer.checkCustomerRole, cartValidation.addToCart,cartController.addToCart);
router.post("/update",addUserToBody,cartCustomer.checkCustomerRole,cartValidation.updateCart,cartController.updateCart);
router.get("/get",addUserToBody,cartCustomer.checkCustomerRole,cartController.getCart);

module.exports = router;