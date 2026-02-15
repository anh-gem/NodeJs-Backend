const mongoose = require("mongoose");

async function connectDB() {
  await mongoose.connect(
    "mongodb+srv://mylearning:ajY0GWNhlrZEN2V4@nodejs-backend-learning.zeopncy.mongodb.net/MyFirstDb",
  );
  console.log("Connected to DB");
}

module.exports = connectDB;
