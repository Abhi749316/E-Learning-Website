require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
/* ================= CORS FIX ================= */
const moocRoutes = require("./routes/mooc.routes");
app.use("/api/mooc", moocRoutes);

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

/* ================= MIDDLEWARE ================= */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ================= ROUTES ================= */
const quizRoutes = require("./routes/quiz.routes");
app.use("/api/quiz", quizRoutes);

/* ===== ✅ NEW MOOC ROUTES ADDED ===== */
/* ===================================== */

/* ================= DATABASE ================= */
const port = 3000;
const MongoURL = process.env.DB_URL;

async function main() {
  try {
    await mongoose.connect(MongoURL);
    console.log("Connected to DB");
  } catch (err) {
    console.log(err);
  }
}

main();

/* ================= FEEDBACK MODEL ================= */
const commentSchema = new mongoose.Schema({
  name: String,
  image: {
    type: String,
    default:
      "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava3.webp",
  },
  rating: Number,
  comment: String,
  date: {
    type: Date,
    default: Date.now,
  },
});

const Feedback = mongoose.model("Feedback", commentSchema);

/* ================= FEEDBACK ROUTES ================= */

app.post("/feedback/new", async (req, res) => {
  try {
    const { name, image, rating, comment } = req.body;
    const newFeedback = new Feedback({ name, image, rating, comment });
    await newFeedback.save();
    res.json({ message: "Feedback Added Successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/feedback", async (req, res) => {
  const data = await Feedback.find({});
  res.json(data);
});

app.delete("/feedback/:id", async (req, res) => {
  await Feedback.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted Successfully" });
});

/* ================= SERVER ================= */

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});