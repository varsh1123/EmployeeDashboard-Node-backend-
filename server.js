const express = require("express");
const cors = require("cors");

require("dotenv").config();

const db = require("./db");

const employeeRoutes = require("./employeeRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/employee", employeeRoutes);

app.get("/", (req, res) => {

    res.send("Employee Payroll Backend is Running");

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);

});