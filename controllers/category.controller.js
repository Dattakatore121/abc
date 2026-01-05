const categoryService = require("../services/category.service");

async function createCategory(req, res, next) {
  try {
    const { domainName, name } = req.body;
    const category = await categoryService.createCategory(domainName, name);
    res.status(201).json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
}

async function getCategories(req, res, next) {
  try {
    const { domainName } = req.query;
    const categories = await categoryService.getCategories(domainName);
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
}

async function getAllCategories(req, res, next) {
  try {
    const categories = await categoryService.getAllCategories();
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
}

async function getCategoryById(req, res, next) {
  try {
    const { domainName } = req.query;
    const { id } = req.params;
    const category = await categoryService.getCategoryById(domainName, id);
    res.json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
}

async function updateCategory(req, res, next) {
  try {
    const { domainName, name } = req.body;
    const { id } = req.params;
    const category = await categoryService.updateCategory(domainName, id, name);
    res.json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
}

async function patchCategory(req, res, next) {
  try {
    const { domainName } = req.body;
    const { id } = req.params;
    const category = await categoryService.patchCategory(domainName, id, req.body);
    res.json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
}

async function deleteCategory(req, res, next) {
  try {
    const { domainName } = req.query;
    const { id } = req.params;
    await categoryService.deleteCategory(domainName, id);
    res.json({ success: true, message: "Category deleted" });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createCategory,
  getCategories,
  getAllCategories,
  getCategoryById,
  updateCategory,
  patchCategory,
  deleteCategory
};
