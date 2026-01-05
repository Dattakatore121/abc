const express = require("express");
const router = express.Router();
const aboutController = require("../controllers/about.controller");

/* GET */
router.get("/", aboutController.getAbout);

/* CREATE */
router.post("/", aboutController.createAbout);

/* UPDATE (EXPLICIT) */
router.put("/:domainName", aboutController.updateAbout);

/* DELETE */
router.delete("/:domainName", aboutController.deleteAbout);

module.exports = router;
