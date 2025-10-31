const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: String,
  time: String,
  completed: { type: Boolean, default: false }
});

module.exports = mongoose.model("Task", taskSchema);
