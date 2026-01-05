const express = require("express");
const router = express.Router();
const subCategoryController = require("../controllers/subCategory.controller");

router.post("/", subCategoryController.createSubCategory);

router.get("/", subCategoryController.getSubCategories);
router.get("/all", subCategoryController.getAllSubCategories);
router.get("/:id", subCategoryController.getSubCategoryById);

router.put("/:id", subCategoryController.updateSubCategory);
router.patch("/:id", subCategoryController.patchSubCategory);

router.delete("/:id", subCategoryController.deleteSubCategory);

module.exports = router;
