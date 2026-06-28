const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URL);
  console.log("mongoose connected successfully");
};

module.exports = connectDB;
