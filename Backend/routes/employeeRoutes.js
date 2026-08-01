const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');

// 1. Get all employees
router.get('/', async (req, res) => {
    try {
        const employees = await Employee.find();
        res.json(employees);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. Add new employee
router.post('/add', async (req, res) => {
    const { name, email, department, salary } = req.body;
    try {
        const newEmployee = new Employee({ name, email, department, salary });
        await newEmployee.save();
        res.status(201).json(newEmployee);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;