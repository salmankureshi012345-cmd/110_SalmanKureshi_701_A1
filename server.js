const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Serve Q1 folder
app.use(express.static(path.join(__dirname, "q1")));

app.use("/q2", express.static(path.join(__dirname, "q2")));

// GET Route
app.get("/gethello", (req, res) => {
    res.send("Hello Node java script!!");
});
// app.get("/google", async (req, res) => {

//     const response = await fetch("https://www.google.com");

//     const data = await response.text();

//     res.send(data);

// });
app.get("/google", async (req, res) => {
    try {
        const response = await fetch("https://www.google.com");
        const data = await response.text();
        res.send(data);
    } catch (err) {
        res.send("Error fetching Google page");
    }
});
// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});