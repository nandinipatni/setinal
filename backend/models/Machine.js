const mongoose = require("mongoose");

const machineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  temperature: { type: Number, required: true },
  vibration: { type: Number, required: true },
  status: { type: String }, // 🔥 ADD THIS LINE
  time: { type: String }
});

module.exports = mongoose.model("Machine", machineSchema);