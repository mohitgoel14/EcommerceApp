const express = require("express");
const productValidation = require("../Validators/productValidator");
const productController = require("../controllers/productController");
const { addUserToBody } = require("../middleware/role");
const router = express.Router();

router.post("/add", productValidation.addProduct,addUserToBody, productController.addProduct);
router.post(
  "/update",
  productValidation.updateProduct,
  addUserToBody,
  productController.updateProduct
);
router.post(
  "/delete",
  productValidation.deleteProduct,
  addUserToBody,
  productController.deleteProduct
);

router.get(
  "/get",
  productValidation.getProductByUserID,
  addUserToBody,
  productController.getProductByUserID
);


module.exports = router;
