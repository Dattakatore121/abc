const mongoose = require("mongoose");

const attributeSchema = new mongoose.Schema({
  domainName: {
    type: String,
    required: true,
    index: true
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true
  },
  subCategoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "SubCategory",
    required: true
  },
  attributeKey: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  dataType: {
    type: String,
    enum: ["string", "number", "date"], // ❌ boolean removed
    required: true
  },
  unit: {
    type: String,
    trim: true,
    default: null // e.g. kg, cm, inch, litre, %
  }
});

/* Prevent duplicate attribute definitions */
attributeSchema.index(
  { domainName: 1, categoryId: 1, subCategoryId: 1, attributeKey: 1 },
);

module.exports = mongoose.model("Attribute", attributeSchema);
