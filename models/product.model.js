const mongoose = require("mongoose");

const productAttributeSchema = new mongoose.Schema(
  {
    attributeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Attribute",
      required: true
    },
    attributeKey: {
      type: String,
      required: true,
      lowercase: true
    },
    values: {
      type: [mongoose.Schema.Types.Mixed],
      required: true
    }
  },
  { _id: false }
);

const productSchema = new mongoose.Schema({
  domainName: {
    type: String,
    required: true,
    index: true
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
    index: true
  },
  subCategoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "SubCategory",
    required: true,
    index: true
  },
  attributes: {
    type: [productAttributeSchema],
    required: true
  }
});

/* Optimized dynamic filtering */
productSchema.index({
  "attributes.attributeKey": 1,
  "attributes.values": 1
});

module.exports = mongoose.model("Product", productSchema);
