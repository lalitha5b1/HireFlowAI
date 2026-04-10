const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/studentDB");

// Schema
const studentSchema = new mongoose.Schema({
    name: String,
    regNo: String,
    email: String,
    phone: String,
    gender: String,
    course: String,
    year: Number,
    address: String,
    dob: Date
});

const Student = mongoose.model("Student", studentSchema);

// Save Student
app.post("/api/students", async (req, res) => {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.send("Student Registered Successfully");
});

// Get All Students
app.get("/api/students", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// Count Students
app.get("/api/students/count", async (req, res) => {
    const count = await Student.countDocuments();
    res.json({ totalStudents: count });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});