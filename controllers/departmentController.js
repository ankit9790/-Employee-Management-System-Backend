const db = require("../config/db");

// Get all departments
exports.getDepartments = (req, res) => {
  db.query("SELECT * FROM department", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

// Get department by ID
exports.getDepartmentById = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM department WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result[0] || {});
  });
};

// Create new department
exports.createDepartment = (req, res) => {
  const { department_name } = req.body;
  if (!department_name) {
    return res.status(400).json({ error: "Department name is required" });
  }

  db.query(
    "INSERT INTO department (department_name) VALUES (?)",
    [department_name],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Department created successfully", id: result.insertId });
    }
  );
};

// Update department
exports.updateDepartment = (req, res) => {
  const { id } = req.params;
  const { department_name } = req.body;

  db.query(
    "UPDATE department SET department_name=? WHERE id=?",
    [department_name, id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Department updated successfully" });
    }
  );
};

// Delete department
exports.deleteDepartment = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM department WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Department deleted successfully" });
  });
};
