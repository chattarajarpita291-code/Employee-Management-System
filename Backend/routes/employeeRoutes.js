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

// 📊 2. Dashboard Stats Route (ISKO 1st ROUTE KE NEECHE HI RAKHNA HAI)
router.get('/stats', async (req, res) => {
  try {
    const employees = await Employee.find();

    const totalEmployees = employees.length;
    const totalSalary = employees.reduce((sum, emp) => sum + Number(emp.salary || 0), 0);
    const departments = [...new Set(employees.map(emp => emp.department))].length;

    res.status(200).json({
      totalEmployees,
      totalSalary,
      departments
    });
  } catch (error) {
    res.status(500).json({ message: "Stats error", error: error.message });
  }
});

// 3. Add new employee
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

// 4. Update employee ✏️
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, department, salary } = req.body;

    const updatedEmployee = await Employee.findByIdAndUpdate(
      id,
      { name, email, department, salary },
      { new: true }
    );

    if (!updatedEmployee) {
      return res.status(404).json({ message: "Employee nahi mila!" });
    }

    res.status(200).json(updatedEmployee);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// 5. Delete employee 🗑️
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedEmployee = await Employee.findByIdAndDelete(id);

    if (!deletedEmployee) {
      return res.status(404).json({ message: "Employee nahi mila!" });
    }

    res.status(200).json({ message: "Employee successfully delete ho gaya!" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// 🔴 SAARE ROUTES KE BAAD MEIN (LAST LINE):
module.exports = router;