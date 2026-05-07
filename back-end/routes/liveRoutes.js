const express = require("express");
const router = express.Router();
const Live = require("../models/LiveClass"); // model file

/* ================= GET ALL ================= */
router.get("/", async (req, res) => {
  const data = await Live.find();
  res.json(data);
});

/* ================= ADD ================= */
router.post("/add", async (req, res) => {
  try {
    const { title, link, platform } = req.body;

    const newLive = new Live({ title, link, platform });
    await newLive.save();

    res.json({ msg: "Live Class Added ✅" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

/* ================= DELETE ================= */
router.delete("/:id", async (req, res) => {
  await Live.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted Successfully ❌" });
});

/* ================= UPDATE ================= */
router.put("/:id", async (req, res) => {
  try {
    const { title, link, platform } = req.body;

    await Live.findByIdAndUpdate(req.params.id, {
      title,
      link,
      platform,
    });

    res.json({ msg: "Updated Successfully ✏️" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;