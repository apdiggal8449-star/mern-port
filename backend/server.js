const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// dotenv configuration
dotenv.config();

// Express app
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/v1/portfolio", require("./routes/Route"));

// Port
const PORT = process.env.PORT || 8080;

// Start server
app.listen(PORT, () => {
  console.log(`Server Running On PORT ${PORT}`);
});