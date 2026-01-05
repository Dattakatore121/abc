const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  mobile: String,
  email: { type: String, unique: true },
  fname: String,
  lname: String,
  company: String,
  address: String,
  domain: String,
  password: String,
  logo: {
    data: Buffer,
    contentType: String,
  },
});

const User = mongoose.model("User", userSchema);

module.exports = User;
