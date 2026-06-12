const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() =>
    console.log("MongoDB Connected")
  );

app.use(
  "/employees",
  require("./routes/employeeRoutes")
);

app.listen(8000, () => {
  console.log("Server running on port 8000");
});