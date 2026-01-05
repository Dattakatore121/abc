const express = require("express");
const router = express.Router();
const attributeController = require("../controllers/attribute.controller");

router.post("/", attributeController.createAttribute);

router.get("/", attributeController.getAttributes);
router.get("/all", attributeController.getAllAttributes);
router.get("/:id", attributeController.getAttributeById);

router.put("/:id", attributeController.updateAttribute);
router.patch("/:id", attributeController.patchAttribute);

router.delete("/:id", attributeController.deleteAttribute);

module.exports = router;
