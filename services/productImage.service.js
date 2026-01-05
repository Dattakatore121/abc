const sharp = require("sharp");
const ProductImage = require("../models/productImage.model");

async function compressBase64Image(base64Image) {
  const buffer = Buffer.from(
    base64Image.replace(/^data:image\/\w+;base64,/, ""),
    "base64"
  );

  const compressedBuffer = await sharp(buffer)
    .resize({ width: 1000 })
    .jpeg({ quality: 70 })
    .toBuffer();

  return `data:image/jpeg;base64,${compressedBuffer.toString("base64")}`;
}

async function addProductImage(productId, base64Image) {
  const image = await compressBase64Image(base64Image);

  return ProductImage.create({ productId, image });
}

async function getProductImages(productId) {
  return ProductImage.find({ productId });
}

async function updateProductImage(imageId, base64Image) {
  const image = await compressBase64Image(base64Image);

  return ProductImage.findByIdAndUpdate(imageId, { image }, { new: true });
}

async function deleteProductImage(imageId) {
  return ProductImage.findByIdAndDelete(imageId);
}

module.exports = {
  addProductImage,
  getProductImages,
  updateProductImage,
  deleteProductImage,
};
