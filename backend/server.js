require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const { protect, adminOnly } = require("./middleware/authMiddleware");
const eventRoutes = require("./routes/eventRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");
const userRoutes = require("./routes/userRoutes");
const cors = require("cors");


const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth/", authRoutes);
app.get("/api/test-admin", protect, adminOnly, (req, res) => {
  res.send("Welcome admin");
});
app.use("/api/events", eventRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api/users", userRoutes);


app.get("/", (req,res) => {
    res.send("API IS RUNNING")
})

app.listen(5000, () => console.log("Server is running"));