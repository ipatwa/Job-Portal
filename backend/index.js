const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const cors = require("cors");
const dotenv = require("dotenv");
const companyRouter = require("./routes/company.route.js");
const jobRouter = require("./routes/job.route.js");
const applicationRouter = require("./routes/application.route.js");
const connectDB = require("./utils/db");
const userRoute = require("./routes/user.route.js");

// Load environment variables
dotenv.config();

// Middleware
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS
const corsOption = {
  origin: "http://localhost:5173",
  credentials: true,
};

app.use(cors(corsOption));

// Test Route
app.get("/", (req, res) => {
  res.send("Server is running...");
});

// Routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/company", companyRouter);
app.use("/api/v1/job", jobRouter);
app.use("/api/v1/application", applicationRouter);

// Port
const PORT = process.env.PORT || 5000;
// const PORT = 3000;

// Start Server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on ${PORT}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
