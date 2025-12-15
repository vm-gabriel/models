const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: String,
    age: Number,
    course: String
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Student', studentSchema);
