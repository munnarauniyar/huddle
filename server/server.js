const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to Huddle!");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Huddle server running on port ${PORT}`);
});
