const mongoose = require("mongoose");

const subCategorySchema = new mongoose.Schema({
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
  name: {
    type: String,
    required: true
  }
});

/* Prevent duplicate subcategories per category */
subCategorySchema.index(
  { domainName: 1, categoryId: 1, name: 1 },
);

module.exports = mongoose.model("SubCategory", subCategorySchema);
