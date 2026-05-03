const express = require("express");
const router = express.Router();
const Machine = require("../models/Machine");

// ================= POST =================
router.post("/data", async (req, res) => {
  try {
    const { name, temperature, vibration } = req.body;

    if (!name || temperature === undefined || vibration === undefined) {
      return res.status(400).json({ error: "Missing fields" });
    }

    // 🔥 Prediction logic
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
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ================= GET =================
router.get("/machines", async (req, res) => {
  try {
    const data = await Machine.find()
      .sort({ _id: -1 })
      .limit(20);

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error fetching data" });
  }
});

module.exports = router;