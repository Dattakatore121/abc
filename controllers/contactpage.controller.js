const service = require("../services/contactpage.service");

/* GET */
exports.getContactPage = async (req, res) => {
  const { domainName } = req.query;
  const data = await service.getByDomain(domainName);
  res.json(data);
};

/* CREATE */
exports.createContactPage = async (req, res) => {
  const data = await service.create(req.body);
  res.status(201).json(data);
};

/* UPDATE */
exports.updateContactPage = async (req, res) => {
  const { domainName } = req.params;
  const data = await service.update(domainName, req.body);
  res.json(data);
};

/* DELETE */
exports.deleteContactPage = async (req, res) => {
  const { domainName } = req.params;
  await service.remove(domainName);
  res.json({ success: true });
};
