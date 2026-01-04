const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config({ path: "../.env" });


const app = express();
app.use(cors());
app.use(express.json());

// connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

// STEP 3 ✅ ROUTES CONNECTED
const employeeRoutes = require("./routes/employees");
app.use("/api/employees", employeeRoutes);

app.listen(process.env.PORT || 5000, () =>
  console.log("Server running..."));

