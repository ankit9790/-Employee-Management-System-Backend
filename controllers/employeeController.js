const db = require("../config/db");

// Get all employees
exports.getEmployees = (req, res) => {
  db.query("SELECT * FROM employee", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

// Get employee by ID
exports.getEmployeeById = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM employee WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result[0] || {});
  });
};

// Create new employee
exports.createEmployee = (req, res) => {
  const { name, age, department_id, course_id } = req.body;
  if (!name || !age || !department_id || !course_id) {
    return res.status(400).json({ error: "All fields are required" });
  }

  db.query(
    "INSERT INTO employee (name, age, department_id, course_id) VALUES (?, ?, ?, ?)",
    [name, age, department_id, course_id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Employee created successfully", id: result.insertId });
    }
  );
};

// Update employee
exports.updateEmployee = (req, res) => {
  const { id } = req.params;
  const { name, age, departmentid, courseid } = req.body;

  db.query(
    "UPDATE employee SET name=?, age=?, departmentid=?, courseid=? WHERE id=?",
    [name, age, departmentid, courseid, id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Employee updated successfully" });
    }
  );
};

// Delete employee
exports.deleteEmployee = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM employee WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Employee deleted successfully" });
  });
};
