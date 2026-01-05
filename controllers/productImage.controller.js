const imageService = require("../services/productImage.service");

async function addProductImage(req, res, next) {
  try {
    const { productId, image } = req.body;
    const data = await imageService.addProductImage(productId, image);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function getProductImages(req, res, next) {
  try {
    const { productId } = req.query;
    const images = await imageService.getProductImages(productId);
    res.json({ success: true, data: images });
  } catch (err) {
    next(err);
  }
}

async function updateProductImage(req, res, next) {
  try {
    const { id } = req.params;
    const { image } = req.body;
    const data = await imageService.updateProductImage(id, image);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function deleteProductImage(req, res, next) {
  try {
    const { id } = req.params;
    await imageService.deleteProductImage(id);
    res.json({ success: true, message: "Image deleted" });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  addProductImage,
  getProductImages,
  updateProductImage,
  deleteProductImage,
};
