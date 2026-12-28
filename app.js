const express = require("express");
const fs = require("fs");
const app = express();


app.get("/", (req, res) => {
    res.send(fs.readFileSync("index.html", "utf8"));
});


app.get("/services", (req, res) => {
    res.send(fs.readFileSync("services.html", "utf8"));
});


app.get("/gallery", (req, res) => {
    res.send(fs.readFileSync("gallery.html", "utf8"));
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});