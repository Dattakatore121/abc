const express = require("express");
const router = express.Router();
const contactModel = require("../models/contact.model");

router.post("/submit", async (req, res) => {
  try {
    console.log("Received contact form data:", req.body);
    const { name, email, phone, company, country, domain, message } = req.body;
    const newContact = new contactModel({
      name,
      domain,
      email,
      phone,
      company,
      country,
      message,
    });
    await newContact.save();
    res.status(200).json({ success: true, message: "Data stored in Atlas!" });
  } catch (err) {
    console.error("Error:", err.message);
    res
      .status(500)
      .json({ success: false, error: "Server Error can't send message" });
  }
});

router.get("/all-contacts/:domain", async (req, res) => {
  try {
    const { domain } = req.params;
    const contacts = await contactModel
      .find({
        domain: domain,
      })
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: contacts });
  } catch (err) {
    console.error("Error:", err.message);
    res
      .status(500)
      .json({ success: false, error: "Server Error can't fetch messages" });
  }
});

module.exports = router;
