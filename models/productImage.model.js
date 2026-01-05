const mongoose = require("mongoose");

const productImageSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
    index: true
  },
  image: {
    type: String // Base64 or CDN URL
  }
});

module.exports = mongoose.model("ProductImage", productImageSchema);
