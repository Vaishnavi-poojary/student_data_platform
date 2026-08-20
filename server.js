const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// In-memory student storage
let students = [];

// ==========================================
// GET /students
// Get all student records
// ==========================================
app.get("/students", (req, res) => {
    res.status(200).json(students);
});

// ==========================================
// POST /students
// Add a new student
// ==========================================
app.post("/students", (req, res) => {
    const student = {
        id: students.length + 1,
        ...req.body
    };

    students.push(student);

    res.status(201).json({
        message: "Student added successfully",
        student: student
    });
});

// ==========================================
// GET /students/:id
// Get a particular student
// ==========================================
app.get("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);
});

// ==========================================
// PUT /students/:id
// Update a student's details
// ==========================================
app.put("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const studentIndex = students.findIndex(student => student.id === id);

    if (studentIndex === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students[studentIndex] = {
        id: id,
        ...req.body
    };

    res.status(200).json({
        message: "Student updated successfully",
        student: students[studentIndex]
    });
});

// ==========================================
// DELETE /students/:id
// Delete a student
// ==========================================
app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const studentIndex = students.findIndex(student => student.id === id);

    if (studentIndex === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(studentIndex, 1);

    res.status(200).json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
});

// ==========================================
// Home route
// ==========================================
app.get("/", (req, res) => {
    res.json({
        message: "Student Data Platform API is running!"
    });
});

// ==========================================
// Start server
// ==========================================
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});