require("dotenv").config();

const express = require("express");

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ message: "School Management Backend Running" });
});


const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});