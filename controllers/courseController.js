const db = require("../config/db");

// Get all courses
exports.getCourses = (req, res) => {
  db.query("SELECT * FROM course", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

// Get course by ID
exports.getCourseById = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM course WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result[0] || {});
  });
};

// Create new course
exports.createCourse = (req, res) => {
  const { course_name } = req.body;
  if (!course_name) return res.status(400).json({ error: "Course name is required" });

  db.query("INSERT INTO course (course_name) VALUES (?)", [course_name], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Course created successfully", id: result.insertId });
  });
};

// Update course
exports.updateCourse = (req, res) => {
  const { id } = req.params;
  const { course_name } = req.body;
  if (!course_name) return res.status(400).json({ error: "Course name is required" });

  db.query("UPDATE course SET course_name=? WHERE id=?", [course_name, id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Course updated successfully" });
  });
};

// Delete course
exports.deleteCourse = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM course WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Course deleted successfully" });
  });
};
