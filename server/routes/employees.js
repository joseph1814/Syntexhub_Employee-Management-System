const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");

// CREATE
router.post("/", async (req, res) => {
  try {
    const employee = new Employee(req.body);
    const saved = await employee.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json(err);
  }
});

// READ
router.get("/", async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee deleted" });
});

module.exports = router;
