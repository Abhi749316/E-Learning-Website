const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  name: String,
  email: String,
  course: String,
  phone: String,
  photo: String,
  skills: {
    uiux: Number,
    web: Number,
    app: Number
  }
});

module.exports = mongoose.model("Profile", profileSchema);