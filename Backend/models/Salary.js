const mongoose = require('mongoose');

const salarySchema = new mongoose.Schema({
  name: { type: String, required: true },
  dept: { type: String, required: true },
  baseSalary: { type: Number, required: true },
  bonus: { type: Number, default: 0 },
  status: { type: String, enum: ['Paid', 'Pending'], default: 'Pending' }
});

module.exports = mongoose.model('Salary', salarySchema);