const productService = require("../services/product.service");

async function createProduct(req, res, next) {
  try {
    const product = await productService.createProduct(req.body);
    res.status(201).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

async function getProducts(req, res, next) {
  try {
    const { domainName, ...filters } = req.query;
    const products = await productService.getProducts(domainName, filters);
    res.json({ success: true, data: products });
  } catch (err) {
    next(err);
  }
}

async function getAllProducts(req, res, next) {
  try {
    const { domainName } = req.query;
    const products = await productService.getAllProducts(domainName);
    res.json({ success: true, data: products });
  } catch (err) {
    next(err);
  }
}

async function getProductById(req, res, next) {
  try {
    const { domainName } = req.query;
    const { id } = req.params;
    const product = await productService.getProductById(domainName, id);
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

async function updateProduct(req, res, next) {
  try {
    const { domainName } = req.body;
    const { id } = req.params;
    const product = await productService.updateProduct(
      domainName,
      id,
      req.body
    );
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

async function patchProduct(req, res, next) {
  try {
    const { domainName } = req.body;
    const { id } = req.params;
    const product = await productService.patchProduct(
      domainName,
      id,
      req.body
    );
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

async function deleteProduct(req, res, next) {
  try {
    const { domainName } = req.query;
    const { id } = req.params;
    await productService.deleteProduct(domainName, id);
    res.json({ success: true, message: "Product deleted" });
  } catch (err) {
    next(err);
  }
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
