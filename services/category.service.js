const Category = require("../models/category.model");

async function createCategory(domainName, name) {
  return Category.create({ domainName, name });
}

async function getCategories(domainName) {
  return Category.find({ domainName });
}

async function getAllCategories() {
  return Category.find({});
}

async function getCategoryById(domainName, categoryId) {
  return Category.findOne({ _id: categoryId, domainName });
}

async function updateCategory(domainName, categoryId, name) {
  return Category.findOneAndUpdate(
    { _id: categoryId, domainName },
    { name },
    { new: true }
  );
}

async function patchCategory(domainName, categoryId, data) {
  return Category.findOneAndUpdate(
    { _id: categoryId, domainName },
    { $set: data },
    { new: true }
  );
}

async function deleteCategory(domainName, categoryId) {
  return Category.findOneAndDelete({ _id: categoryId, domainName });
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
