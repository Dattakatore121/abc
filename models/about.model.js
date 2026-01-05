const mongoose = require("mongoose");

const aboutSchema = new mongoose.Schema(
  {
    domainName: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("About", aboutSchema);
