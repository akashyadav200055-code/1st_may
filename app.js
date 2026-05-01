const express = require("express");
const app = express();

app.set("view engine", "ejs");

app.get("/", (req, res) => {
    const courses = ["Java", "Python", "C++", "JavaScript"];
    
    res.render("index", { courses }); // pass array
});

app.listen(3000);
