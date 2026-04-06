const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 Connect MongoDB
mongoose.connect("mongodb://thotakurahardik_db_user:lavada@ac-ji1dz0g-shard-00-00.yoh0llo.mongodb.net:27017,ac-ji1dz0g-shard-00-01.yoh0llo.mongodb.net:27017,ac-ji1dz0g-shard-00-02.yoh0llo.mongodb.net:27017/myDB?ssl=true&replicaSet=atlas-1b6jvv-shard-0&authSource=admin")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// 📌 Schema
const studentSchema = new mongoose.Schema({
    rollNo: String,
    password: String,
    name: String,
    parentId: String,
    parentPassword: String,
    email: String,
    phone: String,
    semester: Number,
    branch: String,
    profilePic: String
});

const Student = mongoose.model("Student", studentSchema);

// ✅ API: Add Student
// ✅ API: Add Student


// ✅ API: Get Students
app.get("/students", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

app.listen(5000, "0.0.0.0", () => {
    console.log("Server running on port 5000");
});