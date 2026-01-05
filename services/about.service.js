const About = require("../models/about.model");

/* =========================
   GET
========================= */
const getAboutByDomain = async (domainName) => {
  return await About.findOne({ domainName });
};

/* =========================
   CREATE
========================= */
const createAbout = async (payload) => {
  return await About.create(payload);
};

/* =========================
   UPDATE (EXPLICIT)
========================= */
const updateAbout = async (domainName, payload) => {
  return await About.findOneAndUpdate(
    { domainName },
    payload,
    { new: true }
  );
};

/* =========================
   DELETE
========================= */
const deleteAbout = async (domainName) => {
  return await About.findOneAndDelete({ domainName });
};

module.exports = {
  getAboutByDomain,
  createAbout,
  updateAbout,
  deleteAbout
};
