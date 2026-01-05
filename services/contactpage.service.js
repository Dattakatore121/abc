const ContactPage = require("../models/contactpage.model");

const getByDomain = (domainName) => ContactPage.findOne({ domainName });

const create = (payload) => ContactPage.create(payload);

const update = (domainName, payload) =>
  ContactPage.findOneAndUpdate({ domainName }, payload, { new: true });

const remove = (domainName) => ContactPage.findOneAndDelete({ domainName });

module.exports = {
  getByDomain,
  create,
  update,
  remove,
};
