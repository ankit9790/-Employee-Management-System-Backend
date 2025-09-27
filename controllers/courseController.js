const db = require("../config/db"); // assume pg Pool or Client is exported

// Get all courses
exports.getCourses = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM courses");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get course by ID
exports.getCourseById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM courses WHERE id = $1", [id]);
    res.json(result.rows[0] || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create new course
exports.createCourse = async (req, res) => {
  const { course_name } = req.body;
  if (!course_name) return res.status(400).json({ error: "Course name is required" });

  try {
    const result = await db.query(
      "INSERT INTO courses (course_name) VALUES ($1) RETURNING id",
      [course_name]
    );
    res.json({ message: "Course created successfully", id: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update course
exports.updateCourse = async (req, res) => {
  const { id } = req.params;
  const { course_name } = req.body;
  if (!course_name) return res.status(400).json({ error: "Course name is required" });

  try {
    await db.query("UPDATE courses SET course_name = $1 WHERE id = $2", [course_name, id]);
    res.json({ message: "Course updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete course
exports.deleteCourse = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM courses WHERE id = $1", [id]);
    res.json({ message: "Course deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
