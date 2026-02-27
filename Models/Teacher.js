const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
  id: String,
  name: String,
  password: String,
  years: [Number],
  divisions: [String],
  course_codes: {
    year1: [String],
  },
  subjects: {
    year1: [String],
  }
});

module.exports = mongoose.model("Teacher", teacherSchema);