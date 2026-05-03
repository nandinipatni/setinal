const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

// 🔥 IMPORT MODEL (NEW)
const Machine = require("./models/Machine");

const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());

// ================= MONGODB (LOCAL) =================
mongoose.connect("mongodb://127.0.0.1:27017/sentinel")
  .then(() => console.log("MongoDB connected (LOCAL) ✅"))
  .catch(err => console.error("MongoDB error ❌:", err));

mongoose.connection.on("error", err => {
  console.error("Mongo runtime error ❌:", err);
});

// ================= ROOT =================
app.get("/", (req, res) => {
  res.send("SENTINEL backend running 🚀");
});

// ================= POST =================
app.post("/data", async (req, res) => {
  try {
    const { name, temperature, vibration } = req.body;

    if (!name || temperature === undefined || vibration === undefined) {
      return res.status(400).json({ error: "Missing fields" });
    }

    // 🔥 PREDICTION LOGIC
    let status = "NORMAL";

    if (temperature > 80 || vibration > 4) {
      status = "CRITICAL";
    } else if (temperature > 60 || vibration > 2.5) {
      status = "WARNING";
    }

    const newMachine = new Machine({
      name,
      temperature,
      vibration,
      status,
      time: new Date().toLocaleTimeString()
    });

    await newMachine.save();

    res.json({ message: "Saved ✅", status });

  } catch (err) {
    console.error("POST error ❌:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ================= GET =================
app.get("/machines", async (req, res) => {
  try {
    const data = await Machine.find()
      .sort({ _id: -1 })
      .limit(20);

    res.json(data);
  } catch (err) {
    console.error("GET error ❌:", err);
    res.status(500).json({ error: "Error fetching data" });
  }
});

// ================= HEALTH =================
app.get("/health", (req, res) => {
  res.json({ status: "OK ✅" });
});

// ================= START =================
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});