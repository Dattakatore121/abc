const SubCategory = require("../models/subCategory.model");

async function createSubCategory(domainName, categoryId, name) {
  return SubCategory.create({ domainName, categoryId, name });
}

async function getSubCategories(domainName, categoryId) {
  return SubCategory.find({ domainName, categoryId });
}

async function getAllSubCategories() {
  return SubCategory.find({});
}

async function getSubCategoryById(domainName, subCategoryId) {
  return SubCategory.findOne({ _id: subCategoryId, domainName });
}

async function updateSubCategory(domainName, subCategoryId, name) {
  return SubCategory.findOneAndUpdate(
    { _id: subCategoryId, domainName },
    { name },
    { new: true }
  );
}

async function patchSubCategory(domainName, subCategoryId, data) {
  return SubCategory.findOneAndUpdate(
    { _id: subCategoryId, domainName },
    { $set: data },
    { new: true }
  );
}

async function deleteSubCategory(domainName, subCategoryId) {
  return SubCategory.findOneAndDelete({ _id: subCategoryId, domainName });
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
