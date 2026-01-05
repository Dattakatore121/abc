const subCategoryService = require("../services/subCategory.service");

async function createSubCategory(req, res, next) {
  try {
    const { domainName, categoryId, name } = req.body;
    const subCategory = await subCategoryService.createSubCategory(
      domainName,
      categoryId,
      name
    );
    res.status(201).json({ success: true, data: subCategory });
  } catch (err) {
    next(err);
  }
}

async function getSubCategories(req, res, next) {
  try {
    const { domainName, categoryId } = req.query;
    const subCategories = await subCategoryService.getSubCategories(
      domainName,
      categoryId
    );
    res.json({ success: true, data: subCategories });
  } catch (err) {
    next(err);
  }
}

async function getAllSubCategories(req, res, next) {
  try {
    const data = await subCategoryService.getAllSubCategories();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function getSubCategoryById(req, res, next) {
  try {
    const { domainName } = req.query;
    const { id } = req.params;
    const data = await subCategoryService.getSubCategoryById(domainName, id);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function updateSubCategory(req, res, next) {
  try {
    const { domainName, name } = req.body;
    const { id } = req.params;
    const data = await subCategoryService.updateSubCategory(
      domainName,
      id,
      name
    );
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function patchSubCategory(req, res, next) {
  try {
    const { domainName } = req.body;
    const { id } = req.params;
    const data = await subCategoryService.patchSubCategory(
      domainName,
      id,
      req.body
    );
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function deleteSubCategory(req, res, next) {
  try {
    const { domainName } = req.query;
    const { id } = req.params;
    await subCategoryService.deleteSubCategory(domainName, id);
    res.json({ success: true, message: "SubCategory deleted" });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createSubCategory,
  getSubCategories,
  getAllSubCategories,
  getSubCategoryById,
  updateSubCategory,
  patchSubCategory,
  deleteSubCategory
};
