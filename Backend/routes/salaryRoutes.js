const express = require('express');
const router = express.Router();
const Salary = require('../models/Salary');

router.get('/', async (req, res) => {
  try {
    const records = await Salary.find();
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const newRecord = new Salary(req.body);
    await newRecord.save();
    res.status(201).json(newRecord);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;