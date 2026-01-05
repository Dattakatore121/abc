const mongoose = require("mongoose");

const contactPageSchema = new mongoose.Schema(
  {
    domainName: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    pageTitle: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    timing: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ContactPage", contactPageSchema);
