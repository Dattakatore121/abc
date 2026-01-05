const Attribute = require("../models/attribut.model");

async function createAttribute(data) {
  return Attribute.create(data);
}

async function getAttributes(domainName, categoryId, subCategoryId) {
  return Attribute.find({ domainName, categoryId, subCategoryId });
}

async function getAllAttributes(domainName) {
  return Attribute.find({ domainName });
}

async function getAttributeById(domainName, attributeId) {
  return Attribute.findOne({ _id: attributeId, domainName });
}

async function updateAttribute(domainName, attributeId, data) {
  return Attribute.findOneAndUpdate(
    { _id: attributeId, domainName },
    data,
    { new: true }
  );
}

async function patchAttribute(domainName, attributeId, data) {
  return Attribute.findOneAndUpdate(
    { _id: attributeId, domainName },
    { $set: data },
    { new: true }
  );
}

async function deleteAttribute(domainName, attributeId) {
  return Attribute.findOneAndDelete({ _id: attributeId, domainName });
}

module.exports = {
  createAttribute,
  getAttributes,
  getAllAttributes,
  getAttributeById,
  updateAttribute,
  patchAttribute,
  deleteAttribute
};
