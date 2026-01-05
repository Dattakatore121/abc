const attributeService = require("../services/attribute.service");

async function createAttribute(req, res, next) {
  try {
    const attribute = await attributeService.createAttribute(req.body);
    res.status(201).json({ success: true, data: attribute });
  } catch (err) {
    next(err);
  }
}

async function getAttributes(req, res, next) {
  try {
    const { domainName, categoryId, subCategoryId } = req.query;
    const data = await attributeService.getAttributes(
      domainName,
      categoryId,
      subCategoryId
    );
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function getAllAttributes(req, res, next) {
  try {
    const { domainName } = req.query;
    const data = await attributeService.getAllAttributes(domainName);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function getAttributeById(req, res, next) {
  try {
    const { domainName } = req.query;
    const { id } = req.params;
    const data = await attributeService.getAttributeById(domainName, id);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function updateAttribute(req, res, next) {
  try {
    const { domainName } = req.body;
    const { id } = req.params;
    const data = await attributeService.updateAttribute(
      domainName,
      id,
      req.body
    );
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function patchAttribute(req, res, next) {
  try {
    const { domainName } = req.body;
    const { id } = req.params;
    const data = await attributeService.patchAttribute(
      domainName,
      id,
      req.body
    );
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

async function deleteAttribute(req, res, next) {
  try {
    const { domainName } = req.query;
    const { id } = req.params;
    await attributeService.deleteAttribute(domainName, id);
    res.json({ success: true, message: "Attribute deleted" });
  } catch (err) {
    next(err);
  }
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
