require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

/* ================= CORS ================= */

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET","POST","PUT","DELETE"],
  credentials: true
}));

/* ================= MIDDLEWARE ================= */

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ================= DATABASE ================= */

const port = 3000;
const MongoURL = process.env.DB_URL;

mongoose.connect(MongoURL)
.then(()=>console.log("✅ Connected to DB"))
.catch(err=>console.log("❌ DB Error:", err));

/* ================= ROUTES ================= */

const liveRoutes = require("./routes/liveRoutes");
app.use("/api/live", liveRoutes);

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const moocRoutes = require("./routes/moocRoutes");
app.use("/api/mooc", moocRoutes);

const quizRoutes = require("./routes/quiz.routes");
app.use("/api/quiz", quizRoutes);

/* ================= 🔥 TEST LIVE ROUTE ================= */

const LiveClass = require("./models/LiveClass");

app.get("/test-live", async (req, res) => {
  try {

    await new LiveClass({
      title: "JEE Physics Live",
      platform: "youtube",
      link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    }).save();

    await new LiveClass({
      title: "Doubt Session",
      platform: "meet",
      link: "https://meet.google.com/abc-xyz"
    }).save();

    res.send("✅ Live Classes Added Successfully");

  } catch (err) {
    res.status(500).send(err.message);
  }
});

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
    res.json({ msg: "Feedback Added Successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

app.get("/feedback", async (req, res) => {
  const data = await Feedback.find({});
  res.json(data);
});

app.delete("/feedback/:id", async (req, res) => {
  await Feedback.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted Successfully" });
});

/* ================= SERVER ================= */

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});