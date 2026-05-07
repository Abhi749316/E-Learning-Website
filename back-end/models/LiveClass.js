const mongoose = require("mongoose");

const liveSchema = new mongoose.Schema({
  title: String,
  link: String,
  platform: String
});

module.exports = mongoose.model("Live", liveSchema);