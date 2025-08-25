const express = require("express");

const routerproject = express.Router();


const auth = function (req, res, next) {
    console.log("Atuthentication Middleware");

    req.user = { userId: 1, role: "admin" }

    if (req.user) {
        next();
    }
    else {
        res.json({
            success: false,
            message: "Not a valid User"
        })
    }
}
const isStudent = function (req, res, next) {
    console.log("Student Middleware");

    if (req.user.role === "student") {
        next();
    }
    else {
        res.json({
            success: false,
            message: "Not a valid student"
        })
    }
}
const isAdmin = function (req, res, next) {
    console.log("Admin Middleware");

    if (req.user.role === "admin") {
        next();
    }
    else {
        res.json({
            success: false,
            message: "Not a valid admin"
        })
    }
}


//routes handler

routerproject.get("/student", auth, isStudent, (req, res) => {
    console.log("Student is Verified");
    res.send("Student Specific Page");
})

routerproject.get("/admin", auth, isAdmin, (req, res) => {
    console.log("Admin is Verified");
    res.send("Admin Specific Page");
})
module.exports = routerproject;