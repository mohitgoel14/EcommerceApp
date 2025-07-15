const express = require("express");
const productValidation = require("../Validators/productValidator");
const productController = require("../controllers/productController");
const { addUserToBody } = require("../middleware/role");
const router = express.Router();

router.post("/add", productValidation.addProduct, productController.addProduct);
router.post(
  "/update",
  productValidation.updateProduct,
  productController.updateProduct
); 
router.post(
  "/delete",
  productValidation.deleteProduct,
  productController.deleteProduct
);
// router.get("/get", productValidation.getProduct, productController.getProduct);
router.get(
  "/get",
  productValidation.getProductByUserID,
  addUserToBody,
  productController.getProductByUserID
);

module.exports = router;
