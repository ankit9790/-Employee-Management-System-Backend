const db = require("../config/db"); // PostgreSQL Pool or Client

// Get all departments
exports.getDepartments = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM department");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get department by ID
exports.getDepartmentById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM department WHERE id = $1", [id]);
    res.json(result.rows[0] || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create new department
exports.createDepartment = async (req, res) => {
  const { department_name, courseId } = req.body;
  if (!department_name || !courseId) {
    return res.status(400).json({ error: "Department name and courseId are required" });
  }

  try {
    const result = await db.query(
      "INSERT INTO department (department_name, courseId) VALUES ($1, $2) RETURNING id",
      [department_name, courseId]
    );
    res.json({ message: "Department created successfully", id: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update department
exports.updateDepartment = async (req, res) => {
  const { id } = req.params;
  const { department_name, courseId } = req.body;
  if (!department_name || !courseId) {
    return res.status(400).json({ error: "Department name and courseId are required" });
  }

  try {
    await db.query(
      "UPDATE department SET department_name = $1, courseId = $2 WHERE id = $3",
      [department_name, courseId, id]
    );
    res.json({ message: "Department updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete department
exports.deleteDepartment = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM department WHERE id = $1", [id]);
    res.json({ message: "Department deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
