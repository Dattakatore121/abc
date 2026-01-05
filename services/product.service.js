const Product = require("../models/product.model");
const { validateProductAttributes } = require("./productValidation.service");

async function createProduct(data) {
  const { domainName, categoryId, subCategoryId, attributes } = data;
  return Product.create(data);
}

async function getProducts(domainName, filters = {}) {
  return Product.find({ domainName, ...filters });
}

async function getAllProducts(domainName) {
  return Product.find({ domainName });
}

async function getProductById(domainName, productId) {
  return Product.findOne({ _id: productId, domainName });
}

async function updateProduct(domainName, productId, data) {
  if (data.attributes) {
    await validateProductAttributes(
      domainName,
      data.categoryId,
      data.subCategoryId,
      data.attributes
    );
  }

  return Product.findOneAndUpdate(
    { _id: productId, domainName },
    data,
    { new: true }
  );
}

async function patchProduct(domainName, productId, data) {
  return Product.findOneAndUpdate(
    { _id: productId, domainName },
    { $set: data },
    { new: true }
  );
}

async function deleteProduct(domainName, productId) {
  return Product.findOneAndDelete({ _id: productId, domainName });
}

module.exports = {
  createProduct,
  getProducts,
  getAllProducts,
  getProductById,
  updateProduct,
  patchProduct,
  deleteProduct
};
