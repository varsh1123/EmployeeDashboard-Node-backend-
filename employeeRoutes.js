const express = require("express");

const router = express.Router();

const db = require("./db");


// ======================================================
// GET ALL EMPLOYEES
// ======================================================

router.get("/all", (req, res) => {

    const sql = `
        SELECT
            id,
            emp_code AS empCode,
            name,
            designation,
            department,
            email,
            phone,
            bank_name AS bankName,
            account_number AS accountNumber,
            pan_number AS panNumber,
            joining_date AS joiningDate,
            basic_salary AS basicSalary,
            hra,
            pf,
            gross_salary AS grossSalary,
            net_salary AS netSalary
        FROM employee
    `;

    db.query(sql, (err, result) => {

        if (err) {

            console.error("Error fetching employees:", err);

            return res.status(500).json({
                message: "Error fetching employees"
            });

        }

        res.json(result);

    });

});


// ======================================================
// SAVE EMPLOYEE
// ======================================================

router.post("/save", (req, res) => {

    const employee = req.body;

    const basicSalary = Number(employee.basicSalary);

    const hra = basicSalary * 0.20;

    const pf = basicSalary * 0.12;

    const grossSalary = basicSalary + hra;

    const netSalary = grossSalary - pf;


    const sql = `
        INSERT INTO employee
        (
            emp_code,
            name,
            designation,
            department,
            email,
            phone,
            bank_name,
            account_number,
            pan_number,
            joining_date,
            basic_salary,
            hra,
            pf,
            gross_salary,
            net_salary
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;


    const values = [

        employee.empCode,
        employee.name,
        employee.designation,
        employee.department,
        employee.email,
        employee.phone,
        employee.bankName,
        employee.accountNumber,
        employee.panNumber,
        employee.joiningDate,
        basicSalary,
        hra,
        pf,
        grossSalary,
        netSalary

    ];


    db.query(sql, values, (err, result) => {

        if (err) {

            console.error("Error saving employee:", err);

            return res.status(500).json({
                message: "Error saving employee"
            });

        }


        res.status(201).json({

            message: "Employee saved successfully",

            employeeId: result.insertId

        });

    });

});


// ======================================================
// DELETE EMPLOYEE
// ======================================================

router.delete("/delete/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM employee WHERE id = ?";


    db.query(sql, [id], (err, result) => {

        if (err) {

            console.error("Error deleting employee:", err);

            return res.status(500).json({
                message: "Error deleting employee"
            });

        }


        res.json({
            message: "Employee deleted successfully"
        });

    });

});


// ======================================================
// UPDATE EMPLOYEE
// ======================================================

router.put("/update", (req, res) => {

    const employee = req.body;


    // Convert date into MySQL DATE format

    const joiningDate = employee.joiningDate

        ? employee.joiningDate.substring(0, 10)

        : null;


    const basicSalary = Number(employee.basicSalary);


    // Salary calculations

    const hra = basicSalary * 0.20;

    const pf = basicSalary * 0.12;

    const grossSalary = basicSalary + hra;

    const netSalary = grossSalary - pf;


    const sql = `
        UPDATE employee
        SET
            emp_code = ?,
            name = ?,
            designation = ?,
            department = ?,
            email = ?,
            phone = ?,
            bank_name = ?,
            account_number = ?,
            pan_number = ?,
            joining_date = ?,
            basic_salary = ?,
            hra = ?,
            pf = ?,
            gross_salary = ?,
            net_salary = ?
        WHERE id = ?
    `;


    const values = [

        employee.empCode,
        employee.name,
        employee.designation,
        employee.department,
        employee.email,
        employee.phone,
        employee.bankName,
        employee.accountNumber,
        employee.panNumber,
        joiningDate,
        basicSalary,
        hra,
        pf,
        grossSalary,
        netSalary,
        employee.id

    ];


    db.query(sql, values, (err, result) => {

        if (err) {

            console.error("Error updating employee:", err);

            return res.status(500).json({
                message: "Error updating employee"
            });

        }


        res.json({
            message: "Employee updated successfully"
        });

    });

});


// ======================================================
// GET EMPLOYEE PAYSLIP
// ======================================================

router.get("/payslip/:id", (req, res) => {

    const id = req.params.id;


    const sql = `
        SELECT
            id,
            emp_code AS empCode,
            name,
            designation,
            department,
            email,
            phone,
            bank_name AS bankName,
            account_number AS accountNumber,
            pan_number AS panNumber,
            joining_date AS joiningDate,
            basic_salary AS basicSalary,
            hra,
            pf,
            gross_salary AS grossSalary,
            net_salary AS netSalary
        FROM employee
        WHERE id = ?
    `;


    db.query(sql, [id], (err, result) => {

        if (err) {

            console.error("Error fetching payslip:", err);

            return res.status(500).json({
                message: "Error fetching payslip"
            });

        }


        if (result.length === 0) {

            return res.status(404).json({
                message: "Employee not found"
            });

        }


        res.json(result[0]);

    });

});


// ======================================================
// GET EMPLOYEE BY ID
// ======================================================

router.get("/:id", (req, res) => {

    const id = req.params.id;


    const sql = `
        SELECT
            id,
            emp_code AS empCode,
            name,
            designation,
            department,
            email,
            phone,
            bank_name AS bankName,
            account_number AS accountNumber,
            pan_number AS panNumber,
            joining_date AS joiningDate,
            basic_salary AS basicSalary,
            hra,
            pf,
            gross_salary AS grossSalary,
            net_salary AS netSalary
        FROM employee
        WHERE id = ?
    `;


    db.query(sql, [id], (err, result) => {

        if (err) {

            console.error("Error fetching employee:", err);

            return res.status(500).json({
                message: "Error fetching employee"
            });

        }


        if (result.length === 0) {

            return res.status(404).json({
                message: "Employee not found"
            });

        }


        res.json(result[0]);

    });

});


module.exports = router;