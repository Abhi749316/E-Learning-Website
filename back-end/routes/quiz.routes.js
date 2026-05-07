const express = require("express");
const router = express.Router();
const Quiz = require("../models/Quiz");

router.post("/add", async (req, res) => {
  try {
    const quiz = new Quiz(req.body);
    await quiz.save();
    res.json({ message: "Quiz Added Successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:category", async (req, res) => {
  try {
    const quizzes = await Quiz.find({
      category: req.params.category,
    });
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
