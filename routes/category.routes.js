const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/category.controller");

router.post("/", categoryController.createCategory);

router.get("/", categoryController.getCategories);
router.get("/all", categoryController.getAllCategories);
router.get("/:id", categoryController.getCategoryById);

router.put("/:id", categoryController.updateCategory);
router.patch("/:id", categoryController.patchCategory);

router.delete("/:id", categoryController.deleteCategory);

module.exports = router;
