const db = require("../config/db"); // PostgreSQL Pool or Client

// Get all employees
exports.getEmployees = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM employee");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get employee by ID
exports.getEmployeeById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM employee WHERE id = $1", [id]);
    res.json(result.rows[0] || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create new employee
exports.createEmployee = async (req, res) => {
  const { name, age, departmentId, courseId } = req.body;
  if (!name || !age || !departmentId || !courseId) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const result = await db.query(
      "INSERT INTO employee (name, age, departmentId, courseId) VALUES ($1, $2, $3, $4) RETURNING id",
      [name, age, departmentId, courseId]
    );
    res.json({ message: "Employee created successfully", id: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update employee
exports.updateEmployee = async (req, res) => {
  const { id } = req.params;
  const { name, age, departmentId, courseId } = req.body;

  if (!name || !age || !departmentId || !courseId) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    await db.query(
      "UPDATE employee SET name = $1, age = $2, departmentId = $3, courseId = $4 WHERE id = $5",
      [name, age, departmentId, courseId, id]
    );
    res.json({ message: "Employee updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete employee
exports.deleteEmployee = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM employee WHERE id = $1", [id]);
    res.json({ message: "Employee deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
