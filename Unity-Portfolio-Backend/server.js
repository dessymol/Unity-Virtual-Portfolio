const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth",require("./routes/authRoutes"));
app.use("/api/projects", require("./routes/projectRoutes"));
const adminRoutes = require("./routes/adminRoutes");

app.use("/api/admin", adminRoutes);

app.listen(5000,()=>{
 console.log("Server running on port 5000");
});