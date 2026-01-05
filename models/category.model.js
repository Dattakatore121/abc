const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  domainName: {
    type: String,
    required: true,
    index: true
  },
  name: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model("Category", categorySchema);
