const aboutService = require("../services/about.service");

/* =========================
   GET
========================= */
exports.getAbout = async (req, res) => {
  try {
    const { domainName } = req.query;
    const about = await aboutService.getAboutByDomain(domainName);

    return res.status(200).json(about);
  } catch (err) {
    return res.status(500).json({ message: "Fetch failed" });
  }
};

/* =========================
   CREATE
========================= */
exports.createAbout = async (req, res) => {
  try {
    const about = await aboutService.createAbout(req.body);

    return res.status(201).json({
      success: true,
      data: about
    });
  } catch (err) {
    return res.status(400).json({ message: "Create failed" });
  }
};

/* =========================
   UPDATE (NOT SKIPPED)
========================= */
exports.updateAbout = async (req, res) => {
  try {
    const { domainName } = req.params;

    const updated = await aboutService.updateAbout(domainName, req.body);

    if (!updated) {
      return res.status(404).json({ message: "About not found" });
    }

    return res.status(200).json({
      success: true,
      data: updated
    });
  } catch (err) {
    return res.status(500).json({ message: "Update failed" });
  }
};

/* =========================
   DELETE
========================= */
exports.deleteAbout = async (req, res) => {
  try {
    const { domainName } = req.params;

    await aboutService.deleteAbout(domainName);
    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ message: "Delete failed" });
  }
};
