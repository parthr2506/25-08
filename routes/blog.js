const express = require("express");
const router = express.Router();


router.get("/", (req, res) => {
    res.send("WELCOME TO THE BLOG PAGE")
})

router.get("/about", (req, res) => {
    res.send("WELCOME TO THE BLOG ABOUT PAGE")
})

module.exports = router;