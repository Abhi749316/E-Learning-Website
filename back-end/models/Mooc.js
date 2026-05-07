const mongoose = require("mongoose");

const moocSchema = new mongoose.Schema({
  exam: String,   // JEE or NEET
  subject: String, // Physics, Chemistry, Math, Bio
  question: String,
  options: [String],
  correctAnswer: String
});

module.exports = mongoose.model("Mooc", moocSchema);