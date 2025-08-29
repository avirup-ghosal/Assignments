// backend/index.js
require("dotenv").config();

const express = require('express');
const cors = require("cors");
const propertyRouter = require("./routes/properties");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/properties/", propertyRouter);

app.listen(3000, () => console.log("Server is running on port 3000"));