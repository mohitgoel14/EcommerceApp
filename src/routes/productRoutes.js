const express = require("express");
const productValidation = require("../Validators/productValidator");
const productController = require("../controllers/productController");
const router = express.Router();

router.post("/add", productValidation.addProduct, productController.addProduct);
router.post(
  "/update",
  productValidation.updateProduct,
  productController.updateProduct
);

module.exports = router;
