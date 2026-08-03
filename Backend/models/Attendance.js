const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  dept: { type: String, required: true },
  checkIn: { type: String, default: '-' },
  status: { type: String, enum: ['Present', 'Late', 'Absent'], default: 'Present' },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Attendance', attendanceSchema);