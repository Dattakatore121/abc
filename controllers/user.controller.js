const bcrypt = require("bcryptjs");
const User = require("../models/user.model");

module.exports.RegisterController = async (req, res) => {
  try {
    const { mobile, email, fname, lname, company, address, domain, password } =
      req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 🔐 encrypt password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      mobile,
      email,
      fname,
      lname,
      company,
      address,
      domain,
      password: hashedPassword,
    });

    await user.save();

    res.status(201).json({
      message: "Registered successfully",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports.LoginController = async (req, res) => {
  try {
    console.log(req.body);
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }
    // ✅ SEND REQUIRED DATA TO FRONTEND
    res.status(200).json({
      message: "Login success",
      user: user,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
