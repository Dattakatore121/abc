const express = require("express");
const router = express.Router();
const productImageController = require("../controllers/productImage.controller");

router.post("/", productImageController.addProductImage);

router.get("/", productImageController.getProductImages);

router.put("/:id", productImageController.updateProductImage);

router.delete("/:id", productImageController.deleteProductImage);

module.exports = router;
