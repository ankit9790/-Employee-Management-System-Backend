const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = process.env.PORT || 3000;
const cors = require("cors");   // ✅ import cors


app.use(cors());                // ✅ allow all origins
app.use(bodyParser.json());

const employeeController = require("./controllers/employeeController");

// Routes
app.get("/api/employees", employeeController.getEmployees);
app.get("/api/employees/:id", employeeController.getEmployeeById);
app.post("/api/employees", employeeController.createEmployee);
app.put("/api/employees/:id", employeeController.updateEmployee);
app.delete("/api/employees/:id", employeeController.deleteEmployee);



const departmentController = require("./controllers/departmentController");

// Department routes
app.get("/api/departments", departmentController.getDepartments);
app.get("/api/departments/:id", departmentController.getDepartmentById);
app.post("/api/departments", departmentController.createDepartment);
app.put("/api/departments/:id", departmentController.updateDepartment);
app.delete("/api/departments/:id", departmentController.deleteDepartment);


const courseController = require("./controllers/courseController");

// Course routes
app.get("/api/courses", courseController.getCourses);
app.get("/api/courses/:id", courseController.getCourseById);
app.post("/api/courses", courseController.createCourse);
app.put("/api/courses/:id", courseController.updateCourse);
app.delete("/api/courses/:id", courseController.deleteCourse);




app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


