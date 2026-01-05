const express = require("express");
const router = express.Router();
const controller = require("../controllers/contactpage.controller");

router.get("/", controller.getContactPage);
router.post("/", controller.createContactPage);
router.put("/:domainName", controller.updateContactPage);
router.delete("/:domainName", controller.deleteContactPage);

module.exports = router;
