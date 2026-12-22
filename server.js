const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

/* ================= MIDDLEWARE ================= */

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/* ================= DATABASE ================= */

mongoose.connect("mongodb://127.0.0.1:27017/fresherfest")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* ================= MODEL ================= */

const Registration = mongoose.model("Registration", {
name: String,
email: String,
regno: String,
rollno: String,
category: String,
event: String
});

/* ================= PAGE ROUTES ================= */

app.get("/", (req, res) => {
res.sendFile(path.join(__dirname, "public/pages/index.html"));
});

app.get("/login", (req, res) => {
res.sendFile(path.join(__dirname, "public/pages/login.html"));
});

app.get("/register", (req, res) => {
res.sendFile(path.join(__dirname, "public/pages/register.html"));
});

app.get("/tech", (req, res) => {
res.sendFile(path.join(__dirname, "public/pages/tech.html"));
});

app.get("/sports", (req, res) => {
res.sendFile(path.join(__dirname, "public/pages/sports.html"));
});

app.get("/cultural", (req, res) => {
res.sendFile(path.join(__dirname, "public/pages/cultural.html"));
});

app.get("/literary", (req, res) => {
res.sendFile(path.join(__dirname, "public/pages/literary.html"));
});

/* ================= REGISTER API ================= */

app.post("/api/register", async (req, res) => {

try {

console.log(req.body);

const newUser = new Registration({
name: req.body.name,
email: req.body.email,
regno: req.body.regno,
rollno: req.body.rollno,
category: req.body.category,
event: req.body.event
});

await newUser.save();

res.send("Registration Successful");

} catch (err) {

console.log(err);
res.send("Error saving registration");

}

});

/* ================= SERVER ================= */

app.listen(3000, () => {
console.log("Server running on http://localhost:3000");
});
